import { BoxGeometry, Color, ConeGeometry, CylinderGeometry, Float32BufferAttribute, Path, Shape, SphereGeometry, TorusGeometry } from 'three';
import { fromPoints, join, outline, slab, softBox, turned } from './objectShapes';

// The four perfumes, shaped from Kurt's Gear photos. Each is about 1 unit tall and stands on y = 0; the tray shows them at 0.75.

// Cuts tall triangles in half until a colour can change along the height.
function cutByHeight(geometry, tallest) {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  let todo = [], done = [];
  const { array } = flat.attributes.position;
  for (let i = 0; i < array.length; i += 9) todo.push([0, 3, 6].map(k => [array[i + k], array[i + k + 1], array[i + k + 2]]));
  while (todo.length) {
    const next = [];
    for (const triangle of todo) {
      const heights = triangle.map(point => point[1]);
      if (Math.max(...heights) - Math.min(...heights) < tallest) { done.push(...triangle.flat()); continue; }
      const half = (a, b) => a.map((value, k) => (value + b[k]) / 2), [a, b, c] = triangle, ab = half(a, b), bc = half(b, c), ca = half(c, a);
      next.push([a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]);
    }
    todo = next;
  }
  geometry.dispose();
  return fromPoints(done);
}
// The perfume inside: its colour changes with the height, as in the photos. stops = [[height, colour], ...] from the bottom up.
export function paintByHeight(geometry, stops) {
  const { position } = geometry.attributes, colour = [], [low, high] = [new Color(), new Color()];
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i), next = Math.min(stops.length - 1, Math.max(1, stops.findIndex(([height]) => height > y) === -1 ? stops.length - 1 : stops.findIndex(([height]) => height > y)));
    const [[from, a], [to, b]] = [stops[next - 1], stops[next]];
    colour.push(...low.set(a).lerp(high.set(b), Math.min(1, Math.max(0, (y - from) / (to - from)))).toArray());
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colour, 3));
}

export function hawasShapes() {
  // The same rounded shoulders for the glass (1) and the perfume in it (0.92).
  const body = (scale, lift = 0) => {
    const w = 0.31 * scale, m = 0.335 * scale, middle = 0.42 + lift, low = 0.42 - 0.42 * scale + lift, high = 0.42 + 0.4 * scale + lift;
    return outline([[-w * 0.62, low], [w * 0.62, low], [m, low, m, low + 0.2 * scale], [m * 1.02, middle, w * 0.93, high - 0.12 * scale], [w * 0.9, high, w * 0.6, high], [-w * 0.6, high], [-w * 0.9, high, -w * 0.93, high - 0.12 * scale], [-m * 1.02, middle, -m, low + 0.2 * scale], [-m, low, -w * 0.62, low]]);
  };
  const rope = [0.975, 1.02, 1.065, 1.105].map((y, i) => new TorusGeometry(0.132 + i * 0.002, 0.025, 8, 28).rotateX(Math.PI / 2 + (i % 2 ? 0.05 : -0.04)).translate(0, y, 0));
  return {
    juice: cutByHeight(slab(body(0.92, 0.005), 0.24, 0.08, 3, 8), 0.12),
    glass: slab(body(1), 0.34, 0.11, 5, 10),
    base: softBox(0.42, 0.05, 0.22, 0.024, 2).translate(0, 0.045, 0),
    collar: new CylinderGeometry(0.085, 0.1, 0.05, 24).translate(0, 0.815, 0),
    cap: join([turned([[0, 0.81], [0.1, 0.81], [0.105, 0.83], [0.128, 0.98], [0.13, 1.1], [0, 1.1]], 28), ...rope])
  };
}

export function afnanShapes() {
  // The house crest is their artwork, so the seal carries a plain wreath.
  const leaves = Array.from({ length: 22 }, (_, i) => { const turn = i / 22 * Math.PI * 2; return new SphereGeometry(0.018, 6, 4).scale(1, 0.5, 0.6).rotateZ(turn + 0.6).translate(Math.cos(turn) * 0.078, Math.sin(turn) * 0.078, 0); });
  return {
    body: slab(outline([[-0.31, 0.02], [0, -0.005, 0.31, 0.02], [0.315, 0.7], [0.3, 0.74, 0.2, 0.755], [0, 0.775, -0.2, 0.755], [-0.3, 0.74, -0.315, 0.7], [-0.31, 0.02]]), 0.3, 0.035, 3),
    black: join([turned([[0, 0.75], [0.088, 0.75], [0.088, 0.795], [0.078, 0.8], [0.08, 0.81], [0.08, 0.985], [0.072, 1], [0, 1]], 28), new TorusGeometry(0.163, 0.016, 10, 40).translate(0, 1, 0)]),
    seal: join([new CylinderGeometry(0.066, 0.072, 0.024, 24).rotateX(Math.PI / 2), ...leaves]).translate(0.16, 0.55, 0.155)
  };
}

