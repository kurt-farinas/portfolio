// Draws the small material pictures of the 3D room (wood, plaster, cloth, cork), the soft shade spot and the picture that shiny
// desk objects reflect. Every material picture repeats without a seam, and the same input always gives the same picture.
// Usage: node scripts/make-room-textures.mjs, then node scripts/prepare-portfolio-assets.mjs
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { REFLECTION_FILE, REFLECTION_GAIN, SHADE_FILE, SURFACES, SURFACE_FILES } from '../src/components/desktop/roomSurfaces.js';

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
async function save(file, pixels, [width, height], options) {
  await sharp(pixels, { raw: { width, height, channels: 3 } }).webp({ effort: 6, ...options }).toFile(new URL('.' + file, PUBLIC + '/').pathname.replace(/^\/(\w:)/, '$1'));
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
  await save(SURFACE_FILES[kind][0], colour, [size, size], { quality: 82 });
  await save(SURFACE_FILES[kind][1], normal, [size, size], { quality: 82 });
}
// One round spot, dark in the middle and gone at the rim; SoftShade stretches its middle to fit each object.
const SPOT = 128, spot = Buffer.alloc(SPOT * SPOT * 3);
for (let i = 0; i < SPOT * SPOT; i += 1) {
  const reach = Math.hypot((i % SPOT) + 0.5 - SPOT / 2, Math.floor(i / SPOT) + 0.5 - SPOT / 2) / (SPOT / 2 - 1);
  spot.fill(Math.round(255 * (1 - step(0, 1, reach)) ** 1.5), i * 3, i * 3 + 3);
}
await save(SHADE_FILE, spot, [SPOT, SPOT], { quality: 90 });

