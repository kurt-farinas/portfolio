import { BoxGeometry, InstancedBufferAttribute, Shape } from 'three';
import { join, loft, outline, roundedHole, slab, softBox } from './objectShapes';

// A 101-key board. One key unit is U; the case is WIDTH by DEPTH and higher at the back.
const U = 0.139, GAP = 0.008, MIDDLE_X = 11.35, MIDDLE_Z = 2.75, BACK = 0.06;
export const KEYBOARD_WIDTH = 3.3, KEYBOARD_DEPTH = 1.2;
export const KEY_DROP = 0.012;

const row = (labels, x, z, widths = []) => labels.map((label, i) => { const width = widths[i] ?? 1, key = { label, units: width, deep: 1, left: x, z }; x += width; return key; });
const words = text => text.split(' ');
// Two signs on one key are written upper|lower.
const LAYOUT = [
  ...row(['Esc'], 0, 0), ...row(words('F1 F2 F3 F4'), 2, 0), ...row(words('F5 F6 F7 F8'), 6.5, 0), ...row(words('F9 F10 F11 F12'), 11, 0), ...row(words('Print Scroll Pause'), 15.35, 0),
  ...row([...words('~|` !|1 @|2 #|3 $|4 %|5 ^|6 &|7 *|8 (|9 )|0 _|- +|='), 'Backspace'], 0, 1.5, [...Array(13).fill(1), 2]), ...row(words('Insert Home PgUp'), 15.35, 1.5), ...row(words('Num / * -'), 18.7, 1.5),
  ...row(['Tab', ...'QWERTYUIOP', '{|[', '}|]', '||\\'], 0, 2.5, [1.5, ...Array(12).fill(1), 1.5]), ...row(words('Delete End PgDn'), 15.35, 2.5), ...row(words('7 8 9'), 18.7, 2.5),
  { label: '+', units: 1, deep: 2, left: 21.7, z: 3 },
  ...row(['Caps', ...'ASDFGHJKL', ':|;', '"|\'', 'Enter'], 0, 3.5, [1.75, ...Array(11).fill(1), 2.25]), ...row(words('4 5 6'), 18.7, 3.5),
  ...row(['Shift', ...'ZXCVBNM', '<|,', '>|.', '?|/', 'Shift'], 0, 4.5, [2.25, ...Array(10).fill(1), 2.75]), ...row(['↑'], 16.35, 4.5), ...row(words('1 2 3'), 18.7, 4.5),
  { label: 'Enter', units: 1, deep: 2, left: 21.7, z: 5 },
  ...row(['Ctrl'], 0, 5.5, [1.5]), ...row(['Alt', '', 'Alt'], 2.5, 5.5, [1.5, 7, 1.5]), ...row(['Ctrl'], 13.5, 5.5, [1.5]), ...row(words('← ↓ →'), 15.35, 5.5), ...row(words('0 .'), 18.7, 5.5, [2, 1])
];
// press = what the keyboard hook reports for the keys that move while typing.
export const KEYS = LAYOUT.map(({ label, units, deep, left, z }) => ({
  label, x: (left + units / 2 - MIDDLE_X) * U, z: (z - MIDDLE_Z) * U + BACK, width: units * U - GAP, depth: deep * U - GAP,
  grey: label.length > 1 ? !label.includes('|') : '↑←↓→/*-+'.includes(label) && label !== '',
  press: label === '' ? ' ' : /^[A-Z]$/.test(label) ? label : null
}));
export const keyHeight = (key, pressed) => 0.162 - key.z * 0.1 + key.z * key.z * 0.11 - (key.press !== null && key.press === pressed ? KEY_DROP : 0);
export const keyTilt = key => 0.02 - key.z * 0.22;

