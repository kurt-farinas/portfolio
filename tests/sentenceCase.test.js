import { describe, expect, it } from 'vitest';
import { sentenceCase } from '../src/utils/sentenceCase';

describe('sentenceCase', () => {
  it.each([
    ['PUBLIC PAGE', 'Public page'],
    ['PUBLIC LANDING', 'Public landing'],
    ['CURRENT ROLE', 'Current role'],
    ['LIVE PRODUCT', 'Live product'],
    ['LIVE CIVIC PORTAL', 'Live civic portal'],
    ['98/100 OJT RATING', '98/100 OJT rating'],
    ['PRESIDENTIAL LIST (2022)', 'Presidential List (2022)'],
    ['SEP 16, 2026 – PRESENT', 'Sep 16, 2026 – present'],
    ['SEP 2022 – JUL 2026', 'Sep 2022 – Jul 2026'],
    ['FEB - MAR 2026 (342 HOURS)', 'Feb - Mar 2026 (342 hours)'],
    ['LIVE UI', 'Live UI'],
    ['DEPLOYED IMPROVEMENTS', 'Deployed improvements'],
    ['OFFICIAL CURRICULUM VITAE', 'Official curriculum vitae'],
    ['PMPC DTR, DepEd AND UI/UX WORK', 'PMPC DTR, DepEd and UI/UX work'],
  ])('%s', (text, expected) => { expect(sentenceCase(text)).toBe(expected); });
});
