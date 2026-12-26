// How the 3D desk starts and rests with the CPU slowed 4x: when the room picture is on screen, when the live room answers,
// how long the page is frozen until then, and how busy it is 2 s and 13 s after the last mouse move.
// The builds take turns, each on a calm PC (load at most 40%), so a PC that slowly gets busier hurts them alike. Usage: node scripts/measure-start.mjs <runs> <url> [url ...]
import { chromium } from 'playwright';
import { calm } from './speed-gate.mjs';

const [runs, ...urls] = process.argv.slice(2);
const middle = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });
async function measure(url) {
  const load = await calm();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
  await context.addInitScript(() => {
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    const start = window.__start = { long: [], picture: null, ready: null };
    new PerformanceObserver(list => list.getEntries().forEach(e => start.long.push([e.startTime, e.duration]))).observe({ type: 'longtask', buffered: true });
    // The browser itself says when the picture was painted, once the picture carries this attribute.
    new PerformanceObserver(list => list.getEntries().forEach(e => { start.picture ??= e.renderTime; })).observe({ type: 'element', buffered: true });
    let seen = false;
    new MutationObserver(() => {
      document.querySelector('.room-picture img:not([elementtiming])')?.setAttribute('elementtiming', 'room');
      const loading = document.querySelector('.desk-loading');
      if (loading) seen = true; else if (seen) start.ready ??= performance.now();
    }).observe(document, { childList: true, subtree: true });
  });
  const page = await context.newPage(), cdp = await context.newCDPSession(page);
  await cdp.send('Performance.enable');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const task = async () => (await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'TaskDuration').value;
  const busy = async () => { const before = await task(); await page.waitForTimeout(3000); return Math.round((await task() - before) / 3 * 100); };
  await page.goto(url, { waitUntil: 'commit' });
  await page.waitForFunction(() => window.__start.ready, null, { timeout: 60000 });
  const { long, picture, ready } = await page.evaluate(() => window.__start);
  await page.mouse.move(860, 54);
  await page.waitForTimeout(2000); const early = await busy();
  await page.waitForTimeout(8000); const late = await busy();
  // A slow PC makes the room give up its motion, and then being idle proves nothing.
  const steppedDown = await page.locator('.desk-welcome-lighter').count();
  await context.close();
  const result = { picture: picture && Math.round(picture), ready: Math.round(ready), frozen: Math.round(long.reduce((sum, [at, ms]) => sum + (at < ready ? ms : 0), 0)), early, late };
  console.log(`${url} load ${load}% | picture ${result.picture ?? '-'} ms | ready ${result.ready} ms | frozen ${result.frozen} ms | busy ${early}% after 2 s, ${late}% after 13 s${steppedDown ? ' | the room gave up its motion' : ''}`);
  return result;
}
const results = Object.fromEntries(urls.map(url => [url, []]));
for (let i = 0; i < Number(runs); i += 1) for (const url of i % 2 ? urls.toReversed() : urls) results[url].push(await measure(url));
for (const url of urls) console.log(`MIDDLE ${url} ${['picture', 'ready', 'frozen', 'early', 'late'].map(key => `${key} ${middle(results[url].map(r => r[key])) ?? '-'}`).join(' | ')}`);
await browser.close();
