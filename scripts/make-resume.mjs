// Prints docs/resume.html to public/resume.pdf and stops if it is not exactly one page.
import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(new URL('docs/resume.html', root).href);
const pdf = await page.pdf({ preferCSSPageSize: true, tagged: true });
await browser.close();
const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length;
if (pages !== 1) throw new Error(`The résumé is ${pages} pages; it must be one.`);
await fs.writeFile(fileURLToPath(new URL('public/resume.pdf', root)), pdf);
