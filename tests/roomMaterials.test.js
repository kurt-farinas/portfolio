import fs from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { BufferAttribute, BufferGeometry, Color, Texture, TextureLoader } from 'three';
import sharp from 'sharp';
import { REFLECTION_FILE, SHADE_FILE, SURFACES, SURFACE_FILES } from '../src/components/desktop/roomSurfaces';
import { OptionalTextureLoader, projectUv, surfaceLook } from '../src/components/desktop/roomMaterials';
import { shadeGeometry } from '../src/components/desktop/SoftShade';
import { growPlant } from '../src/components/desktop/DeskPlant';

const triangle = (...points) => {
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(points.flat()), 3));
  return geometry;
};

describe('room materials', () => {
  it('ships every picture, and all of them together stay under 1 MB', () => {
    const files = [...Object.values(SURFACE_FILES).flat(), SHADE_FILE, REFLECTION_FILE];
    expect(files).toHaveLength(14);
    const bytes = files.reduce((sum, file) => sum + fs.statSync('public' + file).size, 0);
    expect(bytes).toBeLessThan(1048576);
  });

  it('ships a reflection that is dark in most places and brightest at the window', async () => {
    const { data, info } = await sharp('public' + REFLECTION_FILE).raw().toBuffer({ resolveWithObject: true });
    // three.js reads a ready-made reflection as 6 faces of 128px plus their blurred copies: 3 x 128 by 4 x 128.
    expect([info.width, info.height]).toEqual([384, 512]);
    // The sharpest copy fills the lowest 256 rows; looking back (-z) is the upper right face of it, x 256 to 383, rows 256 to 383.
    const at = (x, y) => data[(y * info.width + x) * info.channels];
    const bright = [];
    for (let y = 256; y < 384; y += 1) for (let x = 256; x < 384; x += 1) if (at(x, y) > 240) bright.push(x - 256);
    // The window hangs at x 5.2, right of the desk's middle: its middle is 3.2 to the right over 6.3 back, so column 64 + 64 * 3.2 / 6.3 = 97.
    expect(bright.length).toBeGreaterThan(100);
    expect(bright.reduce((a, b) => a + b) / bright.length).toBeGreaterThan(90);
    expect(bright.reduce((a, b) => a + b) / bright.length).toBeLessThan(104);
  });

  it('keeps the plain token colour when a picture fails to load', () => {
    const look = surfaceLook('floor', '#5a3c28', { floor: [null, null] });
    expect(new Color(look.color).getHexString()).toBe('5a3c28');
    expect(look.map).toBeNull();
    expect(look.normalMap).toBeNull();
  });

  it('only multiplies the token colour when the picture is there', () => {
    const map = new Texture(), normalMap = new Texture();
    const look = surfaceLook('floor', '#ffffff', { floor: [map, normalMap] });
    expect(look.map).toBe(map);
    expect(look.normalMap).toBe(normalMap);
    expect(look.color.r).toBeCloseTo(SURFACES.floor.gain);
    expect(look.color.g).toBe(look.color.r);
  });

  it('hands back nothing instead of an error for a picture that cannot load', () => {
    const base = vi.spyOn(TextureLoader.prototype, 'load').mockImplementation((url, onLoad, onProgress, onError) => { onError(new Error('404')); });
    const onLoad = vi.fn(), onError = vi.fn();
    new OptionalTextureLoader().load('/missing.webp', onLoad, undefined, onError);
    base.mockRestore();
    expect(onLoad).toHaveBeenCalledWith(null);
    expect(onError).not.toHaveBeenCalled();
  });

  it('sets picture coordinates by real size on floors, walls and side faces', () => {
    const uv = geometry => { projectUv(geometry, [2, 4]); return [...geometry.attributes.uv.array]; };
    expect(uv(triangle([0, 0, 0], [0, 0, 2], [3, 0, 0]))).toEqual([0, 0, 0, -0.5, 1.5, 0]);
    expect(uv(triangle([0, 0, 5], [3, 0, 5], [0, 2, 5]))).toEqual([0, 0, 1.5, 0, 0, 0.5]);
    expect(uv(triangle([7, 0, 0], [7, 2, 0], [7, 0, 3]))).toEqual([0, 0, 0, 0.5, 1.5, 0]);
  });
});

describe('soft shade', () => {
  it('draws all shades as one mesh whose soft edge has the same width on every side', () => {
    const geometry = shadeGeometry([{ at: [1, 0.78, 2], size: [4, 1], soft: 0.5, dark: 0.6 }, { at: [0, 1, -5], size: [2, 2], soft: 0.25, dark: 0.3, wall: true }]);
    geometry.computeBoundingBox();
    // 1 +/- (4/2 + 0.5) and the wall shade's own reach; 9 patches of 2 triangles for each of the 2 shades.
    expect(geometry.boundingBox.min.toArray()).toEqual([-1.5, -0.25, -5]);
    expect(geometry.boundingBox.max.toArray()).toEqual([3.5, 2.25, 3]);
    expect(geometry.index.count).toBe(2 * 9 * 6);
    expect(geometry.attributes.color.itemSize).toBe(4);
    expect(geometry.attributes.color.getW(0)).toBeCloseTo(0.6);
    expect(geometry.attributes.color.getW(16)).toBeCloseTo(0.3);
  });
});

describe('desk plant', () => {
  it('grows the same 99 leaves every time, all above the pot and inside its corner', () => {
    const [one, two] = [growPlant(), growPlant()];
    expect(one.leaves).toHaveLength(99);
    expect(two.leaves[98].matrix.elements).toEqual(one.leaves[98].matrix.elements);
    for (const { matrix: { elements } } of one.leaves) {
      expect(elements[13]).toBeGreaterThan(0);
      expect(elements[13]).toBeLessThan(1.3);
      expect(Math.hypot(elements[12], elements[14])).toBeLessThan(0.55);
    }
  });
});
