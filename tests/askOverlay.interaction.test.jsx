import { readFileSync } from 'node:fs';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AskOverlay, { AskProvider, useAsk } from '../src/components/common/AskOverlay';
import { ACHIEVEMENTS, RetroOSContext } from '../src/context/RetroOSContext';
import { loadPlaces } from '../src/utils/visitorFacts';

vi.mock('../src/utils/visitorFacts', async original => ({ ...await original(), loadPlaces: vi.fn() }));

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
    loadPlaces.mockReset().mockResolvedValue([['Alpha', 14, 121], ['Beta', 14.1, 121]]);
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
  const finish = async ms => act(async () => vi.advanceTimersByTimeAsync(ms));
  // Clicks the offer once it shows; it never answers itself.
  const answerOffer = async name => act(async () => button(new RegExp('^' + name + '$')).click());
  const spokenLines = () => [...host.querySelectorAll('.ask-line:not(.ask-line-fact)')].map(line => line.textContent);
  const OFFER = 'i can narrow that down. want me to find you exactly?';
  const LESSON = 'none of that needed your permission, and every site can read it. a VPN hides your IP address; privacy-focused browsers trim the rest.';
  const ALLOWED_LESSON = 'only the exact spot needed your yes. every site can read the rest: a VPN hides your IP address; privacy-focused browsers trim the rest.';
  const expectFinished = () => {
    const text = host.querySelector('[role="dialog"]').textContent;
    expect(text).toContain('203.0.113.7');
    expect(text).toContain('Quezon City, Metro Manila, Philippines');
    expect(text).toContain('Example Fiber');
    expect(spokenLines()).toEqual([
      'Sure! Great question. To answer that, I just need to check a few things about you…',
      OFFER,
      'suit yourself. i already know plenty.',
      "ok, confession: i'm not an AI. i'm a rubber duck.",
      'developers explain their bugs to me, and the answer usually shows up while they talk. so say your question out loud. still stuck?',
      LESSON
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

  it('fills the Visitor Properties sheet and reaches the punchline after the offer', async () => {
    await openWithButton();
    await ask('what is a closure & why?');
    expect(host.querySelector('.ask-bubble').textContent).toContain('what is a closure & why?');
    await finish(11000);
    await answerOffer('No thanks');
    await finish(4500);
    expectFinished();
    const sheet = host.querySelector('[aria-labelledby="ask-sheet-title"]');
    expect(host.querySelector('#ask-sheet-title').textContent).toBe('Visitor Properties');
    const legends = [...sheet.querySelectorAll('legend')].map(legend => legend.textContent);
    expect(legends).toEqual(['System', 'Network', 'Location', 'This visit']);
    expect(unlock).toHaveBeenCalledWith('duck');
  });

  it('still reaches the offer within 11 seconds when the lookup never answers', async () => {
    fetch.mockImplementationOnce((url, { signal }) => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new Error('aborted')))));
    await openWithButton();
    await ask('slow network');
    await finish(11000);
    await answerOffer('No thanks');
    await finish(4500);
    expect(searchButton()).toBeTruthy();
    expect(host.textContent).not.toContain('your IP address is');
  });

  it('still reaches the offer within 11 seconds with a slow lookup and all 17 facts, ends 4.5 seconds after it, and sends nothing else', async () => {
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
    await finish(10999);
    await answerOffer('No thanks');
    await finish(4499);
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
      if (button(/^No thanks$/)) await answerOffer('No thanks');
      await finish(100);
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
    await finish(11000);
    await answerOffer('No thanks');
    await finish(30000);
    expect(openSpy).not.toHaveBeenCalled();
    await act(async () => searchButton().click());
    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy).toHaveBeenCalledWith('https://www.google.com/search?q=what%20is%20a%20closure%20%26%20why%3F', '_blank', 'noopener');
  });

  it('Skip to the answer shows everything at once, but the offer waits', async () => {
    await openWithButton();
    await ask('skip me');
    await finish(10);
    await act(async () => button(/^Skip to the answer$/).click());
    await finish(60000);
    expect(spokenLines().at(-1)).toBe(OFFER);
    expect(button(/^Skip to the answer$/)).toBeFalsy();
    await answerOffer('No thanks');
    await finish(10);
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
    await finish(510);
    await answerOffer('No thanks');
    await finish(10);
    expect(duckFace()).toBe('caught');
    expect(searchButton()).toBeTruthy();
    expect(host.textContent.includes('your IP address is 203.0.113.7')).toBe(shown);
  });

  it('shows everything at once with reduced motion, but the offer waits', async () => {
    reduced = true;
    const getCurrentPosition = vi.fn();
    vi.stubGlobal('navigator', { ...fullPhone, geolocation: { getCurrentPosition } });
    await openWithButton();
    await ask('calm please');
    await finish(60000);
    expect(spokenLines().at(-1)).toBe(OFFER);
    expect(getCurrentPosition).not.toHaveBeenCalled();
    await answerOffer('No thanks');
    await finish(10);
    expectFinished();
  });

  describe('find you exactly', () => {
    // A made-up spot; code answers like the browser: no code is a yes.
    const spot = { coords: { latitude: 14.01, longitude: 121, accuracy: 20 } };
    let getCurrentPosition;
    let locationLines;
    const reachOffer = async () => {
      vi.stubGlobal('navigator', { ...fullPhone, geolocation: { getCurrentPosition } });
      await openWithButton();
      await ask('where am i?');
      await finish(11000);
    };

    beforeEach(() => {
      getCurrentPosition = vi.fn();
      locationLines = () => [...[...host.querySelectorAll('.ask-sheet-group')].find(group => group.querySelector('legend').textContent === 'Location').querySelectorAll('.ask-line')].map(line => line.textContent);
    });

    it('asks the browser only after Find me, and adds the place and the distance to Location', async () => {
      await reachOffer();
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(loadPlaces).not.toHaveBeenCalled();
      await answerOffer('Find me');
      expect(getCurrentPosition).toHaveBeenCalledTimes(1);
      expect(loadPlaces).toHaveBeenCalledTimes(1);
      expect(host.querySelector('.ask-status').textContent).toBe('the duck is locating you…');
      expect(duckFace()).toBe('nosy');
      await act(async () => getCurrentPosition.mock.calls[0][0](spot));
      await finish(4499);
      // The lookup's spot is 14.676, 121.0437: 0.666 degrees north is 74.1 km, and a little east.
      expect(locationLines()).toEqual([
        'IP lookups place that address around Quezon City, Metro Manila, Philippines (a guess, not your door) — not close enough.',
        'found you: near Alpha, give or take 20 m — got you.',
        'that is 74 km from where your IP address put you — your IP address was only a guess.'
      ]);
      expect(spokenLines().slice(1, 3)).toEqual([OFFER, "ok, confession: i'm not an AI. i'm a rubber duck."]);
      expect(spokenLines().at(-1)).toBe(ALLOWED_LESSON);
      expect(searchButton()).toBeTruthy();
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(fetch.mock.calls)).not.toMatch(/14\.01|121/);
      expect(host.textContent).not.toMatch(/14\.01|121/);
    });

    it.each([[1, 'fair. your browser said no.'], [3, 'your device would not say. lucky you.']])('goes on after refusal code %i', async (code, line) => {
      await reachOffer();
      await answerOffer('Find me');
      await act(async () => getCurrentPosition.mock.calls[0][1]({ code }));
      await finish(4499);
      expect(spokenLines()[2]).toBe(line);
      expect(locationLines()).toHaveLength(1);
      expect(spokenLines().at(-1)).toBe(LESSON);
      expect(searchButton()).toBeTruthy();
    });

    it('takes No thanks for an answer', async () => {
      await reachOffer();
      await answerOffer('No thanks');
      await finish(4499);
      expectFinished();
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(loadPlaces).not.toHaveBeenCalled();
    });

    it('Skip while locating moves on and ignores a late spot', async () => {
      await reachOffer();
      await answerOffer('Find me');
      await finish(60000);
      expect(spokenLines().at(-1)).toBe(OFFER);
      await answerOffer('Skip to the answer');
      await finish(10);
      await act(async () => getCurrentPosition.mock.calls[0][0](spot));
      await finish(5000);
      expect(locationLines()).toHaveLength(1);
      expect(spokenLines().at(-1)).toBe(LESSON);
      expect(searchButton()).toBeTruthy();
    });

    it('adds nothing when the dialog closed while the browser was asking', async () => {
      await reachOffer();
      await answerOffer('Find me');
      await answerOffer('Close');
      await openWithButton();
      await act(async () => getCurrentPosition.mock.calls[0][0](spot));
      await finish(20000);
      expect(host.querySelector('#ask-input')).toBeTruthy();
      expect(host.querySelector('.ask-line')).toBeNull();
      expect(unlock).not.toHaveBeenCalled();
    });

    it('adds nothing to the next question when the spot of the last one comes late', async () => {
      await reachOffer();
      await answerOffer('Find me');
      await answerOffer('Close');
      await openWithButton();
      await ask('and now?');
      await finish(11000);
      await act(async () => getCurrentPosition.mock.calls[0][0](spot));
      await finish(5000);
      expect(locationLines()).toHaveLength(1);
      expect(spokenLines().at(-1)).toBe(OFFER);
    });

    it('a second press on Skip, before the offer is drawn, does not answer it', async () => {
      let answerLookup;
      fetch.mockImplementationOnce(() => new Promise(resolve => { answerLookup = () => resolve({ ok: true, json: async () => lookup }); }));
      vi.stubGlobal('navigator', { ...fullPhone, geolocation: { getCurrentPosition } });
      await openWithButton();
      await ask('where am i?');
      await finish(1000);
      await answerOffer('Skip to the answer');
      await act(async () => {
        answerLookup();
        for (let i = 0; i < 300; i += 1) await Promise.resolve();
        button(/^Skip to the answer$/).click();
      });
      await finish(5000);
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(spokenLines().at(-1)).toBe(OFFER);
      expect(button(/^Find me$/)).toBeTruthy();
    });

    it('a double click on Skip or Find me does not press the button that takes its place', async () => {
      const press = async (name, detail) => act(async () => button(name).dispatchEvent(new MouseEvent('click', { bubbles: true, detail })));
      vi.stubGlobal('navigator', { ...fullPhone, geolocation: { getCurrentPosition } });
      await openWithButton();
      await ask('where am i?');
      await finish(1000);
      await press(/^Skip to the answer$/, 1);
      await finish(10);
      await press(/^Find me$/, 2);
      expect(getCurrentPosition).not.toHaveBeenCalled();
      await press(/^Find me$/, 1);
      await press(/^Skip to the answer$/, 2);
      expect(host.querySelector('.ask-status')).toBeTruthy();
    });

    it('keeps the keyboard inside the dialog when a pressed button goes away', async () => {
      await reachOffer();
      const dialog = host.querySelector('[role="dialog"]');
      expect(document.activeElement).toBe(button(/^Close$/));
      button(/^Find me$/).focus();
      await answerOffer('Find me');
      expect(dialog.contains(document.activeElement)).toBe(true);
      expect(document.activeElement).not.toBe(button(/^Close$/));
      // Nothing before the log can take the focus, so the browser would leave the dialog here.
      await act(async () => document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true })));
      expect(document.activeElement).toBe(button(/^Close$/));
    });
  });

  it('skips the IP lines when the lookup fails', async () => {
    fetch.mockRejectedValueOnce(new Error('offline'));
    await openWithButton();
    await ask('hello');
    await finish(11000);
    await answerOffer('No thanks');
    await finish(4500);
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
