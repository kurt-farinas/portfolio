import { Quaternion, Vector3 } from 'three';
import { MONITOR_CENTER_Y, MONITOR_SCREEN_Z } from './monitorShapes';

// The visitor sits in the chair: the eye stays, the head turns, and a click leans them toward a thing.
// A pose is where the eye is, what it looks at, and the lens angle.
const SEAT = { eye: [0.35, 3.45, 6.3], at: [0.1, 2.62, -0.9], lens: 47 };
// A window narrower than about 2.1 to 1 would cut off the fragrance tray, so there the chair rolls back along the line of sight
// until its last bottle is in view: 1.1 units at 16:9, 1.9 at 1440x900, 2.9 at 1100x768.
const SIGHT = new Vector3(...SEAT.eye).sub(new Vector3(...SEAT.at)).normalize();
const rollBack = (eye, aspect) => new Vector3(...eye).addScaledVector(SIGHT, Math.max(0, 13.09 / aspect - 6.23)).toArray();
export const seatPose = aspect => ({ ...SEAT, eye: rollBack(SEAT.eye, aspect) });
// What the room picture shows (RoomPicture.jsx): the chair of its own 1440x900 window, filling this one with the edges cut off.
const PICTURE_ASPECT = 1.6;
export const picturePose = aspect => {
  const pose = seatPose(PICTURE_ASPECT);
  if (aspect <= PICTURE_ASPECT) return pose;
  return { ...pose, lens: Math.atan(Math.tan(pose.lens * Math.PI / 360) * PICTURE_ASPECT / aspect) * 360 / Math.PI };
};
// Behind the chair, on the way down into it.
export const introPose = aspect => ({ eye: rollBack([1.6, 5.2, 9.6], aspect), at: [0, 2.3, -0.9], lens: 47 });
export const INTRO_MS = 1700;
export const WINDOW_POSE = { eye: [4.75, 5.05, 0.2], at: [4.6, 5, -4.9], lens: 38 };
// In radians: how far a drag turns the head, and how far a pointer resting near the edge does.
const TURN = { seat: { drag: [0.5, 0.4], edge: [0.17, 0.09] }, lean: { drag: [0.12, 0.06], edge: [0.03, 0.02] }, screen: { drag: [0, 0], edge: [0, 0] } };
const TURN_SECONDS = 0.18;
const STOP_SECONDS = 0.4, START_SECONDS = 0.5; // how the head brakes to rest under a name, and gets going again
const smooth = t => t * t * (3 - 2 * t); // starts and ends gently
const DRAG_PIXELS = 6;
const LEAN_LENS = 38;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (a, b, t) => a.map((value, i) => value + (b[i] - value) * t);
const ease = t => t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;

// The middle quarter does nothing, so small hand movements there leave the view alone.
export const stillZone = value => Math.sign(value) * Math.max(0, Math.abs(value) - 0.25) / 0.75;
export function headTurn(place, pointer, drag) {
  const { drag: [dragX, dragY], edge: [edgeX, edgeY] } = TURN[place];
  return { x: stillZone(pointer.x) * edgeX + drag.x * dragX, y: stillZone(pointer.y) * edgeY + drag.y * dragY };
}
// The room follows the hand: dragging left looks right.
export const dragLook = (from, dx, dy, width, height) => ({ x: clamp(from.x - dx / width * 1.6, -1, 1), y: clamp(from.y + dy / height * 1.6, -1, 1) });

const fitDistance = (width, height, lens, aspect, margin) => Math.max(height, width / aspect) / 2 / Math.tan(lens * Math.PI / 360) * margin;
// The glass plus a narrow bezel margin, straight on.
export const screenPose = aspect => ({ eye: [0, MONITOR_CENTER_Y, MONITOR_SCREEN_Z + fitDistance(4.12, 2.6, 38, aspect, 1 / 0.92)], at: [0, MONITOR_CENTER_Y, MONITOR_SCREEN_Z], lens: 38 });
// Toward a thing along the line from the chair, until it fills about two thirds of the window.
export function leanPose(box, aspect) {
  const center = box.getCenter(new Vector3()), size = box.getSize(new Vector3()), way = new Vector3(...SEAT.eye).sub(center);
  const distance = Math.min(way.length() * 0.8, fitDistance(Math.max(1.3, size.x * 1.5), Math.max(1.1, size.y * 1.5), LEAN_LENS, aspect, 1.08));
  return { eye: way.setLength(distance).add(center).toArray(), at: center.toArray(), lens: LEAN_LENS };
}

// Sits the visitor back once what they leaned in for is over: after `ms`, then as soon as nothing keeps them there.
// Returns the call that cancels it.
export function sitBackWhen(done, busy, ms) {
  let timer;
  const check = () => { if (busy()) timer = setTimeout(check, 200); else done(); };
  timer = setTimeout(check, ms);
  return () => clearTimeout(timer);
}

const UP = new Vector3(0, 1, 0);
const turn = new Quaternion();