// One 1-unit cap with a hollowed top. Wider and deeper keys are the same cap with its edges moved out (capGrow), so every key keeps
// the same slopes; capAt is the key's place on the one picture that holds all letters.
function capGeometry() {
  const size = U - GAP, s = U * 0.3, h = 0.098, top = size - s;
  const cap = loft([[size, size, 0.012, 0], [size - s * 0.25, size - s * 0.22, 0.012, h * 0.45, 0, s * 0.06], [size - s * 0.9, size - s * 0.8, 0.0144, h * 0.93, 0, s * 0.16], [top, size - s * 0.9, 0.0144, h, 0, s * 0.16],
    [size - s * 1.25, size - s * 1.15, 0.012, h * 0.985, 0, s * 0.16], [top / 2, top / 2, 0.012, h * 0.944, 0, s * 0.16]], { steps: 2, capped: true }).rotateX(-Math.PI / 2);
  cap.setAttribute('uv', cap.attributes.position.clone()); // only switches the picture on; the real place comes from capAt
  cap.setAttribute('capGrow', new InstancedBufferAttribute(new Float32Array(KEYS.flatMap(key => [(key.width - size) / 2, (key.depth - size) / 2].map(value => Math.max(0, value) < 1e-6 ? 0 : value))), 2));
  cap.setAttribute('capAt', new InstancedBufferAttribute(new Float32Array(KEYS.flatMap(key => [key.x / KEYBOARD_WIDTH + 0.5, 0.5 - key.z / KEYBOARD_DEPTH])), 2));
  return cap;
}
// Moves the cap's edges out and finds its letters, inside three.js's own shader.
export function spreadCaps(shader) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec2 capGrow;\nattribute vec2 capAt;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed.xz += sign( position.xz ) * capGrow;
      vMapUv = capAt + transformed.xz * vec2( ${(1 / KEYBOARD_WIDTH).toFixed(6)}, ${(-1 / KEYBOARD_DEPTH).toFixed(6)} );`);
}

export function keyboardShapes() {
  // Side view of the case, pulled across its width.
  const side = outline([[-0.6, 0], [0.6, 0], [0.615, 0, 0.615, 0.02], [0.61, 0.075], [0.6, 0.1, 0.57, 0.102], [-0.3, 0.186], [-0.52, 0.24], [-0.59, 0.25, -0.6, 0.2], [-0.6, 0]]);
  const edge = KEYBOARD_WIDTH / 2 - 0.03;
  const plate = outline([[-edge, -0.52], [edge, -0.52], [edge, 0.52], [-edge, 0.52]], new Shape());
  // The raised rim is one plate with an opening per block of keys: [left, right, back, front] in key units.
  for (const [left, right, back, front] of [[0, 1, -0.5, 0.5], [2, 6, -0.5, 0.5], [6.5, 10.5, -0.5, 0.5], [11, 15, -0.5, 0.5], [15.35, 18.35, -0.5, 0.5], [0, 15, 1, 6], [15.35, 18.35, 1, 3], [16.35, 17.35, 4, 5], [15.35, 18.35, 5, 6], [18.7, 22.7, 1, 6]]) {
    plate.holes.push(roundedHole((right - left) * U + 0.02, (front - back) * U + 0.02, 0.02, ((left + right) / 2 - MIDDLE_X) * U, -(((back + front) / 2 - MIDDLE_Z) * U + BACK)));
  }
  const slope = 0.0995;
  return {
    cap: capGeometry(),
    case: join([slab(side, KEYBOARD_WIDTH, 0.018, 2).rotateY(-Math.PI / 2), slab(plate, 0.05, 0.008, 2, 4).rotateX(slope - Math.PI / 2).translate(0, 0.172, 0)]),
    under: new BoxGeometry(KEYBOARD_WIDTH - 0.1, 0.01, 1).rotateX(slope).translate(0, 0.153, 0),
    lights: join([0, 1, 2].map(i => softBox(0.05, 0.012, 0.022, 0.005).rotateX(0.1).translate((19.2 + i * 1.3 - MIDDLE_X) * U, 0.238, -0.33)))
  };
}
