// Sitting at the desk: look around, lean closer, the screen, and back. Usage: PORTFOLIO_PREVIEW_URL=... node scripts/verify-camera-zoom.mjs
import { chromium, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import { seatPoint, THINGS } from './seat-view.mjs';

const base = process.env.PORTFOLIO_PREVIEW_URL || 'http://127.0.0.1:4182';
const output = 'test-results/camera-zoom';
await fs.mkdir(output, { recursive: true });
const [width, height] = [1440, 900];
// Move there from the middle: the view holds still once the thing is named.
const at = thing => seatPoint(width, height, THINGS[thing]);
// The outline of the 3.84 x 2.28 desktop picture, as the chair sees it.
const seen = turn => {
  const corners = [[-1.92, 1.4], [1.92, 1.4], [1.92, 3.68], [-1.92, 3.68]].map(([x, y]) => seatPoint(width, height, [x, y, -0.86], turn));
  const [[left, right], [top, bottom]] = [0, 1].map(axis => { const all = corners.map(corner => corner[axis]); return [Math.min(...all), Math.max(...all)]; });
  return [(left + right) / 2, (top + bottom) / 2];
};
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', ...(process.platform === 'win32' ? ['--use-angle=d3d11'] : [])] });

async function open(theme, reducedMotion, intro = false) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion });
  await context.addInitScript(([theme, intro]) => {
    localStorage.setItem('portfolio-theme', theme);
    if (!intro) sessionStorage.setItem('kurt-os-boot-seen', 'true');
    // Counts drawn room frames.
    window.__drawn = 0;
    const { clear } = WebGL2RenderingContext.prototype;
    WebGL2RenderingContext.prototype.clear = function (...args) { window.__drawn += 1; return clear.apply(this, args); };
  }, [theme, intro]);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base);
  await expect(page.locator('.desk-loading, .room-picture')).toHaveCount(0, { timeout: 60000 }); // live, and its picture gone
  const rect = () => page.locator('.desk-projection-frame').evaluate(el => { const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.width]; });
  const settled = async () => {
    let previous = '', still = 0;
    await expect.poll(async () => { const next = String((await rect()).map(n => n.toFixed(2))); still = next === previous ? still + 1 : 0; previous = next; return still; }, { timeout: 12000, intervals: [100] }).toBeGreaterThanOrEqual(3);
    return rect();
  };
  // The desktop picture is where the chair, with the head turned this far, would see it.
  const expectSeat = async (turn, message) => {
    const [x, y] = await settled(), [wantX, wantY] = seen(turn);
    expect(Math.hypot(x - wantX, y - wantY), `${message}: ${[x, y, wantX, wantY].map(Math.round)}`).toBeLessThan(6);
  };
  // Every move grows and shrinks gently: no step jumps, and it does not snap into place at the end.
  const glide = async action => {
    const trace = page.evaluate(() => new Promise(done => {
      const rows = [], start = performance.now(), frame = document.querySelector('.desk-projection-frame');
      const step = now => { const r = frame.getBoundingClientRect(); rows.push([now, r.x, r.y, r.width]); if (now - start < 1900) requestAnimationFrame(step); else done(rows); };
      requestAnimationFrame(step);
    }));
    await action();
    const rows = await trace;
    const speeds = rows.slice(1).map((row, i) => Math.hypot(...row.slice(1).map((n, j) => n - rows[i][j + 1])) / Math.max(4, row[0] - rows[i][0]));
    const moving = speeds.map((speed, i) => [speed, i]).filter(([speed]) => speed > 0.02).map(([, i]) => i);
    expect(moving.length, 'it glides').toBeGreaterThan(15);
    expect(Math.max(...speeds.slice(0, 20).filter((_, i) => i < 3)), 'slow start').toBeLessThan(Math.max(...speeds) / 2);
    expect(speeds[moving.at(-1)], 'no jump at the end').toBeLessThan(Math.max(...speeds) / 5);
    return rows;
  };
  const drag = async (dx, dy) => { const [x, y] = [720 - dx / 2, 760 - dy / 2]; await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x + dx, y + dy, { steps: 12 }); await page.mouse.up(); await page.mouse.move(720, 450); };
  return { page, context, errors, rect, settled, expectSeat, glide, drag, shell: page.locator('.immersive-portfolio-shell'), back: page.getByRole('button', { name: 'Back', exact: true }), dialog: page.locator('#screenshotModal') };
}

