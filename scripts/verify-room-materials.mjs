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
    // Follows the material pictures alone: which GPU textures were filled from /textures/ and which of those were deleted.
    const live = window.__materials = new Map();
    const gl = WebGL2RenderingContext.prototype;
    for (const name of ['texImage2D', 'texSubImage2D']) {
      const upload = gl[name];
      gl[name] = function uploadTexture(...args) {
        const image = args.at(-1);
        if (image?.src?.includes('/textures/')) live.set(this.getParameter(this.TEXTURE_BINDING_2D), new URL(image.src).pathname);
        return upload.apply(this, args);
      };
    }
    const free = gl.deleteTexture;
    gl.deleteTexture = function deleteTexture(texture) { live.delete(texture); return free.call(this, texture); };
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

// Average step between a pixel and the one below it: grain and threads give more than a plain, evenly lit colour does.
const unevenness = async (png, box) => {
  const { data, info } = await sharp(png).extract(box).greyscale().raw().toBuffer({ resolveWithObject: true });
  const row = info.width * info.channels;
  let sum = 0;
  for (let i = 0; i < data.length - row; i += 1) sum += Math.abs(data[i + row] - data[i]);
  return sum / (data.length - row);
};

const room = async blocked => {
  const { context, page, asked, errors } = await open('/', { blocked });
  await page.locator('.desk-loading').waitFor({ state: 'detached', timeout: 60000 });
  assert.equal(asked.size, 14, 'the room asks for its 14 pictures');
  await page.mouse.move(1439, 899);
  await page.waitForTimeout(1500);
  const png = await page.screenshot({ path: `${output}${blocked ? 'pictures-blocked' : 'pictures-loaded'}.png` });
  // The rug is below the desk: drag up to look down at it.
  await page.mouse.move(720, 800); await page.mouse.down(); await page.mouse.move(720, 100, { steps: 5 }); await page.mouse.up();
  await page.mouse.move(1439, 899);
  await page.waitForTimeout(500);
  const down = await page.screenshot({ path: `${output}${blocked ? 'pictures-blocked' : 'pictures-loaded'}-down.png` });
  // Desk, wall and rug keep a lit colour of their own, with and without the pictures.
  for (const [name, shot, left, top] of [['desk', png, 500, 840], ['wall', png, 430, 215], ['rug', down, 700, 585]]) {
    const [red, green, blue] = await colourAt(shot, left, top);
    assert.ok(red > 60 && red > blue, `${name} is lit and warm (${[red, green, blue].map(Math.round)})`);
  }
  if (!blocked) {
    assert.equal(await page.evaluate(() => new Set(window.__materials.values()).size), 14, 'all 14 pictures are on the graphics chip');
    await page.getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
    await page.getByRole('button', { name: 'Expand desktop', exact: true }).click();
    await page.waitForFunction(() => window.__materials.size === 0, undefined, { timeout: 10000 });
  }
  assert.deepEqual(errors, []);
  await context.close();
  return { png, down };
};
const without = async (name, path, options) => {
  const { context, page, asked, errors } = await open(path, options);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1500);
  assert.deepEqual([...asked], [], `${name} asks for no material picture`);
  assert.deepEqual(errors, []);
  await context.close();
};
const [loaded, plain] = await Promise.all([
  room(false),
  room(true),
  without('a phone', '/', { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }),
  without('the Professional side', '/professional')
]);
for (const [name, view, box] of [['desk', 'png', { left: 500, top: 830, width: 60, height: 40 }], ['rug', 'down', { left: 680, top: 570, width: 80, height: 50 }]]) {
  const [withPicture, bare] = [await unevenness(loaded[view], box), await unevenness(plain[view], box)];
  assert.ok(withPicture > bare * 1.5, `the ${name} shows its picture (${withPicture.toFixed(1)} against ${bare.toFixed(1)} plain)`);
  console.log(`${name}: unevenness ${withPicture.toFixed(1)} with its picture, ${bare.toFixed(1)} plain`);
}
await browser.close();
console.log('Room materials passed: loaded and freed with the room, optional when they fail, absent on phones and the Professional side.');
