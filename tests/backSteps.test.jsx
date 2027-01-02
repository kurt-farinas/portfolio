import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';

// The whole app in its real BrowserRouter: jsdom runs history.back() later, like a browser, so a late Back shows here.
describe('Back closes what is open', () => {
  let host, root, oldMedia, oldWidth, oldShow, oldClose;
  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('CSS', { escape: value => value });
    vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
    vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} });
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{ width: 100, height: 44 }]);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    oldMedia = window.matchMedia; oldWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 375 });
    window.matchMedia = query => ({ matches: false, media: query, addEventListener: vi.fn(), removeEventListener: vi.fn() });
    oldShow = HTMLDialogElement.prototype.showModal; oldClose = HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    sessionStorage.clear();
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    localStorage.setItem('kurt-os-sound', 'off');
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
  });
  afterEach(async () => {
    await act(async () => root.unmount()); host.remove();
    window.matchMedia = oldMedia; Object.defineProperty(window, 'innerWidth', { configurable: true, value: oldWidth });
    HTMLDialogElement.prototype.showModal = oldShow; HTMLDialogElement.prototype.close = oldClose;
    delete document.documentElement.dataset.mode;
    vi.restoreAllMocks(); vi.unstubAllGlobals(); sessionStorage.clear(); localStorage.clear();
  });

  const settle = async () => {
    for (let i = 0; i < 4; i += 1) await act(async () => {
      await Promise.all([import('../src/pages/ClassicPortfolio'), import('../src/components/desktop/RetroExtraApps')]);
      await new Promise(resolve => setTimeout(resolve, 25));
    });
  };
  // `before` is the page the visitor came from, so a Back that goes one step too far shows in the address.
  const mount = async (path, { side = 'professional', before = '/after-hours?before' } = {}) => {
    if (side === 'professional') sessionStorage.setItem('kurt-os-classic', 'true');
    window.history.pushState(null, '', before);
    window.history.pushState(null, '', path);
    await act(async () => root.render(<App />));
    await settle();
  };
  const back = async () => { await act(async () => window.history.back()); await settle(); };
  const forward = async () => { await act(async () => window.history.forward()); await settle(); };
  const at = () => window.location.pathname + window.location.hash;
  const side = () => document.documentElement.dataset.mode ?? 'creative';
  const activeApp = () => host.querySelector('.desktop-window.is-active')?.dataset.appId;
  const named = (name, scope = host) => [...scope.querySelectorAll('button, a, [role="option"]')].find(item => name.test(item.getAttribute('aria-label') || item.textContent.trim()));
  const tap = async (name, scope) => { const item = named(name, scope); expect(item, String(name)).toBeTruthy(); await act(async () => item.click()); await settle(); };
  const key = async (init, target = window) => { await act(async () => target.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init }))); await settle(); };
  const command = async id => { await key({ key: 'k', ctrlKey: true }); await act(async () => host.querySelector('#command-' + id).click()); await settle(); };
  const open = {
    story: () => Boolean(host.querySelector('#projectModal')),
    picture: () => Boolean(host.querySelector('#screenshotModal')),
    resume: () => Boolean(host.querySelector('#resumeModal')),
    contact: () => host.querySelector('.studio-contact-dialog').open,
    palette: () => Boolean(host.querySelector('.cmd-palette-card')),
    menu: () => Boolean(host.querySelector('#mobileMenu'))
  };
  const openings = [
    ['the résumé', 'resume', () => command('action-resume')],
    ['the contact form', 'contact', () => tap(/^Contact me$/)],
    ['search', 'palette', () => key({ key: 'k', ctrlKey: true })],
    ['the phone menu', 'menu', () => tap(/^Toggle navigation$/)]
  ];

  it.each(openings)('Back closes %s and stays on the page', async (_, name, show) => {
    await mount('/');
    await show();
    expect(open[name]()).toBe(true);
    await back();
    expect(open[name]()).toBe(false);
    expect(at()).toBe('/professional');
    await back();
    expect(window.location.search).toBe('?before');
  });

  it.each(openings)('Escape closes %s and leaves no empty Back step', async (_, name, show) => {
    await mount('/');
    await show();
    // A browser closes a native dialog with its cancel event, in the same key press.
    const dialog = host.querySelector(name === 'menu' ? '.studio-drawer-backdrop' : '.studio-contact-dialog');
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      if (['menu', 'contact'].includes(name)) dialog.dispatchEvent(new Event('cancel', { cancelable: true }));
    });
    await settle();
    expect(open[name]()).toBe(false);
    expect(at()).toBe('/professional');
    await back();
    expect(window.location.search).toBe('?before');
  });

  it('Back closes the picture first, then its story, and stays on Projects', async () => {
    await mount('/projects');
    await tap(/^View project: /);
    await act(async () => host.querySelector('#projectModal .project-screenshot').click());
    await settle();
    expect([open.story(), open.picture()]).toEqual([true, true]);
    await back();
    expect([open.story(), open.picture(), at()]).toEqual([true, false, '/projects']);
    await back();
    expect([open.story(), open.picture(), at()]).toEqual([false, false, '/projects']);
  });

  it('goes to the page before after a story is closed with its button', async () => {
    await mount('/');
    await tap(/^Projects$/, host.querySelector('.studio-nav-desktop'));
    expect(at()).toBe('/projects');
    await tap(/^View project: /);
    await tap(/^Close project modal$/);
    expect([open.story(), at()]).toEqual([false, '/projects']);
    await back();
    expect([open.story(), at()]).toEqual([false, '/professional']);
  });

  it('a double tap on the close button closes one thing and does not leave the page', async () => {
    await mount('/projects');
    await tap(/^View project: /);
    const close = named(/^Close project modal$/);
    await act(async () => { close.click(); close.click(); });
    await settle();
    expect([open.story(), at(), window.location.search]).toEqual([false, '/projects', '']);
  });

  it('a page picked in search takes the place of search in the history', async () => {
    await mount('/');
    await command('jump-projects');
    expect([open.palette(), at()]).toEqual([false, '/projects']);
    await back();
    expect([open.palette(), at(), window.location.search]).toEqual([false, '/professional', '']);
    await back();
    expect(window.location.search).toBe('?before');
  });

  it('a story opened from search closes to the page, without search', async () => {
    await mount('/');
    await command('open-gym');
    expect([open.story(), open.palette()]).toEqual([true, false]);
    await back();
    expect([open.story(), open.palette(), at(), window.location.search]).toEqual([false, false, '/professional', '']);
    await back();
    expect(window.location.search).toBe('?before');
  });

  it('a command that opens nothing leaves no empty Back step', async () => {
    await mount('/');
    await command('action-theme');
    expect([open.palette(), at()]).toEqual([false, '/professional']);
    await back();
    expect(window.location.search).toBe('?before');
  });

  it('the menu hands over to the contact form, a page and a section', async () => {
    await mount('/');
    const menu = () => host.querySelector('#mobileMenu');
    await tap(/^Toggle navigation$/);
    await tap(/^Contact me$/, menu());
    expect([open.contact(), open.menu()]).toEqual([true, false]);
    await back();
    expect([open.contact(), open.menu(), at()]).toEqual([false, false, '/professional']);

    await tap(/^Toggle navigation$/);
    await tap(/^Stack$/, menu());
    expect([open.menu(), at()]).toEqual([false, '/professional']);
    expect(Element.prototype.scrollIntoView.mock.instances.at(-1).id).toBe('skills');

    await tap(/^Toggle navigation$/);
    await tap(/^Projects$/, menu());
    expect([open.menu(), at()]).toEqual([false, '/projects']);
    // The page the visitor is already on adds nothing.
    await tap(/^Toggle navigation$/);
    await tap(/^Projects$/, menu());
    expect([open.menu(), at()]).toEqual([false, '/projects']);
    await back();
    expect([open.menu(), at(), window.location.search]).toEqual([false, '/professional', '']);
    await back();
    expect(window.location.search).toBe('?before');
  });

  it('opening and closing a certificate at #awards does not scroll the page', async () => {
    await mount('/#awards');
    const scrolls = Element.prototype.scrollIntoView;
    expect(scrolls).toHaveBeenCalledTimes(1);
    await act(async () => host.querySelector('#awards .studio-certificate button, #awards button').click());
    await settle();
    expect(open.picture()).toBe(true);
    await back();
    expect([open.picture(), at()]).toEqual([false, '/professional#awards']);
    expect(scrolls).toHaveBeenCalledTimes(1);
  });

  it.each([['Escape', () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))], ['Back', () => window.history.back()]])('the menu opens again after %s closed it at once', async (_, close) => {
    await mount('/');
    // As in a browser: no act(), so only what React draws by the end of the tap is there for the next event.
    globalThis.IS_REACT_ACT_ENVIRONMENT = false;
    named(/^Toggle navigation$/).click();
    await Promise.resolve();
    close();
    await new Promise(resolve => setTimeout(resolve, 60));
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    await settle();
    expect(open.menu()).toBe(false);
    await tap(/^Toggle navigation$/);
    expect(open.menu()).toBe(true);
    await back();
    expect([open.menu(), at(), window.location.search]).toEqual([false, '/professional', '']);
    await back();
    expect(window.location.search).toBe('?before');
  });

  it('Forward opens a story again, and Back closes it again', async () => {
    await mount('/projects');
    await tap(/^View project: /);
    await tap(/^Close project modal$/);
    await forward();
    expect(open.story()).toBe(true);
    await back();
    expect([open.story(), at()]).toEqual([false, '/projects']);
  });

  describe('the address of the Professional home', () => {
    it.each([['/', '/professional'], ['/classic', '/professional'], ['/professional#projects', '/professional#projects'], ['/#projects', '/professional#projects']])('%s in a Professional session is %s, without an extra step', async (path, home) => {
      await mount(path);
      expect([side(), at()]).toEqual(['classic', home]);
      if (home.includes('#')) expect(Element.prototype.scrollIntoView.mock.instances.at(-1).id).toBe('projects');
      await back();
      expect(window.location.search).toBe('?before');
    });

    it('the footer logo, a section button and search stay on it', async () => {
      await mount('/projects');
      await tap(/^Kurt Fariñas Home$/);
      expect(at()).toBe('/professional');
      const menu = host.querySelector('.studio-nav-desktop');
      expect(menu.querySelectorAll('[aria-current="location"]')).toHaveLength(1);
      await tap(/^Projects$/, menu);
      await tap(/^Stack$/, menu);
      expect(at()).toBe('/professional#skills');
      await command('jump-experience');
      expect([side(), at()]).toEqual(['classic', '/professional#timeline']);
      await back();
      expect(at()).toBe('/professional#skills');
    });
  });

  describe('Back after switching sides', () => {
    it('returns from Creative to the Professional page before, and Forward to Creative again', async () => {
      await mount('/');
      await tap(/^Projects$/, host.querySelector('.studio-nav-desktop'));
      await tap(/^Switch to Creative$/);
      expect([side(), at()]).toEqual(['creative', '/']);
      await back();
      expect([side(), at()]).toEqual(['classic', '/projects']);
      expect(sessionStorage.getItem('kurt-os-classic')).toBe('true');
      await back();
      expect([side(), at()]).toEqual(['classic', '/professional']);
      await forward();
      await forward();
      expect([side(), at()]).toEqual(['creative', '/']);
    });

    it('returns from Professional to the same Creative window', async () => {
      await mount('/projects', { side: 'creative' });
      await command('switch-side');
      expect([side(), at()]).toEqual(['classic', '/professional']);
      await command('jump-experience');
      await back();
      await back();
      expect([side(), at(), activeApp()]).toEqual(['creative', '/projects', 'projects']);
      await back();
      expect(window.location.search).toBe('?before');
    });

    it('every page keeps its own side when several steps are taken at once', async () => {
      await mount('/#timeline', { side: 'creative' });
      await command('switch-side');
      await tap(/^Projects$/, host.querySelector('.studio-nav-desktop'));
      await act(async () => window.history.go(-2));
      await settle();
      expect([side(), at()]).toEqual(['creative', '/#timeline']);
      await act(async () => window.history.go(2));
      await settle();
      expect([side(), at()]).toEqual(['classic', '/projects']);
    });

    it('a reload keeps the side of the page, whatever the session remembers', async () => {
      await mount('/projects', { side: 'creative' });
      await command('switch-side');
      await back();
      await act(async () => root.unmount());
      sessionStorage.setItem('kurt-os-classic', 'true');
      root = createRoot(host);
      await act(async () => root.render(<App />));
      await settle();
      expect([side(), at()]).toEqual(['creative', '/projects']);
    });

    it('a reload after the switch does not ask for the side again', async () => {
      sessionStorage.removeItem('kurt-os-boot-seen');
      await mount('/professional', { side: 'creative' });
      await tap(/^Switch to Creative$/);
      await act(async () => root.unmount());
      root = createRoot(host);
      await act(async () => root.render(<App />));
      await settle();
      expect([side(), at(), host.querySelector('.retro-boot')?.open ?? false]).toEqual(['creative', '/', false]);
    });

    it('Professional picked on the replayed boot screen is a step, the first time it is not', async () => {
      sessionStorage.removeItem('kurt-os-boot-seen');
      await mount('/', { side: 'creative' });
      const boot = () => host.querySelector('.retro-boot');
      await tap(/^Professional/, boot());
      await tap(/^Switch to Creative$/);
      await tap(/^Open application list$/);
      await tap(/^Replay boot$/);
      await tap(/^Professional/, boot());
      expect([side(), at()]).toEqual(['classic', '/professional']);
      await back();
      expect([side(), at()]).toEqual(['creative', '/']);
      await back();
      expect([side(), at()]).toEqual(['classic', '/professional']);
      await back();
      expect(window.location.search).toBe('?before');
    });
  });

  describe('on the Creative side', () => {
    it('Back closes a certificate picture and Recognition stays', async () => {
      await mount('/projects', { side: 'creative' });
      await command('jump-awards');
      expect(activeApp()).toBe('recognition');
      await act(async () => host.querySelector('[data-app-id="recognition"] #awards button').click());
      await settle();
      expect(open.picture()).toBe(true);
      await back();
      expect([open.picture(), activeApp()]).toEqual([false, 'recognition']);
      await back();
      expect(activeApp()).toBe('projects');
    });

    it('Back closes a story opened from search or from Projects and the window stays', async () => {
      await mount('/#timeline', { side: 'creative' });
      expect(activeApp()).toBe('experience');
      await command('open-gym');
      expect(open.story()).toBe(true);
      await back();
      expect([open.story(), activeApp()]).toEqual([false, 'experience']);
      await command('jump-projects');
      await tap(/^View project: /, host.querySelector('[data-app-id="projects"]'));
      expect(open.story()).toBe(true);
      await back();
      expect([open.story(), activeApp()]).toEqual([false, 'projects']);
      await back();
      expect(activeApp()).toBe('experience');
    });

    it('Forward to a contact form of the Professional side does not lock the Creative one', async () => {
      await mount('/');
      await tap(/^Contact me$/);
      await tap(/^Close contact form$/);
      await tap(/^Switch to Creative$/);
      await forward();
      expect(document.body.style.overflow).toBe('');
      await key({ key: 'k', ctrlKey: true });
      expect(open.palette()).toBe(true);
    });

    it('Ask the duck opened from search keeps the keyboard, not the button behind it', async () => {
      await mount('/projects', { side: 'creative' });
      await command('action-ask');
      expect(host.querySelector('.ask-overlay')).toBeTruthy();
      expect(host.querySelector('.ask-overlay').contains(document.activeElement)).toBe(true);
    });
  });
});
