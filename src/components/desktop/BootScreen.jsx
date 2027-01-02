import React, { useEffect } from 'react';
import { useRetroOS } from '../../context/RetroOSContext';
import { useDesktopWorkspace } from '../../context/DesktopWorkspaceContext';
import useDialogFocus from '../common/useDialogFocus';
import { portfolioProfile } from '../../data/portfolioFacts';

// A playful BIOS power-on self test shown above the splash; the lines appear one by one (all at once with reduced motion).
export const POST_LINES = ['KURT-BIOS 4.20  Retro Portfolio Systems', 'CPU: React 19 @ Vite ........... OK', 'Memory test: 640K ............... OK', 'Detecting drives: Projects, Résumé, After Hours', 'Booting Kurt-OS...'];

// The first visit asks which side to show and waits for a click; Escape opens the 2D desktop.
export default function BootScreen() {
  const { bootOpen, finishBoot, soundError } = useRetroOS();
  const { canUse3D, roomPicture } = useDesktopWorkspace();
  const hasDesk = canUse3D || roomPicture;
  const dialogRef = useDialogFocus(bootOpen);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (bootOpen && dialog && !dialog.open) dialog.showModal();
    else if (!bootOpen && dialog?.open) dialog.close();
  }, [bootOpen]);
  return <dialog ref={dialogRef} className="retro-boot" aria-labelledby="retro-boot-question" onCancel={event => { event.preventDefault(); finishBoot('2d'); }}>
    <pre className="retro-boot-post" aria-hidden="true">{POST_LINES.map((line, index) => <span key={line} style={{ '--line': index }}>{line}{'\n'}</span>)}</pre>
    <div className="retro-boot-splash">
      <span className="retro-boot-mark" aria-hidden="true">KF</span>
      <h1>{portfolioProfile.name}</h1>
      <p className="retro-boot-owner">{portfolioProfile.role}</p>
      <h2 id="retro-boot-question" className="retro-boot-question">How do you want to see my work?</h2>
      <div className="retro-boot-choices">
        <button type="button" className="retro-boot-choice" onClick={() => finishBoot('professional')}><strong>Professional</strong><span>Projects, experience and résumé. Plain, fast pages.</span></button>
        <button type="button" className="retro-boot-choice" onClick={() => finishBoot(hasDesk ? '3d' : '2d')}><strong>Creative</strong><span>My {hasDesk ? '3D retro desk' : 'retro desk'}: Kurt-OS, games and life after hours.</span></button>
      </div>
    </div>
    {soundError && <p role="status">{soundError}</p>}
    <p className="retro-boot-footer">Pick one to start · You can switch any time</p>
  </dialog>;
}
