# AGENTS.md — Portfolio

## Purpose and source of truth

This is Kurt Fariñas's recruiter-facing portfolio. Keep project ownership accurate, evidence visible, navigation usable on phones, and the React application maintainable.

When sources conflict, follow: current user instruction; active implementation and deployment files in src/, public/, index.html, and vercel.json; this guide; tests/build configuration.

## Stack and routes

- React 19, Vite 6, React Router, and Vitest. The app starts at src/main.jsx → src/App.jsx; portfolio data remains in src/data/projectData.js.
- The workstation uses Three.js, React Three Fiber v9, and Drei. Load the scene through a dynamic import; the Professional side and the retro extras (games, Terminal, Credits) are also lazy chunks loaded on first open. The initial bundle and mobile/coarse-pointer flows must avoid downloading the scene and Three.js.
- Routes: /, /projects, /after-hours, and /gear; /downtime and /outside-the-ide remain Gear & Collections aliases. Homepage section hashes open their matching app. Project hashes focus that Projects entry. Keep direct /resume.pdf access.
- Hosted as a static Vite build on Vercel. Use npm run dev, npm test -- --run, npm run build, and npm run theme:check.

## Hosting

vercel.json rewrites only the app routes (/, /projects, /after-hours, /gear, /downtime, /outside-the-ide, /classic, /professional) to index.html, so any other path gets a real 404 from public/404.html (noindex, links home). Hashed /assets files are cached for a year (immutable), /resume.pdf opens in the browser and is saved as Kurt_Farinas_Resume.pdf (a Content-Disposition header), and every path sends nosniff, strict-origin-when-cross-origin, a Permissions-Policy that turns off camera, microphone and payment and lets only this site ask for location (used only after the duck's Find me click), and frame-ancestors 'self'. tests/hosting.test.js pins this; check headers and the 404 on a Vercel preview, since vite preview does not apply vercel.json. Add any new route to both the router and the rewrite list.

## How each part works (read before changing it)

The details are in [docs/desktop-guide.md](docs/desktop-guide.md), moved there word for word. **Before you change one of these, read its section:** its rules (what to keep, what not to bring back, which `scripts/verify-*.mjs` to run) bind like the ones here.

- Portfolio desktop; Two sides: Professional and Creative; Ask the Duck; Professional side (classic mode); Retro extras; Projected desktop input; Readable monitor Projects; Workstation art direction and project reading; Room and transition polish; Sitting at the desk; Full wall; Fast start and rest; Window cat; Personal fragrance tray; Left wall shelf; Recruiter-facing polish; Redundancy cleanup; Desktop app compositions; Room materials; 1990s desk objects; Rendering performance.

Never: give the Professional side the retro look or the other way around; load the 3D scene on phones or on the Professional side; send or store visitor data beyond the duck's one lookup.

## Content safeguards

- Kurt-OS About uses a compact profile with a 24px statement and aligned Education/Current role rows. Keep one shared 24px inset (12px on mobile), 16px section gaps, and narrow-window stacking based on the app's width. Neither side has an intro paragraph under the statement, and none comes back (DECISIONS.md, 2027-01-02). The About app root owns `#about`; fresh entry starts at the profile and app/view changes restore saved scroll without biography-anchor scrolling. Verify with `node scripts/verify-about-layout.mjs`.

- Keep window chrome free of the non-interactive Portfolio address strip; app content starts below the 54px title bar. Project actions read View project with project-specific accessible names. Each project screenshot (Kurt-OS and Classic) is also a button named "Open case study: <title>" that opens the same project dialog as View project; focus returns to it on close. Preserve inherited attribution in each card's context and each modal badge without repeating it in prose. Contact and Résumé do not repeat the name and role; build notes retain the technical introduction and expandable details without the eyebrow or architecture overview. Modal sections are Contributions and Technologies.

- A window's title bar is its name: the heading inside Projects, Experience, Stack, Recognition, After Hours, Gear & Collections, Résumé, Contact, Credits and Achievements stays for screen readers but is not drawn (one rule in desktop.css). The Professional side draws its headings, and the games keep theirs.
- Tell each fact once (DECISIONS.md, 2026-12-27): Career has five entries, with no sentence for Verve and Better San Jose and the gym thesis under the college; Credits only says what Kurt-OS is built with, and the GeoNames credit for the place names. Run node scripts/verify-fewer-words.mjs against the production preview. ThinkQuest is told only with its certificate. Career lists the current full-time job first, then newest first.

- Keep section introductions title-only: Projects, After Hours, and Gear & Collections omit generic eyebrow labels and explanatory subtitles. After Hours places the photo stack in one centered column without the duplicate Life outside the IDE heading. Résumé and Contact have no eyebrow labels and keep their actions and useful instructions. Apply shared changes to the Professional side too; preserve functional instructions, captions, and project evidence.

- The three PMPC case studies summarize verified contributions since September 16, 2026 (shown as "since September 16, 2026 (ongoing)", with no end date) in grouped highlights. Every story has at most seven contributions, always shown, and about 150 words of case study at most (tests/projectData.test.js). Keep inherited attribution, concise cards, and separate confirmed deployed work from local implementation or unverified deployment. Evidence and superseded claims are recorded in docs/pmpc-contribution-audit.md; dates, commits, and an Unreleased heading alone do not establish authorship or deployment.

- Keep all seven projects in their current order: Verve, PIS, WorkForce/DTR, General Merchandise, Better San Jose (BetterLGU) (live, co-built with Denver Ballesteros), Gym Management System, CS Form No. 6. Job Hunt Ledger and Kanban were removed on purpose (DECISIONS.md, 2026-12-17); do not bring them back. Verve (live at verveme.com) is credited as Frontend and UI/UX Developer, with no owner, client or other person named anywhere public (DECISIONS.md, 2026-12-17), and its screenshots come only from the logged-out public page or fake test accounts. Ongoing work (Verve, Better San Jose and the three PMPC systems) shows only a start date and "ongoing" or "still improving it", never an end date. The Better San Jose "Visit website" link is hidden while that site is down (card #597); its code link stays.
- Preserve contribution, ownership, release status, screenshot captions, and link distinctions already in projectData.js. PIS is inherited work; DepEd wording is frontend ownership and Denver Ballesteros developed the Laravel backend; the gym platform was solo-built and defended, and the site says only what works in its demo.
- Keep the current Junior Full-Stack Developer role at People's Multi-Purpose Cooperative from September 16, 2026, and retain the OJT 98/100 rating and 342 hours.
- Do not invent stats, dates, releases, or responsibilities. Project screenshots come only from fake test data or public pages.
- The three PMPC cards show each site's public first page (the store and WorkForce open on their sign-in page), and the gym and CS Form No. 6 cards show each app's own landing page (Kurt, card #595); no featured project carries a "public page" or "public landing" label, and the other screenshots stay in the details, and the General Merchandise wall frame keeps the till. The share picture (public/og-preview-logo.jpg) and the home-screen icon (public/apple-touch-icon.png) show the kf logo, not Kurt's face; the two older share pictures were repainted the same way (Kurt, card #563).
- Keep the supplied portrait, the project screenshots that remain (the Job Hunt Ledger and Kanban pictures were deleted on purpose), After Hours photos, gear photos and image fallbacks, original image dimensions, and public asset paths.
- PortfolioImage serves WebP copies from public/optimized/ and falls back to the original path. After adding or replacing images, run node scripts/prepare-portfolio-assets.mjs, then npm run images.
- Use the Win98 system font stack (Tahoma) for content text and headings; window chrome, title bars, buttons, the taskbar, and the boot screen keep the pixel font (--font-pixel), keeping sizes and weights from variables.css. No rounded corners except avatars and status dots. Keep typography and color variables in src/styles/variables.css. Preserve the saved dark/light choice and dark default.
- Keep /resume.pdf unchanged in the hero/app/modal links. The PDF is printed from docs/resume.html with node scripts/make-resume.mjs (one page); keep its facts the same as projectData.js. The Résumé app must retain open-in-tab, download, and accessible preview ("Read résumé here") actions.

## Accessibility and behavior

- Kurt-OS uses Start as its only app-menu trigger on every screen; retain Home, theme, search, app switching, minimize/close, and 44px targets. Its toolbar/title bar/taskbar are 52/50/56px before safe-area additions, and content offsets must match. Use a dynamic viewport without a fixed minimum height so landscape and keyboard-sized viewports remain usable. Primary app headings use the 24px mobile token, body text stays 16px, content padding is 12px, and contained project previews are at most 160px tall. On mobile/coarse-pointer Kurt-OS, chrome buttons and links keep the 3px accent outline at a 2px offset so it is not clipped by the compact title bar and toolbar. Keep these changes scoped away from desktop/Classic, preserve saved preferences and native zoom/scroll, and run node scripts/verify-mobile-polish.mjs for mobile navigation, simulated safe areas, short viewports, and 3D exclusion. Browser keyboard resizing is a simulation, not physical-device keyboard verification.

- Preserve semantic HTML, labels, keyboard navigation, 3px visible focus outlines, 44px interactive targets, and focus containment/restoration in dialogs.
- Respect prefers-reduced-motion; camera view changes become instant, ambient scene motion stops, and app windows open without the zoom-in.
- Preserve native touch, text selection, drag, zoom, and text-entry behavior.
- Keep mobile behavior readable without horizontal overflow. Verify desktop and 375px in dark and light themes.
- Do not replace React context/state interactions with direct DOM manipulation or new window globals.

## Change boundaries and publishing

- Keep interface colors in variables.css; prefer solid grayscale UI surfaces and restrained borders. Keep the warm workstation palette in theme tokens.
- Keep interface changes scoped to this replacement. Vercel Web Analytics (cookieless page views) is the only analytics allowed (DECISIONS.md, Locked); do not add other analytics, tracking, APIs, or third-party widgets. The duck's one ipwho.is lookup is the only other third-party request.
- Do not change canonical, Open Graph, Twitter, description, title, or JSON-LD metadata without flagging the SEO/social-preview impact.
- Do not change hosting configuration or deploy without explicit approval. Committing on a feature branch, pushing it and opening a pull request need none.
- Preserve unrelated user changes. Do not modify unreferenced legacy files during active feature work.

## Required validation

For JavaScript, CSS, routing, dependency, or configuration changes, run npm test -- --run, npm run build, and git diff --check. For visual changes, also run npm run theme:check and node scripts/verify-portfolio-ui.mjs and node scripts/verify-retro-apps.mjs against the production preview. Verify internal navigation, project links, images, all résumé paths, both schemes, keyboard operation, and 3D failure recovery.

Every `node scripts/verify-*.mjs` named here, in `docs/desktop-guide.md` or in `DESIGN.md` is a whole browser run: on Kurt's PC it goes through the test queue, in the background: `powershell -NoProfile -File C:/Users/Kurtong/.claude-pmpc/bin/heavy.ps1 "#<card> <what>" node scripts/verify-<name>.mjs`.

Update `docs/desktop-guide.md` (or this file, for a rule) and DESIGN.md when visible features change.
