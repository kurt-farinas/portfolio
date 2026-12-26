import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import { expectSunsetSky } from './sunset-sky.mjs';
import { seatPoint } from './seat-view.mjs';
import { gearCatalogData } from '../src/data/projectData.js';

const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4182';
const output = 'test-results/fragrance-tray';
const items = ['hawas-ice', 'afnan-sce', 'liquid-brun', 'jaguar-red'].map(id => gearCatalogData.find(item => item.id === id));
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
// Reference points on the visible bottle faces, from the chair.
const point = (width, height, x, y, z) => seatPoint(width, height, [x, y, z]);
const pose = page => page.locator('.desk-projected-html > div').evaluate(el => el.style.transform);
try {
  for (const theme of ['dark', 'light']) {
    for (const [width, height] of [[1440, 900], [1366, 768], [1100, 768]]) {
      for (const hour of [10, 22]) {
        const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', timezoneId: 'Asia/Manila' });
        await context.addInitScript(({ theme, hour }) => {
          localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-boot-seen', 'true');
          const NativeDate = Date, instant = new NativeDate(2026, 9, 15, hour, 30).getTime();
          window.Date = class extends NativeDate { constructor(...args) { super(...(args.length ? args : [instant])); } static now() { return instant; } };
        }, { theme, hour });
        const page = await context.newPage(), errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(base); await expect(page.locator('.desk-loading')).toHaveCount(0, { timeout: 30000 });
        await expect(page.locator('.desk-canvas canvas')).toBeVisible();
        const shot = await page.screenshot({ path: `${output}/${width}-${theme}-${hour}h.png` });
        await expectSunsetSky(page, shot, point(width, height, 5.5, 5.5, -4.865));
        if (width === 1440) await page.screenshot({ path: `${output}/${theme}-${hour}h-tray.png`, clip: { x: 1100, y: 530, width: 340, height: 250 } });
        const initial = await pose(page);
        await expect(page.locator('.desktop-window')).toHaveCount(0);
        for (const [index, item] of items.entries()) {
          const [x, y] = point(width, height, 3.87 + index * 0.52, 1.14, index % 2 ? 0.10 : 0.26);
          await page.mouse.move(x, y);
          await expect(page.locator('.desk-tooltip')).toHaveText(item.title);
          // Capture the real DOM opener after mouse-down, before click opens the dialog.
          await page.mouse.down();
          const focus = await page.evaluate(() => ({ tag: document.activeElement.tagName, label: document.activeElement.getAttribute('aria-label') }));
          await page.mouse.up();
          const dialog = page.locator('#screenshotModal');
          await expect(dialog).toBeVisible();
          await expect(page.locator('#screenshotModalCaption')).toHaveText(item.images[0].caption);
          await expect(page.locator('#screenshotModalImg')).toHaveAttribute('src', new RegExp(item.id === 'afnan-sce' ? 'afnan-sce' : item.id));
          const product = dialog.getByRole('link', { name: 'View product', exact: true });
          await expect(product).toHaveAttribute('href', item.url);
          await expect(product).toHaveAttribute('rel', 'noopener noreferrer');
          const close = dialog.getByRole('button', { name: 'Close image preview' });
          await expect(close).toBeFocused();
          await page.keyboard.press('Shift+Tab'); await expect(product).toBeFocused();
          await page.keyboard.press('Tab'); await expect(close).toBeFocused();
          await page.keyboard.press('Escape'); await expect(dialog).toHaveCount(0);
          expect(await page.evaluate(() => ({ tag: document.activeElement.tagName, label: document.activeElement.getAttribute('aria-label') }))).toEqual(focus);
          // Closing the picture leaves the visitor leaned in; Back returns to the same view from the chair.
          expect(await pose(page)).not.toBe(initial);
          await page.getByRole('button', { name: 'Back', exact: true }).click();
          await expect.poll(() => pose(page)).toBe(initial);
          await expect(page.locator('.immersive-portfolio-shell')).toHaveAttribute('data-view', 'desk');
          // A photo opens no app: the desktop stays empty.
          await expect(page.locator('.desktop-window')).toHaveCount(0);
        }
        const rim = point(width, height, 4.65, 0.86, 0.485);
        await page.mouse.move(...rim); await expect(page.locator('.desk-tooltip')).toHaveText('Gear & Collections');
        await page.mouse.click(...rim); await expect(page.locator('.desktop-window.is-active')).toHaveAttribute('data-app-id', 'gear');
        await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
        const printer = point(width, height, 4.1, 0.99, -2.5);
        await page.mouse.move(...printer); await expect(page.locator('.desk-tooltip')).toHaveText('Print résumé');
        await page.mouse.click(...printer); await expect(page.locator('.desktop-window.is-active')).toHaveAttribute('data-app-id', 'resume');
        await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
        const microphone = point(width, height, 3.05, 1.3, -1.15);
        await page.mouse.move(...microphone); await expect(page.locator('.desk-tooltip')).toHaveText('FIFINE K678');
        await page.mouse.click(...microphone); await expect(page.locator('#screenshotModalImg')).toHaveAttribute('src', /fifine-k678/);
        await page.keyboard.press('Escape'); await page.getByRole('button', { name: 'Back', exact: true }).click();
        expect(errors).toEqual([]); await context.close();
        console.log(`${width} ${theme} ${hour}:30: four photos/links, focus, unchanged room pose and tray shortcut passed.`);
      }
    }
    // A browser that has drawn many rooms in software may refuse a screenshot, so the phone pages get a fresh one.
    const phones = await chromium.launch();
    for (const [width, touch] of [[375, true], [1280, true]]) {
      const context = await phones.newContext({ viewport: { width, height: 812 }, hasTouch: touch });
      await context.addInitScript(theme => { localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-boot-seen', 'true'); }, theme);
      const page = await context.newPage(), requests = [];
      page.on('request', r => { if (/DeskScene-.*\.js/.test(r.url())) requests.push(r.url()); });
      await page.goto(base); await expect(page.locator('.mobile-workbench')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(requests).toEqual([]);
      await page.screenshot({ path: `${output}/${width}-${theme}-fallback.png` });
      await context.close();
    }
    await phones.close();
  }
} finally { await browser.close(); }
