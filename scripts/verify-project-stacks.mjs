import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';

// Professional home page: project stacks and the side pills, at 1440x900 and 375x812, both themes, plus reduced motion.
const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4174';
const output = 'test-results/project-stacks';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const runs = [
  ['desktop-dark', 1440, 900, 'dark', 'no-preference'],
  ['desktop-light', 1440, 900, 'light', 'no-preference'],
  ['mobile-dark', 375, 812, 'dark', 'no-preference'],
  ['mobile-light', 375, 812, 'light', 'no-preference'],
  ['desktop-reduced', 1440, 900, 'dark', 'reduce']
];
try {
  for (const [name, width, height, theme, reducedMotion] of runs) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion, hasTouch: width < 700, isMobile: width < 700 });
    await context.addInitScript(theme => { localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-classic', 'true'); }, theme);
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/professional');
    await expect(page.locator('article.project-stack')).toHaveCount(6);
    await expect(page.locator('article.look')).toHaveCount(3);
    const pills = page.locator('nav[aria-label="Project stacks"] a');
    await expect(pills).toHaveCount(7);

    // Pills are hidden above the Projects section.
    await page.evaluate(() => window.scrollTo(0, 0));
    // (On a tall viewport the section's heading already peeks in at the top, and then the pills are rightly shown.)
    const startsOffscreen = await page.evaluate(() => document.getElementById('projects').getBoundingClientRect().top >= innerHeight);
    if (startsOffscreen) {
      await expect(page.locator('nav.stack-pills')).toHaveAttribute('data-visible', 'false');
      await expect(page.locator('nav.stack-pills')).toBeHidden();
    }

    // Scrolling through the section moves the active pill from the first to the last stack.
    await page.locator('#stack-verve').scrollIntoViewIfNeeded();
    await page.evaluate(() => document.getElementById('stack-verve').scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(400);
    await expect(page.locator('nav.stack-pills')).toBeVisible();
    await expect(pills.first()).toHaveAttribute('aria-current', 'true');
    await page.evaluate(() => document.getElementById('stack-hris').scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(500);
    await expect(pills.last()).toHaveAttribute('aria-current', 'true');

    // A pill click brings that stack's heading into view and leaves the URL alone.
    const urlBefore = page.url();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('#stack-verve').scrollIntoViewIfNeeded();
    await pills.nth(5).click({ force: true });
    await page.waitForTimeout(600);
    const box = await page.locator('#stack-title-gym').boundingBox();
    if (!box || box.y < 0 || box.y + box.height > height) throw new Error(name + ': gym heading not in view after a pill click: ' + JSON.stringify(box));
    if (page.url() !== urlBefore) throw new Error(name + ': pill click changed the URL to ' + page.url());
    await expect(page.locator('#stack-title-gym')).toBeFocused();
    await page.waitForTimeout(500);
    if (name === 'desktop-dark' || name === 'desktop-light' || name === 'mobile-dark') await page.screenshot({ path: `${output}/gym-${name}.png` });

    // Hovering a pill (fine pointer) opens its name and line.
    if (width >= 1100 && name === 'desktop-dark') {
      const pill = pills.nth(5);
      await pill.hover();
      await page.waitForTimeout(400);
      await expect(pill.locator('.stack-pill-body')).toHaveCSS('opacity', '1');
      await page.screenshot({ path: `${output}/pill-hover-${name}.png`, clip: { x: width - 360, y: height / 2 - 220, width: 360, height: 440 } });
    }

    // Below the Projects section the pills go away again.
    await page.evaluate(() => document.getElementById('experience')?.scrollIntoView() ?? window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    await expect(page.locator('nav.stack-pills')).toHaveAttribute('data-visible', 'false');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) throw new Error(name + ': horizontal overflow of ' + overflow + 'px');
    if (errors.length) throw new Error(name + ': ' + errors.join('\n'));
    await context.close();
  }

  // A stack hash on "/" in a Professional session stays on Professional.
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => sessionStorage.setItem('kurt-os-classic', 'true'));
  const page = await context.newPage();
  await page.goto(base + '/#stack-gym');
  await expect(page.locator('article.project-stack')).toHaveCount(6);
  await context.close();
  console.log('Project stacks verified; captures in ' + output);
} finally { await browser.close(); }
