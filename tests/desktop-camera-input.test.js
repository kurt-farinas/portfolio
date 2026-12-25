import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { computeDesktopScenePointer } from '../src/components/desktop/desktopCameraInput';

describe('what a press on the room or the projected desktop aims at', () => {
  let container, frame, field, outside, state, compute, rig;
  beforeEach(() => {
    container = document.createElement('div'); frame = document.createElement('div'); field = document.createElement('input'); outside = document.createElement('button');
    frame.className = 'desk-projection-frame'; frame.append(field); container.append(frame, outside); document.body.append(container);
    const camera = new PerspectiveCamera(); camera.updateMatrixWorld();
    state = { raycaster: new Raycaster(), camera };
    compute = vi.fn((event, { raycaster }) => { raycaster.camera = camera; });
    rig = { named: null, dragged: () => false };
  });
  afterEach(() => container.remove());
  const aim = event => computeDesktopScenePointer(event, state, null, compute, rig);

  it('leaves the projected desktop its own input, also after a clicked button is gone', () => {
    aim({ target: field, type: 'pointermove' });
    expect(state.raycaster.camera).toBeNull();
    field.remove();
    aim({ target: field, type: 'click', detail: 1, composedPath: () => [field, frame, container] });
    expect(state.raycaster.camera).toBeNull(); expect(compute).not.toHaveBeenCalled();
  });
  it('does not reuse stale pointer coordinates for keyboard clicks, while retaining scene pointer clicks', () => {
    aim({ target: outside, type: 'click', detail: 0 });
    expect(compute).not.toHaveBeenCalled();
    aim({ target: outside, type: 'click', detail: 1 });
    expect(compute).toHaveBeenCalledOnce();
  });
  it('a drag opens nothing', () => {
    rig.dragged = () => true;
    aim({ target: outside, type: 'click', detail: 1 });
    expect(state.raycaster.camera).toBeNull();
  });
  it('the second click of a double-click that opened the screen does not leave it again', () => {
    rig.place = 'screen';
    aim({ target: outside, type: 'click', detail: 2 });
    expect(state.raycaster.camera).toBeNull();
    aim({ target: outside, type: 'click', detail: 1 });
    expect(compute).toHaveBeenCalledOnce();
  });
  it('a click means the thing whose name was shown, even if the view eased a little under the mouse', () => {
    rig.named = { point: new Vector3(3, 0, -4), x: 200, y: 100 };
    aim({ target: outside, type: 'click', detail: 1, clientX: 202, clientY: 100 });
    const { x, y, z } = state.raycaster.ray.direction;
    expect([x, y, z]).toEqual([0.6, 0, -0.8].map(n => expect.closeTo(n, 6)));
  });
  it('a tap somewhere else is not that thing, and moving the pointer names afresh', () => {
    rig.named = { point: new Vector3(3, 0, -4), x: 200, y: 100 };
    const before = state.raycaster.ray.direction.clone();
    aim({ target: outside, type: 'click', detail: 1, clientX: 260, clientY: 100 });
    aim({ target: outside, type: 'pointermove', clientX: 200, clientY: 100 });
    expect(state.raycaster.ray.direction).toEqual(before);
  });
});
