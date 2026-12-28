import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BoxGeometry, Group, Mesh, MeshBasicMaterial, PointLight, Raycaster, Scene, SphereGeometry, Vector3 } from 'three';

const state = {};
vi.mock('@react-three/fiber', () => ({ useThree: select => select(state) }));

const plainRaycast = Mesh.prototype.raycast;
const { indexedRaycast } = await import('../src/components/desktop/warmRoom');
const { default: SceneReady } = await import('../src/components/desktop/SceneReady');

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.runAllTimers(); vi.useRealTimers(); });

const hits = (raycast, geometry) => {
  const mesh = new Mesh(geometry, new MeshBasicMaterial());
  mesh.position.set(1, 0, 0);
  mesh.updateMatrixWorld();
  const found = [];
  raycast.call(mesh, new Raycaster(new Vector3(1.01, 0.02, 5), new Vector3(0, 0, -1)), found);
  return found.sort((a, b) => a.distance - b.distance).map(({ distance, faceIndex }) => [+distance.toFixed(5), faceIndex]);
};

describe('hit-test index', () => {
  it('is what every mesh uses', () => {
    expect(Mesh.prototype.raycast).toBe(indexedRaycast);
  });

  // A theme or lamp change merges new geometries, so the first hit test of one must neither miss nor build its tree on the spot.
  it('hits a new mesh straight away, indexes it a moment later, and finds the same triangles either way', () => {
    for (const geometry of [new SphereGeometry(1, 24, 16), new BoxGeometry(1, 1, 1).toNonIndexed()]) {
      const order = geometry.index && [...geometry.index.array];
      const expected = hits(plainRaycast, geometry);
      expect(expected.length).toBeGreaterThan(0);
      expect(hits(indexedRaycast, geometry)).toEqual(expected);
      expect(geometry.boundsTree).toBeFalsy();
      vi.runAllTimers();
      expect(geometry.boundsTree).toBeTruthy();
      expect(hits(indexedRaycast, geometry)).toEqual(expected);
      expect(geometry.index && [...geometry.index.array]).toEqual(order);
    }
  });
});

describe('preparing the room', () => {
  const prepare = beside => {
    const scene = new Scene(), lamp = new PointLight(), group = new Group();
    lamp.userData.optionalLight = true;
    const mesh = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial());
    group.add(mesh);
    scene.add(lamp, group);
    const made = { isReady: () => true, getUniforms: vi.fn(), getAttributes: vi.fn() };
    const log = [];
    const note = name => log.push(name + ' ' + (lamp.visible ? 'on' : 'off'));
    const gl = {
      info: { programs: [] }, shadowMap: {}, extensions: { has: name => beside && name === 'KHR_parallel_shader_compile' },
      initTexture: () => {}, render: () => note('render'),
      compileAsync: () => { note('compileAsync'); return Promise.resolve(); },
      compile: () => { note('compile'); gl.info.programs.push(made); }
    };
    Object.assign(state, { gl, scene, camera: {}, advance: () => note('frame') });
    return { log, lamp, mesh, made, onReady: () => note('ready') };
  };
  const mount = async onReady => {
    const root = createRoot(document.createElement('div'));
    await act(async () => { root.render(React.createElement(SceneReady, { onReady })); });
    return () => act(() => root.unmount());
  };

  it('shows the room with only its own lamp state, then prepares the other, the new programs and the hit-test trees', async () => {
    const { log, lamp, mesh, made, onReady } = prepare(true);
    const unmount = await mount(onReady);
    expect(log).toEqual(['compileAsync on', 'frame on', 'ready on']);
    vi.advanceTimersByTime(1000);
    expect(log.slice(3)).toEqual(['compile off']);
    expect(lamp.visible).toBe(true);
    expect(made.getUniforms).toHaveBeenCalled();
    vi.runAllTimers();
    expect(mesh.geometry.boundsTree).toBeTruthy();
    unmount();
  });

  it('prepares both lamp states before showing the room where the browser cannot compile beside the page', async () => {
    const { log, lamp, onReady } = prepare(false);
    const unmount = await mount(onReady);
    expect(log).toEqual(['compileAsync on', 'render off', 'frame on', 'ready on']);
    vi.runAllTimers();
    expect(log).toHaveLength(4);
    expect(lamp.visible).toBe(true);
    unmount();
  });

  it('does nothing more once the room is gone', async () => {
    const { log, onReady } = prepare(true);
    (await mount(onReady))();
    vi.runAllTimers();
    expect(log).not.toContain('compile off');
  });
});
