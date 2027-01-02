# Web portfolio standards

Written 2026-12-02 for card #279. Each rule names its source.

## Accessibility

1. Content that moves on by itself on a timer must let people stop or extend it, or not depend on the timer. A choice screen that waits for input meets this. — WCAG 2.2 SC 2.2.1 Timing Adjustable.
2. A modal dialog moves focus into itself when it opens, keeps Tab inside, closes on Escape, and returns focus to what opened it. — WAI-ARIA Authoring Practices Guide, Dialog (Modal) Pattern.
3. Every control has an accessible name that includes its visible text. — WCAG 2.2 SC 2.5.3 Label in Name, SC 4.1.2 Name, Role, Value.
4. Keyboard focus is always visible. — WCAG 2.2 SC 2.4.7 Focus Visible (this project uses a 3px outline).
5. Pointer targets are at least 24×24 CSS px; this project uses 44px. — WCAG 2.2 SC 2.5.8 Target Size (Minimum), SC 2.5.5 Target Size (Enhanced).
6. Motion triggered by interaction can be turned off; honour `prefers-reduced-motion`. — WCAG 2.2 SC 2.3.3 Animation from Interactions.

## Search

7. A page that doesn't exist returns HTTP 404, not the homepage with 200 ("soft 404"). — Google Search Central, "Soft 404 errors".
8. Each page has a unique, accurate meta description that summarises it. — Google Search Central, "Control your snippets in search results".

## HTTP headers

9. Fingerprinted build files (`/assets/*-<hash>.js`) are cached long-term: `Cache-Control: public, max-age=31536000, immutable`. — MDN, Cache-Control (`immutable`).
10. Send `X-Content-Type-Options: nosniff`, a `Referrer-Policy` (e.g. `strict-origin-when-cross-origin`), a restrictive `Permissions-Policy`, and control framing with CSP `frame-ancestors` (a `<meta>` CSP can't set it). — OWASP Secure Headers Project.

## Privacy

11. Collect only what the feature needs, and say what is sent where. A request that sends the visitor's IP to a third party happens only after the visitor's own action, and the result is shown to them, not stored. — Philippines Data Privacy Act of 2012 (RA 10173), Sec. 11 (proportionality); GDPR Art. 5(1)(c) (data minimisation).

## Recruiter copy

12. Every claim is one the owner can back up in an interview. Numbers come from a named source or the owner's confirmation, and ownership words ("solo", "owned") match the evidence. — Project rule (AGENTS.md "Do not invent stats, dates, releases, or responsibilities"); DECISIONS.md 2026-12-02.
13. Case studies follow problem → decision → result, with a measurable result where one exists. — Google's "X-Y-Z" résumé formula (Laszlo Bock): accomplished X, as measured by Y, by doing Z.

## Navigation, reflow and forms

14. Back must not break: it goes one step back, closing an overlay before leaving the page. — Jakob Nielsen, "Top Ten Mistakes in Web Design" (breaking the Back button); Android "Back navigation" guidance (system Back dismisses dialogs and sheets).
15. Content reflows at 320 CSS px without sideways scrolling, and text has at least 4.5:1 contrast. — WCAG 2.2 SC 1.4.10 Reflow, SC 1.4.3 Contrast (Minimum).
16. Forms: every field has a visible label, errors say what is wrong next to the field, and the send result is announced. — WCAG 2.2 SC 3.3.1, 3.3.2, 4.1.3; GOV.UK Design System error message pattern.
17. Role words match across the site (a title is told the same way everywhere). — line 12.
