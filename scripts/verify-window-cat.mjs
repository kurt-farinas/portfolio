import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import { expectSunsetSky } from './sunset-sky.mjs';
import { pointAt, seatPoint, THINGS } from './seat-view.mjs';

// Clicks the room window from the chair, leans toward it and captures the cat's leap on arrival, in both themes, early and late,
// plus a reduced-motion run where the cat appears without the leap.
const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4173';
const output = 'test-results/window-cat';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const [width, height] = [1440, 900];
try {
  for (const [theme, hour, reducedMotion] of [['dark', 10, 'no-preference'], ['light', 22, 'no-preference'], ['dark', 22, 'reduce']]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion, timezoneId: 'Asia/Manila' });
    await context.addInitScript(({ theme, hour }) => {
      localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-boot-seen', 'true');
      const NativeDate = Date, instant = new NativeDate(2026, 9, 15, hour, 30).getTime();
      window.Date = class extends NativeDate { constructor(...args) { super(...(args.length ? args : [instant])); } static now() { return instant; } };
    }, { theme, hour });
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base); await expect(page.locator('.desk-loading')).toHaveCount(0, { timeout: 30000 });
    await page.waitForTimeout(reducedMotion === 'reduce' ? 500 : 2500);
    await expectSunsetSky(page, await page.screenshot(), seatPoint(width, height, [5.5, 5.5, -4.865]));
    const [x, y] = (reducedMotion === 'reduce' ? seatPoint : pointAt)(width, height, THINGS.window);
    await page.mouse.move(x, y); await page.waitForTimeout(1000);
    const before = await page.evaluate(() => sessionStorage.getItem('kurt-os-achievements'));
    await page.mouse.click(x, y);
    const name = `${theme}-${hour}-${reducedMotion}`;
    if (reducedMotion !== 'reduce') await page.waitForTimeout(1000);
    for (const at of [150, 450, 900]) {
      await page.waitForTimeout(at === 150 ? 150 : at === 450 ? 300 : 450);
      await page.screenshot({ path: `${output}/${name}-${at}ms.png` });
    }
    const after = await page.evaluate(() => sessionStorage.getItem('kurt-os-achievements'));
    if (!String(after).includes('curiosity')) throw new Error(name + ': Curiosity was not unlocked (before ' + before + ', after ' + after + ')');
    if (errors.length) throw new Error(name + ': ' + errors.join('\n'));
    await context.close();
  }
  console.log('Window cat verified; screenshots in ' + output);
} finally { await browser.close(); }