async function moves(theme) {
  const { page, context, errors, settled, expectSeat, glide, drag, shell, back, dialog, rect } = await open(theme, 'no-preference');
  await page.mouse.move(720, 450);
  await expectSeat([0, 0], 'the picked seat');

  // The screen opens on a click, not when the mouse rests on it, and the wheel does nothing over the room.
  await page.waitForTimeout(1000);
  await page.mouse.wheel(0, -900); await page.waitForTimeout(300);
  await expect(shell).toHaveAttribute('data-view', 'desk');
  await expectSeat([0, 0], 'still in the chair after hovering and scrolling');
  const entry = await glide(() => page.mouse.click(720, 400));
  await expect(shell).toHaveAttribute('data-view', 'screen');
  const [screenX, screenY] = await settled();
  expect([screenX, screenY].map(Math.round)).toEqual([720, 450]);
  const drawn = await page.evaluate(() => window.__drawn);
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => window.__drawn), 'the room sleeps at the screen').toBeLessThanOrEqual(drawn + 2);
  // Beside the screen: a drag does nothing, a click goes back and opens nothing.
  await page.mouse.move(40, 300); await page.mouse.down(); await page.mouse.move(140, 380, { steps: 5 }); await page.mouse.up();
  expect(await rect()).toEqual([screenX, screenY, expect.anything()]);
  await expect(shell).toHaveAttribute('data-view', 'screen');
  await glide(() => page.mouse.click(1410, 450));
  await expect(shell).toHaveAttribute('data-view', 'desk');
  await expect(page.locator('.desktop-window')).toHaveCount(0); await expect(dialog).toHaveCount(0);
  await page.mouse.move(720, 450);
  await expectSeat([0, 0], 'back in the chair');

  // Looking around: 0.5 and 0.4 rad at most, and a drag that starts on a note opens nothing.
  await drag(-1300, 0); await expectSeat([0.5, 0], 'as far right as the head turns');
  await drag(1300, 0); await drag(1300, 0); await expectSeat([-0.5, 0], 'as far left');
  await page.screenshot({ path: `${output}/${theme}-look-left.png` });
  await page.getByRole('main').getByRole('button', { name: 'Open desktop', exact: true }).press('Enter');
  await settled();
  await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
  await expectSeat([0, 0], 'the head is straight again after the screen');
  const note = at('contactNote');
  await page.mouse.move(...note); await page.mouse.down(); await page.mouse.move(note[0] + 60, note[1], { steps: 4 }); await page.mouse.move(note[0], note[1], { steps: 4 }); await page.mouse.up();
  await page.waitForTimeout(300);
  await expect(shell).toHaveAttribute('data-view', 'desk');
  const press = async thing => { await page.mouse.move(...at(thing)); await page.waitForTimeout(700); await page.mouse.click(...at(thing)); };
  // A double-click, or an impatient second click, still ends at the screen with the app open.
  for (const gap of [40, 300]) {
    await page.mouse.move(720, 450); await expectSeat([0, 0], 'the still middle, so the head holds on the note');
    await press('contactNote'); await page.waitForTimeout(gap); await page.mouse.down(); await page.mouse.up();
    await settled();
    await expect(shell, `second click after ${gap} ms`).toHaveAttribute('data-view', 'screen');
    await expect(page.locator('.desktop-window')).toHaveCount(1);
    await page.getByRole('button', { name: 'Close Contact window', exact: true }).click();
    await page.getByRole('button', { name: 'Back to desk', exact: true }).press('Enter');
    await page.mouse.move(720, 450); await expectSeat([0, 0], 'back after a double-click');
  }
  // The pointer near an edge turns the head a little; the middle is still.
  await page.mouse.move(1439, 450); await expectSeat([0.17, 0], 'the right edge');
  await page.mouse.move(810, 520); await expectSeat([0, 0], 'the still middle');
  // Over a thing near the edge the view holds still, so the thing stays under the pointer.
  await page.mouse.move(...at('hawas')); await page.waitForTimeout(1000);
  await expectSeat([0, 0], 'aiming at a bottle'); await expect(page.locator('.desk-tooltip')).toHaveText(/Hawas/);
  await page.mouse.move(720, 450); await settled();

  // Leaning: the photo opens on arrival, and closing it sits the visitor back by itself.
  for (const thing of ['photo', 'hawas']) {
    await press(thing);
    await expect(dialog, thing).toHaveCount(0);
    await expect(back).toBeVisible();
    await expect(page.locator('.desk-welcome-copy')).toHaveCount(0);
    expect((await back.boundingBox()).height).toBeGreaterThanOrEqual(44);
    await expect(dialog).toBeVisible();
    await page.screenshot({ path: `${output}/${theme}-lean-${thing}.png` });
    await glide(() => page.keyboard.press('Escape'));
    await expect(dialog).toHaveCount(0);
    await expect(back, thing + ': back by itself').toHaveCount(0);
    await expect(page.locator('.desk-welcome-copy')).toBeVisible();
    await page.mouse.move(720, 450);
    await expectSeat([0, 0], 'back after ' + thing);
  }
  // The window: the cat drops and the visitor sits back by itself. While it is up, Back and an empty spot still answer.
  await press('window'); await expect(back).toBeVisible();
  await expect(back, 'back by itself after the cat').toHaveCount(0, { timeout: 8000 });
  await page.mouse.move(720, 450); await expectSeat([0, 0], 'back after the cat');
  await press('window'); await back.focus(); await page.keyboard.press('Enter'); await expect(back).toHaveCount(0);
  await expect(page.getByRole('main').getByRole('button', { name: 'Open desktop', exact: true }), 'the keyboard keeps its place').toBeFocused();
  await page.mouse.move(720, 450); await settled();
  await press('window'); await page.waitForTimeout(1200); await page.mouse.click(720, 850); await expect(back, 'an empty spot goes back').toHaveCount(0);
  await page.mouse.move(720, 450); await settled();
  // The browser's Back sits the visitor up and stays on the site; Forward has nothing to lean to.
  await press('window'); await expect(back).toBeVisible();
  await page.evaluate(() => history.back()); await expect(back, "the browser's Back sits up").toHaveCount(0);
  await expect(shell).toHaveAttribute('data-view', 'desk');
  await page.mouse.move(720, 450); await expectSeat([0, 0], "the chair after the browser's Back");
  await page.evaluate(() => history.forward()); await page.waitForTimeout(400); await expect(back).toHaveCount(0);
  await expectSeat([0, 0], 'still in the chair after Forward');
  // Escape during a glide wins: the photo never opens.
  await press('photo'); await page.waitForTimeout(200);
  await page.keyboard.press('Escape'); await page.mouse.move(720, 450);
  await expectSeat([0, 0], 'an interrupted lean goes back'); await expect(dialog).toHaveCount(0);
  // The duck and the power button lean, then do their thing.
  await press('duck'); await expect(back).toBeVisible();
  await expect(page.getByRole('dialog', { name: 'Ask the duck' })).toBeVisible();
  await page.keyboard.press('Escape'); await expect(back).toHaveCount(0);
  await page.mouse.move(720, 450); await settled();
  await press('power'); await expect(back).toBeVisible();
  await expect(page.locator('.retro-monitor-off')).toBeAttached();
  await expect(back, 'back by itself after the power button').toHaveCount(0, { timeout: 5000 });
  await page.mouse.move(720, 450); await expectSeat([0, 0], 'after the power button');
  await fs.writeFile(`${output}/${theme}-motion.json`, JSON.stringify({ entry }));
  expect(errors).toEqual([]);
  await context.close();
  return `${theme}: hover, click, look around, lean, three ways back and the screen passed.`;
}