// Eight-sided layers [height, width, depth, corner] joined with flat faces.
function eightSided(...layers) {
  const rings = layers.map(([y, width, depth, corner]) => {
    const w = width / 2, d = depth / 2;
    return [[w - corner, d], [w, d - corner], [w, corner - d], [w - corner, -d], [corner - w, -d], [-w, corner - d], [-w, d - corner], [corner - w, d]].map(([x, z]) => [x, y, z]);
  });
  const position = [];
  for (let i = 0; i < 8; i += 1) {
    const next = (i + 1) % 8;
    for (let row = 0; row < rings.length - 1; row += 1) {
      const [a, b, c, d] = [rings[row][next], rings[row][i], rings[row + 1][i], rings[row + 1][next]];
      position.push(...a, ...c, ...b, ...a, ...d, ...c);
    }
    const top = rings.at(-1);
    position.push(0, top[0][1], 0, ...top[i], ...top[next]);
  }
  return fromPoints(position);
}
export const BRUN_LEAN = -0.045; // its front leans back a little, and so do the badge and the name on it
export function brunShapes() {
  const badge = geometry => geometry.rotateX(BRUN_LEAN).translate(0, 0.6, 0.147);
  return {
    body: eightSided([0.075, 0.47, 0.33, 0.1], [0.76, 0.37, 0.27, 0.08]),
    gold: join([
      eightSided([0, 0.45, 0.31, 0.1], [0.015, 0.48, 0.34, 0.1], [0.06, 0.485, 0.345, 0.1], [0.075, 0.475, 0.335, 0.1]),
      eightSided([0.76, 0.38, 0.28, 0.08], [0.775, 0.385, 0.285, 0.08], [0.79, 0.34, 0.25, 0.08]), eightSided([0.865, 0.3, 0.23, 0.06], [0.89, 0.31, 0.24, 0.06], [0.9, 0.29, 0.22, 0.06]),
      turned([[0.12, 0.79], [0.142, 0.81], [0.142, 0.84], [0.12, 0.865]], 28),
      badge(new BoxGeometry(0.142, 0.142, 0.016)), badge(new ConeGeometry(0.098, 0.035, 4).toNonIndexed().rotateY(Math.PI / 4).rotateX(Math.PI / 2).translate(0, 0, 0.022))
    ]),
    cap: eightSided([0.9, 0.32, 0.25, 0.07], [0.925, 0.355, 0.275, 0.08], [1.075, 0.355, 0.275, 0.08], [1.1, 0.32, 0.245, 0.07]),
    stone: badge(softBox(0.055, 0.055, 0.02, 0.004).translate(0, 0, 0.034))
  };
}

export function jaguarShapes() {
  // One arch, drawn smaller each time: chrome frame, glass, perfume.
  const arch = (inset, target = new Shape()) => {
    const w = 0.33 - inset, low = 0.04 + inset, high = 0.73 - inset * 0.8, bend = 0.52;
    return outline([[-w, low], [w, low], [w, bend], [w, high - 0.02, w * 0.55, high + 0.005], [w * 0.3, high + 0.02, 0.1, high + 0.02], [-0.1, high + 0.02], [-w * 0.3, high + 0.02, -w * 0.55, high + 0.005], [-w, high - 0.02, -w, bend], [-w, low]], target);
  };
  const frame = arch(0); frame.holes.push(arch(0.048, new Path()));
  return {
    chrome: join([
      slab(frame, 0.3, 0.022, 3, 12), slab(outline([[-0.335, 0], [0, -0.03, 0.335, 0], [0.335, 0.05], [0, 0.03, -0.335, 0.05], [-0.335, 0]]), 0.31, 0.012, 2).translate(0, 0.025, 0),
      turned([[0.17, 0.735], [0.13, 0.755], [0.108, 0.79], [0.1, 0.83], [0.1, 0.85], [0.112, 0.855], [0.112, 0.875], [0.1, 0.88]], 32)
    ]),
    // Ten flat sides, like the real cap.
    cap: (() => { const cap = turned([[0.106, 0.88], [0.108, 1.05], [0.095, 1.075], [0, 1.08]], 10).toNonIndexed(); cap.computeVertexNormals(); return cap; })(),
    juice: cutByHeight(slab(arch(0.085), 0.15, 0.04, 2, 8), 0.12),
    glass: slab(arch(0.044), 0.25, 0.05, 4, 10)
  };
}
