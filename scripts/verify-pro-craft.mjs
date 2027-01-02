// Professional side type, spacing, labels and dialogs (card #592), and the Creative side left alone. About a minute.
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
  context.setDefaultTimeout(15000);
  const page = await context.newPage();
  await page.clock.setFixedTime(new Date('2027-01-01T10:30:00'));
  return page;
};
const style = (page, selector, names) => page.locator(selector).first().evaluate((el, names) => names.map(name => getComputedStyle(el)[name]), names);
// Every match, not only the first: the different values found, so one item that drifts shows up.
const styles = (page, selector, names) => page.locator(selector).evaluateAll((els, names) => [...new Set(els.map(el => names.map(name => getComputedStyle(el)[name]).join(' | ')))], names);
const failures = [];
const check = (label, actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) failures.push(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`); };

async function professional(theme, width, height) {
  const page = await open(theme, width, height), phone = width <= 760, label = `${width} ${theme}`;
  await page.goto(base + '/professional');
  await expect(page.locator('#awards')).toBeAttached();
  await page.evaluate(() => document.fonts.ready);
  if (width !== 320) {
    const color = name => page.evaluate(name => { const probe = document.createElement('i'); probe.style.color = `var(${name})`; document.body.append(probe); const value = getComputedStyle(probe).color; probe.remove(); return value; }, name);
    check(`${label} headline`, await style(page, '.studio-hero-name', ['fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']), phone ? ['40px', '600', '41.6px', '-1.8px'] : ['58px', '600', '60.32px', '-2.61px']);
    // As wide as in the approved pictures: 4 lines on a laptop, 5 on a phone.
    check(`${label} headline lines`, Math.round((await page.locator('.studio-hero-name').boundingBox()).height), phone ? 208 : 241);
    for (const id of ['timeline', 'skills', 'awards']) {
      check(`${label} #${id} title`, await style(page, `#${id} h2`, ['fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']), phone ? ['30px', '600', '32.4px', '-1.2px'] : ['40px', '600', '43.2px', '-1.6px']);
      const gap = await page.locator(`#${id}`).evaluate(el => el.querySelector('h2').getBoundingClientRect().top - el.previousElementSibling.querySelector('.studio-container').getBoundingClientRect().bottom);
      check(`${label} #${id} real gap to the section before it`, Math.round(gap), phone ? 72 : 112);
      check(`${label} #${id} space above`, await style(page, `#${id}`, ['paddingTop']), [phone ? '72px' : '112px']);
    }
    check(`${label} #projects title`, await style(page, '#projects h2', ['fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']), phone ? ['30px', '600', '32.4px', '-1.2px'] : ['40px', '600', '43.2px', '-1.6px']);
    check(`${label} intro space above`, await style(page, '#projects', ['paddingTop']), [phone ? '36px' : '48px']);
    const resume = '.studio-profile-resume';
    check(`${label} Résumé colours`, await style(page, resume, ['backgroundColor', 'color']), [await color('--ink'), await color('--paper')]);
    const { height: tall } = await page.locator(resume).boundingBox();
    check(`${label} Résumé height and round ends`, [tall, parseFloat((await style(page, resume, ['borderTopLeftRadius']))[0]) >= 22], [44, true]);
    const none = 'rgba(0, 0, 0, 0)', line = await color('--border');
    check(`${label} menu outline`, await style(page, '.studio-navbar', phone ? ['borderBottomColor', 'borderBottomWidth'] : ['borderTopColor', 'borderRightColor']), phone ? [line, '1px'] : [none, none]);
    check(`${label} Switch to Creative outline`, await style(page, '.studio-navbar .studio-back-to-os', ['borderTopColor']), [none]);
    if (!phone) check(`${label} Contact me outline`, await style(page, '.studio-navbar .studio-sidebar-actions .studio-action', ['borderTopColor']), [none]);
    // Labels in normal words and the body font; project and career rows.
    check(`${label} project label`, await page.locator('.studio-project-preview-label').count(), 0);
    check(`${label} first career badge and date`, [await page.locator('.studio-proof').first().innerText(), await page.locator('.studio-timeline-meta p').first().innerText()], ['Current role', 'Sep 16, 2026 – present']);
    const [body] = await style(page, 'body', ['fontFamily']);
    for (const selector of ['.studio-proof', '.studio-timeline-meta p']) check(`${label} ${selector}`, await styles(page, selector, ['fontFamily', 'fontSize', 'letterSpacing', 'textTransform']), [`${body} | 14px | normal | none`]);
    check(`${label} project titles`, await styles(page, '.studio-project-title', ['fontSize', 'letterSpacing']), [phone ? '20px | -0.4px' : '22px | -0.44px']);
    check(`${label} project row gap`, await style(page, '.studio-project-list', ['rowGap']), [phone ? '40px' : '56px']);
    check(`${label} career titles`, await styles(page, '.studio-timeline-copy h3', ['fontSize', 'letterSpacing']), ['21px | -0.42px']);
    check(`${label} career item padding`, await styles(page, '.studio-timeline-item', ['paddingTop', 'paddingBottom']), ['28px | 28px']);
    // A section link lands with its title near the top, under the phone's bar (72px), as it did before the extra space.
    for (const id of ['projects', 'timeline', 'skills', 'awards']) {
      await page.goto('about:blank'); await page.goto(`${base}/#${id}`);
      const top = async () => Math.round((await page.locator(`#${id} h2`).boundingBox()).y);
      await expect.poll(top, { timeout: 4000 }).toBe(108).catch(() => {});
      check(`${label} link to #${id}: title from the top`, await top(), 108);
    }
  }
  check(`${label} sideways scroll`, await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
  // Home on phones (card #597, part 3): contact beside Résumé, two certificates per row, no card or word left alone.
  const boxes = selector => page.locator(selector).evaluateAll(els => els.map(el => el.getBoundingClientRect()).map(({ x, y, width, height }) => ({ x, y, width, height })));
  const [first, second] = await boxes('.studio-cert');
  check(`${label} two certificates per row`, [first.y === second.y, second.x > first.x], [true, true]);
  for (const [name, item, list] of [['certificate', '.studio-cert:last-child', '.studio-cert-grid'], ['project', '.studio-project:last-child', '.studio-project-list'], ['honor', '.studio-award:last-child', '.studio-awards']]) {
    if (name === 'certificate' && !phone) continue;
    check(`${label} last ${name} spans the row`, Math.round((await boxes(item))[0].width), Math.round((await boxes(list))[0].width));
  }
  const [contactBox] = await boxes('.studio-profile-contact'), [resumeBox] = await boxes('.studio-profile-resume');
  check(`${label} Contact me beside Résumé`, phone ? [contactBox.y === resumeBox.y, contactBox.height] : contactBox.height, phone ? [true, 44] : 0);
  check(`${label} way to Creative`, await page.locator('.studio-nav-inner .studio-back-to-os').innerText(), width < 360 ? 'Creative' : 'Switch to Creative');
  if (!phone) check(`${label} headline's last line has more than one word`, await page.locator('.studio-hero-name').evaluate(el => { const range = document.createRange(), text = el.firstChild, at = text.data.lastIndexOf(' '); const top = index => { range.setStart(text, index); range.setEnd(text, index + 1); return range.getBoundingClientRect().top; }; return top(at - 1) === top(at + 1); }), true);
  if (width !== 320) {
    await page.goto(base + '/projects');
    await expect(page.locator('#hris')).toBeAttached();
    check(`${label} Projects page label`, await page.locator('#projects').innerText().then(text => /public (page|landing)/i.test(text)), false);
  }
  await page.context().close();
}

