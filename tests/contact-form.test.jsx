import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider, useModal } from '../src/context/ModalContext';
import { DesktopWorkspaceProvider } from '../src/context/DesktopWorkspaceContext';
import { RetroOSProvider } from '../src/context/RetroOSContext';
import PortfolioContactForm from '../src/components/desktop/PortfolioContactForm';
import Navbar from '../src/components/layout/Navbar';

function type(field, value) {
  const proto = field.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, 'value').set.call(field, value);
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('Contact form (Web3Forms)', () => {
  let host, root;
  beforeEach(async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('fetch', vi.fn());
    vi.stubGlobal('matchMedia', query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
    await act(async () => root.render(<MemoryRouter initialEntries={['/#contact']}><ThemeProvider><ModalProvider><DesktopWorkspaceProvider><RetroOSProvider><PortfolioContactForm /></RetroOSProvider></DesktopWorkspaceProvider></ModalProvider></ThemeProvider></MemoryRouter>));
  });
  afterEach(async () => {
    await act(async () => root.unmount()); host.remove();
    vi.unstubAllGlobals(); vi.restoreAllMocks(); sessionStorage.clear();
  });

  const field = name => host.querySelector(`[name="${name}"]`);
  const fill = async (name, email, message) => act(async () => { type(field('name'), name); type(field('email'), email); type(field('message'), message); });
  const submit = async () => act(async () => host.querySelector('form').requestSubmit());
  const status = () => host.querySelector('[role="status"]')?.textContent;

  it('asks for a name and message when they are only spaces, without sending', async () => {
    await fill('   ', 'visitor@example.com', '   ');
    await submit();
    expect(status()).toBe('Please enter your name and a message.');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('refuses a filled honeypot without sending', async () => {
    await fill('Ana', 'ana@example.com', 'Hello');
    field('botcheck').checked = true;
    await submit();
    expect(status()).toBe('Message could not be sent.');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('posts trimmed fields to Web3Forms, confirms, and clears the draft', async () => {
    fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
    await fill('  Ana  ', 'ana@example.com', '  Hello Kurt  ');
    await submit();
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('https://api.web3forms.com/submit');
    expect(options.method).toBe('POST');
    expect(options.body.get('name')).toBe('Ana');
    expect(options.body.get('message')).toBe('Hello Kurt');
    expect(options.body.get('subject')).toBe('New Portfolio Message from Ana');
    expect(status()).toBe('Message sent. Thanks for reaching out.');
    expect(field('name').value).toBe('');
    expect(field('message').value).toBe('');
  });

  it('shows an error and keeps the draft when the network fails', async () => {
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await submit();
    expect(host.querySelector('.retro-mail-status.is-error')).toBeTruthy();
    expect(status()).toBeTruthy();
    expect(field('name').value).toBe('Ana');
    expect(field('message').value).toBe('Hello Kurt');
    expect(host.querySelector('button[type="submit"]').disabled).toBe(false);
  });

  it('says what to do instead of the browser\'s own words when the network fails', async () => {
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await submit();
    expect(status()).toBe('Your message could not be sent. Please try again or email kurtfarinas2022@gmail.com directly.');
  });

  it('shows the service error and keeps the draft when Web3Forms says no', async () => {
    fetch.mockResolvedValueOnce({ ok: false, json: async () => ({ success: false, message: 'Rate limit reached' }) });
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await submit();
    expect(status()).toBe('Rate limit reached');
    expect(field('message').value).toBe('Hello Kurt');
  });
});

// The Professional side's dialog uses the same sending code (card #597, part 5).
// The faked answers have the shapes in docs.web3forms.com (API reference).
describe('Contact form on the Professional side', () => {
  let host, root, modal;
  function Probe() { modal = useModal(); return null; }
  beforeEach(async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('fetch', vi.fn());
    vi.stubGlobal('matchMedia', query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.spyOn(window, 'open').mockReturnValue(null);
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
    await act(async () => root.render(<MemoryRouter initialEntries={['/professional']}><ThemeProvider><ModalProvider><DesktopWorkspaceProvider><RetroOSProvider><Navbar /><Probe /></RetroOSProvider></DesktopWorkspaceProvider></ModalProvider></ThemeProvider></MemoryRouter>));
    await act(async () => modal.openContactModal());
  });
  afterEach(async () => {
    await act(async () => root.unmount()); host.remove();
    vi.unstubAllGlobals(); vi.restoreAllMocks(); sessionStorage.clear();
  });

  const dialog = () => host.querySelector('.studio-contact-dialog');
  const field = name => dialog().querySelector(`[name="${name}"]`);
  const button = name => [...dialog().querySelectorAll('button')].find(item => item.textContent === name);
  const fill = async (name, email, message) => act(async () => { type(field('name'), name); type(field('email'), email); type(field('message'), message); });
  const send = async () => act(async () => button('Send message').click());
  const status = () => dialog().querySelector('[role="status"]').textContent;
  const error = name => dialog().querySelector('#' + (field(name).getAttribute('aria-describedby') || 'none'))?.textContent;

  it('sends one message on a double tap, says so, and clears the form', async () => {
    let answer;
    fetch.mockReturnValueOnce(new Promise(resolve => { answer = resolve; }));
    expect(status()).toBe(''); // there before it speaks, or a screen reader misses it
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await act(async () => { button('Send message').click(); button('Send message').click(); });
    await act(async () => button('Sending…').click());
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, { body }] = fetch.mock.calls[0];
    expect([url, body.get('name'), body.get('email'), body.get('message')]).toEqual(['https://api.web3forms.com/submit', 'Ana', 'ana@example.com', 'Hello Kurt']);
    await act(async () => answer({ ok: true, json: async () => ({ success: true, body: { data: {}, message: 'Email sent successfully!' } }) }));
    expect(status()).toBe('Message sent. Thanks for reaching out.');
    expect([field('name').value, field('email').value, field('message').value]).toEqual(['', '', '']);
    expect(dialog().open).toBe(true);
    expect(window.open).not.toHaveBeenCalled();
  });

  it('says what is wrong next to each field, and sends nothing', async () => {
    await fill('  ', 'ana@', '');
    await send();
    expect([error('name'), error('email'), error('message')]).toEqual(['Enter your name.', 'Enter your full email address, like name@example.com.', 'Write a message.']);
    expect(field('name').getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(field('name'));
    expect(fetch).not.toHaveBeenCalled();

    fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, body: { data: {}, message: 'Email sent successfully!' } }) });
    await fill('Ana', 'ana@example.com', 'Hello');
    await send();
    expect([error('name'), error('email'), error('message')]).toEqual([undefined, undefined, undefined]);
    expect(fetch).toHaveBeenCalledTimes(1);

    // The next try is wrong: the old "sent" may not stand beside its error.
    await send();
    expect([status(), error('name')]).toEqual(['', 'Enter your name.']);
  });

  it('ignores the second click of a double-click on Send that lands on a button that moved under it', async () => {
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    const second = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 2 });
    await act(async () => dialog().querySelector('a[href^="mailto:"]').dispatchEvent(second));
    expect(second.defaultPrevented).toBe(true);
    await act(async () => button('Open in Gmail').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 2 })));
    expect(window.open).not.toHaveBeenCalled();
  });

  it('keeps what was typed when the service says no, also after closing the form', async () => {
    fetch.mockResolvedValueOnce({ ok: false, json: async () => ({ success: false, body: { data: {}, message: 'Error Description' } }) });
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await send();
    expect(status()).toBe('Error Description');
    await act(async () => modal.closeContactModal());
    await act(async () => modal.openContactModal());
    expect(field('message').value).toBe('Hello Kurt');
  });

  it('still opens the message in Gmail, or a plain email', async () => {
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await act(async () => button('Open in Gmail').click());
    const url = new URL(window.open.mock.calls[0][0]);
    expect([url.host, url.searchParams.get('to'), url.searchParams.get('body')]).toEqual(['mail.google.com', 'kurtfarinas2022@gmail.com', 'Name: Ana\nEmail: ana@example.com\n\nHello Kurt']);
    expect(dialog().querySelector('a[href="mailto:kurtfarinas2022@gmail.com"]')).toBeTruthy();
    expect(fetch).not.toHaveBeenCalled();
  });

  // A mouse numbers the second click 2; a touch screen can number every tap 1.
  it.each([2, 1])('stays open when the second click of a double-click, numbered %i, lands outside it; a later one there closes it', async detail => {
    const outside = number => act(async () => dialog().dispatchEvent(new MouseEvent('click', { bubbles: true, detail: number })));
    await outside(detail);
    expect(dialog().open).toBe(true);
    const later = performance.now() + 700;
    vi.spyOn(performance, 'now').mockReturnValue(later);
    await outside(1);
    expect(dialog().open).toBe(false);
  });

  it('ignores a second tap numbered 1 on a button that moved under it after Send', async () => {
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    fetch.mockReturnValueOnce(new Promise(() => {}));
    const later = performance.now() + 700; // the form has been open for a while
    vi.spyOn(performance, 'now').mockReturnValue(later);
    await send();
    const second = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 });
    await act(async () => dialog().querySelector('a[href^="mailto:"]').dispatchEvent(second));
    expect(second.defaultPrevented).toBe(true);
  });
});
