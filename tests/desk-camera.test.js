import { describe, expect, it, vi } from 'vitest';
import { Box3, PerspectiveCamera, Vector3 } from 'three';
import { createDeskCamera, dragLook, headTurn, leanPose, picturePose, seatPose, sitBackWhen, stillZone } from '../src/components/desktop/deskCamera';

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const pose = (eye, at = [0, 0, -10], lens = 40) => ({ eye, at, lens });
const run = (rig, camera, seconds) => { let busy; for (let i = 0; i < Math.round(seconds * 100); i += 1) busy = rig.frame(0.01, camera); return busy; };

describe('looking around from the chair', () => {
  it('holds still while the pointer is in the middle quarter', () => {
    expect([0, 0.2, 0.25, -0.25].map(v => stillZone(v) + 0)).toEqual([0, 0, 0, 0]);
    expect(stillZone(0.625)).toBeCloseTo(0.5, 9);
    expect(stillZone(-1)).toBe(-1);
  });

  it('turns a little toward the edge, less when leaned in, and not at all at the screen', () => {
    const corner = place => headTurn(place, { x: 1, y: 1 }, { x: 0, y: 0 });
    expect(corner('seat').x).toBeCloseTo(0.17, 9); expect(corner('seat').y).toBeCloseTo(0.09, 9);
    expect(corner('lean').x).toBeCloseTo(0.03, 9); expect(corner('lean').y).toBeCloseTo(0.02, 9);
    expect(corner('screen')).toEqual({ x: 0, y: 0 });
  });

  it('a drag turns the head at most 0.5 and 0.4 rad, and 0.12 and 0.06 leaned in', () => {
    const still = { x: 0, y: 0 };
    // A quarter of the window to the left looks right: 0.25 x 1.6 = 0.4 of the way, so 0.2 rad.
    expect(headTurn('seat', still, dragLook(still, -360, 0, 1440, 900)).x).toBeCloseTo(0.2, 9);
    const far = dragLook(still, -1440, 900, 1440, 900);
    expect(headTurn('seat', still, far)).toEqual({ x: 0.5, y: 0.4 });
    expect(headTurn('lean', still, far)).toEqual({ x: 0.12, y: 0.06 });
    expect(headTurn('seat', still, dragLook(far, 5000, -5000, 1440, 900))).toEqual({ x: -0.5, y: -0.4 });
  });
});

describe('the chair', () => {
  const back = aspect => distance(seatPose(aspect).eye, [0.35, 3.45, 6.3]);
  it('is the picked seat in a wide window, and backs up in a narrower one until the last bottle is in view', () => {
    expect(seatPose(2.2)).toEqual({ eye: [0.35, 3.45, 6.3], at: [0.1, 2.62, -0.9], lens: 47 });
    // Worked out from the bottle's place with a separate projection: 1.92 at 1440x900, 2.87 at 1100x768.
    expect(back(1440 / 900)).toBeCloseTo(1.92, 1);
    expect(back(1100 / 768)).toBeCloseTo(2.87, 1);
  });
});

describe('the room picture', () => {
  it('is the 1440x900 chair, cut off at the sides in a narrow window and at the top and bottom in a wide one', () => {
    expect(picturePose(1.6)).toEqual(seatPose(1.6));
    expect(picturePose(1100 / 768)).toEqual(seatPose(1.6));
    // 16:9 shows 0.9 of its height: tan(23.5 deg) = 0.43481, times 0.9 = 0.39133, which is 21.372 deg, so 42.744 for the lens.
    expect(picturePose(16 / 9).lens).toBeCloseTo(42.744, 2);
    expect(picturePose(16 / 9).eye).toEqual(seatPose(1.6).eye);
  });
});

describe('leaning toward a thing', () => {
  // Boxes 5 units straight in front of the chair's eye at (0.35, 3.45, 6.3); the lens is 38 degrees, tan 19 = 0.34433.
  const ahead = size => new Box3().setFromCenterAndSize(new Vector3(0.35, 3.45, 1.3), new Vector3(...size));
  it('stops 1.73 from a small thing instead of filling the window with it', () => {
    const near = leanPose(ahead([0.1, 0.1, 0.1]), 1.6);
    expect(distance(near.eye, near.at)).toBeCloseTo(1.725, 2); // 0.55 / 0.34433 x 1.08
    expect(near.at).toEqual([0.35, 3.45, 1.3].map(n => expect.closeTo(n, 9)));
    expect(near.lens).toBe(38);
  });
  it('never stays further than 80% of the way from the chair to a large thing', () => {
    const near = leanPose(ahead([10, 10, 0.1]), 1.6);
    expect(distance(near.eye, near.at)).toBeCloseTo(4, 6);
  });
  it('fits a wide thing in a narrow window', () => {
    // 2 wide x 1.5 = 3: 1.5 / 0.34433 / 1.2 x 1.08 = 3.921
    const near = leanPose(ahead([2, 0.5, 0.1]), 1.2);
    expect(distance(near.eye, near.at)).toBeCloseTo(3.921, 2);
  });
});

