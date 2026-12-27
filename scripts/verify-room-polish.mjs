import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { expectSunsetSky } from './sunset-sky.mjs';
import { seatPoint, THINGS } from './seat-view.mjs';
const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4182';
const output = 'test-results/room-polish';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
async function contextFor(theme = 'dark', width = 1440, height = 900, hour = 10, motion = 'reduce') {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion, timezoneId: 'Asia/Manila' });
  await context.addInitScript(({ theme, hour }) => {
    localStorage.setItem('portfolio-theme', theme);
    sessionStorage.setItem('kurt-os-boot-seen', 'true');
    const NativeDate = Date;
    const instant = new NativeDate(2026, 9, 15, hour, 30).getTime();
    window.Date = class extends NativeDate {
      constructor(...args) { super(...(args.length ? args : [instant])); }
      static now() { return instant; }
    };
  }, { theme, hour });
  return context;
}
async function ready(page) {
  await expect(page.locator('.desk-loading')).toHaveCount(0, { timeout: 30000 });
  await expect(page.locator('.desk-canvas canvas')).toBeVisible();
}
const pose = page => page.locator('.desk-projected-html > div').evaluate(el => el.style.transform);
try {
  if (!process.env.ROOM_POLISH_INTERACTIONS_ONLY) {
  for (const theme of ['dark', 'light']) {
    // The room is at sunset whatever the visitor's clock says: the same window, with the sunset sky, early and late.
    const windows = [];
    for (const hour of [10, 22]) {
      const context = await contextFor(theme, 1440, 900, hour);
      const page = await context.newPage();
      const errors = []; page.on('pageerror', error => errors.push(error.message));
      await page.goto(base); await ready(page);
      await page.mouse.move(1439, 899);
      const shot = await page.screenshot({ path: `${output}/1440-${theme}-${hour}h.png` });
      windows.push(await sharp(shot).extract({ left: 950, top: 100, width: 350, height: 300 }).removeAlpha().raw().toBuffer());
      await expectSunsetSky(page, shot, seatPoint(1440, 900, [5.5, 5.5, -4.865]));
      expect(errors).toEqual([]); await context.close();
    }
    expect(windows[0].equals(windows[1])).toBe(true);
    for (const [width, height] of [[1366, 768], [1100, 768]]) {
      const context = await contextFor(theme, width, height);
      const page = await context.newPage(); await page.goto(base); await ready(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.screenshot({ path: `${output}/${width}-${theme}.png` });
      await context.close();
    }
    const context = await contextFor(theme, 375, 812);
    const page = await context.newPage(); const sceneRequests = [];
    page.on('request', request => { if (/DeskScene-.*\.js/.test(request.url())) sceneRequests.push(request.url()); });
    await page.goto(base);
    await expect(page.locator('.mobile-workbench')).toBeVisible();
    await expect(page.locator('.desk-canvas')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `${output}/375-${theme}-workstation.png` });
    expect(sceneRequests).toEqual([]); await context.close();
  }
  console.log('Room composition captured in both themes, the same sunset at 10:30 and 22:30, desktop breakpoints and 375px fallback.');

  // Escape independently from both real loading stages, then allow the late request to finish.
  for (const stage of ['module', 'assets']) {
    const context = await contextFor(); const page = await context.newPage();
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    let release; const held = new Promise(resolve => { release = resolve; });
    const pattern = stage === 'module' ? '**/assets/DeskScene-*.js' : '**/images/outside/10.jpg*';
    await page.route(pattern, async route => { await held; await route.continue().catch(() => {}); });
    try {
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.desk-loading')).toHaveAttribute('data-loading-stage', stage, { timeout: 30000 });
      await expect(page.getByRole('link', { name: 'Open résumé PDF', exact: true })).toHaveAttribute('href', '/resume.pdf');
      await page.screenshot({ path: `${output}/loading-${stage}.png` });
      await page.getByRole('button', { name: 'Use 2D desktop', exact: true }).click();
      await expect(page.locator('.desktop-workspace-expanded')).toBeVisible();
      release(); await page.waitForLoadState('networkidle');
      await expect(page.locator('.desk-canvas')).toHaveCount(0);
      expect(errors).toEqual([]);
    } finally { release(); await context.close(); }
  }
  {
    const context = await contextFor(); const page = await context.newPage();
    await page.route('**/images/outside/10.jpg*', route => route.abort());
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.room-picture-spot').first()).toBeVisible({ timeout: 30000 }); // the clickable room picture
    await expect(page.locator('.desk-canvas')).toHaveCount(0);
    await context.close();
  }
  console.log('Module and asset loading expose usable 2D/PDF escapes; late completion stays in 2D and asset failure recovers.');

  }
  const context = await contextFor('dark', 1440, 900, 10, 'no-preference');
  const page = await context.newPage(); const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base); await ready(page);
  const atRest = async () => {
    await page.mouse.move(720, 450);
    let before = null, still = 0;
    await expect.poll(async () => { const now = await page.locator('.desk-projection-frame').evaluate(el => el.getBoundingClientRect().x); still = now === before ? still + 1 : 0; before = now; return still; }, { intervals: [200], timeout: 15000 }).toBeGreaterThan(4);
  };
  // Test actual mesh hit targets.
  await atRest(); // from the still middle, once the room has settled into the chair
  await page.mouse.move(...seatPoint(1440, 900, THINGS.contactNote)); await page.waitForTimeout(1000);
  await expect(page.locator('.desk-tooltip')).toContainText('Contact');
  await page.mouse.click(...seatPoint(1440, 900, THINGS.contactNote));
  await expect(page.locator('[data-app-id="contact"]')).toBeVisible();
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'Close Contact window', exact: true }).click();
  await page.getByRole('button', { name: 'Open Projects', exact: true }).click();
  await expect(page.locator('[data-app-id="projects"]')).toHaveClass(/is-maximized/);
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
  await expect(page.locator('.immersive-portfolio-shell')).toHaveAttribute('data-view', 'desk');
  await atRest();
  await page.mouse.move(...seatPoint(1440, 900, THINGS.photo)); await page.waitForTimeout(1000);
  await expect(page.locator('.desk-tooltip')).toContainText('Photo:');
  await page.mouse.click(...seatPoint(1440, 900, THINGS.photo));
  await expect(page.locator('#screenshotModal')).toBeVisible();
  // The first Escape closes the photo, the second goes back to the chair.
  await page.keyboard.press('Escape'); await expect(page.locator('#screenshotModal')).toHaveCount(0); await page.keyboard.press('Escape');
  for (let iteration = 0; iteration < 3; iteration += 1) {
    await page.getByRole('main').getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
    await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
  }
  await page.getByRole('main').getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
  await page.setViewportSize({ width: 1366, height: 768 });
  await expect(page.locator('.immersive-portfolio-shell')).toHaveAttribute('data-view', 'screen');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(1500);
  const settled = await pose(page); await page.waitForTimeout(1000);
  expect(await pose(page)).toBe(settled);
  const frame = await page.locator('.desk-projection-frame').boundingBox();
  expect(frame.x).toBeGreaterThanOrEqual(0); expect(frame.y).toBeGreaterThanOrEqual(0);
  expect(frame.x + frame.width).toBeLessThanOrEqual(1440); expect(frame.y + frame.height).toBeLessThanOrEqual(900);
  // Projects is open since the start; reopen it after About, so About sits before it in keyboard order.
  await page.getByRole('button', { name: 'Close Projects window', exact: true }).click();
  await page.getByRole('button', { name: 'Open About', exact: true }).click();
  await page.getByRole('button', { name: 'Open Projects', exact: true }).click();
  // Tab backwards into About: keyboard focus must raise the previously covered app.
  await page.getByRole('button', { name: 'Minimize Projects window', exact: true }).focus();
  await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Shift+Tab');
  await expect(page.locator('.desktop-window.is-active')).toHaveAttribute('data-app-id', 'about');
  await page.getByRole('button', { name: 'Open Projects', exact: true }).click();
  const scroller = page.locator('[data-app-scroll="projects"]');
  await scroller.hover(); await page.mouse.wheel(0, 350);
  await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const scrollTop = await scroller.evaluate(el => el.scrollTop);
  await page.getByRole('button', { name: 'Expand desktop', exact: true }).press('Enter');
  await expect(page.locator('.desktop-workspace-expanded')).toBeVisible();
  await page.getByRole('button', { name: 'Back to monitor', exact: true }).press('Enter');
  await ready(page); await expect.poll(() => scroller.evaluate(el => el.scrollTop)).toBe(scrollTop);
  await page.screenshot({ path: `${output}/monitor-after-transitions.png` });
  expect(errors).toEqual([]); await context.close();
  console.log('Mesh shortcuts, photo access, interrupted camera moves, resizing, stable final pose, keyboard window activation and expanded scroll restoration passed.');
} finally { await browser.close(); }
