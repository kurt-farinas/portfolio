// Draws the small material pictures of the 3D room (wood, plaster, cloth, cork) and the soft shade spot.
// Every picture repeats without a seam, and the same input always gives the same picture.
// Usage: node scripts/make-room-textures.mjs, then node scripts/prepare-portfolio-assets.mjs
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { SHADE_FILE, SURFACES, SURFACE_FILES } from '../src/components/desktop/roomSurfaces.js';

const PUBLIC = new URL('../public', import.meta.url);
const wrap = (value, period) => ((value % period) + period) % period;
const mix = (a, b, t) => a + (b - a) * t;
const step = (from, to, value) => { const t = Math.min(1, Math.max(0, (value - from) / (to - from))); return t * t * (3 - 2 * t); };
const random = (x, y, seed) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1103515245);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
// Smooth noise 0..1 on a grid of px by py cells that joins up with itself.
function noise(x, y, px, py, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), fx = step(0, 1, x - ix), fy = step(0, 1, y - iy);
  const x0 = wrap(ix, px), x1 = wrap(ix + 1, px), y0 = wrap(iy, py), y1 = wrap(iy + 1, py);
  return mix(mix(random(x0, y0, seed), random(x1, y0, seed), fx), mix(random(x0, y1, seed), random(x1, y1, seed), fx), fy);
}
function layers(x, y, px, py, seed) {
  let sum = 0;
  for (let i = 0, k = 1, a = 0.5; i < 5; i += 1, k *= 2, a /= 2) sum += a * noise(x * k, y * k, px * k, py * k, seed + i);
  return sum;
}
const layered = (u, v, px, py, seed) => layers(u * px, v * py, px, py, seed);
const grey = value => [value, value, value];
const blend = (a, b, t) => a.map((value, i) => mix(value, b[i], t));

// u and v run 0..1 over the picture; cell counts are cells per room unit times SURFACES[kind].tile.
// height 0..1, tint = what the token colour is multiplied with, bump = how deep the height is.
const PLANKS = 8;
const RECIPES = {
  desk: {
    height: (u, v) => {
      const bend = layered(u, v, 6, 15, 1);
      return layers(u * 13, v * 75 + bend * 5, 13, 75, 11) * 0.7 + 0.3 * noise(u * 84, v * 476, 84, 476, 21);
    },
    tint: h => blend([0.5, 0.42, 0.36], [1.3, 1.2, 1.08], step(0.25, 0.72, h)), bump: 0.012
  },
  floor: {
    height: (u, v) => {
      const plank = Math.floor(u * PLANKS), across = u * PLANKS - plank;
      const gap = step(0, 0.03, across) * step(0, 0.03, 1 - across);
      const bend = layers(u * 9 + plank * 9, v * 5 + plank * 5, 9, 5, 31);
      return gap * (0.4 + 0.6 * layers(u * 60 + bend * 4, v * 13 + plank * 7, 60, 13, 41 + plank));
    },
    tint: (h, u) => {
      const plank = blend([0.62, 0.52, 0.45], [1.35, 1.22, 1.05], random(Math.floor(u * PLANKS), 3, 51));
      return blend(grey(0.22), plank.map(value => value * (0.65 + 0.7 * h)), step(0.02, 0.2, h));
    },
    bump: 0.03
  },
  wall: { height: (u, v) => layered(u, v, 40, 40, 61) * 0.6 + layered(u, v, 192, 192, 71) * 0.4, tint: (h, u, v) => grey(0.84 + 0.3 * layered(u, v, 6, 6, 81)), bump: 0.04 },
  rug: { height: (u, v) => 0.55 * noise(u * 144, v * 144, 144, 144, 91) + 0.45 * layered(u, v, 17, 17, 101), tint: h => grey(0.5 + 0.95 * h), bump: 0.03 },
  curtain: { height: (u, v) => 0.5 + 0.25 * Math.sin(u * 48 * Math.PI) * Math.sin(v * 48 * Math.PI) + 0.35 * (layered(u, v, 9, 9, 111) - 0.5), tint: h => grey(0.7 + 0.5 * h), bump: 0.006 },
  cork: { height: (u, v) => layered(u, v, 51, 51, 121), tint: h => grey(mix(0.45, 1.35, step(0.3, 0.65, h))), bump: 0.012 }
};

const toScreen = value => Math.round(255 * (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055));
const clamp = value => Math.min(1, Math.max(0, value));
async function save(file, pixels, size, options) {
  await sharp(pixels, { raw: { width: size, height: size, channels: 3 } }).webp({ effort: 6, ...options }).toFile(new URL('.' + file, PUBLIC + '/').pathname.replace(/^\/(\w:)/, '$1'));
}

await fs.mkdir(new URL('textures', PUBLIC + '/'), { recursive: true });
for (const [kind, { height, tint, bump }] of Object.entries(RECIPES)) {
  const { size, tile, gain } = SURFACES[kind];
  const heights = new Float64Array(size * size);
  const at = (x, y) => heights[wrap(y, size) * size + wrap(x, size)];
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) heights[y * size + x] = height((x + 0.5) / size, (y + 0.5) / size);
  const colour = Buffer.alloc(size * size * 3), normal = Buffer.alloc(size * size * 3);
  for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
    // Pictures are stored top row first; v runs upwards.
    const out = ((size - 1 - y) * size + x) * 3;
    tint(at(x, y), (x + 0.5) / size, (y + 0.5) / size).forEach((value, i) => { colour[out + i] = toScreen(clamp(value / gain)); });
    const slope = [(at(x + 1, y) - at(x - 1, y)) * size / tile[0] / 2 * bump, (at(x, y + 1) - at(x, y - 1)) * size / tile[1] / 2 * bump];
    const length = Math.hypot(...slope, 1);
    [-slope[0] / length, -slope[1] / length, 1 / length].forEach((value, i) => { normal[out + i] = Math.round((value * 0.5 + 0.5) * 255); });
  }
  await save(SURFACE_FILES[kind][0], colour, size, { quality: 82 });
  await save(SURFACE_FILES[kind][1], normal, size, { quality: 82 });
}
// One round spot, dark in the middle and gone at the rim; SoftShade stretches its middle to fit each object.
const SPOT = 128, spot = Buffer.alloc(SPOT * SPOT * 3);
for (let i = 0; i < SPOT * SPOT; i += 1) {
  const reach = Math.hypot((i % SPOT) + 0.5 - SPOT / 2, Math.floor(i / SPOT) + 0.5 - SPOT / 2) / (SPOT / 2 - 1);
  spot.fill(Math.round(255 * (1 - step(0, 1, reach)) ** 1.5), i * 3, i * 3 + 3);
}
await save(SHADE_FILE, spot, SPOT, { quality: 90 });
let total = 0;
for (const file of [...Object.values(SURFACE_FILES).flat(), SHADE_FILE]) {
  const { size } = await fs.stat(new URL('.' + file, PUBLIC + '/'));
  total += size; console.log(file, Math.round(size / 1024) + ' KB');
}
console.log(`13 pictures, ${Math.round(total / 1024)} KB together`);
