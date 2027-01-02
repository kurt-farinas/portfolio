import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ModalProvider, useModal } from '../src/context/ModalContext';
import ProjectModal from '../src/components/common/ProjectModal';
import ScreenshotLightbox from '../src/components/common/ScreenshotLightbox';

// WorkForce has four pictures: Sign-in, Payroll, Staff Home, Admin Home. Verve has one.
describe('the pictures of a project story', () => {
  let host, root, modal;
  const Probe = () => { modal = useModal(); return null; };
  beforeEach(async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{ width: 100, height: 44 }]);
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
    await act(async () => root.render(<ModalProvider><Probe /><ProjectModal /><ScreenshotLightbox /></ModalProvider>));
    await act(async () => modal.openProjectModal('pmpcWorkforce'));
    await act(async () => new Promise(resolve => requestAnimationFrame(resolve))); // the dialog takes the focus
  });
  afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  const tabs = () => [...host.querySelectorAll('[role="tab"]')];
  const shown = () => tabs().filter(tab => tab.getAttribute('aria-selected') === 'true').map(tab => tab.textContent);
  const picture = () => host.querySelector('button.project-screenshot');
  const press = (key, target) => act(async () => target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })));
  const touch = (type, points) => act(async () => {
    const event = new Event(type, { bubbles: true });
    const list = points.map(([clientX, clientY]) => ({ clientX, clientY }));
    Object.assign(event, { touches: type === 'touchend' ? [] : list, changedTouches: list });
    host.querySelector('.project-screenshot img').dispatchEvent(event);
  });
  const swipe = async (from, to) => { await touch('touchstart', [from]); await touch('touchend', [to]); };

  it('switches with the named tabs only: no arrows, no numbered buttons', async () => {
    expect(tabs().map(tab => tab.textContent)).toEqual(['Sign-in', 'Payroll', 'Staff Home', 'Admin Home']);
    expect(host.querySelectorAll('[role="tablist"]')).toHaveLength(1);
    expect(host.querySelectorAll('#modalViewScreens button')).toHaveLength(5);
    await act(async () => tabs()[2].click());
    expect(shown()).toEqual(['Staff Home']);
    expect(host.querySelector('[role="tabpanel"]').getAttribute('aria-labelledby')).toBe(tabs()[2].id);
  });

  it('opens the picture from one real button that says what it does', async () => {
    await act(async () => tabs()[1].click());
    expect(picture().getAttribute('aria-label')).toMatch(/^View full screenshot: The payroll page/);
    expect(picture().textContent).toContain('View full screenshot');
    await act(async () => picture().click());
    expect(host.querySelector('#screenshotModalImg').getAttribute('src')).toContain('pmpc-workforce-payroll');
  });

  it('moves between the tabs with the arrow keys, Home and End', async () => {
    expect(tabs().map(tab => tab.tabIndex)).toEqual([0, -1, -1, -1]);
    tabs()[0].focus();
    await press('ArrowRight', tabs()[0]);
    expect(shown()).toEqual(['Payroll']);
    expect(document.activeElement).toBe(tabs()[1]);
    expect(tabs().map(tab => tab.tabIndex)).toEqual([-1, 0, -1, -1]);
    await press('End', tabs()[1]);
    expect(document.activeElement.textContent).toBe('Admin Home');
    await press('ArrowRight', tabs()[3]);
    expect(shown()).toEqual(['Sign-in']);
    await press('ArrowLeft', tabs()[0]);
    expect(shown()).toEqual(['Admin Home']);
    await press('Home', tabs()[3]);
    expect(shown()).toEqual(['Sign-in']);
  });

  it('changes the picture with the arrow keys on the picture too, and keeps the focus there', async () => {
    picture().focus();
    await press('ArrowRight', picture());
    expect(shown()).toEqual(['Payroll']);
    expect(document.activeElement).toBe(picture());
    await press('End', picture()); // End scrolls the story there
    expect(shown()).toEqual(['Payroll']);
  });

  it('changes the picture with a sideways swipe, not with a scroll, a tap or two fingers', async () => {
    await swipe([300, 200], [200, 210]);
    expect(shown()).toEqual(['Payroll']);
    await swipe([100, 200], [220, 190]);
    expect(shown()).toEqual(['Sign-in']);
    await swipe([300, 400], [240, 200]);
    await swipe([300, 200], [280, 200]);
    await touch('touchstart', [[300, 200]]); await touch('touchstart', [[300, 200], [100, 200]]); await touch('touchend', [[100, 200]]);
    expect(shown()).toEqual(['Sign-in']);
  });

  it('does not switch on a pinch whose second finger lands outside the picture', async () => {
    // Pinching in: the page stays at its normal size, so only the second finger tells it apart.
    await touch('touchstart', [[300, 200]]); await touch('touchmove', [[260, 200], [60, 320]]); await touch('touchend', [[200, 200]]);
    expect(shown()).toEqual(['Sign-in']);
    // Spreading: the page is bigger when the finger lifts.
    await touch('touchstart', [[300, 200]]); vi.stubGlobal('visualViewport', { scale: 2 }); await touch('touchend', [[200, 200]]);
    expect(shown()).toEqual(['Sign-in']);
  });

  it('leaves the swipe to the browser while the page is pinch-zoomed', async () => {
    vi.stubGlobal('visualViewport', { scale: 2 });
    await swipe([300, 200], [200, 210]);
    expect(shown()).toEqual(['Sign-in']);
  });

  it('shows no tabs for a story with one picture, and no swipe', async () => {
    await act(async () => modal.openProjectModal('verve'));
    expect(tabs()).toEqual([]);
    expect(host.querySelector('[role="tabpanel"]')).toBeNull();
    await swipe([300, 200], [200, 210]);
    await press('ArrowRight', picture());
    expect(picture().getAttribute('aria-label')).toMatch(/^View full screenshot: Verve front page/);
  });

  it('zooms the big picture in and out with a button, and starts small again next time', async () => {
    const big = () => host.querySelector('.screenshot-modal-content');
    const named = name => [...big().querySelectorAll('button')].find(button => button.textContent === name);
    await act(async () => picture().click());
    expect(big().classList.contains('is-zoomed')).toBe(false);
    await act(async () => named('Zoom in').click());
    expect(big().classList.contains('is-zoomed')).toBe(true);
    await act(async () => named('Zoom out').click());
    expect(big().classList.contains('is-zoomed')).toBe(false);
    await act(async () => named('Zoom in').click());
    await act(async () => modal.closeLightbox());
    await act(async () => picture().click());
    expect(big().classList.contains('is-zoomed')).toBe(false);
  });
});
