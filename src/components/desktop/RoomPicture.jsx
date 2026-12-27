import React from 'react';
import PortfolioImage from '../common/PortfolioImage';
import { useModal } from '../../context/ModalContext';
import { MICROPHONE, openGearPhoto, WALL_FRAMES } from './wallWork';

// The desk overview as still pictures, for PCs without usable WebGL (hardware acceleration off, blocked GPU, or a 3D crash).
// Without onOpenApp it is only looked at: it stands in for the 3D room until that is ready, then fades (`leaving`).
// Pictures come from scripts/capture-room-pictures.mjs at the 1440x900 overview pose.
// shortcut: hotspot boxes are hand-measured % of that capture; re-measure if the overview camera pose changes.
const FRAME_BOXES = {
  verve: [4.5, 18.8, 12.6, 13.2], betterSanJose: [18, 18.4, 12.4, 13.2], 'claude-ai-fluency': [6, 34.8, 8.1, 10], pmpcGenMdse: [15.6, 33.4, 11.3, 11.7], 'deped-sipp-ojt': [61.7, 18.9, 7, 7.9]
};
// `open` shows a dialog over the picture; the others open an app.
export const ROOM_HOTSPOTS = [
  { id: 'monitor', label: 'Open desktop', app: 'desktop', left: 33.2, top: 35.7, width: 32.1, height: 30.8 },
  { id: 'contact-note', label: 'Open Contact', app: 'contact', left: 25.6, top: 57.9, width: 5.9, height: 8.9 },
  { id: 'microphone', label: 'Open photo: ' + MICROPHONE.title, open: dialogs => openGearPhoto(MICROPHONE, dialogs), left: 70.3, top: 59, width: 4.1, height: 12.7 },
  { id: 'photos', label: 'Open After Hours', app: 'after-hours', left: 33.2, top: 12, width: 28.1, height: 11.1 },
  ...WALL_FRAMES.map(({ id, action, open }) => { const [left, top, width, height] = FRAME_BOXES[id]; return { id, label: action, open, left, top, width, height }; }),
  { id: 'fragrances', label: 'Open Gear & Collections', app: 'gear', left: 79.4, top: 63.3, width: 20, height: 14.6 },
  { id: 'printer', label: 'Open Résumé', app: 'resume', left: 74.4, top: 63.7, width: 4.6, height: 4.8 }
];

export default function RoomPicture({ theme, onOpenApp, onOpenDesktop, onLoad, onError, leaving }) {
  const dialogs = useModal();
  return <div className={'room-picture' + (leaving ? ' is-leaving' : '')}>
    <div className="room-picture-frame">
      <PortfolioImage src={`/images/room/${theme === 'light' ? 'light' : 'dark'}.png`} alt="Kurt's desk: a beige computer and a fragrance tray, with framed projects, certificates and photos on the wall" loading="eager" decoding="sync" onLoad={onLoad} onError={onError} width={1440} height={900} />
      {onOpenApp && ROOM_HOTSPOTS.map(spot => <button key={spot.id} type="button" className="room-picture-spot" aria-label={spot.label} title={spot.label}
        style={{ left: spot.left + '%', top: spot.top + '%', width: spot.width + '%', height: spot.height + '%' }}
        onClick={() => (spot.open ? spot.open(dialogs) : spot.app === 'desktop' ? onOpenDesktop() : onOpenApp(spot.app))} />)}
    </div>
  </div>;
}