// The project, résumé and contact dialogs: title, spacing, labels, and the keyboard way out.
async function dialogs(theme, width, height) {
  const page = await open(theme, width, height), label = `${width} ${theme} dialog`;
  await page.goto(base + '/professional');
  await expect(page.locator('#awards')).toBeAttached(); // the side is remembered by now
  await page.goto(base + '/projects');
  const [body] = await style(page, 'body', ['fontFamily']);
  const button = name => page.getByRole('button', { name, exact: true }).filter({ visible: true }).first();
  const top = (selector, edge = 'top') => page.locator(selector).first().evaluate((el, edge) => el.getBoundingClientRect()[edge], edge);
  const visit = async (name, opener, card, inside) => {
    await opener.click();
    await expect(page.locator(card)).toBeVisible();
    check(`${label} ${name} title`, await style(page, `${card} .modal-title`, ['fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']), ['30px', '600', '32.4px', '-1.2px']);
    check(`${label} ${name} sideways scroll`, await page.evaluate(card => [document.documentElement.scrollWidth - innerWidth, (el => el.scrollWidth - el.clientWidth)(document.querySelector(card))], card), [0, 0]);
    check(`${label} ${name} labels`, await styles(page, `${card} :is(.modal-badge, .stamp, .browser-chrome-status)`, ['fontFamily', 'fontSize', 'letterSpacing', 'textTransform']), [`${body} | 14px | normal | none`]);
    const { width: w, height: h } = await page.locator(`${card} .modal-close`).boundingBox();
    check(`${label} ${name} close button`, [w, h], [44, 44]);
    await inside?.();
    await page.keyboard.press('Escape');
    await expect(page.locator(card)).toBeHidden();
  };
  const back = async (name, opener) => check(`${label} ${name}: focus back on its opener`, await opener.evaluate(el => el === document.activeElement), true);

  const openers = page.locator('.studio-project-preview-open');
  await expect(openers).toHaveCount(7);
  for (let i = 0; i < 7; i++) {
    const opener = openers.nth(i), name = await opener.getAttribute('aria-label');
    await visit(name, opener, '#projectModal .modal-card', async () => {
      const sections = await page.locator('.modal-section-title').evaluateAll(els => [...new Set(els.map(el => `${Math.round(el.getBoundingClientRect().top - el.previousElementSibling.getBoundingClientRect().bottom)} above the line, ${getComputedStyle(el).paddingTop} under it`))]);
      check(`${label} ${name} section gaps`, sections, ['24 above the line, 24px under it']);
      check(`${label} ${name} headers`, await styles(page, '.case-study-label', ['fontFamily', 'fontSize', 'letterSpacing', 'textTransform']), [`${body} | 14px | normal | none`]);
      const expected = { Verve: 'Live site', "PMPC People's Information System": 'Deployed improvements', "Boiyet's Fitness Gym Management System": 'Live demo' }[name.replace('Open case study: ', '')];
      if (expected) check(`${label} ${name} status`, await page.locator('.browser-chrome-status').innerText(), expected);
    });
    await back(name, opener);
  }
  // The résumé window opens from search; the buttons on the page open the PDF.
  const resume = { click: async () => { await page.keyboard.press('Control+k'); await page.locator('#command-action-resume').click(); } };
  await visit('résumé', resume, '#resumeModal .modal-card', async () => {
    check(`${label} résumé badge`, await page.locator('#resumeModal .modal-badge').innerText(), 'Official curriculum vitae');
    check(`${label} résumé badge to title`, Math.round(await top('#resumeModal .modal-title') - await top('#resumeModal .modal-badge', 'bottom')), 12);
    check(`${label} résumé header gaps`, await style(page, '.resume-modal-header', ['paddingBottom', 'marginBottom']), ['24px', '24px']);
  });
  // On a phone the button sits in the menu, which closes as the form opens.
  if (width < 1100) await button('Toggle navigation').click();
  const shade = name => page.evaluate(name => { const probe = document.createElement('i'); probe.style.color = `var(${name})`; document.body.append(probe); const value = getComputedStyle(probe).color; probe.remove(); return value; }, name);
  if (width < 1100) check(`${label} menu Contact me is filled`, await style(page, '#mobileMenu .studio-sidebar-actions .studio-action', ['backgroundColor', 'color']), [await shade('--ink'), await shade('--paper')]);
  else check(`${label} sidebar Contact me starts on the left`, await style(page, '.studio-nav-desktop .studio-sidebar-actions .studio-action', ['justifyContent']), ['flex-start']);
  const contact = button('Contact me');
  await visit('contact', contact, '.studio-contact-card', async () => {
    check(`${label} contact badge`, await page.locator('.studio-contact-card .modal-badge').innerText(), 'Get in touch');
    check(`${label} contact badge clear of the close button`, await top('.studio-contact-card .modal-badge', 'right') < await top('.studio-contact-card .modal-close', 'left'), true);
    check(`${label} contact gaps`, await page.locator('.studio-contact-card').evaluate(card => [...card.children].map(el => el.getBoundingClientRect()).filter(box => box.height).map((box, i, all) => Math.round(box.top - all[i - 1]?.bottom)).slice(2)), [12, 12, 24, 16, 16, 24]);
  });
  await back('contact', width >= 1100 ? contact : button('Toggle navigation'));
  if (width >= 1100) {
    await contact.dblclick();
    await page.waitForTimeout(400);
    check(`${label} contact stays open after a double-click`, await page.locator('.studio-contact-card').isVisible(), true);
    // A slow double tap on a tablet: the browser numbers both taps 1.
    const tablet = await open(theme, 820, 1180);
    await tablet.goto(base + '/professional');
    const box = await tablet.locator('.studio-profile-contact').boundingBox();
    const tap = () => tablet.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    await tap(); await tablet.waitForTimeout(420); await tap(); await tablet.waitForTimeout(400);
    check(`820 ${theme} contact stays open after a slow double tap`, await tablet.locator('.studio-contact-card').isVisible(), true);
    await tablet.context().close();
  }
  await page.context().close();
}

