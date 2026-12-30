// The framed projects and certificates, the microphone and the slim name bar, seen from the chair.
// Usage: PORTFOLIO_PREVIEW_URL=http://127.0.0.1:4182 node scripts/verify-full-wall.mjs
import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { seatPoint, THINGS } from './seat-view.mjs';

const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4173';
const output = 'test-results/full-wall';
await fs.mkdir(output, { recursive: true });
// Name shown, half the picture's width and height, and what a click opens: text of the story, or the certificate's file and link.
const FRAMES = {
  verve: ['Verve', [1.05, 0.65], { story: 'verveme.com' }],
  sanJose: ['Better San Jose (BetterLGU)', [1.05, 0.65], { story: 'Denver Ballesteros' }],
  store: ['PMPC General Merchandise', [0.95, 0.59], { story: 'counting together without double counts' }],
  fluency: ['AI Fluency: Framework and foundations', [0.67, 0.49], { picture: 'claude-academy-ai-fluency', link: 'https://academy.claude.com/verify/a70af94a367bb252c3d9ee389f8287c3' }],
  ojt: ['DepEd SIPP OJT Certificate of Completion', [0.54, 0.36], { picture: 'deped-sipp-ojt' }]
};
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });

async function open({ width = 1440, height = 900, theme = 'dark', motion = 'reduce', before } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion });
  await context.addInitScript(theme => {
    localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-boot-seen', 'true');
    window.__shaders = 0;
    const { linkProgram } = WebGL2RenderingContext.prototype;
    WebGL2RenderingContext.prototype.linkProgram = function (...args) { window.__shaders += 1; return linkProgram.apply(this, args); };
  }, theme);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await before?.(page);
  await page.goto(base);
  await expect(page.locator('.desk-loading, .room-picture')).toHaveCount(0, { timeout: 60000 });
  return {
    page, name: page.locator('.desk-tooltip'), back: page.getByRole('button', { name: 'Back', exact: true }),
    at: point => seatPoint(width, height, point),
    done: async () => { expect(errors).toEqual([]); await context.close(); }
  };
}

async function fromTheChair(width, height) {
  const { page, name, at, done } = await open({ width, height });
  for (const [thing, [label, [halfWidth, halfHeight]]] of Object.entries(FRAMES)) {
    const [x, y, z] = THINGS[thing];
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const [left, top] = at([x + a * (halfWidth + 0.09), y + b * (halfHeight + 0.09), z]);
      expect(left > 0 && left < width && top > 0 && top < height, `${width}: ${label} is whole in the window`).toBe(true);
    }
    for (const [a, b] of [[0, 0], [-0.9, 0.9], [0.9, 0.9], [0.9, -0.3]]) {
      await page.mouse.move(...at([x + a * halfWidth, y + b * halfHeight, z]));
      await expect(name, `${width}: ${label} is in sight`).toHaveText(label);
    }
  }
  const bar = await page.locator('.desk-welcome-copy').boundingBox(), hint = await page.locator('.desk-scene-hint').boundingBox();
  expect([bar.x, Math.round(height - bar.y - bar.height), Math.round(bar.height)], 'the bar sits bottom left, one row').toEqual([20, 20, 62]);
  expect(bar.x + bar.width, 'and leaves the hint alone').toBeLessThan(hint.x);
  await page.screenshot({ path: `${output}/seat-${width}-dark.png` });
  // Nothing that opens lies under the bar.
  await page.addStyleTag({ content: '.desk-welcome-copy { visibility: hidden; }' });
  for (let x = bar.x + 4; x < bar.x + bar.width; x += 45) for (const y of [bar.y + 3, bar.y + bar.height / 2, bar.y + bar.height - 3]) {
    await page.mouse.move(x, y);
    await expect(name, `${width}: nothing to click under the bar at ${Math.round(x)}, ${Math.round(y)}`).toHaveCount(0);
  }
  await done();
  return `${width}x${height}: every frame is whole and in sight, and the bar (${Math.round(bar.x + bar.width)}px) covers nothing.`;
}

async function clicks(motion) {
  const { page, name, back, at, done } = await open({ motion });
  const rect = () => page.locator('.desk-projection-frame').evaluate(el => el.getBoundingClientRect().x);
  const settle = async () => { let before = null, still = 0; await expect.poll(async () => { const now = await rect(); still = now === before ? still + 1 : 0; before = now; return still; }, { intervals: [150], timeout: 15000 }).toBeGreaterThan(2); };
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kurt Fariñas');
  for (const [thing, [label, , { story, picture, link }]] of [...Object.entries(FRAMES), ['microphone', ['FIFINE K678', , { picture: 'fifine-k678' }]]]) {
    await page.mouse.move(720, 450); await settle();
    await page.mouse.move(...at(THINGS[thing])); await expect(name).toHaveText(label);
    await page.mouse.click(...at(THINGS[thing]));
    const dialog = page.locator('[role="dialog"][aria-modal="true"]');
    await expect(dialog, label + ' opens').toBeVisible();
    if (story) { await expect(dialog).toContainText(label); await expect(dialog).toContainText(new RegExp(story, 'i')); }
    else {
      await expect(page.locator('#screenshotModalImg')).toHaveAttribute('src', new RegExp(picture));
      await expect(dialog.locator('a[href^="https://academy"]')).toHaveCount(link ? 1 : 0);
      if (link) await expect(dialog.locator('a')).toHaveAttribute('href', link);
    }
    if (motion === 'reduce' && ['sanJose', 'fluency'].includes(thing)) await page.screenshot({ path: `${output}/open-${thing}.png` });
    await page.keyboard.press('Escape'); await expect(dialog).toHaveCount(0);
    await expect(back, label + ': closing sits the visitor back').toHaveCount(0);
    await expect(page.locator('.immersive-portfolio-shell')).toHaveAttribute('data-view', 'desk');
    await expect(page.locator('.desktop-window')).toHaveCount(0);
    if (motion === 'reduce') { await page.mouse.move(720, 890); await page.waitForTimeout(200); await page.screenshot({ path: `${output}/lean-${thing}.png` }); }
    await settle();
  }
  // Projects, certificates and gear so far; a photo and the monitor make five kinds of things.
  const earned = () => page.evaluate(() => sessionStorage.getItem('kurt-os-achievements') || '');
  expect(await earned()).not.toContain('explorer');
  await page.mouse.click(...at(THINGS.photo)); await expect(page.locator('#screenshotModal')).toBeVisible(); await page.keyboard.press('Escape'); await expect(back).toHaveCount(0); await settle();
  await page.mouse.move(...at(THINGS.glass)); await settle();
  await page.mouse.click(...at(THINGS.glass)); await expect.poll(earned, 'Desk explorer can still be reached').toContain('explorer');
  await done();
  return `Frames and microphone (${motion}): each leans, opens its own story or picture, and closing sits the visitor back.`;
}

