import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
const headersFor = source => Object.fromEntries((config.headers.find(rule => rule.source === source)?.headers ?? []).map(({ key, value }) => [key, value]));

describe('Vercel hosting', () => {
  it('rewrites only the app routes to index.html, so unknown paths get a real 404', () => {
    const sources = config.rewrites.filter(rule => rule.destination === '/index.html').map(rule => rule.source).sort();
    expect(sources).toEqual(['/', '/projects', '/after-hours', '/gear', '/downtime', '/outside-the-ide', '/classic', '/professional'].sort());
  });

  it('caches hashed build assets for a year', () => {
    expect(headersFor('/assets/(.*)')['Cache-Control']).toBe('public, max-age=31536000, immutable');
  });

  it('lets the browser keep pictures a day and fonts a week, not longer: their names do not change with them', () => {
    expect(headersFor('/(optimized|images|textures|cursors)/(.*)')['Cache-Control']).toBe('public, max-age=86400');
    expect(headersFor('/fonts/(.*)')['Cache-Control']).toBe('public, max-age=604800');
    expect(headersFor('/(profile\\.jpg|boiyets-landing\\.png|favicon\\.svg)')['Cache-Control']).toBe('public, max-age=86400');
  });

  it('sends the security headers on every path', () => {
    expect(headersFor('/(.*)')).toEqual({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self), payment=()',
      'Content-Security-Policy': "frame-ancestors 'self'"
    });
  });

  it('597: names the saved résumé after Kurt, and still shows it in the browser', () => {
    expect(headersFor('/resume.pdf')['Content-Disposition']).toBe('inline; filename="Kurt_Farinas_Resume.pdf"');
  });

  it('has a noindex 404 page that links home', () => {
    const page = 'public/404.html';
    expect(existsSync(page)).toBe(true);
    const html = readFileSync(page, 'utf8');
    expect(html).toContain('<meta name="robots" content="noindex">');
    expect(html).toMatch(/<a [^>]*href="\/"/);
  });
});
