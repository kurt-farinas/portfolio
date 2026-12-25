// Frame-time profile of the 3D desk on the real GPU with 4x CPU throttling (a mid-range laptop stand-in).
// CPU_THROTTLE and VIEWPORT (for example 2560x1440) change the setup. The canvas width shows whether the room lowered its own resolution.
// ROOM_ONLY=1 stops after the idle and sweep steps, which scripts/speed-gate.mjs compares. EXTRA_MS adds that much busy work to every frame.
// Usage: node scripts/profile-desk-performance.mjs [previewUrl]  (default http://localhost:4173)
import { chromium } from 'playwright';

const base = process.argv[2] || process.env.PORTFOLIO_PREVIEW_URL || 'http://localhost:4173';
const CPU_THROTTLE = Number(process.env.CPU_THROTTLE || 4);
const [width, height] = (process.env.VIEWPORT || '1440x900').split('x').map(Number);
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });
const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'no-preference' });
await context.addInitScript(extraMs => {
  sessionStorage.setItem('kurt-os-boot-seen', 'true');
  const frames = window.__frames = [];
  const tick = now => {
    frames.push(now);
    if (extraMs) for (const until = performance.now() + extraMs; performance.now() < until;);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}, Number(process.env.EXTRA_MS || 0));
const page = await context.newPage();
const cdp = await context.newCDPSession(page);
page.on('console', m => { if (m.text().startsWith('[perf]')) console.log('   ', m.text()); });
await cdp.send('Performance.enable');
const metrics = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));

async function phase(name, action) {
  const before = await metrics();
  const start = await page.evaluate(() => performance.now());
  await action();
  const end = await page.evaluate(() => performance.now());
  const after = await metrics();
  const frames = await page.evaluate(([a, b]) => window.__frames.filter(t => t >= a && t <= b), [start, end]);
  const gaps = frames.slice(1).map((t, i) => t - frames[i]).sort((a, b) => a - b);
  const pick = q => gaps.length ? gaps[Math.min(gaps.length - 1, Math.floor(q * gaps.length))].toFixed(1) : '-';
  const ms = key => ((after[key] - before[key]) * 1000).toFixed(0);
  const canvas = await page.evaluate(() => document.querySelector('.desk-canvas canvas')?.width ?? '-');
  const seconds = (end - start) / 1000;
  const room = `busy ${((after.TaskDuration - before.TaskDuration) * 1000 / seconds).toFixed(0)}ms/s  gap ${(seconds * 1000 / frames.length).toFixed(2)}ms  long ${gaps.filter(g => g > 50).length}  canvas ${canvas}px`;
  console.log(`${name.padEnd(14)} frames ${String(gaps.length).padStart(4)}  p50 ${pick(0.5)}ms  p95 ${pick(0.95)}ms  max ${pick(1)}ms  script ${ms('ScriptDuration')}ms  style ${ms('RecalcStyleDuration')}ms  layout ${ms('LayoutDuration')}ms  ${room}`);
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
await phase('idle', () => page.waitForTimeout(15000));
if (await page.locator('.desk-tooltip').count()) throw new Error('The parked pointer rests on an object; park it on the bare wall.');
// From the shelf down past the plant, along the front of the desk, up past the bottles to the window, and back the same way: 40 points
// that never cross the monitor glass, wherever the camera has turned.
const between = ([ax, ay], [bx, by], count) => Array.from({ length: count }, (_, i) => [ax + (bx - ax) * i / count, ay + (by - ay) * i / count]);
const out = [...between([0.14, 0.42], [0.3, 0.66], 7), ...between([0.34, 0.7], [0.74, 0.7], 6), ...between([0.76, 0.66], [0.82, 0.28], 7)];
const path = [...out, ...out.toReversed()];
await phase('sweep', async () => {
  for (let i = 0; i < 3; i += 1) for (const [x, y] of path) { await page.mouse.move(x * width, y * height); await page.waitForTimeout(80); }
});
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
