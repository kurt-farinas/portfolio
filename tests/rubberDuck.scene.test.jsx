import React, { act } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { advance, createRoot, extend } from '@react-three/fiber';
import * as THREE from 'three';
import RubberDuck from '../src/components/desktop/RubberDuck';
import { DesktopWorkspaceContext } from '../src/context/DesktopWorkspaceContext';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
extend(THREE);

// The real component in a real scene graph; only the WebGL drawing is left out, because jsdom has none.
async function mountDuck(reducedMotion) {
  const renderer = { render() {}, setSize() {}, setPixelRatio() {}, dispose() {}, shadowMap: {}, xr: { addEventListener() {}, removeEventListener() {} } };
  const root = createRoot(document.createElement('canvas'));
  await root.configure({ gl: () => renderer, size: { width: 100, height: 100, top: 0, left: 0 }, frameloop: 'never' });
  const onPress = vi.fn(), asked = vi.fn();
  let store;
  await act(async () => {
    store = root.render(null);
    store.setState({ invalidate: asked });
    root.render(<DesktopWorkspaceContext.Provider value={{ reducedMotion }}><RubberDuck colors={{ noteInk: '#25271f' }} onPress={onPress} /></DesktopWorkspaceContext.Provider>);
  });
  const { scene } = store.getState();
  let owner;
  scene.traverse(node => { if (node.userData.label === 'Ask the duck') owner = node; });
  const meshes = [];
  owner.traverse(node => { if (node.isMesh) meshes.push(node); });
  // Where the drawn body puts a point 0.5 above the duck's base.
  const body = meshes.find(mesh => mesh.material.color.equals(new THREE.Color('#e3a52e')));
  const top = time => { clock = time; advance(time, true); scene.updateMatrixWorld(); return new THREE.Vector3(0, 0.5, 0).applyMatrix4(body.matrixWorld); };
  return { root, owner, meshes, top, onPress, asked };
}

let clock = 0;
beforeEach(() => { clock = 1000; vi.spyOn(performance, 'now').mockImplementation(() => clock); });
afterEach(() => vi.restoreAllMocks());

describe('desk duck in the room', () => {
  it('takes its light from the room: no part of it glows', async () => {
    const { root, meshes } = await mountDuck(false);
    expect(meshes.map(mesh => mesh.material.emissive.getHexString())).toEqual(Array(4).fill('000000'));
    await act(async () => root.unmount());
  });

  it('is drawn as four meshes, and a click swings the drawn duck and brings it back to rest', async () => {
    const { root, owner, meshes, top, onPress } = await mountDuck(false);
    expect(meshes).toHaveLength(4);
    const rest = top(1000);
    owner.__r3f.handlers.onClick({ stopPropagation() {} });
    expect(onPress).toHaveBeenCalledTimes(1);
    // A point 0.5 up moves sideways by 0.5 x sin(0.155) = 0.077 a twelfth of a second in.
    expect(top(1000 + 1000 / 12).distanceTo(rest)).toBeCloseTo(0.0775, 3);
    expect(top(1700).distanceTo(rest)).toBeCloseTo(0, 6);
    await act(async () => root.unmount());
  });

  it('can be clicked again at the same spot while it wobbles, and keeps swinging', async () => {
    const { root, owner, top } = await mountDuck(false);
    const rest = top(1000);
    // Straight at the left and right edge of the head, 0.43 above the base, from the front of the duck.
    const hits = side => {
      const from = new THREE.Vector3(side * 0.139, 0.43, 3).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.35).add(new THREE.Vector3(1.7, 4.07, -1.3));
      const direction = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.35);
      return new THREE.Raycaster(from, direction).intersectObject(owner, true).length > 0;
    };
    expect([hits(-1), hits(1)]).toEqual([true, true]);
    owner.__r3f.handlers.onClick({ stopPropagation() {} });
    top(1000 + 1000 / 12);
    expect([hits(-1), hits(1)]).toEqual([true, true]);
    // Testing the click does not stop the drawn wobble: three quarters in it leans the other way, 0.5 x sin(0.105) = 0.0525.
    expect(top(1250).distanceTo(rest)).toBeCloseTo(0.0525, 3);
    await act(async () => root.unmount());
  });

  it('asks for no more frames once it is at rest, and none at all with reduced motion', async () => {
    for (const still of [false, true]) {
      const { root, owner, top, asked } = await mountDuck(still);
      top(1000); asked.mockClear();
      owner.__r3f.handlers.onClick({ stopPropagation() {} });
      expect(asked.mock.calls.length > 0).toBe(!still);
      top(1300); top(1700); asked.mockClear(); top(1800);
      expect(asked).not.toHaveBeenCalled();
      await act(async () => root.unmount());
    }
  });

  it('does not move with reduced motion, and the click still counts', async () => {
    const { root, owner, top, onPress } = await mountDuck(true);
    const rest = top(1000);
    owner.__r3f.handlers.onClick({ stopPropagation() {} });
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(top(1000 + 1000 / 12).distanceTo(rest)).toBeCloseTo(0, 6);
    await act(async () => root.unmount());
  });
});
