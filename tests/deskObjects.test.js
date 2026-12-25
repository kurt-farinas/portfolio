import { describe, expect, it } from 'vitest';
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from 'three';
import { KEYS, KEY_DROP, keyHeight, keyboardShapes } from '../src/components/desktop/keyboardShapes';
import { monitorShapes } from '../src/components/desktop/monitorShapes';
import { afnanShapes, brunShapes, hawasShapes, jaguarShapes, paintByHeight } from '../src/components/desktop/bottleShapes';
import { microphoneShapes } from '../src/components/desktop/DeskMicrophone';
import { mouseShapes } from '../src/components/desktop/mouseShapes';

const box = geometry => { geometry.computeBoundingBox(); return geometry.boundingBox; };
const triangles = geometry => (geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3;

describe('1990s keyboard', () => {
  it('has the 101 keys of its time, none on top of another and all on the case', () => {
    expect(KEYS).toHaveLength(101);
    for (const key of KEYS) {
      expect(Math.abs(key.x) + key.width / 2).toBeLessThan(1.65);
      expect(Math.abs(key.z) + key.depth / 2).toBeLessThan(0.6);
      const touching = KEYS.filter(other => other !== key && Math.abs(other.x - key.x) < (other.width + key.width) / 2 - 1e-6 && Math.abs(other.z - key.z) < (other.depth + key.depth) / 2 - 1e-6);
      expect(touching).toEqual([]);
    }
  });

  it('presses exactly one key for every letter and the space bar, and only that key goes down', () => {
    for (const name of [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ' ']) {
      expect(KEYS.filter(key => keyHeight(key, name) !== keyHeight(key, ''))).toHaveLength(1);
      const key = KEYS.find(item => item.press === name);
      expect(keyHeight(key, '') - keyHeight(key, name)).toBeCloseTo(0.012);
    }
    expect(KEY_DROP).toBe(0.012);
  });

  it('stretches wide keys at their edges only, so a space bar has the same slopes as a letter', () => {
    const { cap } = keyboardShapes();
    const grow = cap.attributes.capGrow, space = KEYS.findIndex(key => key.press === ' '), letter = KEYS.findIndex(key => key.press === 'A');
    // One key unit is 0.139: the space bar is 7 units wide, so each side moves out by 6 / 2 x 0.139.
    expect(grow.getX(space)).toBeCloseTo(0.417);
    expect(grow.getX(letter)).toBe(0);
    expect(box(cap).max.x).toBeLessThan(0.0695);
  });
});

describe('1990s monitor', () => {
  it('keeps every corner of the 3.84 by 2.28 desktop picture in view', () => {
    const { shell, mask, dark } = monitorShapes();
    const solid = [shell, mask, dark].map(geometry => new Mesh(geometry, new MeshBasicMaterial({ side: DoubleSide })));
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]]) {
      const ray = new Raycaster(new Vector3(x * 1.919, 2.54 + y * 1.139, 5), new Vector3(0, 0, -1));
      const first = ray.intersectObjects(solid)[0];
      expect(first.point.z).toBeLessThan(-0.86);
      expect(first.point.z).toBeGreaterThan(-0.9);
    }
  });

  it('stands on the desk with its frame in front of the glass', () => {
    const { shell } = monitorShapes();
    const { min, max } = box(shell);
    expect(min.y).toBeCloseTo(0.785);
    // The round foot reaches further forward, so look at the frame alone: everything above it.
    const { array } = shell.attributes.position;
    let front = -9;
    for (let i = 0; i < array.length; i += 3) if (array[i + 1] > 1) front = Math.max(front, array[i + 2]);
    expect(front).toBeCloseTo(-0.7);
    expect(max.x - min.x).toBeCloseTo(5, 1);
  });

  it('stays light enough to draw together with the keyboard', () => {
    const monitor = Object.values(monitorShapes()).reduce((sum, geometry) => sum + triangles(geometry), 0);
    const { cap, ...rest } = keyboardShapes();
    const keyboard = triangles(cap) * 101 + Object.values(rest).reduce((sum, geometry) => sum + triangles(geometry), 0);
    expect(monitor).toBeLessThan(8000);
    expect(keyboard).toBeLessThan(18000);
  });
});

describe('1990s mouse', () => {
  it('has a shell on its skirt and a cord that ends behind the monitor', () => {
    const { shell, skirt, cord } = mouseShapes();
    expect(box(skirt).min.y).toBeCloseTo(0);
    expect(box(shell).max.y).toBeGreaterThan(0.2);
    expect(box(shell).max.z - box(shell).min.z).toBeCloseTo(0.8);
    // The mouse stands at z 1.25, turned 0.25; the frame's front is at z -0.7 and the body reaches x 2.5.
    const { array } = cord.attributes.position, end = [array[array.length - 3], array[array.length - 1]];
    const x = 2.14 + end[0] * Math.cos(0.25) - end[1] * Math.sin(0.25), z = 1.25 + end[0] * Math.sin(0.25) + end[1] * Math.cos(0.25);
    expect(z).toBeLessThan(-0.75);
    expect(x).toBeLessThan(2.5);
    expect(triangles(shell) + triangles(skirt) + triangles(cord)).toBeLessThan(4000);
  });
});

describe('perfumes and microphone', () => {
  const bottles = [hawasShapes, afnanShapes, brunShapes, jaguarShapes];
  it('stands every bottle on the tray, about 1 unit tall and inside its own 0.52 / 0.75 wide place', () => {
    for (const shapes of bottles.map(build => Object.values(build()))) {
      const boxes = shapes.map(box);
      expect(Math.abs(Math.min(...boxes.map(({ min }) => min.y)))).toBeLessThan(0.02);
      expect(Math.max(...boxes.map(({ max }) => max.y))).toBeGreaterThan(1.05);
      expect(Math.max(...boxes.map(({ max }) => max.y))).toBeLessThan(1.2);
      expect(Math.max(...boxes.map(({ max, min }) => max.x - min.x))).toBeLessThan(0.69);
    }
  });

  it('keeps the perfume inside its glass', () => {
    for (const { juice, glass } of [hawasShapes(), jaguarShapes()]) {
      const [inside, outside] = [box(juice), box(glass)];
      for (const axis of ['x', 'y', 'z']) {
        expect(inside.min[axis]).toBeGreaterThan(outside.min[axis]);
        expect(inside.max[axis]).toBeLessThan(outside.max[axis]);
      }
    }
  });

  it('colours the perfume by height: the first colour at the bottom, half of each in the middle, the last at the top', () => {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute([0, 0, 0, 0, 0.5, 0, 0, 2, 0], 3));
    paintByHeight(geometry, [[0, '#000000'], [1, '#ff0000']]);
    expect([0, 1, 2].map(i => geometry.attributes.color.getX(i))).toEqual([0, 0.5, 1]);
  });

  it('stands the microphone on its foot, 1.07 tall, with everything under 12,000 triangles', () => {
    const shapes = Object.values(microphoneShapes()), boxes = shapes.map(box);
    expect(Math.min(...boxes.map(({ min }) => min.y))).toBeCloseTo(0);
    // The head starts 0.2 above the desk and its dome ends 0.7 + 0.165 above that.
    expect(Math.max(...boxes.map(({ max }) => max.y))).toBeCloseTo(1.065);
    expect(shapes.reduce((sum, geometry) => sum + triangles(geometry), 0)).toBeLessThan(12000);
    expect(bottles.flatMap(build => Object.values(build())).reduce((sum, geometry) => sum + triangles(geometry), 0)).toBeLessThan(25000);
  });
});
