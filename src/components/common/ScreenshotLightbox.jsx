/* ========================================
   SCREENSHOT LIGHTBOX  |  Full-Screen Image Preview
   ======================================== */

import PortfolioImage, { isUprightImage } from './PortfolioImage';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { useModal } from '../../context/ModalContext';
import useDialogFocus from './useDialogFocus';

export default function ScreenshotLightbox() {
  const { lightbox, closeLightbox } = useModal();
  const dialogRef = useDialogFocus(lightbox.isOpen);
  // Phones only (studio-overlays.css): the picture grows past the screen and scrolls sideways.
  const [zoomed, setZoomed] = useState(false);
  useLayoutEffect(() => setZoomed(false), [lightbox.isOpen, lightbox.src]);
  // Zoom starts in the middle: the corner of a certificate is empty.
  const frameRef = useRef(null);
  useLayoutEffect(() => { const frame = frameRef.current; if (zoomed && frame) frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2; }, [zoomed]);

  if (!lightbox.isOpen) return null;

  return (
    <div
      id="screenshotModal"
      className="screenshot-modal-overlay active"
      role="dialog"
      aria-modal="true"
      aria-label="Screenshot Lightbox Preview"
      onClick={closeLightbox}
    >
      <div ref={dialogRef} className={`screenshot-modal-content${zoomed ? ' is-zoomed' : ''}${isUprightImage(lightbox.src) ? ' is-upright' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="screenshot-modal-bar">
          <button
            type="button"
            className="screenshot-modal-close"
            onClick={closeLightbox}
            aria-label="Close image preview"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <button type="button" className="btn screenshot-modal-zoom" onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Zoom out' : 'Zoom in'}</button>
        </div>
        <div ref={frameRef} className="screenshot-modal-frame" {...(zoomed && { tabIndex: 0, role: 'region', 'aria-label': 'Zoomed picture, scrolls sideways' })}>
          <PortfolioImage
            id="screenshotModalImg"
            className="screenshot-modal-img"
            src={lightbox.src}
            alt={lightbox.caption || "Full-size project screenshot"}
          />
        </div>
        {lightbox.caption && (
          <p id="screenshotModalCaption" className="screenshot-modal-caption">
            {lightbox.caption}
          </p>
        )}
        {lightbox.productUrl && (
          <div className="screenshot-modal-actions">
            <a
              href={lightbox.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="screenshot-product-btn font-mono"
              onClick={(e) => e.stopPropagation()}
            >
              <span>{lightbox.actionLabel || 'VIEW PRODUCT SPECS'}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
