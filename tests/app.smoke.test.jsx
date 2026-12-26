import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, useLocation, useNavigationType } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App, { AppContent } from '../src/App.jsx';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider } from '../src/context/ModalContext';

describe('App Smoke Test', () => {
  it('loads and defines the root App component without errors', () => {
    expect(App).toBeDefined();
    expect(typeof App).toBe('function');
  });
});

function LocationProbe() {
  const location = useLocation();
  const type = useNavigationType();
  return <><output data-testid="location">{location.pathname + location.hash}</output><output data-testid="nav-type">{type}</output></>;
}

// Full app (Professional and Creative sides) on a phone-sized or desk-sized screen.
describe('Professional and Creative sides', () => {
  let host, root, oldMedia, oldWidth, oldShow, oldClose;
  const setScreen = (width, fine) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
    window.matchMedia = query => ({ matches: fine && /pointer: fine|min-width/.test(query), media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  };
  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('CSS', { escape: value => value });
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    oldMedia = window.matchMedia; oldWidth = window.innerWidth;
    setScreen(375, false);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    oldShow = HTMLDialogElement.prototype.showModal; oldClose = HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    localStorage.setItem('kurt-os-sound', 'off');
    host = document.createElement('div'); document.body.append(host); root = createRoot(host); sessionStorage.clear();
  });
  afterEach(async () => {
    await act(async () => root.unmount()); host.remove();
    window.matchMedia = oldMedia; Object.defineProperty(window, 'innerWidth', { configurable: true, value: oldWidth });
    HTMLDialogElement.prototype.showModal = oldShow; HTMLDialogElement.prototype.close = oldClose;
    delete document.documentElement.dataset.mode;
    vi.restoreAllMocks(); vi.unstubAllGlobals(); sessionStorage.clear(); localStorage.clear();
  });
  // Classic pages and desktop apps load lazily; give their chunks time to resolve.
  const settle = async () => {
    for (let i = 0; i < 5; i += 1) await act(async () => {
      await Promise.all([import('../src/pages/ClassicPortfolio'), import('../src/components/desktop/RetroExtraApps')]);
      await new Promise(resolve => setTimeout(resolve, 0));
    });
  };
  const mount = async path => {
    await act(async () => root.render(<MemoryRouter initialEntries={[path]}><ThemeProvider><ModalProvider><AppContent /><LocationProbe /></ModalProvider></ThemeProvider></MemoryRouter>));
    await settle();
  };
  const buttons = (scope = host) => [...scope.querySelectorAll('button')];
  const named = (name, scope) => buttons(scope).find(button => name.test(button.getAttribute('aria-label') || button.textContent.trim()));
  const press = async (name, scope) => { const button = named(name, scope); expect(button, String(name)).toBeTruthy(); await act(async () => button.click()); await settle(); };
  const boot = () => host.querySelector('.retro-boot');
  const location = () => host.querySelector('[data-testid="location"]').textContent;
  const openStart = () => press(/^Open application list$/);

  it.each(['/professional', '/classic'])('%s opens the professional side without a boot', async path => {
    await mount(path);
    expect(document.documentElement.dataset.mode).toBe('classic');
    expect(location()).toBe('/');
    expect(boot()?.open ?? false).toBe(false);
    // A reload lands on "/", so the session must remember Professional.
    expect(sessionStorage.getItem('kurt-os-classic')).toBe('true');
  });

  it('Professional on the boot screen opens the professional side without booting again', async () => {
    await mount('/');
    expect(boot().open).toBe(true);
    await press(/^Professional/, boot());
    expect(sessionStorage.getItem('kurt-os-classic')).toBe('true');
    expect(sessionStorage.getItem('kurt-os-boot-seen')).toBe('true');
    expect(document.documentElement.dataset.mode).toBe('classic');
    await press(/^Switch to Creative$/);
    expect(document.documentElement.dataset.mode).toBeUndefined();
    expect(boot()?.open ?? false).toBe(false);
  });

  it('Professional on the boot screen adds no duplicate history entry', async () => {
    await mount('/');
    await press(/^Professional/, boot());
    expect(location()).toBe('/');
    // MemoryRouter keeps its own stack; a push would show up as a second entry via useNavigationType.
    expect(host.querySelector('[data-testid="nav-type"]').textContent).not.toBe('PUSH');
  });

  it('Switch to Creative after a direct /professional visit opens the room on a large screen', async () => {
    setScreen(1440, true);
    await mount('/professional');
    expect(document.documentElement.dataset.mode).toBe('classic');
    await press(/^Switch to Creative$/);
    expect(document.documentElement.dataset.mode).toBeUndefined();
    expect(host.querySelector('[data-view]').dataset.view).toBe('desk');
  });

  it('replaying the boot lets the visitor pick Professional', async () => {
    await mount('/');
    await press(/^Creative/, boot());
    expect(boot().open).toBe(false);
    await openStart();
    await press(/^Replay boot$/);
    expect(boot().open).toBe(true);
    await press(/^Professional/, boot());
    expect(document.documentElement.dataset.mode).toBe('classic');
    await press(/^Switch to Creative$/);
    expect(document.documentElement.dataset.mode).toBeUndefined();
    expect(boot()?.open ?? false).toBe(false);
  });

  it('labels the way to Professional on the desk and in the 2D Start menu', async () => {
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    setScreen(1440, true);
    await mount('/');
    expect(named(/^Professional view$/)).toBeTruthy();
    // The slim bar: the name is the page's one main heading, and the line about the job stays in About.
    expect([...host.querySelectorAll('h1')].filter(heading => !heading.closest('dialog')).map(heading => heading.textContent)).toEqual(['Kurt Fariñas']);
    const bar = host.querySelector('.desk-welcome-copy');
    expect(bar.textContent).toContain('Junior Full-Stack Developer');
    expect(bar.textContent).not.toMatch(/OJT|closer look/);
    expect([...bar.querySelectorAll('button, a')].map(item => item.textContent.replace('↗', '').trim())).toEqual(['Open desktop', 'Professional view', 'Projects', 'Résumé PDF']);
    expect(bar.querySelector('a').getAttribute('href')).toBe('/resume.pdf');
    await act(async () => root.unmount()); root = createRoot(host);
    setScreen(375, false);
    await mount('/#about');
    await openStart();
    const start = host.querySelector('nav[aria-label="Start menu"]');
    expect(named(/^Open Professional$/, start)).toBeTruthy();
    expect(start.textContent).not.toContain('Classic Portfolio');
  });

  it('offers Ask the duck in the Start menu and lists 7 achievements in My Computer', async () => {
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    await mount('/#my-computer');
    const achievements = [...host.querySelectorAll('.retro-achievement-list li')].map(item => item.textContent);
    expect(achievements).toHaveLength(7);
    expect(achievements.some(text => text.includes('Rubber-ducked'))).toBe(true);
    await openStart();
    const start = host.querySelector('nav[aria-label="Start menu"]');
    expect(named(/^Ask the duck/, start)).toBeTruthy();
    expect(start.textContent).not.toContain('Ask anything');
  });

  it('shows only work on the professional side', async () => {
    await mount('/professional');
    const links = [...host.querySelectorAll('a')].map(link => link.textContent.trim());
    expect(links).not.toContain('After Hours');
    expect(links).not.toContain('Gear & Collections');
    expect(named(/^Ask anything$/)).toBeFalsy();
    expect(host.textContent).not.toContain('Contour play');
    expect([...host.querySelectorAll('a, button')].some(element => /See my creative side/.test(element.textContent))).toBe(true);
    expect(named(/^Switch to Creative$/)).toBeTruthy();
    await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', code: 'KeyK', altKey: true, bubbles: true })));
    expect(host.querySelector('.ask-overlay')).toBeNull();
  });

  it.each([['/after-hours', 'after-hours'], ['/gear', 'gear'], ['/downtime', 'gear'], ['/outside-the-ide', 'gear']])('a professional session opening %s hands over to Creative', async (path, appId) => {
    sessionStorage.setItem('kurt-os-classic', 'true');
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    await mount(path);
    expect(document.documentElement.dataset.mode).toBeUndefined();
    expect(sessionStorage.getItem('kurt-os-classic')).toBeNull();
    expect(host.querySelector('#desktop-window-title-' + appId)).toBeTruthy();
  });

  it('keeps the link hash when a professional session hands over to Creative', async () => {
    sessionStorage.setItem('kurt-os-classic', 'true');
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    await mount('/gear#fragrances');
    expect(document.documentElement.dataset.mode).toBeUndefined();
    expect(location()).toBe('/gear#fragrances');
  });

  it('Switch to Creative from the professional projects page opens the room', async () => {
    sessionStorage.setItem('kurt-os-classic', 'true');
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    setScreen(1440, true);
    await mount('/projects');
    expect(document.documentElement.dataset.mode).toBe('classic');
    await press(/^Switch to Creative$/);
    expect(location()).toBe('/');
    expect(host.querySelector('[data-view]').dataset.view).toBe('desk');
  });

  it('lists the side switch, not the personal apps, in the professional palette', async () => {
    await mount('/professional');
    await act(async () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })));
    const palette = host.querySelector('[role="listbox"][aria-label="Commands"]');
    expect(palette, 'command palette').toBeTruthy();
    expect(palette.textContent).not.toContain('Open After Hours');
    expect(palette.textContent).not.toContain('Open Gear & Collections');
    expect(palette.textContent).toContain('Switch to Creative');
  });
});
