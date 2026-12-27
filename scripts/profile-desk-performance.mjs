// What one frame of the 3D desk costs on the real graphics chip, plus older frame-time numbers for reading only.
// cpu and gpu are ms per room frame. The default 4x CPU slowdown stands in for a mid-range laptop; CPU_THROTTLE and VIEWPORT (for example 2560x1440) change it.
// ROOM_ONLY=1 stops after the idle and sweep steps, which scripts/speed-gate.mjs compares at CPU_THROTTLE=1.
// EXTRA_MS=0.5,0.7 adds that much busy work to every idle and sweep frame, to check that the gate can see it.
// Usage: node scripts/profile-desk-performance.mjs [previewUrl]  (default http://localhost:4173)
import { chromium } from 'playwright';

const base = process.argv[2] || process.env.PORTFOLIO_PREVIEW_URL || 'http://localhost:4173';
const CPU_THROTTLE = Number(process.env.CPU_THROTTLE || 4);
const [width, height] = (process.env.VIEWPORT || '1440x900').split('x').map(Number);
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });
const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'no-preference' });
const [idleExtra, sweepExtra] = (process.env.EXTRA_MS || '0,0').split(',').map(Number);
const FRAMES = 300;
await context.addInitScript(() => {
  sessionStorage.setItem('kurt-os-boot-seen', 'true');
  const frames = window.__frames = [];
  // Times every animation-frame callback that draws the room. It lives here so the site itself carries no measuring code.
  const room = window.__room = { cpu: [], gpu: [], canvas: Infinity, extra: 0 };
  const waiting = [];
  let gl = null, timer = null, query = null, inFrame = false;
  const GL = WebGL2RenderingContext.prototype;
  for (const name of ['clear', 'drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
    const draw = GL[name];
    GL[name] = function (...args) {
      // Only inside an animation frame: the room also draws while it gets ready, and a stopwatch started there would never stop.
      if (inFrame && !gl && this.canvas.closest?.('.desk-canvas')) {
        gl = this;
        timer = gl.getExtension('EXT_disjoint_timer_query_webgl2');
        if (timer) { query = gl.createQuery(); gl.beginQuery(timer.TIME_ELAPSED_EXT, query); }
      }
      return draw.apply(this, args);
    };
  }
  const nextFrame = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = callback => nextFrame(now => {
    gl = null;
    const start = performance.now();
    inFrame = true;
    callback(now);
    inFrame = false;
    if (!gl) return;
    if (room.extra) for (const until = performance.now() + room.extra; performance.now() < until;);
    room.cpu.push(performance.now() - start);
    room.canvas = Math.min(room.canvas, gl.canvas.width);
    if (!query) return;
    gl.endQuery(timer.TIME_ELAPSED_EXT);
    waiting.push(query); query = null;
    const disturbed = gl.getParameter(timer.GPU_DISJOINT_EXT);
    while (waiting.length && gl.getQueryParameter(waiting[0], gl.QUERY_RESULT_AVAILABLE)) {
      const done = waiting.shift();
      if (!disturbed) room.gpu.push(gl.getQueryParameter(done, gl.QUERY_RESULT) / 1e6);
      gl.deleteQuery(done);
    }
  });
  const tick = now => { frames.push(now); nextFrame(tick); };
  nextFrame(tick);
});
const page = await context.newPage();
const cdp = await context.newCDPSession(page);
page.on('console', m => { if (m.text().startsWith('[perf]')) console.log('   ', m.text()); });
await cdp.send('Performance.enable');
const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));

// The browser's clock ticks in 0.1 ms steps, too coarse for a middle frame, so average the middle 80% of frames.
const typical = values => {
  if (values.length < FRAMES * 0.8) return '-';
  const kept = values.slice(0, FRAMES).sort((a, b) => a - b), cut = Math.floor(kept.length / 10);
  const inner = kept.slice(cut, kept.length - cut);
  return (inner.reduce((a, b) => a + b) / inner.length).toFixed(3);
};
const roomFrames = count => page.waitForFunction(wanted => window.__room.cpu.length >= wanted, count, { timeout: 30000 });

