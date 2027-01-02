import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider, useModal } from '../src/context/ModalContext';
import { DesktopWorkspaceProvider } from '../src/context/DesktopWorkspaceContext';
import { RetroOSProvider } from '../src/context/RetroOSContext';
import Navbar from '../src/components/layout/Navbar';

let modal;
function Probe() {
  modal = useModal();
  return null;
}

describe('Story and contact form faults', () => {
  let container;
  let root;

  beforeEach(async () => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    window.matchMedia = vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    container = document.body.appendChild(document.createElement('div'));
    root = createRoot(container);
    await act(async () => root.render(<MemoryRouter><ThemeProvider><ModalProvider><DesktopWorkspaceProvider><RetroOSProvider><Navbar /><Probe /></RetroOSProvider></DesktopWorkspaceProvider></ModalProvider></ThemeProvider></MemoryRouter>));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('keeps the second click of a double-click on Open in Gmail from reaching the page', async () => {
    vi.useFakeTimers();
    vi.spyOn(window, 'open').mockReturnValue(null);
    const behind = vi.fn();
    const card = container.appendChild(document.createElement('button'));
    card.addEventListener('click', behind);
    const click = detail => card.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail }));

    await act(async () => modal.openContactModal());
    for (const [name, value] of [['name', 'Ana'], ['email', 'ana@example.com'], ['message', 'Hello']]) await act(async () => {
      const field = container.querySelector(`.studio-contact-card [name="${name}"]`);
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), 'value').set.call(field, value);
      field.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await act(async () => [...container.querySelectorAll('.studio-contact-card button')].find(item => item.textContent === 'Open in Gmail').click());
    expect(window.open).toHaveBeenCalledTimes(1);
    click(2);
    expect(behind).toHaveBeenCalledTimes(0);
    click(1);
    expect(behind).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1000);
    click(2);
    expect(behind).toHaveBeenCalledTimes(2);
  });
});