async function calm() {
  const { page, context, errors, rect, drag, expectSeat, back, dialog } = await open('dark', 'reduce');
  await page.mouse.move(1439, 450); await page.waitForTimeout(300);
  await expectSeat([0, 0], 'the pointer turns nothing');
  const drawn = await page.evaluate(() => window.__drawn);
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => window.__drawn), 'the room sleeps').toBeLessThanOrEqual(drawn + 2);
  const before = await rect();
  await page.mouse.click(...seatPoint(width, height, THINGS.photo));
  await expect(dialog).toBeVisible();
  const leaned = await rect(); expect(leaned).not.toEqual(before);
  await page.waitForTimeout(300); expect(await rect(), 'no movement after the jump').toEqual(leaned);
  await page.keyboard.press('Escape'); await expect(back).toHaveCount(0);
  await page.waitForTimeout(100); expect(await rect()).toEqual(before);
  // The keyboard and mouse are only there to look at.
  for (const thing of ['keyboard', 'backKeys', 'mouse']) {
    const [x, y] = seatPoint(width, height, THINGS[thing]);
    await page.mouse.move(x, y); await page.waitForTimeout(300);
    await expect(page.locator('.desk-tooltip'), thing + ' has no name').toHaveCount(0);
    expect(await page.evaluate(() => document.body.style.cursor), thing + ' shows no hand').not.toContain('retro-hand');
    await page.mouse.click(x, y); await page.waitForTimeout(300);
    await expect(page.locator('.immersive-portfolio-shell'), thing + ' opens nothing').toHaveAttribute('data-view', 'desk');
    await expect(page.locator('.desktop-window')).toHaveCount(0); await expect(back).toHaveCount(0);
  }
  await page.mouse.click(...seatPoint(width, height, THINGS.photo)); await expect(dialog).toBeVisible(); await page.keyboard.press('Escape');
  await expect(back).toHaveCount(0);
  await drag(-1300, 0); await expectSeat([0.5, 0], 'dragging still looks around');
  expect(errors).toEqual([]); await context.close();
  return 'Reduced motion: every move is instant and the room sleeps.';
}

async function intro() {
  const { page, context, errors, expectSeat, rect } = await open('dark', 'no-preference', true);
  await page.getByRole('button', { name: /Creative/ }).first().click();
  await page.waitForTimeout(250);
  const [, , early] = await rect();
  await page.waitForTimeout(600);
  const [, , later] = await rect();
  expect(later, 'it comes closer, down into the chair').toBeGreaterThan(early);
  await page.keyboard.press('Shift'); await page.waitForTimeout(100);
  await page.mouse.move(720, 450);
  const [x, y] = await rect(), [wantX, wantY] = seen([0, 0]);
  expect(Math.hypot(x - wantX, y - wantY), 'a key skips to the chair').toBeLessThan(20);
  await expectSeat([0, 0], 'the intro ends in the chair');
  expect(errors).toEqual([]); await context.close();
  return 'The intro comes down into the chair and a key skips it.';
}

try { for (const line of await Promise.all([moves('dark'), moves('light'), calm(), intro()])) console.log(line); }
finally { await browser.close(); }
