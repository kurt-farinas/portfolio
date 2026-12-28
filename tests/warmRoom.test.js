import { describe, expect, it, vi } from 'vitest';
import { BoxGeometry, Group, Mesh, MeshBasicMaterial, PointLight, Raycaster, Scene, SphereGeometry, Vector3 } from 'three';

const plainRaycast = Mesh.prototype.raycast;
const { indexedRaycast, warmRoom } = await import('../src/components/desktop/warmRoom');

const hits = (raycast, geometry) => {
  const mesh = new Mesh(geometry, new MeshBasicMaterial());
  mesh.position.set(1, 0, 0);
  mesh.updateMatrixWorld();
  const found = [];
  raycast.call(mesh, new Raycaster(new Vector3(1.01, 0.02, 5), new Vector3(0, 0, -1)), found);
  return found.sort((a, b) => a.distance - b.distance).map(({ distance, faceIndex }) => [+distance.toFixed(5), faceIndex]);
};

describe('hit-test index', () => {
  it('finds the same triangles at the same distance as testing them all, and leaves their order alone', () => {
    for (const geometry of [new SphereGeometry(1, 24, 16), new BoxGeometry(1, 1, 1).toNonIndexed()]) {
      const order = geometry.index && [...geometry.index.array];
      const expected = hits(plainRaycast, geometry);
      expect(expected.length).toBeGreaterThan(0);
      expect(hits(indexedRaycast, geometry)).toEqual(expected);
      expect(geometry.boundsTree).toBeDefined();
      expect(geometry.index && [...geometry.index.array]).toEqual(order);
    }
  });

  it('is what every mesh uses, so meshes merged after a theme or lamp change are indexed too', () => {
    expect(Mesh.prototype.raycast).toBe(indexedRaycast);
  });
});

describe('warming the room after it is shown', () => {
  it('compiles with the lamp the other way, puts it back at once, readies the new programs and indexes the meshes', () => {
    vi.useFakeTimers();
    const scene = new Scene(), lamp = new PointLight(), group = new Group();
    const mesh = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial());
    group.add(mesh);
    scene.add(lamp, group);
    const made = { isReady: () => true, getUniforms: vi.fn(), getAttributes: vi.fn() };
    const seen = [];
    const gl = { info: { programs: [] }, compile: () => { seen.push(lamp.visible); gl.info.programs.push(made); } };
    warmRoom(gl, scene, null, [lamp]);
    expect(seen).toEqual([]);
    vi.runAllTimers();
    expect(seen).toEqual([false]);
    expect(lamp.visible).toBe(true);
    expect(made.getUniforms).toHaveBeenCalled();
    expect(mesh.geometry.boundsTree).toBeDefined();
    vi.useRealTimers();
  });

  it('does nothing once stopped', () => {
    vi.useFakeTimers();
    const compile = vi.fn();
    warmRoom({ info: { programs: [] }, compile }, new Scene(), null, [])();
    vi.runAllTimers();
    expect(compile).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
