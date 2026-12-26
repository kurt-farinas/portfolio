// The room picture stands in for the 3D room until it is ready, and the room rests when nobody touches it.
// Usage: PORTFOLIO_PREVIEW_URL=http://127.0.0.1:4182 node scripts/verify-fast-start.mjs [case ...]
import { chromium, expect } from '@playwright/test';

const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4173';
const SCENE = '**/assets/DeskScene-*.js', PICTURE = '**/images/room/*';
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });

async function open({ motion = 'no-preference', splash = false, width = 1440, height = 900, path = '/', before, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion, ...options });
  await context.addInitScript(splash => {
    localStorage.setItem('portfolio-theme', 'dark');
    if (!splash) sessionStorage.setItem('kurt-os-boot-seen', 'true');
    const log = window.__log = { drawn: 0, bulbs: null, jump: 0, painted: null, leaving: null, bootText: false };
    const GL = WebGL2RenderingContext.prototype, { clear, bufferSubData } = GL;
    GL.clear = function (...args) { log.drawn += 1; return clear.apply(this, args); };
    // The colours of the 44 bulbs, sent to the graphics chip in every moving frame: how far one jumps between two frames.
    GL.bufferSubData = function (...args) {
      const data = args[2];
      if (data?.length === 132) {
        if (log.bulbs) log.jump = Math.max(log.jump, ...data.map((value, i) => Math.abs(value - log.bulbs[i])));
        log.bulbs = Array.from(data);
      }
      return bufferSubData.apply(this, args);
    };
    new PerformanceObserver(list => list.getEntries().forEach(e => { log.painted ??= e.renderTime; })).observe({ type: 'element', buffered: true });
    new MutationObserver(() => {
      const picture = document.querySelector('.room-picture');
      picture?.querySelector('img:not([elementtiming])')?.setAttribute('elementtiming', 'room');
      if (picture && !document.querySelector('.desk-loading') && document.querySelector('.desk-canvas')) log.leaving ??= getComputedStyle(picture).pointerEvents;
      if (document.querySelector('.desk-screen-boot')) log.bootText = true;
    }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }, splash);
  const page = await context.newPage(), errors = [], asked = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => asked.push(request.url()));
  let release; const held = new Promise(done => { release = done; });
  const hold = pattern => page.route(pattern, async route => { await held; await route.continue().catch(() => {}); });
  await before?.({ page, hold });
  await page.goto(base + path, { waitUntil: 'commit' });
  return {
    page, errors, asked, release,
    log: () => page.evaluate(() => window.__log),
    // The canvas comes with the loading panel, so a page that has not started yet does not count as ready.
    ready: () => page.waitForFunction(() => document.querySelector('.desk-canvas canvas') && !document.querySelector('.desk-loading'), null, { timeout: 60000 }),
    asks: name => asked.some(url => url.includes(name)),
    done: async () => { release(); expect(errors).toEqual([]); await context.close(); }
  };
}
const picture = page => page.locator('.desk-scene-stage .room-picture');
const painted = page => expect.poll(() => picture(page).locator('img').evaluate(img => img.complete && img.naturalWidth), { timeout: 10000 }).toBe(1440);

