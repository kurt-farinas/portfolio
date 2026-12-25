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
// Where to rest the pointer to have a thing under it: the head turns a little toward a pointer near an edge
// (0.17 and 0.09 rad, nothing in the middle quarter), so the thing moves while the pointer goes to it.
export function pointAt(width, height, thing) {
  const still = value => Math.sign(value) * Math.max(0, Math.abs(value) - 0.25) / 0.75;
  let [x, y] = seatPoint(width, height, thing);
  for (let i = 0; i < 40; i += 1) {
    const [nextX, nextY] = seatPoint(width, height, thing, [0.17 * still(x / width * 2 - 1), 0.09 * still(1 - y / height * 2)]);
    x += (nextX - x) / 2; y += (nextY - y) / 2;
  }
  return [x, y];
}
// Middles of things on and round the desk.
export const THINGS = {
  glass: [0, 2.54, -0.86], wall: [-1.5, 6.3, -5], projectsNote: [2.74, 2.94, -0.68], contactNote: [-2.64, 1.64, -0.68],
  photo: [-1.24, 4.8, -4.84], otherPhoto: [0.38, 4.75, -4.84], window: [4.6, 4.3, -4.85], duck: [1.7, 4.24, -1.1],
  hawas: [3.87, 1.14, 0.26], power: [1.99, 1.05, -0.69]
};
