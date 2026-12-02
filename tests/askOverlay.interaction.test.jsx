import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AskOverlay, { AskProvider, describeBrowser, describeLookup, useAsk } from '../src/components/common/AskOverlay';
import { ACHIEVEMENTS, RetroOSContext } from '../src/context/RetroOSContext';

const lookup = { success: true, ip: '203.0.113.7', city: 'Quezon City', region: 'Metro Manila', country: 'Philippines', latitude: 14.676, longitude: 121.0437, connection: { isp: 'Example Fiber' } };

function OpenAsk() {
  const { openAsk } = useAsk();
  return <button type="button" onClick={openAsk}>Open ask</button>;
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
  const searchButton = () => button(/^Search it yourself/);
  const expectFinished = () => {
    const text = host.querySelector('[role="dialog"]').textContent;
    expect(text).toContain('203.0.113.7');
    expect(text).toContain('Quezon City, Metro Manila, Philippines');
    expect(text).toContain('Example Fiber');
    expect(text).toContain('none of this needed your permission');
    expect(text).toMatch(/rubber duck/i);
    expect(text).toMatch(/out loud/i);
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
    expect(legends).toEqual(['System', 'Network', 'Location', 'Came from']);
    expect(unlock).toHaveBeenCalledWith('duck');
  });

  it('still finishes within 15 seconds when the lookup never answers', async () => {
    fetch.mockImplementationOnce((url, { signal }) => new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new Error('aborted')))));
    await openWithButton();
    await ask('slow network');
    await act(async () => vi.advanceTimersByTimeAsync(15000));
    expect(searchButton()).toBeTruthy();
    expect(host.textContent).not.toContain('IP address');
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
    expect(text).not.toContain('IP address');
    expect(text).toContain('none of this needed your permission');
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

  it('describes failed lookups and missing browser details honestly', () => {
    expect(describeLookup({ success: false })).toEqual([]);
    const lines = describeBrowser({ userAgent: 'Mozilla/5.0 (Windows NT 10.0) Chrome/130.0', hardwareConcurrency: 8, language: 'en-PH' }, '');
    expect(lines).toContain('you are on Windows');
    expect(lines).toContain('your device has 8 CPU cores');
    expect(lines).toContain('you browse with Chrome, in en-PH');
    expect(lines.some(line => line.includes('memory'))).toBe(false);
    expect(lines.at(-1)).toBe('no referrer, so you came here directly');
  });
});
