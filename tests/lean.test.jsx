import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ModalProvider, useModal } from '../src/context/ModalContext';
import useLean from '../src/components/desktop/useLean';

// The lean toward a thing in the 3D room as a Back step, without the room itself.
describe('Back from a lean', () => {
  let host, root, modal, lean, setCanLean;
  function Room() {
    const [canLean, set] = React.useState(true);
    setCanLean = set;
    modal = useModal();
    lean = useLean(canLean);
    return null;
  }
  const glided = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 1150)); });
  const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 60)); });
  const run = async action => { await act(async () => action()); await settle(); };
  const render = () => run(() => root.render(<BrowserRouter useTransitions={false}><ModalProvider><Room /></ModalProvider></BrowserRouter>));
  const at = () => window.location.pathname + window.location.search;
  const back = () => run(() => window.history.back());
  const open = () => (window.history.state?.usr?.kfDialog ?? []).map(item => item.name);

  beforeEach(async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    window.history.pushState(null, '', '/?before');
    window.history.pushState(null, '', '/');
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
    await render();
  });
  afterEach(async () => { await act(async () => root.unmount()); host.remove(); document.body.style.overflow = ''; vi.unstubAllGlobals(); });

  it('sits up and stays on the site', async () => {
    await run(() => lean.leanIn());
    expect([lean.leaned, open()]).toEqual([true, ['lean']]);
    expect(document.body.style.overflow).toBe('');
    await back();
    expect([lean.leaned, at(), open()]).toEqual([false, '/', []]);
    await back();
    expect(at()).toBe('/?before');
  });

  it('leaning to a second thing is still one step', async () => {
    await run(() => lean.leanIn());
    await run(() => lean.leanIn());
    expect(lean.leaned).toBe(true);
    await back();
    expect([lean.leaned, at()]).toEqual([false, '/']);
    await back();
    expect(at()).toBe('/?before');
  });

  it('sitting up by itself leaves no empty step, also while a picture is still closing', async () => {
    await run(() => lean.leanIn());
    await run(() => modal.openLightbox('/a.jpg', 'A'));
    expect([lean.leaned, open()]).toEqual([true, ['lean', 'lightbox']]);
    await run(() => { modal.closeLightbox(); lean.sitUp(); });
    await glided();
    expect([lean.leaned, at(), open()]).toEqual([false, '/', []]);
    await back();
    expect(at()).toBe('/?before');
  });

  it('a lean right after sitting up counts', async () => {
    await run(() => lean.leanIn());
    // The next click, while the Back step of sitting up is still on its way.
    await act(async () => lean.sitUp());
    await act(async () => lean.leanIn());
    await settle();
    expect([lean.leaned, open()]).toEqual([true, ['lean']]);
    await back();
    expect([lean.leaned, at()]).toEqual([false, '/']);
  });

  it('Back while the view still glides to the chair stays on the site', async () => {
    await run(() => lean.leanIn());
    await run(() => lean.sitUp());
    expect(lean.leaned).toBe(false);
    await back();
    expect([at(), open()]).toEqual(['/', []]);
    await back();
    expect(at()).toBe('/?before');
  });

  it('search opened from a lean takes its step, so Forward passes', async () => {
    await run(() => lean.leanIn());
    await run(() => modal.openCommandPalette());
    expect([lean.leaned, open()]).toEqual([false, ['palette']]);
    await run(() => modal.goTo('/projects'));
    await back();
    expect([at(), open()]).toEqual(['/', []]);
    await run(() => window.history.forward());
    await glided();
    expect(at()).toBe('/projects');
  });

  it('Back closes the picture first and the visitor is still leaned in', async () => {
    await run(() => lean.leanIn());
    await run(() => modal.openLightbox('/a.jpg', 'A'));
    await back();
    expect([lean.leaned, modal.lightbox.isOpen]).toEqual([true, false]);
    await back();
    expect([lean.leaned, at()]).toEqual([false, '/']);
  });

  it('an app opened from a lean takes its step', async () => {
    await run(() => lean.leanIn());
    await run(() => { modal.goTo('/projects'); setCanLean(false); });
    expect([lean.leaned, at(), open()]).toEqual([false, '/projects', []]);
    await back();
    expect([at(), open()]).toEqual(['/', []]);
    await back();
    expect(at()).toBe('/?before');
  });

  it('leaving the chair for the screen takes the step away', async () => {
    await run(() => lean.leanIn());
    await run(() => setCanLean(false));
    await glided();
    expect([lean.leaned, at(), open()]).toEqual([false, '/', []]);
  });

  it('Forward and a reload do not bring an old lean back', async () => {
    await run(() => lean.leanIn());
    await back();
    await run(() => window.history.forward());
    await glided();
    expect([lean.leaned, at(), open()]).toEqual([false, '/', []]);
    await run(() => lean.leanIn());
    await act(async () => root.unmount());
    root = createRoot(host);
    await render();
    await glided();
    expect([lean.leaned, at(), open()]).toEqual([false, '/', []]);
  });

  it('the Escape that belongs to the room is not taken by the dialogs', async () => {
    await run(() => lean.leanIn());
    await run(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })));
    expect(lean.leaned).toBe(true);
  });
});
