import { BoxGeometry, CylinderGeometry, PlaneGeometry, Vector3 } from 'three';
import { join, loft, softBox, turned } from './objectShapes';

export const MONITOR_CENTER_Y = 2.54;
export const MONITOR_SCREEN_Z = -0.86;
// The front of the frame, and how far its buttons sit below the middle of the body.
export const MONITOR_FRONT_Z = -0.7;
const BODY_Y = 2.48, F = MONITOR_FRONT_Z;
export const MONITOR_CHIN_Y = BODY_Y - 1.43;
const UP = MONITOR_CENTER_Y - BODY_Y; // the opening sits a little above the middle of the body

// A 1990s tube monitor: sloped frame round the glass, deep back that narrows, round foot.
export function monitorShapes() {
  const body = geometry => geometry.translate(0, BODY_Y, 0);
  const front = loft([[4.98, 3.22, 0.16, F - 0.5], [5, 3.24, 0.17, F - 0.12], [4.98, 3.22, 0.17, F - 0.05], [4.92, 3.16, 0.17, F - 0.012], [4.84, 3.08, 0.16, F], [4.84, 3.08, 0.16, F],
    [4.3, 2.72, 0.13, F, 0, UP], [4.3, 2.72, 0.13, F, 0, UP], [4.24, 2.66, 0.12, F - 0.012, 0, UP], [4.2, 2.62, 0.11, F - 0.035, 0, UP], [3.98, 2.42, 0.09, F - 0.135, 0, UP]]);
  const back = loft([[3.2, 2.2, 0.3, F - 2.3, 0, 0.12], [3.5, 2.4, 0.35, F - 2.15, 0, 0.12], [4.7, 2.95, 0.25, F - 1.45, 0, 0.02], [4.88, 3.12, 0.18, F - 1.25], [4.9, 3.14, 0.16, F - 0.5]]);
  const foot = turned([[0, 0], [1, 0], [1.02, 0.02], [1.02, 0.05], [0.98, 0.075], [0.62, 0.115], [0.6, 0.13], [0, 0.13]], 48).scale(1, 1, 0.82).translate(0, 0.785, -1.45);
  const slots = [];
  for (let i = 0; i < 16; i += 1) for (const side of [-1, 1]) slots.push(new BoxGeometry(0.012, 0.5, 0.035).translate(side * 2.445, 0.75, F - 0.68 - i * 0.05));
  for (let i = 0; i < 22; i += 1) slots.push(new BoxGeometry(0.045, 0.012, 0.42).translate(-1.6 + i * 0.09, 1.565, F - 0.95));
  // The glass bulges a little: only its normals bend, so the reflection curves while the desktop picture behind it stays flat.
  const glass = new PlaneGeometry(3.86, 2.3, 16, 10), { position, normal } = glass.attributes, bend = new Vector3();
  for (let i = 0; i < position.count; i += 1) normal.setXYZ(i, ...bend.set(position.getX(i) * 0.1, position.getY(i) * 0.12, 1).normalize());
  return {
    shell: join([body(front), body(back), body(softBox(3.15, 2.15, 0.1, 0.05, 2).translate(0, 0.12, F - 2.3)), foot]),
    mask: body(loft([[3.98, 2.42, 0.09, F - 0.135, 0, UP], [3.86, 2.3, 0.01, F - 0.17, 0, UP]])),
    // Seam, air slots and the dark behind the desktop picture.
    dark: join([loft([[4.93, 3.17, 0.16, F - 0.53], [4.93, 3.17, 0.16, F - 0.49]]), ...slots, new PlaneGeometry(3.9, 2.34).translate(0, UP, F - 0.172)].map(body)),
    glass: glass.translate(0, MONITOR_CENTER_Y, MONITOR_SCREEN_Z + 0.008),
    buttons: join([0, 1, 2, 3, 4].map(i => new CylinderGeometry(0.033, 0.036, 0.035, 16).rotateX(Math.PI / 2).translate(0.46 + i * 0.23, MONITOR_CHIN_Y, F + 0.02))),
    panel: softBox(1.22, 0.13, 0.02, 0.01).translate(0.92, MONITOR_CHIN_Y, F + 0.001),
    power: softBox(0.27, 0.15, 0.05, 0.02, 2).translate(1.98, MONITOR_CHIN_Y, F + 0.018),
    plate: softBox(0.46, 0.11, 0.014, 0.006).translate(-1.98, MONITOR_CHIN_Y, F + 0.004)
  };
}
