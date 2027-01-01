/* ========================================
   ASK THE DUCK  |  A prank prompt (Alt+K, the desk duck, Start menu)
   The duck answers like an AI assistant, fills a "Visitor Properties" sheet
   with what the browser already exposes, a nosy remark on each line, offers
   to find the visitor exactly (the browser asks, only after their click), then
   admits it is a rubber debugging duck and says what every site can read.
   Google opens only from the visitor's click.
   Nothing is stored or sent anywhere except the one IP lookup.
   ======================================== */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useRetroOS } from '../../context/RetroOSContext';
import { FACT_GROUPS, askPosition, describeBrowser, loadPlaces, lookupFacts, placeFacts, readExtras, screenRatio } from '../../utils/visitorFacts';
import DuckPicture from './DuckPicture';
import useDialogFocus from './useDialogFocus';
import '../../styles/ask.css';

const IP_LOOKUP_URL = 'https://ipwho.is/';
// Worst case (slow lookup, all 17 facts): 900 + 2500 + 17 * 400 ms to the offer, under 11 s; 4 * 1100 ms after the answer.
const OPENER_DELAY = 900;
const LOOKUP_TIMEOUT = 2500;
const SKIP_GRACE = 500;
const LINE_DELAY = 400;
const BEAT_DELAY = 1100;

// The duck's aside on each fact, by fact id. Each must stay true for every wording of its line.
// 'language' (a browser it cannot name) has none: there is nothing to praise.
const REMARKS = {
  os: 'noted.',
  model: 'fancy.',
  cpu: 'plenty for one question.',
  memory: 'and that is only what the browser admits.',
  gpu: 'games or spreadsheets?',
  screen: 'so this is what you see me on.',
  battery: 'i will be quick.',
  browser: 'good taste.',
  clock: 'right on time.',
  ip: 'every site gets one.',
  isp: 'say hi to them for me.',
  connection: 'i can work with that.',
  vpn: 'i see you.',
  place: 'not close enough.',
  'exact-place': 'got you.',
  'exact-distance': 'your IP address was only a guess.',
  referrer: 'thanks for coming.',
  'time-here': 'i noticed.',
  hesitation: 'take your time. i was watching.'
};