const cases = {
  async picture() {
    const { page, log, release, ready, done } = await open({ before: ({ hold }) => hold(SCENE) });
    await painted(page);
    await expect(picture(page).locator('button')).toHaveCount(0);
    const box = await page.locator('.desk-loading-dialog').boundingBox();
    expect(box.x, 'the small panel is at the right').toBeGreaterThan(1000);
    expect(box.y, 'and at the bottom').toBeGreaterThan(650);
    expect(box.x + box.width).toBeLessThanOrEqual(1440); expect(box.y + box.height).toBeLessThanOrEqual(900);
    await expect(page.getByRole('button', { name: 'Use 2D desktop', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Open résumé PDF', exact: true })).toBeVisible();
    await expect(page.locator('.desk-scene-hint')).toBeHidden();
    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(picture(page).locator('img')).toHaveAttribute('src', /light/);
    release(); await ready();
    await expect(page.locator('.room-picture')).toHaveCount(0, { timeout: 2000 });
    expect((await log()).leaving, 'the fading picture takes no clicks').toBe('none');
    await expect(page.locator('.desk-scene-hint')).toBeVisible();
    await done();
  },
  async 'picture before 3D'() {
    const { page, asks, release, ready, log, done } = await open({ before: ({ hold }) => hold(PICTURE) });
    await page.locator('.desk-loading').waitFor(); await page.waitForTimeout(400);
    expect(asks('DeskScene-'), 'the 3D file waits for the picture').toBe(false);
    release(); await ready();
    const scene = await page.evaluate(() => performance.getEntriesByType('resource').find(e => e.name.includes('DeskScene-') && e.name.endsWith('.js')).responseEnd);
    expect((await log()).painted, 'the picture was painted before the 3D file could run').toBeLessThan(scene);
    await done();
  },
  async 'picture late or missing'() {
    const late = await open({ before: ({ hold }) => hold(PICTURE) });
    await late.page.locator('.desk-loading').waitFor();
    await expect.poll(() => late.asks('/room/')).toBe(true);
    await expect.poll(() => late.asks('DeskScene-'), { timeout: 2000 }).toBe(true);
    await late.done();
    const missing = await open({ before: ({ page }) => page.route(PICTURE, route => route.abort()) });
    await missing.ready();
    expect(missing.asks('/room/')).toBe(true);
    await missing.done();
  },
  async 'screen asked while loading'() {
    const { page, release, ready, done } = await open({ before: ({ hold }) => hold(SCENE) });
    await painted(page);
    await page.locator('.desk-welcome').getByRole('button', { name: 'Projects', exact: true }).click();
    await expect(page.locator('.room-picture')).toHaveCount(0);
    const box = await page.locator('.desk-loading-dialog').boundingBox();
    expect(Math.abs(box.x + box.width / 2 - 720), 'the full panel is in the middle').toBeLessThan(2);
    release(); await ready();
    await expect(page.locator('[data-app-id="projects"]')).toBeVisible();
    await page.getByRole('button', { name: 'Back to desk', exact: true }).click();
    await page.waitForTimeout(300);
    await expect(page.locator('.room-picture')).toHaveCount(0);
    await done();
  },
  async 'no opening move after the picture'() {
    const { page, release, ready, log, done } = await open({ splash: true, before: ({ hold }) => hold(SCENE) });
    await page.getByRole('button', { name: /^Creative/ }).click();
    await painted(page);
    release(); await ready();
    const width = () => page.locator('.desk-projection-frame').evaluate(el => el.getBoundingClientRect().width);
    const first = await width(); await page.waitForTimeout(600);
    expect(Math.abs(await width() - first), 'the view stays in the chair').toBeLessThan(1);
    expect((await log()).bootText, 'no start-up text').toBe(false);
    await done();
  },
  async 'Creative picked during the fade'() {
    // A click made while the page is frozen arrives when the loading panel goes.
    const { page, ready, log, done } = await open({ splash: true, before: ({ page }) => page.addInitScript(() => {
      let loading = false;
      new MutationObserver(() => {
        if (document.querySelector('.desk-loading')) loading = true;
        else if (loading) { loading = false; [...document.querySelectorAll('.retro-boot-choice')].find(b => b.textContent.startsWith('Creative')).click(); }
      }).observe(document, { childList: true, subtree: true });
    }) });
    await ready(); await expect(page.locator('.retro-boot')).toBeHidden(); await page.waitForTimeout(500);
    expect((await log()).bootText, 'no opening move under the fading picture').toBe(false);
    await done();
  },
  async 'monitor stays put at the swap'() {
    // The picture is 1440x900 and fills the window, so its monitor is the live 1440x900 one times 768/900 or 1920/1440.
    const widths = async (width, height) => {
      const { page, ready, done } = await open({ width, height, before: ({ page }) => page.addInitScript(() => {
        const seen = window.__widths = []; let loading = false;
        const look = () => {
          if (document.querySelector('.desk-loading')) loading = true;
          else if (loading) seen.push(document.querySelector('.desk-projection-frame').getBoundingClientRect().width);
          if (seen.length < 3) requestAnimationFrame(look);
        };
        requestAnimationFrame(look);
      }) });
      await ready(); await page.waitForTimeout(1500);
      const first = await page.evaluate(() => window.__widths[0]);
      const last = await page.locator('.desk-projection-frame').evaluate(el => el.getBoundingClientRect().width);
      await done(); return [first, last];
    };
    const [, live] = await widths(1440, 900);
    for (const [width, height, scale, seat] of [[1100, 768, 768 / 900, 0.905], [1920, 1080, 1920 / 1440, 0.99]]) {
      const [first, last] = await widths(width, height), shown = live * scale;
      expect(Math.abs(first / shown - 1), `${width}: the live room starts where the picture was`).toBeLessThan(0.005);
      expect(Math.abs(last / shown - seat), `${width}: and ends in its own chair`).toBeLessThan(0.01);
    }
  },
  async 'reduced motion'() {
    const { page, ready, log, done } = await open({ motion: 'reduce', before: ({ hold }) => hold(SCENE) });
    await painted(page);
    await page.unroute(SCENE); await page.reload({ waitUntil: 'commit' });
    await painted(page); await ready();
    expect((await log()).leaving, 'the picture goes at once, without a fade').toBe(null);
    await expect(page.locator('.room-picture')).toHaveCount(0);
    await done();
  },
  async '3D fails'() {
    const { page, done } = await open({ before: ({ page }) => page.route(SCENE, async route => { await new Promise(r => setTimeout(r, 700)); await route.abort(); }) });
    await painted(page);
    const blank = page.evaluate(() => new Promise(finish => {
      let blank = 0, since = 0;
      const look = now => {
        const img = document.querySelector('.room-picture img');
        if (!img?.complete || !img.naturalWidth) blank += 1;
        if (document.querySelector('.room-picture-spot')) since ||= now;
        if (since && now - since > 300) finish(blank); else requestAnimationFrame(look);
      };
      look(performance.now());
    }));
    await expect(page.getByRole('button', { name: 'Open Contact', exact: true })).toBeVisible();
    expect(await blank, 'frames without the picture').toBe(0);
    await done();
  },
  async rest() {
    const { page, ready, log, done } = await open();
    await ready(); await page.mouse.move(860, 54);
    const drawnIn = async ms => { const { drawn } = await log(); await page.waitForTimeout(ms); return (await log()).drawn - drawn; };
    await page.waitForTimeout(1500);
    expect(await drawnIn(1000), 'the room moves').toBeGreaterThan(15);
    await page.waitForTimeout(8500);
    expect(await drawnIn(2000), 'no frames from 11 to 13 s after the last input').toBe(0);
    await page.evaluate(() => { window.__log.jump = 0; });
    await page.mouse.move(864, 54);
    expect(await drawnIn(1000), 'one mouse move wakes it').toBeGreaterThan(15);
    expect((await log()).jump, 'the bulbs go on from where they stopped').toBeLessThan(0.25);
    await page.waitForTimeout(10000);
    expect(await drawnIn(1000), 'it rests again').toBe(0);
    await page.keyboard.press('Shift');
    expect(await drawnIn(1000), 'one key wakes it').toBeGreaterThan(15);
    await done();
  },
  async 'cat while resting'() {
    const { page, ready, log, done } = await open({ before: ({ page }) => page.addInitScript(() => {
      // The cat's one to two minutes become 13 seconds.
      const { setTimeout } = window;
      window.setTimeout = (run, ms, ...args) => setTimeout(run, ms >= 60000 && ms <= 120000 ? 13000 : ms, ...args);
    }) });
    await ready(); await page.waitForTimeout(11300);
    const before = await log(); await page.waitForTimeout(1000);
    expect((await log()).drawn - before.drawn, 'the room rests').toBe(0);
    const start = (await log()).drawn; await page.waitForTimeout(2000);
    expect((await log()).drawn - start, 'the cat gets its frames').toBeGreaterThan(20);
    expect(await page.evaluate(() => sessionStorage.getItem('kurt-os-achievements'))).toContain('curiosity');
    await page.waitForTimeout(4000);
    const after = (await log()).drawn; await page.waitForTimeout(1000);
    expect((await log()).drawn - after, 'the room rests again').toBe(0);
    await done();
  },
  async 'phones and Professional'() {
    for (const options of [{ width: 375, height: 812, hasTouch: true, isMobile: true }, { path: '/professional' }]) {
      const { page, asks, done } = await open(options);
      await page.waitForLoadState('networkidle'); await page.waitForTimeout(500);
      expect(asks('/room/')).toBe(false); expect(asks('DeskScene-')).toBe(false);
      await done();
    }
  }
};

const wanted = process.argv.slice(2), names = Object.keys(cases).filter(name => !wanted.length || wanted.includes(name));
if (!names.length) throw new Error('No case has that name: ' + wanted.join(', '));
const slow = names.filter(name => ['rest', 'cat while resting'].includes(name));
let failed = 0;
const run = async name => {
  try { await cases[name](); console.log('PASS ' + name); }
  catch (error) { failed += 1; console.log('FAIL ' + name + ': ' + error.message.replace(/\u001b\[\d+m/g, '').split('\n').filter(Boolean).slice(0, 5).join(' | ')); }
};
// The quick cases take turns while the two that must sit still for a while run beside them.
await Promise.all([...slow.map(run), (async () => { for (const name of names.filter(name => !slow.includes(name))) await run(name); })()]);
await browser.close();
console.log(failed ? `${failed} case(s) failed` : `Fast start verified: ${names.length} cases`);
process.exitCode = failed ? 1 : 0;
