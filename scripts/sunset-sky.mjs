import { expect } from '@playwright/test';
import sharp from 'sharp';

// The room is at sunset whatever the clock says: the window glass at (x, y) of a screenshot must have the sunset sky's colour.
export async function expectSunsetSky(page, shot, [x, y]) {
  const [r, g, b] = await sharp(shot).extract({ left: Math.round(x), top: Math.round(y), width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  const sky = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--desk-sky-dusk').trim());
  expect('#' + [r, g, b].map(value => value.toString(16).padStart(2, '0')).join('')).toBe(sky);
}