describe('aiming at a thing near the edge', () => {
  it('slows to a stop under a name and gets going again gently', () => {
    const rig = createDeskCamera(() => {}), camera = new PerspectiveCamera();
    rig.go(pose([0, 0, 0]), 'seat', { ms: 0 });
    rig.point(1, 0); run(rig, camera, 0.1);
    const steps = count => Array.from({ length: count }, () => { const from = camera.rotation.y; rig.frame(0.01, camera); return Math.abs(camera.rotation.y - from); });
    const [moving] = steps(1);
    rig.named = {};
    const stopping = steps(50);
    // A soft brake over 0.4 s: barely slower at first, half speed half way, then still.
    expect(stopping[0]).toBeGreaterThan(moving * 0.95);
    expect(stopping[7]).toBeGreaterThan(moving * 0.85);
    expect(stopping[19] / stopping[0]).toBeCloseTo(0.5, 1);
    expect(stopping[49]).toBe(0);
    expect(rig.frame(0.01, camera)).toBe(false); // the room can sleep
    rig.named = null;
    const starting = steps(15);
    expect(starting[0]).toBeLessThan(moving * 0.05);
    expect(starting[14]).toBeGreaterThan(starting[0] * 5);
  });

  it('does not freeze when the name goes half way through the braking', () => {
    const rig = createDeskCamera(() => {}), camera = new PerspectiveCamera();
    rig.go(pose([0, 0, 0]), 'seat', { ms: 0 });
    rig.point(1, 0); run(rig, camera, 0.1);
    const step = () => { const from = camera.rotation.y; rig.frame(0.01, camera); return Math.abs(camera.rotation.y - from); };
    rig.named = {};
    let last; for (let i = 0; i < 10; i += 1) last = step();
    rig.named = null;
    expect(step()).toBeGreaterThan(last * 0.95);
  });

  it('a still view does not start to move when the pointer lands straight on a thing', () => {
    const rig = createDeskCamera(() => {}), camera = new PerspectiveCamera();
    rig.go(pose([0, 0, 0]), 'seat', { ms: 0 }); run(rig, camera, 1);
    rig.named = {}; rig.point(1, 0);
    expect(run(rig, camera, 1)).toBe(false);
    expect(camera.rotation.y).toBeCloseTo(0, 9);
  });

  it('holds the view still while a thing is named, and turns on over bare wall', () => {
    const rig = createDeskCamera(() => {}), camera = new PerspectiveCamera(), facing = () => new Vector3(0, 0, -1).applyQuaternion(camera.quaternion).toArray();
    rig.go(pose([0, 0, 0]), 'seat', { ms: 0 });
    rig.point(1, 0); run(rig, camera, 0.1);
    const before = facing();
    rig.named = {}; run(rig, camera, 1);
    const held = facing();
    expect(Math.abs(held[0] - before[0])).toBeLessThan(0.12); // it brakes, so it moves on a little
    run(rig, camera, 1);
    expect(facing()).toEqual(held.map(n => expect.closeTo(n, 9)));
    // A drag still turns the head: a quarter of the window is 0.2 rad.
    rig.press(500, 100); rig.drag(140, 100, 1440, 900); run(rig, camera, 3);
    expect(facing()[0]).toBeCloseTo(0.3616, 3); // sin(0.17 + 0.2)
    rig.release(); rig.named = null; rig.go(pose([0, 0, 0]), 'seat', { ms: 0 }); run(rig, camera, 3);
    expect(facing()[0]).toBeCloseTo(0.1692, 3); // sin(0.17)
  });
});

