/* ========================================
   ASK THE DUCK  |  A prank prompt (Alt+K, the desk duck, Start menu)
   The duck looks like an assistant, fills a "Visitor Properties" sheet with
   what the browser already exposes, explains why that matters, then admits
   it is a rubber debugging duck. Google opens only from the visitor's click.
   Nothing is stored or sent anywhere except the one IP lookup.
   ======================================== */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useRetroOS } from '../../context/RetroOSContext';
import useDialogFocus from './useDialogFocus';
import '../../styles/ask.css';

const IP_LOOKUP_URL = 'https://ipwho.is/';
// Worst case (lookup times out, 11 facts): 600 + 2500 + 11 * 450 + 4 * 1100 ms, under 15 s.
const LOOKUP_TIMEOUT = 2500;
const LINE_DELAY = 450;
const BEAT_DELAY = 1100;
const SHEET_GROUPS = ['System', 'Network', 'Location', 'Came from'];

const AskContext = createContext({ askOpen: false, openAsk: () => {}, closeAsk: () => {} });

export function AskProvider({ children }) {
  const [askOpen, setAskOpen] = useState(false);
  const openAsk = useCallback(() => setAskOpen(true), []);
  const closeAsk = useCallback(() => setAskOpen(false), []);
  const value = useMemo(() => ({ askOpen, openAsk, closeAsk }), [askOpen, openAsk, closeAsk]);
  return <AskContext.Provider value={value}>{children}</AskContext.Provider>;
}

export function useAsk() {
  return useContext(AskContext);
}

function detectOs(agent, platform) {
  const source = (platform || '') + ' ' + agent;
  if (/android/i.test(source)) return 'Android';
  if (/iphone|ipad|ipod/i.test(source)) return 'iOS';
  if (/cros/i.test(source)) return 'ChromeOS';
  if (/win/i.test(source)) return 'Windows';
  if (/mac/i.test(source)) return 'macOS';
  if (/linux/i.test(source)) return 'Linux';
  return '';
}

function detectBrowser(agent) {
  if (/edg\//i.test(agent)) return 'Edge';
  if (/opr\/|opera/i.test(agent)) return 'Opera';
  if (/samsungbrowser/i.test(agent)) return 'Samsung Internet';
  if (/firefox|fxios/i.test(agent)) return 'Firefox';
  if (/chrome|crios|chromium/i.test(agent)) return 'Chrome';
  if (/safari/i.test(agent)) return 'Safari';
  return '';
}

// The lines a page can read without asking. Missing values are skipped rather than guessed.
export function describeBrowser(nav = navigator, referrer = document.referrer, now = new Date()) {
  const lines = [];
  const agent = nav.userAgent || '';
  const os = detectOs(agent, nav.userAgentData?.platform || nav.platform);
  if (os) lines.push('you are on ' + os);
  if (nav.hardwareConcurrency) lines.push('your device has ' + nav.hardwareConcurrency + ' CPU cores');
  if (nav.deviceMemory) lines.push('and roughly ' + nav.deviceMemory + ' GB of memory');
  const browser = detectBrowser(agent);
  if (browser || nav.language) lines.push([browser && 'you browse with ' + browser, nav.language && 'in ' + nav.language].filter(Boolean).join(', '));
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const time = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    lines.push((zone ? 'your timezone is ' + zone + ', so it is ' : 'it is ') + time + ' for you');
  } catch { /* Intl is optional. */ }
  const connection = nav.connection;
  if (connection?.effectiveType) lines.push('your connection feels like ' + connection.effectiveType + (connection.downlink ? ' at about ' + connection.downlink + ' Mbps' : ''));
  let host = '';
  try { host = referrer ? new URL(referrer).host : ''; } catch { /* An unreadable referrer counts as none. */ }
  lines.push(host ? 'you got here from ' + host : 'no referrer, so you came here directly');
  return lines;
}

