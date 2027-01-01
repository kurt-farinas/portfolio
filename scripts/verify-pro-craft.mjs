// Professional side type and spacing (card #592), and the Creative side left alone. Under a minute.
// PORTFOLIO_BASELINE_URL: a preview of the build to compare the Creative side with (main), needed for that part.
import { chromium, expect } from '@playwright/test';
const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4593';
const baseline = process.env.PORTFOLIO_BASELINE_URL;
const browser = await chromium.launch();
const open = async (theme, width, height) => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: width < 1100 });
  await context.addInitScript(theme => {
    localStorage.setItem('portfolio-theme', theme); sessionStorage.setItem('kurt-os-boot-seen', 'true');
    // No WebGL: the desk shows as its still picture, so two Creative screenshots can be compared pixel for pixel.
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) { return /webgl/.test(type) ? null : getContext.call(this, type, ...rest); };
  }, theme);
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date('2027-01-01T10:30:00'));
  return page;
};
const style = (page, selector, names) => page.locator(selector).first().evaluate((el, names) => names.map(name => getComputedStyle(el)[name]), names);
const failures = [];
const check = (label, actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) failures.push(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`); };

async function professional(theme, width, height) {
  const page = await open(theme, width, height), phone = width <= 760, label = `${width} ${theme}`;
  await page.goto(base + '/professional');
  await expect(page.locator('#awards')).toBeAttached();
  await page.evaluate(() => document.fonts.ready);
  if (width !== 320) {
    const color = name => page.evaluate(name => { const probe = document.createElement('i'); probe.style.color = `var(${name})`; document.body.append(probe); const value = getComputedStyle(probe).color; probe.remove(); return value; }, name);
    check(`${label} headline`, await style(page, '.studio-hero-name', ['fontSize', 'fontWeight']), [phone ? '40px' : '58px', '600']);
    for (const id of ['projects', 'timeline', 'skills', 'awards']) {
      check(`${label} #${id} title`, await style(page, `#${id} h2`, ['fontSize', 'fontWeight']), [phone ? '30px' : '40px', '600']);
      check(`${label} #${id} space above`, await style(page, `#${id}`, ['paddingTop']), [phone ? '72px' : '112px']);
    }
    check(`${label} intro space above`, await style(page, '#about', ['paddingTop']), [phone ? '36px' : '48px']);
    check(`${label} intro text`, await style(page, '.studio-about-copy p', ['fontSize']), [phone ? '17px' : '19px']);
    const resume = '.studio-profile-resume';
    check(`${label} Résumé colours`, await style(page, resume, ['backgroundColor', 'color']), [await color('--ink'), await color('--paper')]);
    const { height: tall } = await page.locator(resume).boundingBox();
    check(`${label} Résumé height and round ends`, [tall, parseFloat((await style(page, resume, ['borderTopLeftRadius']))[0]) >= 22], [44, true]);
    const none = 'rgba(0, 0, 0, 0)', line = await color('--border');
    check(`${label} menu outline`, await style(page, '.studio-navbar', phone ? ['borderBottomColor', 'borderBottomWidth'] : ['borderTopColor', 'borderRightColor']), phone ? [line, '1px'] : [none, none]);
    check(`${label} Switch to Creative outline`, await style(page, '.studio-navbar .studio-back-to-os', ['borderTopColor']), [none]);
    // A section link lands with its title near the top, under the phone's bar (72px), as it did before the extra space.
    await page.goto('about:blank'); await page.goto(base + '/#timeline');
    await expect.poll(async () => (await page.locator('#timeline h2').boundingBox()).y, { timeout: 5000 }).toBeLessThan(400).catch(() => {});
    const { y } = await page.locator('#timeline h2').boundingBox();
    check(`${label} Career link lands with its title 90 to 130px from the top (${Math.round(y)}px)`, y >= 90 && y <= 130, true);
  }
  check(`${label} sideways scroll`, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  await page.context().close();
}

// The desk, and the apps built from the same sections as the Professional pages.
async function creative(path, theme, width, height) {
  const pages = await Promise.all([base, baseline].map(async url => {
    const page = await open(theme, width, height);
    await page.goto(url + path, { waitUntil: 'networkidle' });
    await expect(page.locator('html')).not.toHaveAttribute('data-mode', 'classic');
    return page;
  }));
  // Late images and fonts settle within a few tries; a changed style never matches.
  let same = false;
  for (let tries = 0; !same && tries < 10; tries++) {
    if (tries) await pages[0].waitForTimeout(500);
    const [now, before] = await Promise.all(pages.map(page => page.screenshot({ animations: 'disabled' })));
    same = now.equals(before);
  }
  check(`Creative ${path} ${width} ${theme} same picture as the baseline`, same, true);
  await Promise.all(pages.map(page => page.context().close()));
}
try {
  const sizes = [[1440, 900], [390, 844]], themes = ['dark', 'light'];
  await Promise.all(themes.flatMap(theme => [...sizes, [320, 740]].map(size => professional(theme, ...size))));
  if (baseline) for (const path of ['/', '/#about', '/#timeline', '/#skills']) await Promise.all(themes.flatMap(theme => sizes.map(size => creative(path, theme, ...size))));
  else console.log('NOT CHECKED: the Creative side (set PORTFOLIO_BASELINE_URL to a preview of main).');
  if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
  else console.log('Professional sizes and spacing verified at 1440, 390 and 320 in both themes' + (baseline ? '; Creative pictures are unchanged.' : '.'));
} finally { await browser.close(); }
