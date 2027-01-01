import { readFileSync } from 'node:fs';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AskOverlay, { AskProvider, useAsk } from '../src/components/common/AskOverlay';
import { ACHIEVEMENTS, RetroOSContext } from '../src/context/RetroOSContext';

const lookup = { success: true, ip: '203.0.113.7', city: 'Quezon City', region: 'Metro Manila', country: 'Philippines', latitude: 14.676, longitude: 121.0437, connection: { isp: 'Example Fiber' } };

function OpenAsk() {
  const { openAsk } = useAsk();
  return <button type="button" onClick={openAsk}>Open ask</button>;
}

// A Chrome phone that gives away everything a page can read.
const fullPhone = {
  userAgent: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',
  language: 'en-PH', maxTouchPoints: 5, hardwareConcurrency: 8, deviceMemory: 8, connection: { type: 'wifi', downlink: 10 },
  userAgentData: { brands: [{ brand: 'Google Chrome' }], getHighEntropyValues: async () => ({ platformVersion: '14.0.0', model: 'SM-S918B' }) },
  getBattery: async () => ({ level: 0.43, charging: false })
};

// The three faces as Kurt picked them: a name, then 24 rows of one letter per pixel colour.
const grids = readFileSync('tests/fixtures/duck24-grids.txt', 'utf8').replace(/\r/g, '');
const pickedFace = face => grids.split('\n' + face + '\n')[1].split('\n').slice(0, 24);

// Turns the drawn paths back into rows of pixels.
function drawnPixels(svg) {
  const rows = Array.from({ length: 24 }, () => Array(24).fill('.'));
  svg.querySelectorAll('path').forEach(path => {
    const colour = path.getAttribute('fill').match(/^var\(--pix-(\w)\)$/)[1];
    for (const [, x, y, width] of path.getAttribute('d').matchAll(/M(\d+) (\d+)h(\d+)v1h-\d+z/g)) rows[y].fill(colour, +x, +x + +width);
  });
  return rows.map(row => row.join(''));
}