describe('moving', () => {
  const start = () => { const rig = createDeskCamera(() => {}), camera = new PerspectiveCamera(); rig.go(pose([0, 0, 0]), 'seat', { ms: 0 }); rig.frame(0.01, camera); return [rig, camera]; };

  it('glides with a slow start and stop and a small rise, and lands exactly', () => {
    const [rig, camera] = start(), done = vi.fn();
    rig.go(pose([10, 0, 0], [10, 0, -10], 60), 'lean', { then: done });
    run(rig, camera, 0.25);
    expect(camera.position.x).toBeCloseTo(0.625, 3); // 4 x 0.25^3 = 0.0625 of the way
    expect(camera.position.y).toBeCloseTo(0.0488, 3); // sin(180 x 0.0625) x 0.25
    run(rig, camera, 0.25);
    expect(camera.position.toArray()).toEqual([5, 0.25, 0].map(n => expect.closeTo(n, 3)));
    expect(camera.fov).toBeCloseTo(50, 2);
    expect(done).not.toHaveBeenCalled();
    run(rig, camera, 0.51);
    expect(camera.position.toArray()).toEqual([10, 0, 0].map(n => expect.closeTo(n, 9)));
    expect(done).toHaveBeenCalledTimes(1);
    expect(rig.frame(0.01, camera)).toBe(false); // the room may sleep
  });

  it('a new move starts from the visible pose, and the old one never arrives', () => {
    const [rig, camera] = start(), first = vi.fn();
    rig.go(pose([10, 0, 0]), 'lean', { then: first });
    run(rig, camera, 0.5);
    rig.go(pose([0, 0, 0]), 'seat', { ms: 900 });
    rig.frame(0, camera);
    expect(camera.position.toArray()).toEqual([5, 0.25, 0].map(n => expect.closeTo(n, 3)));
    run(rig, camera, 1.5);
    expect(first).not.toHaveBeenCalled();
    expect(camera.position.x).toBeCloseTo(0, 9);
  });

  it('a window resized during a lean still opens the picture, once', () => {
    const [rig, camera] = start(), done = vi.fn();
    rig.aspect = 1.6;
    rig.lean(new Box3(new Vector3(-1, 4, -5), new Vector3(0, 5, -5)), { then: done });
    run(rig, camera, 0.3);
    rig.aspect = 1.5;
    rig.lean(null, { ms: 0 });
    rig.lean(null, { ms: 0 });
    expect(done).toHaveBeenCalledTimes(1);
  });

  it('moves at once with reduced motion, and the pointer turns nothing', () => {
    const [rig, camera] = start(), done = vi.fn();
    rig.calm = true;
    rig.go(pose([10, 0, 0], [10, 0, -10]), 'lean', { then: done });
    rig.point(1, 1);
    expect(rig.frame(0.01, camera)).toBe(false);
    expect(camera.position.x).toBe(10);
    expect(camera.rotation.y).toBeCloseTo(0, 9);
    expect(done).toHaveBeenCalledTimes(1);
  });

  it('turns the head, not the eye: right for a pointer at the right edge', () => {
    const [rig, camera] = start();
    rig.point(1, 0);
    run(rig, camera, 0.18);
    expect(camera.rotation.y).toBeCloseTo(-0.1075, 2); // 63% of 0.17 after 0.18 s
    run(rig, camera, 3);
    expect(camera.rotation.y).toBeCloseTo(-0.17, 6);
    expect(camera.position.toArray()).toEqual([0, 0, 0]);
  });

  it('a slow computer drops frames, not speed, and a long sleep before the first frame is not skipped over', () => {
    const [rig, camera] = start();
    rig.go(pose([10, 0, 0]), 'lean');
    rig.frame(30, camera); // asleep for 30 s: counts as 0.05 s
    expect(camera.position.x).toBeLessThan(0.01);
    for (let i = 0; i < 5; i += 1) rig.frame(0.2, camera); // 5 frames a second for 1 s
    expect(camera.position.x).toBeCloseTo(10, 9);
  });

  it('the head turn starts as slowly as the glide it belongs to', () => {
    const [rig, camera] = start();
    rig.go(pose([0, 0, 5]), 'screen', { ms: 0 }); rig.point(1, 0);
    rig.go(pose([0, 0, 0]), 'seat', { ms: 1000 });
    run(rig, camera, 0.25);
    expect(camera.rotation.y).toBeCloseTo(-0.0106, 3); // 0.0625 of 0.17
    run(rig, camera, 0.8);
    expect(camera.rotation.y).toBeCloseTo(-0.17, 6);
  });

  it('6 px is still a click, 7 px is a drag, and a held button stops the pointer turn', () => {
    const [rig, camera] = start();
    rig.press(100, 100); rig.drag(106, 100, 1440, 900); rig.release();
    expect(rig.dragged()).toBe(false);
    rig.press(100, 100); rig.point(1, 1); rig.drag(107, 100, 1440, 900); rig.drag(100, 100, 1440, 900);
    expect(rig.dragged()).toBe(true); // coming back does not make it a click again
    run(rig, camera, 3);
    expect(camera.rotation.y).toBeCloseTo(0, 6);
    rig.release(); rig.press(5, 5);
    expect(rig.dragged()).toBe(false);
  });
});

describe('sitting back after a click', () => {
  it('waits for the hold, then for the picture to close, and can be cancelled', () => {
    vi.useFakeTimers();
    let open = true;
    const done = vi.fn();
    sitBackWhen(done, () => open, 800);
    vi.advanceTimersByTime(5000);
    expect(done).not.toHaveBeenCalled();
    open = false;
    vi.advanceTimersByTime(200);
    expect(done).toHaveBeenCalledTimes(1);
    const cancel = sitBackWhen(done, () => false, 800);
    vi.advanceTimersByTime(799);
    cancel();
    vi.advanceTimersByTime(5000);
    expect(done).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
