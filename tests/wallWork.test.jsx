import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ModalProvider } from '../src/context/ModalContext';
import ProjectModal from '../src/components/common/ProjectModal';
import ScreenshotLightbox from '../src/components/common/ScreenshotLightbox';
import RoomPicture, { ROOM_HOTSPOTS } from '../src/components/desktop/RoomPicture';
import { WALL_FRAMES } from '../src/components/desktop/wallWork';

describe('the framed projects and certificates on the back wall', () => {
  let host, root;
  beforeEach(async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    host = document.createElement('div'); document.body.append(host); root = createRoot(host);
    await act(async () => root.render(<ModalProvider><RoomPicture theme="dark" onOpenApp={vi.fn()} onOpenDesktop={vi.fn()} /><ProjectModal /><ScreenshotLightbox /></ModalProvider>));
  });
  afterEach(async () => { await act(async () => root.unmount()); host.remove(); vi.unstubAllGlobals(); });
  const press = name => act(async () => host.querySelector(`[aria-label="${name}"]`).click());

  it('hangs three projects and two certificates, each under its own name', () => {
    expect(WALL_FRAMES.map(frame => frame.label)).toEqual(['Verve', 'Better San Jose (BetterLGU)', 'AI Fluency: Framework and foundations', 'PMPC General Merchandise', 'DepEd SIPP OJT Certificate of Completion']);
    expect(WALL_FRAMES.map(frame => frame.picture)).toEqual(['/images/projects/verve-landing.png', '/images/projects/better-san-jose.png', '/images/certificates/claude-academy-ai-fluency.png', '/images/projects/pmpc-gen-mdse-till.jpg', '/images/certificates/deped-sipp-ojt.jpg']);
  });

  it.each([['Verve', /verveme\.com/], ['Better San Jose (BetterLGU)', /Denver Ballesteros/], ['PMPC General Merchandise', /counting together without double counts/]])('in the room picture, %s opens its own story', async (title, text) => {
    await press('Open case study: ' + title);
    const dialog = host.querySelector('[role="dialog"][aria-modal="true"]');
    expect(dialog.textContent).toContain(title);
    expect(dialog.textContent).toMatch(text);
  });

  it('a certificate opens its large picture, with the Verify link only where it has one', async () => {
    await press('Open certificate: AI Fluency: Framework and foundations, Nov 16, 2026');
    expect(host.querySelector('#screenshotModalImg').getAttribute('src')).toContain('claude-academy-ai-fluency');
    expect(host.querySelector('#screenshotModal a').getAttribute('href')).toBe('https://academy.claude.com/verify/a70af94a367bb252c3d9ee389f8287c3');
    await press('Open certificate: DepEd SIPP OJT Certificate of Completion, Apr 23, 2026');
    expect(host.querySelector('#screenshotModalImg').getAttribute('src')).toContain('deped-sipp-ojt');
    expect(host.querySelector('#screenshotModal a')).toBeNull();
  });

  it('the microphone shows its own Gear photo, and the removed things are gone', async () => {
    await press('Open photo: FIFINE K678');
    expect(host.querySelector('#screenshotModalImg').getAttribute('src')).toContain('fifine-k678');
    // Projects opened from a note and a cork board, Contact also from the microphone, Recognition from an empty certificate.
    expect(ROOM_HOTSPOTS.filter(spot => ['projects', 'recognition'].includes(spot.app))).toEqual([]);
    expect(ROOM_HOTSPOTS.filter(spot => spot.app === 'contact')).toHaveLength(1);
  });
});
