import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider } from '../src/context/ModalContext';
import { DesktopWorkspaceProvider } from '../src/context/DesktopWorkspaceContext';
import { RetroOSProvider } from '../src/context/RetroOSContext';
import PortfolioContactForm from '../src/components/desktop/PortfolioContactForm';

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

  it('shows the service error and keeps the draft when Web3Forms says no', async () => {
    fetch.mockResolvedValueOnce({ ok: false, json: async () => ({ success: false, message: 'Rate limit reached' }) });
    await fill('Ana', 'ana@example.com', 'Hello Kurt');
    await submit();
    expect(status()).toBe('Rate limit reached');
    expect(field('message').value).toBe('Hello Kurt');
  });
});