// Where the Projects note, cork board, desk photos and old certificate were: each spot shows a name in the build before.
// The résumé sheet lay hidden behind the keyboard's back keys, so no pointer can tell whether it is there.
async function gone() {
  const { page, name, at, done } = await open();
  for (const place of [[2.74, 2.94, -0.68], [4.4, 2.75, -4.9], [4.9, 2.4, -4.9], [-3.9, 0.83, 0.4], [-3.3, 0.85, 0.36], [2.45, 4.6, -4.9]]) {
    await page.mouse.move(...at(place)); await page.waitForTimeout(150);
    await expect(name, `nothing to click at ${place}`).toHaveCount(0);
  }
  await done();
  return 'The note, cork board, desk photos and old certificate are gone.';
}

// With reduced motion nothing else draws the room, so the highlight itself must ask for a frame.
async function highlight() {
  const { page, name, at, done } = await open();
  await page.waitForTimeout(1000);
  const [x, y, z] = THINGS.verve, [left, top] = at([x, y - 0.695, z]).map(Math.round); // the lower edge of the wood
  const wood = async () => (await sharp(await page.screenshot({ clip: { x: left - 20, y: top - 1, width: 40, height: 3 } })).stats()).channels[0].mean;
  const plain = await wood();
  await page.mouse.move(...at(THINGS.verve), { steps: 3 }); await expect(name).toHaveText('Verve'); await page.waitForTimeout(500);
  expect(await wood(), 'the first thing named lights up').toBeGreaterThan(plain + 25);
  await page.mouse.move(720, 890); await page.waitForTimeout(500);
  expect(Math.abs(await wood() - plain), 'and goes back').toBeLessThan(3);
  await done();
  return 'A named frame lights up and goes back, also with reduced motion.';
}

async function missingPicture() {
  const { page, name, at, done } = await open({ before: page => page.route(/verve-landing|deped-sipp-ojt/, route => route.abort()) });
  await page.mouse.move(...at(THINGS.verve)); await expect(name).toHaveText('Verve');
  await page.screenshot({ path: `${output}/missing-pictures.png` });
  await page.mouse.click(...at(THINGS.verve));
  await expect(page.locator('[role="dialog"][aria-modal="true"]')).toContainText('verveme.com');
  await done();
  return 'A frame without its picture does not stop the room and still opens.';
}

async function switches(theme) {
  const { page, back, at, done } = await open({ theme });
  const shot = async name => { await page.mouse.move(1439, 899); await page.waitForTimeout(600); await page.screenshot({ path: `${output}/${name}.png` }); };
  await shot('seat-1440-' + theme);
  // The room warms the other lamp state in the background after it is up; count from when that has settled.
  let before = 0;
  await expect.poll(async () => { const last = before; before = await page.evaluate(() => window.__shaders); return before === last; }, { timeout: 30000, intervals: [2500] }).toBe(true);
  await page.getByRole('button', { name: /^Switch to/ }).click(); await page.waitForTimeout(500);
  await page.getByRole('button', { name: /^Switch to/ }).click(); await page.waitForTimeout(500);
  await page.mouse.click(...at(THINGS.power)); await expect(back).toBeVisible(); await expect(back).toHaveCount(0); await page.waitForTimeout(300);
  await page.mouse.click(...at(THINGS.power)); await expect(back).toBeVisible(); await expect(back).toHaveCount(0); await page.waitForTimeout(300);
  await page.getByRole('main').getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
  await page.getByRole('button', { name: 'Open application list', exact: true }).click();
  await page.getByRole('button', { name: /Desk lamp/ }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
  await shot(`seat-1440-${theme}-lamp-off`);
  expect(await page.evaluate(() => window.__shaders), 'no new shader for the theme, the monitor or the lamp').toBe(before);
  await done();
  return `${theme}: theme, monitor and lamp build no new shader (${before} at the start).`;
}

const only = { highlight, gone }[process.argv[2]];
try {
  if (only) console.log(await only());
  const [first, second] = [[() => clicks('no-preference'), () => fromTheChair(1100, 768), () => fromTheChair(1366, 768), gone], [() => clicks('reduce'), highlight, missingPicture, () => switches('dark'), () => switches('light'), () => fromTheChair(1440, 900), () => fromTheChair(2560, 1440)]];
  if (!only) await Promise.all([first, second].map(async list => { for (const run of list) console.log(await run()); }));
} finally { await browser.close(); }