export function describeLookup(data) {
  if (!data || data.success === false || !data.ip) return [];
  const lines = ['your IP address is ' + data.ip];
  const place = [data.city, data.region, data.country].filter(Boolean).join(', ');
  if (place) lines.push('which puts you around ' + place);
  if (data.connection?.isp) lines.push('your internet comes from ' + data.connection.isp);
  if (Number.isFinite(data.latitude) && Number.isFinite(data.longitude)) lines.push('roughly at ' + data.latitude.toFixed(2) + ', ' + data.longitude.toFixed(2));
  return lines;
}

// Sorts the describe* sentences into the Visitor Properties groups.
function groupFor(line) {
  if (/IP address|internet comes from|connection feels/.test(line)) return 'Network';
  if (/puts you around|roughly at/.test(line)) return 'Location';
  if (/referrer|got here from/.test(line)) return 'Came from';
  return 'System';
}

async function lookupVisitor(signal) {
  try {
    const response = await fetch(IP_LOOKUP_URL, { signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function AskOverlay() {
  const { askOpen, openAsk, closeAsk } = useAsk();
  const { bootOpen, unlock } = useRetroOS();
  const [question, setQuestion] = useState('');
  const [asked, setAsked] = useState('');
  const [status, setStatus] = useState('');
  const [lines, setLines] = useState([]);
  const [done, setDone] = useState(false);
  const sequenceRef = useRef(0);
  const timersRef = useRef(new Set());
  // Skip resolves every pending pause at once.
  const skipRef = useRef(false);
  const waitersRef = useRef(new Set());
  const abortRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const closeRef = useRef(null);
  const dialogRef = useDialogFocus(askOpen);

  // Every close or new question bumps the sequence, so stale steps stop where they are.
  const cancelSequence = useCallback(() => {
    sequenceRef.current += 1;
    timersRef.current.forEach(timer => window.clearTimeout(timer));
    timersRef.current.clear();
    waitersRef.current.clear();
    skipRef.current = false;
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  useEffect(() => {
    const onKeyDown = event => {
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyK' && !bootOpen) {
        event.preventDefault();
        openAsk();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openAsk, bootOpen]);

  useEffect(() => {
    if (askOpen) return undefined;
    cancelSequence();
    setQuestion('');
    setAsked('');
    setStatus('');
    setLines([]);
    setDone(false);
    return undefined;
  }, [askOpen, cancelSequence]);

  useEffect(() => cancelSequence, [cancelSequence]);

  useEffect(() => {
    if (!askOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [askOpen]);

  // The input unmounts once the question is asked; keep focus inside the dialog.
  useEffect(() => {
    if (asked) closeRef.current?.focus();
  }, [asked]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [lines, status]);

  const runSequence = async text => {
    cancelSequence();
    const sequence = sequenceRef.current;
    const alive = () => sequenceRef.current === sequence;
    skipRef.current = prefersReducedMotion();
    const wait = ms => new Promise(resolve => {
      if (skipRef.current) { resolve(); return; }
      const finish = () => { window.clearTimeout(timer); timersRef.current.delete(timer); waitersRef.current.delete(finish); resolve(); };
      const timer = window.setTimeout(finish, ms);
      timersRef.current.add(timer);
      waitersRef.current.add(finish);
    });
    const say = (line, kind = 'fact') => setLines(current => [...current, { id: current.length, text: line, kind, group: kind === 'fact' ? groupFor(line) : '' }]);

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), LOOKUP_TIMEOUT);
    timersRef.current.add(timeout);
    const lookup = lookupVisitor(controller.signal);

    setAsked(text);
    setStatus('thinking');
    await wait(600);
    if (!alive()) return;
    setStatus('analyzing');
    // Skip does not wait for a slow lookup: the sheet then leaves out the network lines.
    const visitor = await Promise.race([lookup, new Promise(resolve => waitersRef.current.add(() => resolve({ success: false })))]);
    window.clearTimeout(timeout);
    timersRef.current.delete(timeout);
    if (!alive()) return;
    setStatus('');

    for (const fact of [...describeLookup(visitor), ...describeBrowser()]) {
      say(fact);
      await wait(LINE_DELAY);
      if (!alive()) return;
    }
    for (const [line, kind] of [
      ['none of this needed your permission.', 'lesson'],
      ['every site you open can read the same details. a VPN hides your IP, and privacy-focused browsers trim the rest.', 'lesson'],
      ["as for your question… i'm a rubber duck. developers explain their bugs to me, and the answer usually shows up while they talk.", 'answer'],
      ['so say your question out loud. still stuck?', 'answer']
    ]) {
      say(line, kind);
      await wait(BEAT_DELAY);
      if (!alive()) return;
    }
    setDone(true);
    unlock('duck');
  };

  const skip = () => {
    skipRef.current = true;
    [...waitersRef.current].forEach(finish => finish());
  };

  const searchYourself = () => window.open('https://www.google.com/search?q=' + encodeURIComponent(asked), '_blank', 'noopener');

  const submit = event => {
    event.preventDefault();
    const text = question.trim();
    if (!text || asked) return;
    runSequence(text);
  };

  const onKeyDown = event => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    event.stopPropagation();
    closeAsk();
  };

  if (!askOpen) return null;

  const facts = lines.filter(line => line.kind === 'fact');
  const spoken = lines.filter(line => line.kind !== 'fact');

  return (
    <div className="ask-overlay" onClick={closeAsk}>
      <div
        ref={dialogRef}
        className="ask-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Ask the duck"
        onClick={event => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="ask-duck-row">
          <DuckPicture />
          {!asked ? <label className="ask-prompt" htmlFor="ask-input">what do you want to ask the duck?</label> : <p className="ask-bubble"><span className="ask-visually-hidden">You asked: </span>{asked}</p>}
        </div>
        {!asked ? (
          <form className="ask-form" onSubmit={submit}>
            <div className="ask-field">
              <input
                ref={inputRef}
                id="ask-input"
                className="ask-input"
                type="text"
                value={question}
                onChange={event => setQuestion(event.target.value)}
                autoComplete="off"
                spellCheck="false"
                enterKeyHint="send"
                maxLength="200"
              />
              <span className="ask-typed" aria-hidden="true">{question}<span className="ask-caret" /></span>
            </div>
            <p className="ask-hint"><span>Press Enter to ask · Esc to close</span><button type="submit" className="ask-button" disabled={!question.trim()}>Ask</button></p>
          </form>
        ) : (
          <div className="ask-conversation" ref={logRef} role="log" aria-live="polite">
            {status && <p className="ask-status">{status === 'thinking' ? 'the duck is thinking…' : 'the duck is analyzing…'}{status === 'analyzing' && <span className="ask-loader" aria-hidden="true"><i /><i /><i /></span>}</p>}
            {facts.length > 0 && <section className="ask-sheet" aria-labelledby="ask-sheet-title">
              <h3 id="ask-sheet-title" className="ask-sheet-title">Visitor Properties</h3>
              {SHEET_GROUPS.map(group => {
                const items = facts.filter(line => line.group === group);
                return items.length > 0 && <fieldset key={group} className="ask-sheet-group"><legend>{group}</legend>{items.map(line => <p key={line.id} className="ask-line ask-line-fact">{line.text}</p>)}</fieldset>;
              })}
            </section>}
            {spoken.map(line => <p key={line.id} className={'ask-line ask-line-' + line.kind}>{line.text}</p>)}
            {done
              ? <button type="button" className="ask-button" onClick={searchYourself}>Search it yourself <span aria-hidden="true">↗</span></button>
              : <button type="button" className="ask-button ask-skip" onClick={skip}>Skip to the answer</button>}
          </div>
        )}
        <button ref={closeRef} type="button" className="ask-button ask-close" onClick={closeAsk} aria-label="Close Ask the duck">Close</button>
      </div>
    </div>
  );
}

// A flat pixel rubber duck in the desk duck's colours.
function DuckPicture() {
  return <svg className="ask-duck" viewBox="0 0 16 16" role="img" aria-label="A yellow rubber duck, the kind developers debug with" shapeRendering="crispEdges">
    <path className="ask-duck-body" d="M6 2h4v1h1v4h-1v1h4v1h1v4h-1v1h-1v1H4v-1H3v-1H2V9h1V8h2V7H4V3h2Z" />
    <path className="ask-duck-beak" d="M11 4h3v2h-3Z" />
    <path className="ask-duck-eye" d="M8 4h1v1H8Z" />
  </svg>;
}
