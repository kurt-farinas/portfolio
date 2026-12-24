// The room's material pictures: loaded with the 3D room only, freed with it, and never needed for it to open.
// Usage: node scripts/verify-room-materials.mjs [previewUrl]  (default http://localhost:4173)
import { strict as assert } from 'node:assert';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const base = process.argv[2] || process.env.PORTFOLIO_PREVIEW_URL || 'http://localhost:4173';
const output = 'test-results/room-materials/';
mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });

async function open(path, { blocked = false, ...options } = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', ...options });
  await context.addInitScript(() => {
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    localStorage.setItem('portfolio-theme', 'light');
    window.__freed = 0;
    const free = WebGL2RenderingContext.prototype.deleteTexture;
    WebGL2RenderingContext.prototype.deleteTexture = function deleteTexture(texture) { window.__freed += 1; return free.call(this, texture); };
  });
  const page = await context.newPage();
  const asked = new Set(), errors = [];
  page.on('request', request => { const { pathname } = new URL(request.url()); if (pathname.startsWith('/textures/')) asked.add(pathname); });
  page.on('pageerror', error => errors.push(error.message));
  if (blocked) await page.route('**/textures/**', route => route.abort());
  await page.goto(base + path);
  return { context, page, asked, errors };
}
const colourAt = async (png, left, top) => (await sharp(await sharp(png).extract({ left, top, width: 40, height: 20 }).toBuffer()).stats()).channels.slice(0, 3).map(channel => channel.mean);

const room = async blocked => {
  const { context, page, asked, errors } = await open('/', { blocked });
  await page.locator('.desk-loading').waitFor({ state: 'detached', timeout: 60000 });
  assert.equal(asked.size, 13, 'the room asks for its 13 pictures');
  await page.mouse.move(1439, 899);
  await page.waitForTimeout(1500);
  const png = await page.screenshot({ path: `${output}${blocked ? 'pictures-blocked' : 'pictures-loaded'}.png` });
  // Desk, wall and rug keep a lit colour of their own, with and without the pictures.
  for (const [name, left, top] of [['desk', 330, 625], ['wall', 480, 200], ['rug', 700, 760]]) {
    const [red, green, blue] = await colourAt(png, left, top);
    assert.ok(red > 60 && red > blue, `${name} is lit and warm (${[red, green, blue].map(Math.round)})`);
  }
  if (!blocked) {
    const before = await page.evaluate(() => window.__freed);
    await page.getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
    await page.getByRole('button', { name: 'Expand desktop', exact: true }).click();
    await page.waitForFunction(start => window.__freed - start >= 13, before, { timeout: 10000 });
  }
  assert.deepEqual(errors, []);
  await context.close();
};
const without = async (name, path, options) => {
  const { context, page, asked, errors } = await open(path, options);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  assert.deepEqual([...asked], [], `${name} asks for no material picture`);
  assert.deepEqual(errors, []);
  await context.close();
};
await Promise.all([
  room(false),
  room(true),
  without('a phone', '/', { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }),
  without('the Professional side', '/professional')
]);
await browser.close();
console.log('Room materials passed: loaded and freed with the room, optional when they fail, absent on phones and the Professional side.');