// The reflection. Walls, desk and floor are big flat planes; the window, lamp, screen and the light parts of the room behind the
// visitor are cards. [width, height, colour, strength, centre, turn].
const linear = hex => [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const EYE = [2, 1.9, 1.6];
const CARDS = [
  [1.4, 1, '#ffae6a', 14, [4.45, 5.35, -4.7]], [1.4, 1, '#ffae6a', 14, [5.95, 5.35, -4.7]], [1.4, 1, '#ff9a5c', 9, [4.45, 4.25, -4.7]], [1.4, 1, '#ff9a5c', 9, [5.95, 4.25, -4.7]],
  [0.5, 0.5, '#ffd9a0', 30, [-3.45, 1.75, -0.1]], [3.8, 2.2, '#9fc0c0', 0.8, [0, 2.54, -0.8]],
  [7, 5, '#d9a273', 2.2, [-7, 4.5, 10], 0.5], [1.2, 5, '#ffe2bd', 5, [-2.2, 4, 11]], [1, 5, '#ffd0a0', 4, [13, 3.5, 3], 1.4], [1, 4, '#ffd0a0', 3, [-8.5, 3, 3], 1.4], [3, 5, '#ffb27a', 1.8, [9, 4, 9], 0.6]
].map(([width, height, colour, strength, centre, turn = 0]) => ({ width, height, colour: linear(colour).map(value => value * strength), centre, side: [Math.cos(turn), 0, -Math.sin(turn)], out: [Math.sin(turn), 0, Math.cos(turn)] }));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = a => { const length = Math.hypot(...a); return a.map(value => value / length); };
function seen(way) {
  let near = Infinity, colour = [0.04, 0.03, 0.022]; // the dark room behind the visitor
  const plane = (axis, place, hit) => { const far = (place - EYE[axis]) / way[axis]; if (far > 0 && far < near) { const at = way.map((value, i) => EYE[i] + value * far), found = hit(at); if (found) { near = far; colour = found; } } };
  plane(1, 0.78, ([x, , z]) => Math.abs(x) < 6 && Math.abs(z) < 3.4 && [0.2, 0.08, 0.035]);
  plane(1, -1.5, () => [0.03, 0.018, 0.012]);
  plane(2, -5, () => [0.04, 0.04, 0.032]);
  for (const { width, height, colour: light, centre, side, out } of CARDS) {
    const from = centre.map((value, i) => value - EYE[i]), far = dot(from, out) / dot(way, out);
    if (!(far > 0 && far < near)) continue;
    const at = way.map((value, i) => value * far - from[i]);
    if (Math.abs(dot(at, side)) < width / 2 && Math.abs(at[1]) < height / 2) { near = far; colour = light; }
  }
  return colour;
}
// Faces and their order as in three.js (cube_uv_reflection_fragment): +x, +y, +z, then -x, -y, -z.
const FACES = [(u, v) => [1, v, u], (u, v) => [-u, 1, -v], (u, v) => [-u, v, 1], (u, v) => [-1, v, -u], (u, v) => [-u, -1, v], (u, v) => [u, v, -1]];
const FACE = 128, WIDE = 3 * FACE, HIGH = 4 * FACE;
const mirror = Buffer.alloc(WIDE * HIGH * 3);
// The whole view as 6 x 64 x 64 pixels, each with the share of the sphere it covers, for the very blurred copies.
const VIEW = FACES.flatMap(face => Array.from({ length: 4096 }, (_, i) => {
  const at = face(((i % 64) + 0.5) / 32 - 1, (Math.floor(i / 64) + 0.5) / 32 - 1), way = unit(at);
  return [...way, ...seen(way).map(value => value * Math.hypot(...at) ** -3), Math.hypot(...at) ** -3];
}));
// [face size, how many blurred copies of that size come before it, roughness three.js expects there]
const COPIES = [[128, 0, 0], [64, 0, 0.108], [32, 0, 0.152], [16, 0, 0.21], [16, 1, 0.305], [16, 2, 0.4], [16, 3, 0.533], [16, 4, 0.667], [16, 5, 0.8], [16, 6, 1]];
for (const [size, before, rough] of COPIES) {
  const left = 3 * 16 * before, low = 4 * (FACE - size), count = rough ? 512 : 9, spread = rough ** 4;
  FACES.forEach((face, index) => {
    for (let y = 0; y < size; y += 1) for (let x = 0; x < size; x += 1) {
      // Each face carries a border of one pixel that repeats its neighbour.
      const way = (dx, dy) => unit(face(((x + dx - 1) / (size - 2)) * 2 - 1, ((y + dy - 1) / (size - 2)) * 2 - 1));
      const middle = way(0.5, 0.5), sum = [0, 0, 0];
      const across = unit(Math.abs(middle[1]) < 0.99 ? [middle[2], 0, -middle[0]] : [0, middle[2], -middle[1]]);
      const up = [middle[1] * across[2] - middle[2] * across[1], middle[2] * across[0] - middle[0] * across[2], middle[0] * across[1] - middle[1] * across[0]];
      let weight = 0;
      if (size === 16) for (const pixel of VIEW) {
        const facing = middle[0] * pixel[0] + middle[1] * pixel[1] + middle[2] * pixel[2];
        if (facing <= 0) continue;
        const part = facing / (((1 + facing) / 2) * (spread - 1) + 1) ** 2;
        sum[0] += pixel[3] * part; sum[1] += pixel[4] * part; sum[2] += pixel[5] * part; weight += pixel[6] * part;
      } else for (let i = 0; i < count; i += 1) {
        let look = null, part = 1;
        if (rough) {
          // Spread like light on a surface this rough (GGX): the reflection of a view from straight above.
          const slice = (i + 0.5) / count, tilt = Math.sqrt((1 - slice) / (1 + (spread - 1) * slice)), around = i * 2.399963;
          const lean = Math.sqrt(1 - tilt * tilt) * 2 * tilt;
          part = 2 * tilt * tilt - 1;
          if (part <= 0) continue;
          look = middle.map((value, k) => value * part + across[k] * lean * Math.cos(around) + up[k] * lean * Math.sin(around));
        } else look = way((i % 3) / 3 + 1 / 6, Math.floor(i / 3) / 3 + 1 / 6);
        seen(look).forEach((value, k) => { sum[k] += value * part; });
        weight += part;
      }
      const row = low + y + (index > 2 ? size : 0), column = left + x + (index % 3) * size;
      sum.forEach((value, k) => { mirror[((HIGH - 1 - row) * WIDE + column) * 3 + k] = toScreen(clamp(value / weight / REFLECTION_GAIN)); });
    }
  });
}
await save(REFLECTION_FILE, mirror, [WIDE, HIGH], { lossless: true });
let total = 0;
for (const file of [...Object.values(SURFACE_FILES).flat(), SHADE_FILE, REFLECTION_FILE]) {
  const { size } = await fs.stat(new URL('.' + file, PUBLIC + '/'));
  total += size; console.log(file, Math.round(size / 1024) + ' KB');
}
console.log(`14 pictures, ${Math.round(total / 1024)} KB together`);