async function phase(name, action, extra = 0) {
  await page.evaluate(ms => { Object.assign(window.__room ?? {}, { cpu: [], gpu: [], canvas: Infinity, extra: ms }); }, extra);
  const before = await metrics();
  const start = await page.evaluate(() => performance.now());
  await action();
  const end = await page.evaluate(() => performance.now());
  const after = await metrics();
  const frames = await page.evaluate(([a, b]) => window.__frames.filter(t => t >= a && t <= b), [start, end]);
  const gaps = frames.slice(1).map((t, i) => t - frames[i]).sort((a, b) => a - b);
  const pick = q => gaps.length ? gaps[Math.min(gaps.length - 1, Math.floor(q * gaps.length))].toFixed(1) : '-';
  const ms = key => ((after[key] - before[key]) * 1000).toFixed(0);
  const room = await page.evaluate(() => window.__room);
  const seconds = (end - start) / 1000;
  const older = `busy ${((after.TaskDuration - before.TaskDuration) * 1000 / seconds).toFixed(0)}ms/s  gap ${(seconds * 1000 / frames.length).toFixed(2)}ms  long ${gaps.filter(g => g > 50).length}`;
  console.log(`${name.padEnd(14)} frames ${String(gaps.length).padStart(4)}  p50 ${pick(0.5)}ms  p95 ${pick(0.95)}ms  max ${pick(1)}ms  script ${ms('ScriptDuration')}ms  style ${ms('RecalcStyleDuration')}ms  layout ${ms('LayoutDuration')}ms  ${older}  cpu ${typical(room.cpu)}ms  gpu ${typical(room.gpu)}ms`);
  return room;
}

const renderer = await page.evaluate(() => {
  const gl = document.createElement('canvas').getContext('webgl2');
  return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
});
console.log(`GPU: ${renderer}  CPU throttle: ${CPU_THROTTLE}x  viewport: ${width}x${height}`);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_THROTTLE });
await phase('load', async () => {
  await page.goto(base);
  await page.locator('.desk-loading').waitFor({ state: 'detached', timeout: 60000 });
  await page.mouse.move(0.6 * width, 0.06 * height);
  await page.waitForTimeout(3000);
});
// A room that lowered its resolution or stopped its motion did less work, so its numbers do not count.
const sameWork = async room => {
  if (room.canvas !== width || await page.locator('.desk-welcome-lighter').count()) throw new Error(`The room stepped down (canvas ${room.canvas}px).`);
};
// The room rests 10 s after the last input, so the parked pointer moves onto the same spot now and then.
const awake = setInterval(() => page.mouse.move(0.6 * width, 0.06 * height).catch(() => {}), 3000);
await sameWork(await phase('idle', () => roomFrames(FRAMES), idleExtra));
clearInterval(awake);
if (await page.locator('.desk-tooltip').count()) throw new Error('The parked pointer rests on an object; park it on the bare wall.');
// From the shelf down past the plant, across below the monitor glass, up past the bottles to the window, and back the same way: 40 points
// that never cross the monitor glass or a framed picture, from the chair (2026-12-26) and from the older, further view alike, wherever the camera has turned.
const between = ([ax, ay], [bx, by], count) => Array.from({ length: count }, (_, i) => [ax + (bx - ax) * i / count, ay + (by - ay) * i / count]);
const out = [...between([0.12, 0.57], [0.26, 0.7], 7), ...between([0.3, 0.78], [0.74, 0.78], 6), ...between([0.8, 0.7], [0.84, 0.28], 7)];
const path = [...out, ...out.toReversed()];
await sameWork(await phase('sweep', async () => {
  // Three frames per move, so every run draws the same places however fast it is.
  for (let i = 0; i < FRAMES / 3; i += 1) { await page.mouse.move(path[i % 40][0] * width, path[i % 40][1] * height); await roomFrames((i + 1) * 3); }
}, sweepExtra));
if (!await page.locator('.desk-projection-overview').count()) throw new Error('The sweep opened the monitor, so its numbers do not count.');
if (process.env.ROOM_ONLY) { await browser.close(); process.exit(); }
await phase('to monitor', async () => {
  // Off the window (or any object), so the desk and its button have the room to themselves.
  await page.mouse.move(5, 890); await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
  await page.waitForTimeout(2500);
});
await phase('to desk', async () => {
  await page.getByRole('button', { name: 'Back to desk', exact: true }).click();
  await page.waitForTimeout(2500);
});
await phase('orbit drag', async () => {
  await page.mouse.move(200, 700); await page.mouse.down();
  for (let i = 0; i < 40; i += 1) { await page.mouse.move(200 + i * 8, 700 - i * 2); await page.waitForTimeout(30); }
  await page.mouse.up(); await page.waitForTimeout(1500);
});
await browser.close();