const openVerve = page => page.getByRole('button', { name: 'Open case study: Verve', exact: true }).click();
const openVerveHeaders = async page => { await openVerve(page); await page.locator('.modal-list').evaluate(el => el.scrollIntoView({ block: 'end', behavior: 'instant' })); };
const openResume = page => page.getByRole('button', { name: 'Read résumé here' }).click();

// The Creative apps keep their capitals.
async function creativeWords(width, height) {
  const page = await open('dark', width, height);
  for (const [path, selector, text] of [['/#timeline', '.studio-proof', 'CURRENT ROLE'], ['/#timeline', '.studio-timeline-meta p', 'SEP 16, 2026 – PRESENT']]) {
    await page.goto('about:blank'); await page.goto(base + path);
    check(`Creative ${path} ${width} ${selector}`, await page.locator(`.desktop-app-scroll ${selector}`).first().innerText(), text);
  }
  await page.goto('about:blank'); await page.goto(base + '/projects'); await openVerve(page);
  check(`Creative dialog ${width}`, [await page.locator('.browser-chrome-status').innerText(), ...await style(page, '.case-study-label', ['textTransform', 'fontSize'])], ['LIVE SITE', 'uppercase', '13px']);
  await page.goto('about:blank'); await page.goto(base + '/#resume'); await openResume(page);
  check(`Creative résumé badge ${width}`, await page.locator('#resumeModal .modal-badge').innerText(), 'OFFICIAL CURRICULUM VITAE');
  await page.context().close();
}

