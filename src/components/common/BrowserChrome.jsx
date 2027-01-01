/* ========================================
   BROWSER CHROME  |  Shared Project Preview Frame
   ======================================== */

import React, { useContext } from 'react';
import { DesktopWorkspaceContext } from '../../context/DesktopWorkspaceContext';
import { sentenceCase } from '../../utils/sentenceCase';

export default function BrowserChrome({ label, statusLabel = 'LIVE UI' }) {
  const classic = useContext(DesktopWorkspaceContext)?.classicMode;
  return (
    <div className="browser-chrome" aria-hidden="true">
      <span className="browser-chrome-dots">
        <i></i><i></i><i></i>
      </span>
      <span className="browser-chrome-label">{label}</span>
      <span className="browser-chrome-status">{classic ? sentenceCase(statusLabel) : statusLabel}</span>
    </div>
  );
}
