import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';

const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4174';
const output = 'test-results/mobile-polish/verification';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const sizes = [[320, 740], [375, 812], [390, 844], [812, 375], [1280, 800]];
let combinations = 0;
try {
  for (const [width, height] of sizes) for (const theme of ['dark', 'light']) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, reducedMotion: 'reduce' });
    await context.addInitScript(theme => {
      localStorage.setItem('portfolio-theme', theme);
      sessionStorage.setItem('kurt-os-boot-seen', 'true');
    }, theme);
    const page = await context.newPage();
    const errors = [], scenes = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (/DeskScene|\/three[.-]/i.test(request.url())) scenes.push(request.url()); });
    await page.goto(base + '/projects');
    const active = page.locator('.desktop-window.is-active');
    await expect(active).toHaveAttribute('data-app-id', 'projects');
    await expect(page.getByRole('button', { name: 'Apps', exact: true })).toHaveCount(0);
    for (const [selector, expected] of [['.desktop-menubar', 52], ['.desktop-window.is-active .desktop-window-titlebar', 50], ['.desktop-taskbar', 56]]) {
      expect(Math.round((await page.locator(selector).boundingBox()).height)).toBe(expected);
    }
    // The title bar names the window; the heading inside is for screen readers.
    expect(await active.locator('.studio-project-page-header').boundingBox()).toMatchObject({ width: 1, height: 1 });
    const image = page.locator('#pmpc-pis img');
    await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    expect((await image.boundingBox()).height).toBeLessThanOrEqual(160);
    expect(await image.evaluate(el => getComputedStyle(el).objectFit)).toBe('cover');
    const start = page.getByRole('button', { name: 'Open application list', exact: true });
    await start.click();
    await expect(page.getByRole('navigation', { name: 'Start menu' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(start).toBeFocused();
    await start.click();
    await page.getByRole('button', { name: 'Open Contact', exact: true }).click();
    await expect(active).toHaveAttribute('data-app-id', 'contact');
    await page.goBack();
    await expect(active).toHaveAttribute('data-app-id', 'projects');
    await page.goForward();
    await expect(active).toHaveAttribute('data-app-id', 'contact');
    await page.getByRole('button', { name: 'Home: Open About app', exact: true }).click();
    await expect(active.locator('.mobile-workbench')).toBeVisible();
    await expect(active.locator('.studio-profile-photo')).toBeVisible();
    await expect(active.locator('.mobile-workbench-shortcuts button')).toHaveCount(3);
    await page.screenshot({ path: `${output}/${width}-${height}-${theme}-about.png` });
    await start.click();
    await page.getByRole('button', { name: 'Open Projects', exact: true }).click();
    const scroll = active.locator('[data-app-scroll]');
    await scroll.evaluate(el => { el.scrollTop = 150; });
    await active.getByRole('button', { name: 'Minimize Projects window', exact: true }).click();
    await page.getByRole('button', { name: 'Restore Projects', exact: true }).click();
    expect(await scroll.evaluate(el => el.scrollTop)).toBe(150);
    await scroll.evaluate(el => { el.scrollTop = 0; });
    const opener = page.getByRole('button', { name: "View project: PMPC People's Information System", exact: true });
    await opener.click();
    await expect(page.locator('#projectModal')).toBeVisible();
    // Story pictures: a real swipe changes them, and nothing sits on the picture.
    const shot = page.locator('.project-screenshot img'), tab = page.locator('.carousel-tab[aria-selected="true"]');
    await shot.scrollIntoViewIfNeeded();
    const box = await shot.boundingBox();
    const touch = await context.newCDPSession(page);
    const point = x => [{ x: box.x + box.width * x, y: box.y + box.height / 2 }];
    for (const [from, to, name] of [[0.8, 0.2, 'Petty Cash'], [0.2, 0.8, 'Front page']]) {
      await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: point(from) });
      for (const part of [0.25, 0.5, 0.75, 1]) await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: point(from + (to - from) * part) });
      await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await expect(tab).toHaveText(name);
    }
    expect((await page.locator('.project-screenshot-hint').boundingBox()).y).toBeGreaterThanOrEqual(box.y + box.height - 1);
    await shot.click();
    const big = page.locator('#screenshotModalImg'), zoom = page.getByRole('button', { name: 'Zoom in', exact: true });
    await expect(big).toBeVisible();
    if (width <= 760 || height <= 500) {
      expect((await big.boundingBox()).width).toBe(width);
      await zoom.click();
      expect(await page.locator('.screenshot-modal-frame').evaluate(el => Math.abs(el.scrollLeft * 2 + el.clientWidth - el.scrollWidth))).toBeLessThanOrEqual(2);
      expect((await big.boundingBox()).width).toBe(Math.max(1200, width * 2));
      await page.locator('.screenshot-modal-frame').evaluate(el => { el.scrollLeft = 9999; });
      expect(Math.round((await big.boundingBox()).x)).toBe(width - Math.max(1200, width * 2));
      for (const name of ['Zoom out', 'Close image preview']) {
        const target = await page.getByRole('button', { name, exact: true }).boundingBox();
        expect(Math.min(target.width, target.height), name).toBeGreaterThanOrEqual(44);
        expect(target.x >= 0 && target.x + target.width <= width, name).toBe(true);
      }
    } else await expect(zoom).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(big).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
    await page.getByRole('button', { name: 'Open app search' }).click();
    await page.getByRole('combobox', { name: 'Search commands' }).fill('resume');
    await page.keyboard.press('Escape');
    await page.goto(base + '/#resume');
    await expect(active.locator('a[download]')).toHaveAttribute('href', '/resume.pdf');
    await active.getByRole('button', { name: 'Open accessible résumé preview' }).click();
    await expect(page.locator('#resumeModal')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.goto(base + '/#contact');
    const field = page.getByRole('textbox', { name: 'Message', exact: true });
    await page.setViewportSize({ width, height: Math.min(height, 400) });
    await field.focus();
    await field.fill('Local viewport verification; never submitted.');
    await field.scrollIntoViewIfNeeded();
    await expect(field).toBeInViewport();
    expect(await field.evaluate(el => getComputedStyle(el).fontSize)).toBe('16px');
    await page.setViewportSize({ width, height });
    // Simulate nonzero safe-area insets; desktop browsers report zero hardware insets.
    await page.locator('.desktop-workspace').evaluate(el => {
      for (const [side, value] of [['top', 20], ['bottom', 24], ['left', 8], ['right', 8]]) el.style.setProperty('--mobile-safe-' + side, value + 'px');
    });
    expect(Math.round((await page.locator('.desktop-menubar').boundingBox()).height)).toBe(72);
    expect(Math.round((await page.locator('.desktop-taskbar').boundingBox()).height)).toBe(80);
    const targetSizes = await page.locator('.desktop-menubar button, .desktop-taskbar button, .desktop-window.is-active .desktop-window-controls button').evaluateAll(elements => elements.filter(el => el.getClientRects().length).map(el => ({ label: el.getAttribute('aria-label'), width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })));
    for (const target of targetSizes) {
      expect(target.width, target.label).toBeGreaterThanOrEqual(44);
      expect(target.height, target.label).toBeGreaterThanOrEqual(44);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(scenes).toEqual([]);
    expect(errors).toEqual([]);
    // Exercise every Start entry once, including the session switch to Classic last.
    if (width === 375) {
      await start.click();
      const labels = await page.locator('.retro-start-items .desktop-icon').evaluateAll(buttons => buttons.map(button => button.getAttribute('aria-label')));
      await page.keyboard.press('Escape');
      expect(labels).toHaveLength(16);
      for (const label of labels.filter(label => label !== 'Open Professional')) {
        await start.click();
        await page.getByRole('navigation', { name: 'Start menu' }).getByRole('button', { name: label, exact: true }).click();
        await expect(active.locator('.desktop-window-titlebar h2')).toHaveText(label.replace(/^Open /, ''));
      }
      await start.click();
      await page.getByRole('navigation', { name: 'Start menu' }).getByRole('button', { name: 'Open Professional', exact: true }).click();
      await expect(page.locator('html')).toHaveAttribute('data-mode', 'classic');
      await expect(page.getByRole('button', { name: 'Switch to Creative', exact: true })).toBeVisible();
      // The big picture is shared: a certificate fills the phone on this side too.
      await page.getByRole('button', { name: /^Open certificate: AI Fluency/ }).click();
      await expect(big).toBeVisible();
      expect((await big.boundingBox()).width).toBe(width);
      await expect(zoom).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(big).toHaveCount(0);
      // Closing the menu steps back in the history, which must not undo the jump to the section (only a real browser shows it).
      await page.getByRole('button', { name: 'Toggle navigation' }).click();
      await page.locator('#mobileMenu').getByRole('button', { name: 'Stack', exact: true }).click();
      await expect(page.locator('#mobileMenu')).toHaveCount(0);
      await page.waitForTimeout(300);
      await expect(page.locator('#skills')).toBeInViewport();
    }
    await context.close();
    combinations++;
  }
  console.log(`Mobile polish passed ${combinations} viewport/theme combinations: Start, all 16 apps, sizing, touch targets, history, scroll, search, dialogs, résumé, short viewport, simulated safe areas, and 3D exclusion.`);
} finally { await browser.close(); }
