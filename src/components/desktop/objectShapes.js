import { BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, LatheGeometry, Path, Shape, TubeGeometry, Vector2, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Shape helpers for the desk objects. Everything is drawn in code; no downloaded models.

export function fromPoints(position, index) {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(position, 3));
  if (index) geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

// Points around a rounded rectangle, always the same number, so rings can be joined into one skin.
function ring(width, height, radius, steps) {
  const r = Math.min(radius, width / 2, height / 2), points = [];
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], quarter) => {
    for (let i = 0; i <= steps; i += 1) {
      const angle = (quarter + i / steps) * Math.PI / 2;
      points.push([sx * (width / 2 - r) + Math.cos(angle) * r, sy * (height / 2 - r) + Math.sin(angle) * r]);
    }
  });
  return points;
}

// Joins rings [width, height, radius, z, shiftX, shiftY] along z into one skin. A ring given twice makes a sharp edge there.
export function loft(rings, { steps = 8, capped = false } = {}) {
  const position = [], index = [], count = 4 * (steps + 1);
  rings.forEach(([width, height, radius, z, dx = 0, dy = 0]) => ring(width, height, radius, steps).forEach(([x, y]) => position.push(x + dx, y + dy, z)));
  for (let row = 0; row < rings.length - 1; row += 1) for (let i = 0; i < count; i += 1) {
    const a = row * count + i, b = row * count + (i + 1) % count;
    index.push(a, b, b + count, a, b + count, a + count);
  }
  if (capped) {
    const [, , , z, dx = 0, dy = 0] = rings.at(-1), last = (rings.length - 1) * count, middle = position.length / 3;
    position.push(dx, dy, z);
    for (let i = 0; i < count; i += 1) index.push(middle, last + i, last + (i + 1) % count);
  }
  return fromPoints(position, index);
}

// [x, y] draws a line, 4 numbers a simple curve, 6 numbers an S curve.
export function outline([start, ...points], target = new Shape()) {
  target.moveTo(...start);
  points.forEach(point => (point.length === 2 ? target.lineTo(...point) : point.length === 4 ? target.quadraticCurveTo(...point) : target.bezierCurveTo(...point)));
  return target;
}
export function roundedHole(width, height, r, x, y) {
  const left = x - width / 2, low = y - height / 2, right = left + width, high = low + height;
  return outline([[left + r, low], [right - r, low], [right, low, right, low + r], [right, high - r], [right, high, right - r, high], [left + r, high], [left, high, left, high - r], [left, low + r], [left, low, left + r, low]], new Path());
}
// A flat outline with a soft edge all around, centred on z = 0.
export function slab(shape, depth, bevel, bevelSegments = 3, curveSegments = 10) {
  return new ExtrudeGeometry(shape, { depth: Math.max(0.001, depth - 2 * bevel), bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments, curveSegments }).translate(0, 0, bevel - depth / 2);
}
export const turned = (points, segments = 32) => new LatheGeometry(points.map(point => new Vector2(...point)), segments);
export const tube = (points, radius, segments, sides = 7) => new TubeGeometry(new CatmullRomCurve3(points.map(point => new Vector3(...point))), segments, radius, sides);
export const softBox = (width, height, depth, radius, segments = 1) => new RoundedBoxGeometry(width, height, depth, segments, radius);

// One geometry from several, for parts that share a colour.
export function join(parts) {
  const plain = parts.map(part => {
    const flat = part.index ? part.toNonIndexed() : part;
    if (flat !== part) part.dispose();
    Object.keys(flat.attributes).forEach(name => { if (!['position', 'normal', 'uv'].includes(name)) flat.deleteAttribute(name); });
    if (!flat.attributes.uv) flat.setAttribute('uv', new Float32BufferAttribute(new Float32Array(flat.attributes.position.count * 2), 2));
    return flat;
  });
  const geometry = mergeGeometries(plain);
  plain.forEach(part => part.dispose());
  return geometry;
}
