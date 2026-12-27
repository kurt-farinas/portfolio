import { PerspectiveCamera, Vector3 } from 'three';

// Where a point of the room lands in the window, seen from the chair. The numbers are written out, not read from the site's code.
// `turn` is how far the head is turned right and up, in radians.
export function seatPoint(width, height, [x, y, z], turn = [0, 0]) {
  const camera = new PerspectiveCamera(47, width / height, 0.1, 100);
  // The chair rolls back along its line of sight (0.03, 0.11, 0.99) in windows narrower than about 2.1 to 1.
  const back = Math.max(0, 13.09 * height / width - 6.23);
  camera.position.set(0.35 + 0.0345 * back, 3.45 + 0.1144 * back, 6.3 + 0.9928 * back);
  camera.lookAt(new Vector3(0.1, 2.62, -0.9));
  camera.rotateOnWorldAxis(new Vector3(0, 1, 0), -turn[0]); camera.rotateX(turn[1]);
  camera.updateMatrixWorld();
  const p = new Vector3(x, y, z).project(camera);
  return [(p.x + 1) * width / 2, (1 - p.y) * height / 2];
}
// Middles of things on and round the desk.
export const THINGS = {
  glass: [0, 2.54, -0.86], wall: [-1.5, 6.3, -5], contactNote: [-2.64, 1.64, -0.68],
  photo: [-1.71, 5.55, -4.84], window: [4.6, 4.3, -4.85], duck: [1.7, 4.24, -1.1],
  verve: [-7.2, 4.95, -4.88], sanJose: [-4.72, 5, -4.88], fluency: [-7.45, 3.32, -4.88], store: [-5.35, 3.38, -4.88], ojt: [2.66, 5.2, -4.88],
  microphone: [3.05, 1.3, -1.15], hawas: [3.87, 1.14, 0.26], power: [1.99, 1.05, -0.69],
  keyboard: [0, 0.96, 1.28], backKeys: [0.92, 0.98, 0.8], mouse: [2.14, 0.9, 1.25]
};
