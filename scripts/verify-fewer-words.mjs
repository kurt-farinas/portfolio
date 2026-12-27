// The short pages of card #502, part 4: project rows, hidden window headings, project links, phone menu. About a minute.
import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4182';
const output = 'test-results/fewer-words/check'; await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const open = async (theme, width, height, professional) => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: width < 1100 });
  await context.addInitScript(([theme, professional]) => {
    localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-boot-seen', 'true');
    if (professional) sessionStorage.setItem('kurt-os-classic', 'true');
  }, [theme, professional]);
  return context.newPage();
};
async function professional(theme) {
  for (const [width, height, beside] of [[375, 812, false], [768, 1024, false], [1100, 768, false], [1440, 900, true], [1920, 1080, true]]) {
    const page = await open(theme, width, height, true);
    const label = `${width} ${theme}`;
    await page.goto(base + '/projects');
    const rows = page.locator('.studio-project-detail');
    await expect(rows).toHaveCount(7);
    for (const row of await rows.all()) {
      await row.scrollIntoViewIfNeeded();
      const image = row.locator('img');
      await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
      const [picture, words] = [await row.locator('figure').boundingBox(), await row.locator('header').boundingBox()];
      if (beside) { expect(words.x, label).toBeGreaterThan(picture.x + picture.width); expect(words.width, label).toBeGreaterThan(400); }
      else expect(words.y, label).toBeGreaterThanOrEqual(picture.y + picture.height);
      // Whole picture, own shape: nothing cropped and no empty bars.
      expect(await image.evaluate(el => Math.abs(el.clientWidth / el.clientHeight - el.naturalWidth / el.naturalHeight)), label).toBeLessThan(0.02);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label).toBe(true);
    await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
    await page.screenshot({ path: `${output}/projects-${width}-${theme}.png`, fullPage: true });
    // A project link lands on its row, under the phone's top bar. On a tall window the page can end first: then the row is whole in view.
    for (const id of ['gym', 'pmpc-pis']) {
      await page.goto('about:blank'); await page.goto(base + '/projects#' + id);
      await expect.poll(async () => { const { y, height: tall } = await page.locator('#' + id).boundingBox(); const end = await page.evaluate(() => scrollY + innerHeight >= document.documentElement.scrollHeight - 2); return y >= 0 && (y < 130 || (end && y + tall <= height)); }, { message: label + ' #' + id }).toBe(true);
    }
    if (width < 1100) {
      await page.getByRole('button', { name: 'Toggle navigation' }).click();
      await expect(page.locator('#mobileMenu').getByRole('button', { name: /creative/i })).toHaveCount(1);
      await page.screenshot({ path: `${output}/menu-${width}-${theme}.png` });
      await page.getByRole('button', { name: 'Close navigation' }).click();
    }
    await page.goto(base + '/');
    for (const name of ['Career & Education', 'Stack', 'Honors & Certifications']) expect((await page.getByRole('heading', { name, exact: true }).boundingBox()).height).toBeGreaterThan(15);
    const home = await page.getByRole('link', { name: 'Kurt Fariñas Home' }).boundingBox();
    expect(Math.min(home.width, home.height), label + ' footer link').toBeGreaterThanOrEqual(44);
    await page.context().close();
  }
}
async function windows(theme) {
  for (const [width, height] of [[1440, 900], [375, 812]]) {
    const page = await open(theme, width, height, false);
    for (const [app, path, name] of [['projects', '/projects', 'Projects'], ['experience', '/#timeline', 'Career & Education'], ['stack', '/#skills', 'Stack'], ['recognition', '/#awards', 'Honors & Certifications'], ['after-hours', '/after-hours', 'After Hours'], ['gear', '/gear', 'Gear & Collections'], ['resume', '/#resume', 'Résumé'], ['contact', '/#contact', 'Contact'], ['credits', '/#credits', 'Credits'], ['my-computer', '/#my-computer', 'Achievements']]) {
      const label = `${app} ${width} ${theme}`;
      await page.goto('about:blank'); await page.goto(base + path);
      const scroller = page.locator(`[data-app-scroll="${app}"]`);
      // There for screen readers, but not drawn.
      await expect(scroller.getByRole('heading', { name, exact: true }).first(), label).toBeAttached();
      expect(await scroller.getByRole('heading', { name, exact: true }).first().evaluate(el => { const box = (el.closest('header, .studio-section-heading, .studio-stack-heading') || el).getBoundingClientRect(); return [box.width, box.height]; }), label).toEqual([1, 1]);
      // No hole where it was: the highest thing drawn starts 12 to 48 px under the title bar (the tilted photos have more air around them).
      const top = await scroller.evaluate(el => {
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT); const from = el.getBoundingClientRect().top; let top = Infinity;
        while (walker.nextNode()) {
          const node = walker.currentNode, box = node.getBoundingClientRect(), style = getComputedStyle(node);
          // The hidden heading's own text is wider than its 1px box: it is not what the visitor sees.
          if (node.closest('.desktop-app-heading, .studio-project-page-header, .studio-archive-header, .studio-section-heading, .studio-stack-heading')?.getBoundingClientRect().width <= 1) continue;
          const text = [...node.childNodes].some(child => child.nodeType === 3 && child.textContent.trim());
          if (box.width > 1 && box.height > 1 && (text || node.matches('img, iframe, button') || parseFloat(style.borderTopWidth))) top = Math.min(top, box.top - from);
        }
        return top;
      });
      expect(top, label + ' first inset').toBeGreaterThanOrEqual(12); expect(top, label + ' first inset').toBeLessThanOrEqual(app === 'after-hours' ? 60 : 48);
    }
    await page.context().close();
  }
}
try {
  await Promise.all([professional('dark'), professional('light'), windows('dark'), windows('light')]);
  console.log('Fewer words verified in both themes: seven whole pictures at five widths, project links, one way to Creative, hidden window headings without a hole.');
} finally { await browser.close(); }