// `wake` asks for a frame. frame() draws the pose on the camera and says whether it is still moving, so the room can sleep.
export function createDeskCamera(wake) {
  let pose = null, move = null, press = null, moved = false, awake = false;
  let drag = { x: 0, y: 0 }, pointer = { x: 0, y: 0 };
  let speed = { x: 0, y: 0 }, free = 1; // of the head: radians a second, and how much of the pull it has back
  let coast = null, braked = 0; // the speed a name caught the head at, and how far the braking has got (0 to 1)
  // `aim` follows the pointer and the drag; `look` is what is drawn. They differ only during a move, which blends the turn in.
  let aim = { x: 0, y: 0 }, look = aim;
  const want = place => headTurn(place, camera.calm ? { x: 0, y: 0 } : pointer, drag);
  const arrive = () => { const { then } = move; pose = move.to; move = null; then?.(); };
  const camera = {
    place: 'seat',
    calm: false,
    get pressed() { return Boolean(press); },
    get moving() { return Boolean(move); },
    get heading() { return move ? move.to : pose; },
    dragged: () => moved,
    // A new move starts from the visible pose, and the one it replaces never arrives.
    go(to, place, { ms = 1000, lift = 0.25, from, then } = {}) {
      camera.place = place; drag = { x: 0, y: 0 };
      if (press) press.look = drag;
      move = { from: from || pose || to, to, then, lift, look, time: 0, seconds: ms / 1000 };
      aim = want(place);
      pose = move.from;
      if (camera.calm || !move.seconds) arrive();
      wake();
    },
    // Toward a thing's box; without one, the last thing again (the window changed shape).
    lean(box, options = {}) {
      camera.box = box || camera.box;
      const to = leanPose(camera.box, camera.aspect);
      // Already there: a hanging photo sways a little, so near is there.
      if (!move && camera.place === 'lean' && Math.hypot(...to.at.map((v, i) => v - pose.at[i])) < 0.05 && options.ms !== 0) options.then?.();
      else camera.go(to, 'lean', box ? options : { then: move?.then, ...options });
    },
    finish() { if (move) { arrive(); wake(); } },
    point(x, y) { if (!press) { pointer = { x, y }; if (camera.place !== 'screen') wake(); } },
    press(x, y) { press = { x, y, look: drag }; moved = false; },
    drag(x, y, width, height) {
      if (!press) return;
      const dx = x - press.x, dy = y - press.y;
      if (Math.hypot(dx, dy) > DRAG_PIXELS) moved = true;
      if (moved && camera.place !== 'screen') { drag = dragLook(press.look, dx, dy, width, height); wake(); }
    },
    release() { press = null; },
    frame(delta, view) {
      if (!pose) return false;
      const seconds = Math.min(delta, awake ? 0.2 : 0.05); // the first frame after a sleep reports the whole sleep
      // While a thing is named under the pointer the head eases to a stop, so the thing does not slide away from it.
      const goal = want(camera.place), holding = Boolean(camera.named) && !press && !move;
      free = holding ? 0 : camera.calm || press || move ? 1 : Math.min(1, free + seconds / START_SECONDS);
      // Under a name the head only brakes from the speed it had, gently at both ends, so a still view stays still.
      coast = holding ? coast || speed : null;
      braked = holding ? Math.min(1, braked + seconds / STOP_SECONDS) : 0;
      const keep = camera.calm ? 0 : 1 - smooth(braked);
      const pull = (camera.calm ? 1 : 1 - Math.exp(-seconds / TURN_SECONDS)) / Math.max(seconds, 1e-6);
      // Set free again, it goes over from the speed it still has, also when the name let go half way through the braking.
      const share = camera.calm ? 1 : smooth(free), toward = (from, to) => from + (to - from) * share;
      speed = holding ? { x: coast.x * keep, y: coast.y * keep } : { x: toward(speed.x, (goal.x - aim.x) * pull), y: toward(speed.y, (goal.y - aim.y) * pull) };
      aim = { x: aim.x + speed.x * seconds, y: aim.y + speed.y * seconds };
      const turning = holding ? Math.abs(speed.x) + Math.abs(speed.y) > 4e-3 : Math.abs(goal.x - aim.x) + Math.abs(goal.y - aim.y) > 4e-4;
      if (!turning) { speed = { x: 0, y: 0 }; if (!holding) aim = goal; }
      look = aim;
      if (move) {
        move.time += seconds;
        const k = move.time / move.seconds;
        if (k >= 1) arrive();
        else {
          const { from, to, lift } = move, s = ease(k);
          pose = { eye: mix(from.eye, to.eye, s), at: mix(from.at, to.at, s), lens: from.lens + (to.lens - from.lens) * s };
          pose.eye[1] += Math.sin(Math.PI * s) * lift;
          look = { x: move.look.x + (aim.x - move.look.x) * s, y: move.look.y + (aim.y - move.look.y) * s };
        }
      }
      view.position.fromArray(pose.eye);
      view.lookAt(...pose.at);
      view.quaternion.premultiply(turn.setFromAxisAngle(UP, -look.x));
      view.rotateX(look.y);
      if (view.fov !== pose.lens) { view.fov = pose.lens; view.updateProjectionMatrix(); }
      view.updateMatrixWorld();
      awake = Boolean(move) || turning;
      return awake;
    }
  };
  return camera;
}
