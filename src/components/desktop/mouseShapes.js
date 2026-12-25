import { CylinderGeometry, Float32BufferAttribute } from 'three';
import { fromPoints, join, tube } from './objectShapes';

const LENGTH = 0.8, ACROSS = 32, ALONG = 24;
// Along the mouse, t runs from 0 (buttons) to 1 (palm). Its width and height there, before the ends round off.
const widthAt = t => 0.37 + 0.13 * Math.sin(Math.min(1, t * 1.25) * Math.PI / 2) ** 2;
const heightAt = t => 0.1 + 0.125 * Math.sin(t ** 0.95 * Math.PI * 0.84);
const eased = (i, steps) => 0.5 - 0.5 * Math.cos(i / steps * Math.PI);
const rounded = (t, power, root) => Math.max(0, 1 - Math.abs(2 * t - 1) ** power) ** root;
const halfWidth = t => widthAt(t) * rounded(t, 3.2, 1 / 3.2) / 2;

function shell() {
  const position = [], uv = [], index = [];
  for (let j = 0; j <= ALONG; j += 1) for (let i = 0; i <= ACROSS; i += 1) {
    const t = eased(j, ALONG), angle = Math.PI * (1 - i / ACROSS), side = Math.cos(angle);
    const x = Math.sign(side) * Math.abs(side) ** (2 / 3.2) * halfWidth(t);
    position.push(x, Math.max(0, Math.sin(angle)) ** 0.8 * heightAt(t) * rounded(t, 5, 0.42) + 0.035, (t - 0.5) * LENGTH);
    uv.push(x / 0.62 + 0.5, 1 - t);
    if (j < ALONG && i < ACROSS) { const a = j * (ACROSS + 1) + i, b = a + ACROSS + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const geometry = fromPoints(position, index);
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  return geometry;
}

// The base plate: the shell's own outline, a little wider, pulled up into a low wall.
function skirt() {
  const steps = 28, edge = [];
  for (let k = 0; k < 2 * steps; k += 1) { const t = eased(k < steps ? k : 2 * steps - k, steps); edge.push([(k < steps ? 1 : -1) * halfWidth(t) * 1.02, (t - 0.5) * LENGTH * 1.02]); }
  const position = [], index = [], count = edge.length;
  [[0, 0.95], [0.0135, 1], [0.045, 1], [0.045, 0.9]].forEach(([y, scale]) => edge.forEach(([x, z]) => position.push(x * scale, y, z * scale)));
  for (let row = 0; row < 3; row += 1) for (let i = 0; i < count; i += 1) { const a = row * count + i, b = row * count + (i + 1) % count; index.push(a, a + count, b, b, a + count, b + count); }
  return fromPoints(position, index);
}

export function mouseShapes() {
  return {
    shell: shell(), skirt: skirt(),
    // The sleeve and the cord, running behind the monitor's foot.
    cord: join([new CylinderGeometry(0.022, 0.032, 0.1, 12).rotateX(-Math.PI / 2).translate(0, 0.055, -0.43), tube([[0, 0.055, -0.45], [0.02, 0.03, -0.7], [0.2, 0.02, -1], [0.05, 0.02, -1.5], [-0.5, 0.02, -2.1], [-1, 0.02, -2.6]], 0.016, 60, 6)])
  };
}