function typeQuestion(input, value) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Ask the Duck', () => {
  let host;
  let root;
  let openSpy;
  let unlock;
  let reduced;

  const render = async () => act(async () => root.render(
    <RetroOSContext.Provider value={{ bootOpen: false, unlock }}>
      <AskProvider><OpenAsk /><AskOverlay /></AskProvider>
    </RetroOSContext.Provider>
  ));

  beforeEach(async () => {
    vi.useFakeTimers();
    reduced = false;
    unlock = vi.fn();
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('requestAnimationFrame', callback => setTimeout(callback, 0));
    vi.stubGlobal('cancelAnimationFrame', clearTimeout);
    vi.stubGlobal('matchMedia', query => ({ matches: reduced && query.includes('reduced-motion'), media: query, addEventListener() {}, removeEventListener() {} }));
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => lookup })));
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{ width: 100, height: 44 }]);
    host = document.createElement('div');
    document.body.append(host);
    root = createRoot(host);
    await render();
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const openWithButton = async () => {
    const opener = host.querySelector('button');
    opener.focus();
    await act(async () => opener.click());
    await act(async () => vi.advanceTimersByTime(10));
    return opener;
  };

  const ask = async text => {
    const input = host.querySelector('#ask-input');
    await act(async () => typeQuestion(input, text));
    await act(async () => input.form.requestSubmit());
  };
  const button = name => [...host.querySelectorAll('button')].find(element => name.test(element.textContent.trim()));
  const duckFace = () => host.querySelector('.ask-duck').dataset.face;
  const searchButton = () => button(/^Search it yourself/);
  const expectFinished = () => {
    const text = host.querySelector('[role="dialog"]').textContent;
    expect(text).toContain('203.0.113.7');
    expect(text).toContain('Quezon City, Metro Manila, Philippines');
    expect(text).toContain('Example Fiber');
    expect([...host.querySelectorAll('.ask-line:not(.ask-line-fact)')].map(line => line.textContent)).toEqual([
      'Sure! Great question. To answer that, I just need to check a few things about you…',
      "ok, confession: i'm not an AI. i'm a rubber duck.",
      'developers explain their bugs to me, and the answer usually shows up while they talk. so say your question out loud. still stuck?',
      'none of that needed your permission, and every site can read it. a VPN hides your IP address; privacy-focused browsers trim the rest.'
    ]);
    expect(duckFace()).toBe('caught');
    expect(searchButton()).toBeTruthy();
  };

  it('opens with Alt+K but leaves Ctrl+K alone, fronted by the duck', async () => {
    await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', ctrlKey: true })));
    expect(host.querySelector('[role="dialog"]')).toBeNull();
    await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: '˚', code: 'KeyK', altKey: true })));
    const dialog = host.querySelector('[role="dialog"]');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-label')).toBe('Ask the duck');
    expect(dialog.querySelector('[role="img"]').getAttribute('aria-label')).toMatch(/rubber duck/i);
  });

  it('looks the visitor up once, only after they ask', async () => {
    await openWithButton();
    expect(fetch).not.toHaveBeenCalled();
    await ask('what is a closure & why?');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith('https://ipwho.is/', expect.objectContaining({ signal: expect.any(AbortSignal) }));
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('fills the Visitor Properties sheet and reaches the punchline within 15 seconds', async () => {
    await openWithButton();
    await ask('what is a closure & why?');
    expect(host.querySelector('.ask-bubble').textContent).toContain('what is a closure & why?');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expectFinished();
    const sheet = host.querySelector('[aria-labelledby="ask-sheet-title"]');
    expect(host.querySelector('#ask-sheet-title').textContent).toBe('Visitor Properties');
    const legends = [...sheet.querySelectorAll('legend')].map(legend => legend.textContent);
    expect(legends).toEqual(['System', 'Network', 'Location', 'This visit']);
    expect(unlock).toHaveBeenCalledWith('duck');
  });

  it('still finishes within 15 seconds when the lookup never answers', async () => {
    fetch.mockImplementationOnce((url, { signal }) => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new Error('aborted')))));
    await openWithButton();
    await ask('slow network');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expect(searchButton()).toBeTruthy();
    expect(host.textContent).not.toContain('your IP address is');
  });

  it('still finishes within 15 seconds with a slow lookup and all 17 facts, and sends nothing else', async () => {
    const sendBeacon = vi.fn();
    const xhr = vi.spyOn(XMLHttpRequest.prototype, 'open');
    vi.stubGlobal('navigator', { ...fullPhone, sendBeacon });
    vi.stubGlobal('screen', { width: 393, height: 852 });
    HTMLCanvasElement.prototype.getContext.mockReturnValue({ getParameter: () => 'Mali-G78', getExtension: () => null });
    const browserOffset = -new Date().getTimezoneOffset() * 60;
    const slow = { ...lookup, timezone: { offset: browserOffset + 3600 } };
    fetch.mockImplementationOnce(() => new Promise(resolve => setTimeout(() => resolve({ ok: true, json: async () => slow }), 2499)));
    await openWithButton();
    await ask('what is a closure?');
    await act(async () => vi.advanceTimersByTimeAsync(14999));
    expectFinished();
    const sheet = [...host.querySelectorAll('.ask-sheet .ask-line')].map(line => line.textContent);
    expect(sheet.map(line => line.replace(/it is .+ for you/, 'it is TIME for you').replace(/timezone is \S+,/, 'timezone is ZONE,'))).toEqual([
      'you are on Android 14 — noted.',
      'your device calls itself SM-S918B — fancy.',
      'your browser says your processor runs 8 threads at once — plenty for one question.',
      'your browser rounds your memory to 8 GB — and that is only what the browser admits.',
      'your graphics chip is Mali-G78 — games or spreadsheets?',
      'your screen is 393 × 852 — so this is what you see me on.',
      'your battery is at 43% and not charging — i will be quick.',
      'you browse with Chrome, in en-PH — good taste.',
      'your timezone is ZONE, so it is TIME for you — right on time.',
      'your IP address is 203.0.113.7 — every site gets one.',
      'your internet comes from Example Fiber — say hi to them for me.',
      'your clock and your IP address are in different time zones: a VPN, or are you travelling? — i see you.',
      'your connection is on Wi-Fi, at least 10 Mbps (browsers stop counting at 10) — i can work with that.',
      'IP lookups place that address around Quezon City, Metro Manila, Philippines (a guess, not your door) — not close enough.',
      'no referrer: you typed the address, used a bookmark, or tapped a link in an app or email — thanks for coming.',
      'you have been on this site for 3 seconds — i noticed.',
      'you started typing right away — take your time. i was watching.'
    ]);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0]).toBe('https://ipwho.is/');
    expect(sendBeacon).not.toHaveBeenCalled();
    expect(xhr).not.toHaveBeenCalled();
  });

  it('plays the assistant first, then goes nosy, then is caught', async () => {
    await openWithButton();
    expect(duckFace()).toBe('helpful');
    expect(drawnPixels(host.querySelector('.ask-duck'))).toEqual(pickedFace('helpful'));
    await ask('what is a closure?');
    expect([...host.querySelectorAll('.ask-line')].map(line => line.textContent)).toEqual(['Sure! Great question. To answer that, I just need to check a few things about you…']);
    await act(async () => vi.advanceTimersByTimeAsync(890));
    expect(duckFace()).toBe('helpful');
    expect(host.querySelector('.ask-sheet')).toBeNull();
    await act(async () => vi.advanceTimersByTimeAsync(20));
    expect(duckFace()).toBe('nosy');
    expect(host.querySelector('.ask-duck').getAttribute('aria-label')).toBe('A rubber duck, reading your details');
    expect(drawnPixels(host.querySelector('.ask-duck'))).toEqual(pickedFace('nosy'));
    expect(host.querySelectorAll('.ask-sheet .ask-line')).toHaveLength(1);
    for (let waited = 0; !host.textContent.includes('confession') && waited < 15000; waited += 100) {
      expect(duckFace()).toBe('nosy');
      await act(async () => vi.advanceTimersByTimeAsync(100));
    }
    expect(duckFace()).toBe('caught');
    expect(host.querySelector('.ask-duck').getAttribute('aria-label')).toBe('A rubber duck, caught out');
    expect(drawnPixels(host.querySelector('.ask-duck'))).toEqual(pickedFace('caught'));
    expect(searchButton()).toBeFalsy();
  });

  it('does not praise a browser it cannot name', async () => {
    vi.stubGlobal('navigator', { ...fullPhone, userAgentData: { brands: [{ brand: 'Chromium' }] } });
    await openWithButton();
    await ask('hello');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    const sheet = [...host.querySelectorAll('.ask-sheet .ask-line')].map(line => line.textContent);
    expect(sheet).toContain('you browse in en-PH');
  });

  it('reads nothing extra until the visitor asks', async () => {
    const getBattery = vi.fn(fullPhone.getBattery);
    vi.stubGlobal('navigator', { ...fullPhone, getBattery });
    await openWithButton();
    await act(async () => typeQuestion(host.querySelector('#ask-input'), 'hello'));
    expect(getBattery).not.toHaveBeenCalled();
    expect(HTMLCanvasElement.prototype.getContext).not.toHaveBeenCalled();
    await ask('hello');
    expect(getBattery).toHaveBeenCalledTimes(1);
  });

  it('mentions the wait before typing and the deleted letters, and forgets them on close', async () => {
    await openWithButton();
    await act(async () => vi.advanceTimersByTimeAsync(6000));
    const type = async value => act(async () => typeQuestion(host.querySelector('#ask-input'), value));
    for (const value of ['h', 'he', 'hel', 'help', 'hel', 'hell', 'hello']) await type(value);
    await ask('hello you');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expect(host.querySelector('.ask-sheet').textContent).toContain('you waited 6 seconds before typing, and deleted 1 letter on the way');
    await act(async () => button(/^Close$/).click());
    await openWithButton();
    await ask('again');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    const second = host.querySelector('.ask-sheet').textContent;
    expect(second).toContain('you started typing right away');
    expect(second).not.toContain('deleted');
  });

  it.each([
    ['Japanese and Chinese input', [['s', 'insertCompositionText'], ['sh', 'insertCompositionText'], ['し', 'insertCompositionText'], ['しnihao', 'insertCompositionText'], ['し你好', 'insertCompositionText']], ''],
    ['Safari swapping its draft', [['nihao', 'insertCompositionText'], ['', 'deleteCompositionText'], ['你好', 'insertFromComposition']], ''],
    ['an autocorrect to a shorter word', [['helllo', 'insertText'], ['hello', 'insertReplacementText']], ''],
    ['an autocorrect that trims the end', [['my helloo', 'insertText'], ['my hello', 'insertReplacementText']], ''],
    ['Backspace in an Android draft', [['helo', 'insertCompositionText'], ['hel', 'insertCompositionText'], ['hello', 'insertCompositionText']], ', and deleted 1 letter on the way'],
    ['Backspace in the middle', [['hxi', 'insertText'], ['hi', 'deleteContentBackward']], ', and deleted 1 letter on the way']
  ])('counts only real deletes: %s', async (_, steps, ending) => {
    await openWithButton();
    const input = host.querySelector('#ask-input');
    for (const [value, inputType] of steps) {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value);
      await act(async () => input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType })));
    }
    await act(async () => input.form.requestSubmit());
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expect([...host.querySelectorAll('.ask-sheet .ask-line')].at(-1).textContent).toBe('you started typing right away' + ending + ' — take your time. i was watching.');
  });

  it('does not call a pasted question typing', async () => {
    await openWithButton();
    const input = host.querySelector('#ask-input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'pasted');
    await act(async () => input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertFromPaste' })));
    await act(async () => input.form.requestSubmit());
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expect(host.querySelector('.ask-sheet').textContent).not.toContain('typing');
  });

  it('opens Google only when the visitor clicks Search it yourself', async () => {
    await openWithButton();
    await ask('what is a closure & why?');
    await act(async () => vi.advanceTimersByTimeAsync(30000));
    expect(openSpy).not.toHaveBeenCalled();
    await act(async () => searchButton().click());
    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy).toHaveBeenCalledWith('https://www.google.com/search?q=what%20is%20a%20closure%20%26%20why%3F', '_blank', 'noopener');
  });

  it('Skip to the answer shows everything at once', async () => {
    await openWithButton();
    await ask('skip me');
    await act(async () => vi.advanceTimersByTimeAsync(10));
    await act(async () => button(/^Skip to the answer$/).click());
    await act(async () => vi.advanceTimersByTimeAsync(10));
    expectFinished();
    expect(button(/^Skip to the answer$/)).toBeFalsy();
  });

  it.each([[300, true], [2400, false]])('Skip during the opener gives a %i ms lookup half a second', async (answersAt, shown) => {
    fetch.mockImplementationOnce((url, { signal }) => new Promise((resolve, reject) => {
      setTimeout(() => resolve({ ok: true, json: async () => lookup }), answersAt);
      signal.addEventListener('abort', () => reject(new Error('aborted')));
    }));
    await openWithButton();
    await ask('hurry');
    await act(async () => vi.advanceTimersByTimeAsync(100));
    await act(async () => button(/^Skip to the answer$/).click());
    await act(async () => vi.advanceTimersByTimeAsync(510));
    expect(duckFace()).toBe('caught');
    expect(searchButton()).toBeTruthy();
    expect(host.textContent.includes('your IP address is 203.0.113.7')).toBe(shown);
  });

  it('shows everything at once with reduced motion', async () => {
    reduced = true;
    await openWithButton();
    await ask('calm please');
    await act(async () => vi.advanceTimersByTimeAsync(10));
    expectFinished();
  });

  it('skips the IP lines when the lookup fails', async () => {
    fetch.mockRejectedValueOnce(new Error('offline'));
    await openWithButton();
    await ask('hello');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    const text = host.querySelector('[role="dialog"]').textContent;
    expect(text).not.toContain('your IP address is');
    expect(text).toContain('none of that needed your permission');
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('closes on Escape, cancels the sequence, and restores focus', async () => {
    const opener = await openWithButton();
    await ask('cancel me');
    await act(async () => host.querySelector('[role="dialog"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
    expect(host.querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(opener);
    await act(async () => vi.advanceTimersByTimeAsync(20000));
    expect(openSpy).not.toHaveBeenCalled();
    expect(unlock).not.toHaveBeenCalled();
  });

  it('closes on a backdrop click', async () => {
    await openWithButton();
    await act(async () => host.querySelector('.ask-overlay').click());
    expect(host.querySelector('[role="dialog"]')).toBeNull();
  });

  it('lists Rubber-ducked as the seventh achievement', () => {
    expect(ACHIEVEMENTS).toHaveLength(7);
    expect(ACHIEVEMENTS.find(item => item.id === 'duck').label).toBe('Rubber-ducked');
  });
});
