import React, { act, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AboutSection from '../src/components/sections/AboutSection';
import ProjectModal from '../src/components/common/ProjectModal';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider, useModal } from '../src/context/ModalContext';
import { portfolioProfile } from '../src/data/portfolioFacts';

function OpenProject({ id }) {
  const { openProjectModal } = useModal();
  useEffect(() => { openProjectModal(id); }, [id, openProjectModal]);
  return null;
}

describe('Proof line and PMPC case studies', () => {
  let host, root, oldShow, oldClose;
  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.stubGlobal('matchMedia', query => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
    oldShow = HTMLDialogElement.prototype.showModal; oldClose = HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () { this.open = false; };
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
  });
  afterEach(async () => {
    await act(async () => root.unmount()); host.remove();
    HTMLDialogElement.prototype.showModal = oldShow; HTMLDialogElement.prototype.close = oldClose;
    vi.unstubAllGlobals();
  });

  it.each([false, true])('About (compact: %s) shows the proof line', async compact => {
    await act(async () => root.render(<AboutSection compact={compact} />));
    expect(host.textContent).toContain(portfolioProfile.proof);
  });

  it.each(['pmpcPis', 'pmpcWorkforce', 'pmpcGenMdse'])('the %s dialog folds its feature list under a closed toggle', async id => {
    await act(async () => root.render(<ThemeProvider><ModalProvider><OpenProject id={id} /><ProjectModal /></ModalProvider></ThemeProvider>));
    const details = host.querySelector('details.modal-contribution-list');
    expect(details, 'contribution toggle').toBeTruthy();
    expect(details.open).toBe(false);
    expect(details.querySelector('summary').textContent).toBe('Full contribution list');
    expect(details.querySelectorAll('li').length).toBeGreaterThan(3);
    expect(host.textContent).toContain('Contributions: since September 16, 2026 (ongoing)');
    expect(host.querySelector('.case-study-result')).toBeTruthy();
  });

  it('keeps short contribution lists open for projects Kurt built', async () => {
    await act(async () => root.render(<ThemeProvider><ModalProvider><OpenProject id="gym" /><ProjectModal /></ModalProvider></ThemeProvider>));
    expect(host.querySelector('details.modal-contribution-list')).toBeNull();
    expect(host.querySelectorAll('.modal-list li').length).toBeGreaterThan(0);
  });
});
