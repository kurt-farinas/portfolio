import React from 'react';
import { useDesktopWorkspace } from '../../context/DesktopWorkspaceContext';
import RetroIcon from './RetroIcon';

export default function MobileWorkbench() {
  const { openApplication } = useDesktopWorkspace();
  return <section className="mobile-workbench" aria-labelledby="mobile-workbench-title">
    <div className="mobile-workbench-heading"><span id="mobile-workbench-title">Kurt’s workstation</span><span>Personal desktop</span></div>
    <svg viewBox="0 0 340 124" aria-hidden="true" focusable="false">
      <path fill="var(--desk-wall)" d="M0 0h340v124H0z" />
      <path fill="var(--desk-sky-dusk)" d="M270 12h46v48h-46z" />
      <circle cx="306" cy="22" r="4" fill="var(--desk-fairy-bulb)" />
      <path fill="var(--desk-land-far)" d="M270 43q12-17 25-7t21-4v28h-46z" />
      <path fill="var(--desk-land-near)" d="M270 51q14-12 26-4t20-2v15h-46z" />
      <path fill="var(--desk-cat-fur)" d="M277 36q0-10 6-10t6 10zM278 29l1-6 3 4zm10 0l-1-6-3 4z" />
      <path fill="var(--desk-cat-eye)" d="M280 30h2v2h-2zm4 0h2v2h-2z" />
      <path fill="var(--desk-wainscot)" d="M0 77h340v47H0z" />
      <path stroke="var(--desk-trim)" strokeWidth="2" d="M0 77h340" />
      <path fill="var(--desk-curtain)" d="M263 9h12v57h-12zm48 0h12v57h-12z" />
      <path stroke="var(--desk-retro-shell)" strokeWidth="3" d="M293 12v48m-23-24h46" />
      <path fill="var(--desk-retro-shell)" d="M266 61h54v3h-54zM303 55h8l-1 7h-6z" />
      <path fill="var(--desk-plant)" d="M307 56q-12-12-5-13 7 1 5 13 0-16 7-14 4 5-7 14z" />
      {/* One long string of bulbs over the framed projects and certificates. */}
      <path stroke="var(--desk-fairy-wire)" fill="none" d="M0 7q18 7 34 1t34 2 34-2 34 2 34-2 34 2 36-2 28-3" />
      <path stroke="var(--desk-fairy-bulb)" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0 9" fill="none" d="M0 7q18 7 34 1t34 2 34-2 34 2 34-2 34 2 36-2 28-3" />
      <path fill="var(--desk-coffee)" d="M11 14h34v21H11zm41 0h34v21H52zM15 37h20v15H15zm29 0h32v16H44zM245 17h16v12h-16z" />
      <path fill="var(--desk-hawas-top)" d="M13 16h30v17H13z" />
      <path fill="var(--desk-paper)" d="M54 16h30v17H54zm-38 6h11v2H16zm0 4h8v2h-8zm16-5h9v8h-9zm215-2h12v8h-12z" />
      <path fill="var(--desk-plant)" d="M69 18h15v13H72z" />
      <path fill="var(--desk-accent)" d="M56 21h10v2H56zm0 4h7v2h-7zM17 39h16v11H17z" />
      <circle cx="25" cy="44.5" r="4" fill="var(--desk-paper)" />
      <path fill="var(--desk-object-dark)" d="M46 39h28v12H46z" />
      <path fill="var(--desk-paper)" d="M48 42h9v2h-9zm13 0h4v2h-4zm6-1h5v2h-5zm0 4h5v2h-5z" />
      <path stroke="var(--desk-curtain-rod)" d="M249 21h8m-6 3h4" />
      {/* Wall shelf with its vine. */}
      <path fill="var(--desk-board)" d="M8 69h101v4H8z" />
      {/* Lying books, a small globe, a 1990s radio and more books. */}
      <path fill="var(--desk-book-b)" d="M23 65h22v4H23z" />
      <path fill="var(--desk-book-a)" d="M25 61h19v4H25z" />
      <path fill="var(--desk-book-c)" d="M26 58h17v3H26z" />
      <circle cx="29" cy="52" r="5" fill="var(--desk-curtain)" />
      <path stroke="var(--desk-rug-edge)" fill="none" d="M33 47a7 7 0 0 1-6 11m2-1v1" />
      <path fill="var(--desk-paper)" d="M77 55h22v14H77z" />
      <circle cx="82" cy="63" r="3.5" fill="var(--desk-object-dark)" />
      <circle cx="94" cy="63" r="3.5" fill="var(--desk-object-dark)" />
      <path fill="var(--desk-object-dark)" d="M82 53h12v2H82zm4 4h4v3h-4z" />
      <path stroke="var(--desk-frame)" d="m96 55 8-12" />
      <path fill="var(--desk-book-a)" d="M101 56h3v13h-3z" />
      <path fill="var(--desk-book-c)" d="M104 54h4v15h-4z" />
      <path fill="var(--desk-pot)" d="M13 62h9l-1 7h-7z" />
      <path fill="var(--desk-plant)" d="M17 64q-10-12-9-1t3 16q9 5 2 7-7-10-1-14 4-3 5-8z" />
      <g transform="translate(4 -2)">
      {/* A tube monitor: deep back with air slots, sloped frame, dark glass. */}
      <path fill="var(--desk-retro-edge)" d="M228 20 241 29v52l-13 10z" />
      <path stroke="var(--desk-retro-recess)" d="M232 70v13m3-14v12m3-13v11" />
      <rect x="115" y="17" width="115" height="75" rx="4" fill="var(--desk-retro-shell)" />
      <path fill="var(--desk-retro-edge)" d="M121 23h104v58H121z" />
      <path fill="var(--desk-retro-key)" d="m121 81 4-4h96l4 4z" />
      <path fill="var(--desk-object-dark)" d="M125 27h96v54h-96z" />
      {/* The screen: the deep sea with its whale, and two columns of icons. */}
      <path fill="var(--desk-sea-light)" d="M128 30h90v14h-90z" />
      <path fill="var(--desk-sea)" d="M128 44h90v18h-90z" />
      <path fill="var(--desk-sea-deep)" d="M128 62h90v16h-90z" />
      <path fill="var(--desk-whale)" d="M166 55q6-10 20-9 10 1 18 6l8-5v12l-8-3q-10 5-22 5-13 0-16-6z" />
      <path fill="var(--desk-whale-belly)" d="M166 55q8 4 20 3-8 5-13 3-5-1-7-6z" />
      <path fill="var(--desk-paper)" d="M133 34h7v6h-7zm12 0h7v6h-7zm-12 11h7v6h-7zm12 0h7v6h-7zm-12 11h7v6h-7zm12 0h7v6h-7zm-12 11h7v6h-7zm12 0h7v6h-7z" />
      <path fill="var(--desk-retro-edge)" d="M185 85h28v3h-28zm32 0h7v3h-7zM120 85h12v3h-12z" />
      <ellipse cx="173" cy="96" rx="24" ry="4" fill="var(--desk-retro-edge)" />
      </g>
      <path fill="var(--desk-board)" d="M14 99 307 94 330 105 35 113Z" />
      <path fill="var(--desk-frame)" d="M35 113 330 105v7L35 120Z" />
      <path fill="var(--desk-frame)" d="M28 111h7v13h-7zm277 0h7v13h-7z" />
      {/* A full-size keyboard with its number block, and a mouse whose cord runs behind the monitor. */}
      <path fill="var(--desk-retro-shell)" d="M131 100h86l2 8h-90z" />
      <path fill="var(--desk-retro-key)" d="M134 102h51v4h-52zm64 0h17v4h-17z" />
      <path fill="var(--desk-key-grey)" d="M187 102h9v4h-9zm-54 3h9v1h-9zm44 0h9v1h-9z" />
      <path stroke="var(--desk-retro-edge)" fill="none" d="M229 101q-1-5 6-6 3-1-2-3" />
      <ellipse cx="228" cy="104" rx="4" ry="3.5" fill="var(--desk-retro-shell)" />
      <path fill="var(--desk-mug)" d="m83 101 23-1 1 8-23 1z" />
      <path fill="var(--desk-paper)" d="m85 101 20-1 1 6-20 1z" />
      <path stroke="var(--desk-note-yellow)" strokeWidth="2" d="m110 100 3 8" />
      <path fill="var(--desk-lamp)" d="M49 94h26v5H49zm10-37h4v37h-4z" />
      <path fill="var(--desk-lamp)" d="m50 59 22-7 7 16H47z" />
      {/* The debug duck in its round glasses, in front of the lamp. */}
      <g transform="translate(-21.5 -54.5) scale(1.5)">
        <path fill="var(--desk-duck)" d="M33 103q0-4 6-4h3q1-5 4-5t3 4q0 2-2 3 3 1 2 4-2 3-8 3t-8-5zm-1-3 3 2-3 1z" />
        <path fill="var(--desk-duck-beak)" d="M47 98h4.5q.8 1-1.2 1.6H47z" />
        <path fill="var(--desk-note-ink)" d="M44.2 96h1v1h-1zm3.6 0h1v1h-1z" />
        <path stroke="var(--desk-note-ink)" strokeWidth=".7" fill="none" d="M43 96.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0m3.6 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M46 96.3h.6" />
      </g>
      <path fill="var(--desk-mug)" d="M267 88h12v13h-12z" />
      <path stroke="var(--desk-mug)" strokeWidth="3" fill="none" d="M279 91q10 0 0 7" />
      <path fill="var(--desk-hardware-edge)" d="M256 86h3v9h-3zm-4 9h11v2h-11zm0-17h2v6h7v-6h2v8h-11zm2-1h7v6h-7z" />
      <rect x="253" y="66" width="9" height="13" rx="4.5" fill="var(--desk-hardware-edge)" />
      <path fill="var(--desk-board)" d="M284 96h43v5h-43z" />
      <rect x="287" y="84" width="8" height="13" rx="2" fill="var(--desk-hawas-blue)" />
      <path fill="var(--desk-hawas-cap)" d="M289 80h4v5h-4z" />
      <rect x="297" y="84" width="8" height="13" rx="1" fill="var(--desk-fragrance-stone)" />
      <path stroke="var(--desk-object-dark)" strokeWidth="2" fill="none" d="M300 84v-3m-1-3a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
      <path fill="var(--desk-fragrance-brown)" d="m308 83-2 14h8l-2-14zm-1-6h6v5h-6z" />
      <path stroke="var(--desk-fragrance-gold)" strokeWidth="2" d="M307 84h6m-6 12h6" />
      <rect x="316" y="84" width="8" height="13" rx="2" fill="var(--desk-fragrance-silver)" />
      <path fill="var(--desk-fragrance-red)" d="M317 86h6v10h-6z" />
      <path fill="var(--desk-fragrance-silver)" d="M318 79h4v6h-4z" />
    </svg>
    <nav className="mobile-workbench-shortcuts" aria-label="Workstation shortcuts">
      <button type="button" onClick={() => openApplication('projects')}><RetroIcon id="projects" /><span>Projects</span></button>
      <button type="button" onClick={() => openApplication('resume')}><RetroIcon id="resume" /><span>Résumé</span></button>
      <button type="button" onClick={() => openApplication('contact')}><RetroIcon id="contact" /><span>Contact</span></button>
    </nav>
  </section>;
}
