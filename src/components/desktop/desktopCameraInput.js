// Decides what a pointer event on the room aims at. `camera` is the desk camera (deskCamera.js).
export function computeDesktopScenePointer(event, state, previous, compute, camera) {
  // A view-changing button can detach before the click reaches the canvas listener.
  // Keep its original event path; a keyboard click has no scene pointer coordinates.
  const path = (event.nativeEvent || event).composedPath?.() || [];
  const click = event.type === 'click';
  if (click && (event.detail === 0 || camera.dragged() || (event.detail > 1 && camera.place === 'screen')) || event.target?.closest?.('.desk-projection-frame') || path.some(node => node?.classList?.contains('desk-projection-frame'))) {
    state.raycaster.camera = null;
    return;
  }
  compute(event, state, previous);
  // The view may ease a little under a still mouse: a press means the thing whose name was shown.
  const { named } = camera;
  if (named && (click || event.type === 'pointerdown') && Math.hypot(event.clientX - named.x, event.clientY - named.y) <= 6) {
    state.raycaster.setFromCamera(named.point.clone().project(state.camera), state.camera);
  }
}
