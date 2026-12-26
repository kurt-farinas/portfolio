import React from 'react';
import PortfolioImage from '../common/PortfolioImage';

// The desk overview as still pictures, for PCs without usable WebGL (hardware acceleration off, blocked GPU, or a 3D crash).
// Without onOpenApp it is only looked at: it stands in for the 3D room until that is ready, then fades (`leaving`).
// Pictures come from scripts/capture-room-pictures.mjs at the 1440x900 overview pose.
// shortcut: hotspot boxes are hand-measured % of that capture; re-measure if the overview camera pose changes.
export const ROOM_HOTSPOTS = [
  { id: 'monitor', label: 'Open desktop', app: 'desktop', left: 33.2, top: 35.7, width: 32.1, height: 30.8 },
  { id: 'projects-note', label: 'Open Projects', app: 'projects', left: 68.3, top: 41.6, width: 6.1, height: 9.3 },
  { id: 'cork-board', label: 'Open Projects (cork board)', app: 'projects', left: 74.6, top: 40.1, width: 4.9, height: 9.8 },
  { id: 'contact-note', label: 'Open Contact', app: 'contact', left: 25.6, top: 57.9, width: 5.9, height: 8.9 },
  { id: 'microphone', label: 'Open Contact (microphone)', app: 'contact', left: 70.3, top: 61.5, width: 4, height: 9.5 },
  { id: 'photos', label: 'Open After Hours', app: 'after-hours', left: 37.1, top: 18.7, width: 22, height: 11.9 },
  { id: 'certificate', label: 'Open Recognition', app: 'recognition', left: 61, top: 23.4, width: 6, height: 7.3 },
  { id: 'fragrances', label: 'Open Gear & Collections', app: 'gear', left: 79.4, top: 63.3, width: 20, height: 14.6 },
  { id: 'printer', label: 'Open Résumé', app: 'resume', left: 74.4, top: 63.7, width: 4.6, height: 4.8 }
];

export default function RoomPicture({ theme, onOpenApp, onOpenDesktop, onLoad, onError, leaving }) {
  return <div className={'room-picture' + (leaving ? ' is-leaving' : '')}>
    <div className="room-picture-frame">
      <PortfolioImage src={`/images/room/${theme === 'light' ? 'light' : 'dark'}.png`} alt="Kurt's desk: a beige computer, sticky notes, photos and a fragrance tray" loading="eager" decoding="sync" onLoad={onLoad} onError={onError} width={1440} height={900} />
      {onOpenApp && ROOM_HOTSPOTS.map(spot => <button key={spot.id} type="button" className="room-picture-spot" aria-label={spot.label} title={spot.label}
        style={{ left: spot.left + '%', top: spot.top + '%', width: spot.width + '%', height: spot.height + '%' }}
        onClick={() => (spot.app === 'desktop' ? onOpenDesktop() : onOpenApp(spot.app))} />)}
    </div>
  </div>;
}