// Two certificates per row in the Recognition window, one on the smallest phones, where two would split words (card #597, part 3).
async function creativeCertificates(width, perRow) {
  const page = await open('dark', width, 700);
  await page.goto(base + '/#awards');
  const tops = await page.locator('.desktop-app-scroll .studio-cert').evaluateAll(els => els.map(el => el.getBoundingClientRect().top));
  check(`Creative certificates per row ${width}`, [tops.length, tops.filter(top => top === tops[0]).length], [7, perRow]);
  await page.context().close();
}

// The desk, and the apps built from the same sections as the Professional pages.
async function creative(path, theme, width, height, act) {
  const pages = await Promise.all([base, baseline].map(async url => {
    const page = await open(theme, width, height);
    await page.goto(url + path, { waitUntil: 'networkidle' });
    await expect(page.locator('html')).not.toHaveAttribute('data-mode', 'classic');
    await act?.(page);
    return page;
  }));
  // Late images and fonts settle within a few tries; a changed style never matches. App photos are masked
  // (their place and size still count): the browser may smooth the same photo differently on each load.
  let same = false;
  for (let tries = 0; !same && tries < 10; tries++) {
    if (tries) await pages[0].waitForTimeout(500);
    const [now, before] = await Promise.all(pages.map(page => page.screenshot({ animations: 'disabled', mask: [page.locator('.desktop-app-scroll img, .modal-card img, .modal-card iframe')] })));
    same = now.equals(before);
  }
  check(`Creative ${path} ${act?.name ?? ''} ${width} ${theme} same picture as the baseline`, same, true);
  await Promise.all(pages.map(page => page.context().close()));
}
try {
  const sizes = [[1440, 900], [390, 844]], themes = ['dark', 'light'];
  await Promise.all(themes.flatMap(theme => [...sizes, [320, 740]].map(size => professional(theme, ...size))));
  await Promise.all(themes.flatMap(theme => [...sizes, [320, 740]].map(size => dialogs(theme, ...size))));
  await Promise.all(sizes.map(size => creativeWords(...size)));
  await Promise.all([[320, 1], [360, 1], [375, 2], [390, 2]].map(args => creativeCertificates(...args)));
  if (baseline) for (const [path, act] of [['/'], ['/#about'], ['/#timeline'], ['/#skills'], ['/#awards'], ['/projects'], ['/projects', openVerve], ['/projects', openVerveHeaders], ['/#resume', openResume]]) await Promise.all(themes.flatMap(theme => sizes.map(size => creative(path, theme, ...size, act))));
  else console.log('NOT CHECKED: the Creative side (set PORTFOLIO_BASELINE_URL to a preview of main).');
  if (!failures.length) console.log('Professional sizes, spacing, labels and dialogs verified at 1440, 390 and 320 in both themes' + (baseline ? '; Creative pictures are unchanged.' : '.'));
} finally {
  if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
  await browser.close();
}