const LESSON = 'none of that needed your permission, and every site can read it. a VPN hides your IP address; privacy-focused browsers trim the rest.';
const ALLOWED_LESSON = 'only the exact spot needed your yes. every site can read the rest: a VPN hides your IP address; privacy-focused browsers trim the rest.';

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
  // What the duck is busy with: 'analyzing', 'offer' (waiting for an answer), 'locating' or ''.
  const [step, setStep] = useState('');
  const [lines, setLines] = useState([]);
  const [done, setDone] = useState(false);
  const sequenceRef = useRef(0);
  const timersRef = useRef(new Set());
  // Skip resolves every pending pause at once.
  const skipRef = useRef(false);
  const waitersRef = useRef(new Set());
  const abortRef = useRef(null);
  // Answers the offer. Only its own two buttons use it.
  const answerRef = useRef(null);
  // Lets Skip stop the wait while locating.
  const stopLocatingRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  // How the question was typed, kept in memory only until the dialog closes.
  const openedAtRef = useRef(0);
  const firstKeyRef = useRef(null);
  const deletedRef = useRef(0);
  const closeRef = useRef(null);
  const dialogRef = useDialogFocus(askOpen);

  // Every close or new question bumps the sequence, so stale steps stop where they are.
  const cancelSequence = useCallback(() => {
    sequenceRef.current += 1;
    timersRef.current.forEach(timer => window.clearTimeout(timer));
    timersRef.current.clear();
    waitersRef.current.clear();
    skipRef.current = false;
    answerRef.current = null;
    stopLocatingRef.current = null;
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
    if (askOpen) {
      openedAtRef.current = performance.now();
      firstKeyRef.current = null;
      deletedRef.current = 0;
      return undefined;
    }
    cancelSequence();
    setQuestion('');
    setAsked('');
    setStep('');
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

  // A pressed button that goes away would drop the focus out of the dialog; the log is next to the new ones.
  useEffect(() => {
    if (asked && !dialogRef.current?.contains(document.activeElement)) logRef.current?.focus();
  }, [asked, step, dialogRef]);

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    // The exact spot lands in the middle of the sheet: show it first, and stay there when everything comes at once.
    const exact = log.querySelector('.ask-line-exact');
    log.scrollTop = exact && (skipRef.current || lines.at(-1).exact) ? exact.offsetTop - log.offsetTop - log.clientHeight / 2 : log.scrollHeight;
  }, [lines, step]);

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
    const say = (line, kind, fact = {}) => setLines(current => [...current, { id: current.length, text: line, kind, group: fact.group, remark: REMARKS[fact.id], exact: /^exact-/.test(fact.id) }]);

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), LOOKUP_TIMEOUT);
    timersRef.current.add(timeout);
    const lookup = lookupVisitor(controller.signal);
    const extrasRead = readExtras();

    setAsked(text);
    say('Sure! Great question. To answer that, I just need to check a few things about you…', 'assistant');
    setStep('analyzing');
    await wait(OPENER_DELAY);
    if (!alive()) return;
    const visitor = await lookup;
    window.clearTimeout(timeout);
    timersRef.current.delete(timeout);
    const extras = await extrasRead;
    if (!alive()) return;
    setStep('');

    const now = new Date();
    const found = [...lookupFacts(visitor, -now.getTimezoneOffset() * 60), ...describeBrowser({
      nav: navigator, screen: window.screen, devicePixelRatio: screenRatio(), referrer: document.referrer, now, extras,
      visit: { sinceLoadMs: performance.now(), firstKeyMs: firstKeyRef.current, deleted: deletedRef.current }
    })];
    for (const fact of FACT_GROUPS.flatMap(group => found.filter(({ group: own }) => own === group))) {
      say(fact.text, 'fact', fact);
      await wait(LINE_DELAY);
      if (!alive()) return;
    }

    setStep('offer');
    say('i can narrow that down. want me to find you exactly?', 'offer');
    const wanted = await new Promise(resolve => { answerRef.current = resolve; });
    if (!alive()) return;
    let allowed = false;
    if (wanted) {
      setStep('locating');
      // Loads for every click, before the spot is known, so the request says nothing about where they are.
      const places = loadPlaces();
      const locate = async () => {
        const { status, position } = await askPosition();
        return { status, exact: position && await placeFacts(position, visitor, places) };
      };
      const { status, exact } = await Promise.race([locate(), new Promise(resolve => { stopLocatingRef.current = resolve; })]);
      if (!alive()) return;
      allowed = status === 'ok';
      if (allowed) exact.forEach(fact => say(fact.text, 'fact', fact));
      else if (status) say(status === 'denied' ? 'fair. your browser said no.' : 'your device would not say. lucky you.', 'offer');
    } else say('suit yourself. i already know plenty.', 'offer');
    setStep('');
    await wait(BEAT_DELAY);
    if (!alive()) return;

    for (const [line, kind] of [
      ["ok, confession: i'm not an AI. i'm a rubber duck.", 'answer'],
      ['developers explain their bugs to me, and the answer usually shows up while they talk. so say your question out loud. still stuck?', 'answer'],
      [allowed ? ALLOWED_LESSON : LESSON, 'lesson']
    ]) {
      say(line, kind);
      await wait(BEAT_DELAY);
      if (!alive()) return;
    }
    setDone(true);
    unlock('duck');
  };

  // The offer, its buttons and Skip take each other's place: the second click of a double click is not an answer.
  const once = action => event => { if (event.detail < 2) action(); };

  const skip = () => {
    skipRef.current = true;
    stopLocatingRef.current?.({});
    // A slow lookup gets half a second more; then the sheet leaves out the network lines.
    const controller = abortRef.current;
    timersRef.current.add(window.setTimeout(() => controller?.abort(), SKIP_GRACE));
    [...waitersRef.current].forEach(finish => finish());
  };

  const searchYourself = () => window.open('https://www.google.com/search?q=' + encodeURIComponent(asked), '_blank', 'noopener');

  const onType = event => {
    const { value } = event.target;
    const { inputType } = event.nativeEvent;
    if (firstKeyRef.current === null && !/^insertFrom(Paste|Drop)$/.test(inputType)) firstKeyRef.current = performance.now() - openedAtRef.current;
    // Input methods and autocorrect also shorten the text; a delete says so or leaves the start of it.
    if (!/^(deleteCompositionText|insertReplacementText)$/.test(inputType) && (/^delete/.test(inputType) || question.startsWith(value))) deletedRef.current += Math.max(0, [...question].length - [...value].length);
    setQuestion(value);
  };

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
  const opener = lines.filter(line => line.kind === 'assistant');
  const chat = lines.filter(line => line.kind !== 'fact' && line.kind !== 'assistant');
  const face = chat.some(line => line.kind === 'answer') ? 'caught' : facts.length ? 'nosy' : 'helpful';
  const spoken = line => <p key={line.id} className={'ask-line ask-line-' + line.kind}>{line.text}</p>;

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
          <DuckPicture face={face} />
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
                onChange={onType}
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
                enterKeyHint="send"
                maxLength="200"
              />
              <span className="ask-typed" aria-hidden="true">{question}<span className="ask-caret" /></span>
            </div>
            <p className="ask-hint"><span>Press Enter to ask · Esc to close</span><button type="submit" className="ask-button" disabled={!question.trim()}>Ask</button></p>
          </form>
        ) : (
          <div className="ask-conversation" ref={logRef} role="log" aria-live="polite" tabIndex={-1}>
            {opener.map(spoken)}
            {facts.length > 0 && <section className="ask-sheet" aria-labelledby="ask-sheet-title">
              <h3 id="ask-sheet-title" className="ask-sheet-title">Visitor Properties</h3>
              {FACT_GROUPS.map(group => {
                const items = facts.filter(line => line.group === group);
                return items.length > 0 && <fieldset key={group} className="ask-sheet-group"><legend>{group}</legend>{items.map(line => <p key={line.id} className={'ask-line ask-line-fact' + (line.exact ? ' ask-line-exact' : '')}>{line.text}{line.remark && <span className="ask-remark"> — {line.remark}</span>}</p>)}</fieldset>;
              })}
            </section>}
            {chat.map(spoken)}
            {(step === 'analyzing' || step === 'locating') && <p className="ask-status">the duck is {step === 'locating' ? 'locating you' : 'analyzing'}…<span className="ask-loader" aria-hidden="true"><i /><i /><i /></span></p>}
            {step === 'offer' && <div className="ask-answers">
              <button type="button" className="ask-button" onClick={once(() => answerRef.current(true))}>Find me</button>
              <button type="button" className="ask-button" onClick={once(() => answerRef.current(false))}>No thanks</button>
            </div>}
            {step !== 'offer' && (done
              ? <button type="button" className="ask-button" onClick={once(searchYourself)}>Search it yourself <span aria-hidden="true">↗</span></button>
              : <button type="button" className="ask-button ask-skip" onClick={once(skip)}>Skip to the answer</button>)}
          </div>
        )}
        <button ref={closeRef} type="button" className="ask-button ask-close" onClick={closeAsk} aria-label="Close Ask the duck">Close</button>
      </div>
    </div>
  );
}
