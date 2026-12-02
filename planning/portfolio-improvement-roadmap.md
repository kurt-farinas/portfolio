# Professional first, Creative kept — roadmap (card #279)

## For your approval

**What gets built**

1. **The first visit asks one question.** The blue boot splash shows your name and role, then asks "How do you want to see my work?" with two big buttons: **Professional** (projects, experience, résumé on plain pages) and **Creative** (your 3D retro desk). It waits for a click. Links you send skip the question: put `kurt-farinas-portfolio.vercel.app/professional` on job applications. Each side has a "Switch to …" button, and phones get the same question.
2. **Professional = today's Classic Portfolio, same look, new name.** After Hours, Gear & Collections, Contour play and Ask anything are removed from it; one "See my creative side →" link takes their place.
3. **Stronger, honest content on both sides.**
   - A proof line under your name on the Professional home, the desk welcome card and the phone About screen. Draft: *"Now building member, attendance and payroll systems at People's Multi-Purpose Cooperative · OJT rated 98/100."*
   - CS Form 6: "30+ staff…" is replaced with the real constraint (users aged 30 and above, so the screens had to stay simple). "100% of the frontend" stays.
   - Gym: "built solo; my thesis groupmates tested it". The Laravel rebuild, live demo and repo stay, with no date. "~3 months" goes, and "self-conducted security audit" becomes "found security gaps in the first version and rebuilt it".
   - The 3 PMPC projects get real case studies (problem → decision → result). Today's long feature lists fold under a "Full contribution list" toggle.
   - Stack adds testing tools and names the Job Hunt Ledger backend a REST API, only where a project on the site proves it.
   - The timeline loses its stale "unreleased work" note and gains BetterLGU; BetterLGU is named as on your résumé.
   - The Google and link-preview text leads with your PMPC job instead of "BS CS graduate".
4. **Creative = today's 3D desk.** The welcome card gets the proof line and a "Professional view" button. The prank becomes **Ask the Duck**: the rubber duck fronts it, your details fill a Win98 "Visitor Properties" sheet, the punchline is a rubber-duck-debugging joke, a "Search it yourself" button opens Google from a real click, and a new "Rubber-ducked" achievement unlocks. The whole run takes under about 15 seconds, with a skip button.
5. **Behind the scenes.** The 75 MB `.agents/` folder leaves the public repo (it stays on your PC). Unused code and packages are deleted. Wrong URLs get a real "page not found". Files are cached properly and basic security headers are added. New tests cover every route, the splash and the contact form. Vercel Analytics stays, and your "no analytics" rule is updated to allow it.

**What won't be built:** a Professional redesign, a freelance "Hire me" page, résumé PDF edits, rewriting git history, the 5-person recruiter test, and Firefox/Safari checks.

**Size:** Balanced, about 3–4 days of builder time (rough).

**Risks**
- Every first-time visitor clicks once before seeing anything (your choice). If analytics later shows people leaving at the splash, a countdown is a small change.
- Google and link previews will show new text. Google can take days or weeks to pick it up.
- The prank still sends the visitor's IP to ipwho.is, on Creative only and only after they ask it something.
- The caching, security header and 404 changes only work on Vercel, so they're checked on a Vercel preview link before anything goes live.

**Live data:** none (static site). Going live is a separate yes after you test.

**Approved by Kurt on 2026-12-02, including these five proposals (now Locked):**
1. The job-application link is `/professional`; `/classic` keeps working.
2. The choice is remembered until the browser closes, like today's boot. Escape on the splash goes to the Creative 2D desktop, as today. The 3D room keeps loading behind the question so Creative opens fast (visitors on the `/professional` link never load it).
3. The proof line wording above.
4. Vercel Analytics stays.
5. Housekeeping: BetterLGU is renamed "Better San Jose (BetterLGU)" to match your résumé; AGENTS.md's project list is updated to the order the live site shows (PIS, General Merchandise, WorkForce/DTR, Job Hunt Ledger, CS Form 6, Gym, Kanban, BetterLGU); the old `src/js/` folder is deleted (git keeps a copy).

**Done when:** all tests and the build pass; the existing browser checks pass at desktop and 375px in both themes; on a Vercel preview link a wrong URL returns 404, build files are cached and the headers are present; and you have clicked through both sides and the duck and said yes.

## Handoff

- Hub: the planner session that started you; your end-of-turn report reaches it
- Builder: Opus 5.5, effort medium
- Card: #279
- Report: end your turn after each phase with a phase report (template in ~/.claude/CLAUDE.md, Planner and builder sessions), max 400 characters: `Phase <n> <done|blocked>. Tests: <passed/failed counts>. Files: <count> changed. Card: #279. Question for hub: <one question or none>.`
- Ask the hub on hard calls; ask the user directly (block the card) only for their decisions
- Branch: create `feature/professional-creative` from `main`. The first commit holds the planning files: `DECISIONS.md`, `standards/`, this plan and the pending `.gitignore` change (it ignores `/research/`). Leave `docs/research/`, `docs/fiverr-drafts.md` and `showreel/` untracked. After that, one commit per phase. Pushing the branch and opening a PR are fine; merging and deploying need Kurt's yes.
- Card moves: `building` when you start, `review` before the reviewer, `test` once review passes.

## 1. Status, goal and success criteria

**Status:** Ready for implementation. Approved by Kurt on 2026-12-02.

**Goal:** make the portfolio professional first without losing the 3D retro desk: a visitor picks Professional or Creative, the Professional side carries only claims Kurt can defend, and the Creative side keeps its personality.

**Success criteria**
- A first visit to `/` shows the choice and stays until a click; `/professional`, `/classic`, `/projects` and hashes skip it.
- Professional shows no After Hours, Gear, Contour play or Ask; `/after-hours` and `/gear` while on Professional hand over to Creative.
- No retired claim remains (see Phase 2 test); the three PMPC projects have case studies.
- Ask the Duck finishes within 15 s, opens Google only from a click, and unlocks "Rubber-ducked".
- On a Vercel preview: an unknown path returns 404; `/assets/*` has `max-age=31536000, immutable`; `X-Content-Type-Options: nosniff` is present.

## 2. Scope

**Included:** everything in **For your approval**, plus AGENTS.md and DESIGN.md updates for the changed behaviour.

**Excluded:** Professional redesign; freelance `/hire` or a Hire Me section; résumé.pdf edits (no source file in the repo); purging `.agents/` from git history (force-push); 5-person recruiter test; Firefox/Safari engine checks; a screen-reader pass beyond the automated checks; deploying.

## 3. Decisions and rationale

Project-wide decisions are in [DECISIONS.md](../DECISIONS.md) (2026-12-02): the two sides, the first-visit question that waits, personal extras Creative only, Kurt's claim confirmations, and analytics (Assumption until this plan is approved).

Feature-only decisions:

| Decision | Label | Basis |
|---|---|---|
| Professional keeps the Classic look; work goes into content | Locked | Q3 |
| No freelance path this round; a future Fiverr gig links to the gym case study | Locked | Q5 |
| The prank stays on Creative and becomes Ask the Duck (spec in Phase 3) | Delegated | Q6, Q7 |
| The gym rebuild stays with no date; "~3 months" removed; audit wording softened | Locked / Assumption (audit wording) | Q8 follow-up |
| All five behind-the-scenes fixes; Kurt's pick is his yes for the vercel.json and search-text changes | Locked | Q9 |
| Build size Balanced | Locked | Q10 |
| Code keeps the `classicMode` / `enterClassic` / `data-mode="classic"` names; only visible labels change | Assumption | Smallest change; no visitor sees the names |
| `/professional` is added as an alias of `/classic` | Assumption | A clearer link for applications |
| 404 is a static `public/404.html` reached because vercel.json rewrites only the app's real paths | Assumption | Returns a real 404 status with no React change |
| Professional's first-visit choice is stored in the existing session flags (`kurt-os-boot-seen`, `kurt-os-classic`) | Assumption | Matches today's behaviour |
| The 3D scene keeps loading behind the splash, as it does behind today's boot | Assumption | Creative stays fast after the click. Job-application visitors arrive on `/professional`, which mounts classic mode directly and never loads the scene, so they don't pay for it |
| On phones and in the 2D desktop, the switch to Professional is the renamed "Professional" app (desktop icon and Start menu) | Assumption | It exists on every screen today as "Classic Portfolio" |

**Approaches considered.** Only one fits: put the question in the existing first-visit boot (RetroOSContext `bootOpen`) and reuse the existing classic mode for Professional. A separate chooser route would break today's direct links and hashes. Making Professional the root page contradicts the Q2 choice.

**Standards applied** ([standards/web-portfolio.md](../standards/web-portfolio.md)): WCAG 2.2 SC 2.2.1, 2.5.3, 4.1.2, 2.4.7, 2.5.8 and 2.3.3, plus the WAI-ARIA APG modal dialog pattern (splash and duck window); Google Search Central on soft 404s and meta descriptions; MDN Cache-Control `immutable`; OWASP Secure Headers Project; RA 10173 Sec. 11 and GDPR Art. 5(1)(c) (the IP lookup); the X-Y-Z formula for case-study results.

## 4. Implementation plan

**Visitor flow**
1. `/` with no hash and no `kurt-os-boot-seen` → splash with Professional / Creative, waiting.
2. Professional → set both session flags, classic mode on, `navigate('/')`, no boot sound.
3. Creative → today's `finishBoot('3d')`, or `'2d'` without a desk (phones, no 3D).
4. Escape → `finishBoot('2d')`, as today.
5. Professional's "Switch to Creative" → `exitClassic()`: no splash (boot already seen). Creative's "Professional view" → `enterClassic()`.
6. Settings → Replay boot shows the choice again; either answer works.

**Reuse and changes to verified code**
- `src/components/desktop/BootScreen.jsx` (42 lines): drop the `BOOT_MS` auto-finish effect (lines 24–29), the dialog's click-anywhere and any-key skip (lines 30–31) and the progress bar; add the name, role, question and two choice buttons; keep the POST lines and Escape.
- `src/context/RetroOSContext.jsx`: `finishBoot` (lines 136–149) gains a `'professional'` mode; take `enterClassic` from the existing `useDesktopWorkspace()` call (line 33).
- `src/context/DesktopWorkspaceContext.jsx`: app label at line 6; `/professional` in the `classicMode` initialiser (lines 130–133) and the replace effect (lines 144–148); `exitClassic(path)` (lines 139–143).
- `src/App.jsx`: welcome card (lines 126–131); render `<AskOverlay />` (line 182) only when not in classic mode, keeping `<AskProvider>` for both.
- `src/components/layout/Navbar.jsx`: ContourFidget (60–66, 152), After Hours and Gear links (130–131), Ask anything (136), back button (140–141).
- `src/pages/ClassicPortfolio.jsx`: routes at lines 32–36.
- `src/components/common/CommandPalette.jsx`: hide `open-after-hours` and `open-gear` (lines 120–139) and the Ask entry (lines 148–155) in classic mode; add one "Switch to Creative" / "Switch to Professional" entry that matches the current mode.
- Verify scripts mostly pre-set `kurt-os-boot-seen` (e.g. verify-portfolio-ui.mjs:154, verify-mobile-polish.mjs:15). These break and need updating:
  - `verify-retro-apps.mjs:18–22, 73` expects 0 boot buttons and click-to-skip; change it to expect the two choices and click **Creative**.
  - `verify-mobile-polish.mjs:100, 106` and `verify-desktop-input.mjs:19` match `'Open Classic Portfolio'`; change them to the new label.
  - Grep `scripts/` and `tests/` for any other `.retro-boot` click or "Classic Portfolio" text.
- The verifiers' default ports differ (`verify-desktop-input.mjs` uses 4176). Set `PORTFOLIO_PREVIEW_URL` for each run.
- **Test harness:** `tests/app.smoke.test.jsx` is only a `typeof App` check. For full-app tests, build on the Harness in `tests/retro-os.behavior.test.jsx` plus `PortfolioView`, with its existing WebGL and matchMedia stubs.

**Validation:** unit tests first in each phase; `npm test -- --run`, `npm run build`, `git diff --check` and `npm run theme:check` every phase; browser verifiers against the production preview (`PORTFOLIO_PREVIEW_URL`, default `http://127.0.0.1:4174`) at the end of Phases 1 and 4; Vercel preview checks in Phase 4.

## 5. Phase-by-phase roadmap

### Phase 1 — The first visit asks; Professional is work only

**Outcome:** a visitor chooses a side, and Professional shows only work.
**Prerequisite:** Kurt's yes on this plan; branch `feature/professional-creative`.

- [ ] **1.1 Tests first: the splash.** In `tests/retro-os.behavior.test.jsx`, replace the test at lines 80–87 and point the `skipBoot` helper (line 70) at the Creative button.
  - Test `asks Professional or Creative on the boot screen and waits for a click`: mount `/`; `.retro-boot` is open; it contains exactly 2 buttons, with names matching `/^Professional/` and `/^Creative/`; after 10,000 ms (fake timers or a real wait) it is still open; a `keydown` Enter dispatched on the dialog itself leaves it open; clicking Creative closes it, `sessionStorage['kurt-os-boot-seen'] === 'true'` and `document.documentElement.dataset.mode === undefined`.
  - Test `Professional on the boot screen opens the professional side without booting again` (a full-app test; see Test harness above): mount `/`; click Professional → `sessionStorage['kurt-os-classic'] === 'true'`, `dataset.mode === 'classic'`, `kurt-os-boot-seen === 'true'`; click "Switch to Creative" → `dataset.mode === undefined` and no open `.retro-boot`.
  - New test `Escape on the boot screen opens the 2D desktop`: mount `/`; dispatch `keydown` Escape (or the dialog's `cancel` event) → the boot is closed and the workspace view is shown (no desk).
  - New test `replaying the boot lets the visitor pick Professional`: skip via Creative; click "Replay test boot" → the boot is open again; click Professional → `dataset.mode === 'classic'`; return with "Switch to Creative" → no open `.retro-boot`.
  - **Check:** `npm test -- --run tests/retro-os.behavior.test.jsx` (plus the full-app test file) fails before 1.2 and passes after it.
- [ ] **1.2 Build the splash.**
  - **Files:** `BootScreen.jsx`, `RetroOSContext.jsx` `finishBoot`, and the `.retro-boot` rules in `src/styles/retro-os.css` (from line 193). Remove `.retro-boot { cursor: pointer }` (line 206) and the progress-bar rules (lines 201–209) along with the progress bar.
  - **Interface:** `finishBoot(mode: '3d' | '2d' | 'professional'): void`. `'professional'` sets `kurt-os-boot-seen`, closes the boot, clears boot timers, plays no sound and calls `enterClassic()`.
  - **Layout** (as in the approved mockup): POST lines, the KF mark, `<h1>` name, role, the question "How do you want to see my work?" as the dialog's label, two Win98 beveled buttons, each with a bold title and one line: Professional, "Projects, experience and résumé. Plain, fast pages."; Creative, "My 3D retro desk: Kurt-OS, games and life after hours." Footer: "Pick one to start · You can switch any time".
  - **Rules:** buttons are at least 44px tall with the 3px focus outline; Professional gets the first focus; the buttons stack on narrow or short screens with no horizontal overflow at 375px; no gradients or rounded corners.
- [ ] **1.3 Tests first: labels and the `/professional` link.** In `tests/app.smoke.test.jsx`:
  - Mounting `/professional` gives `dataset.mode === 'classic'`, the path is replaced with `/`, and no boot appears. Same for `/classic`.
  - The desk welcome card has a button named "Professional view".
  - Professional's navbar has a button named "Switch to Creative".
  - In the 2D workspace (no 3D, as on phones), the Start menu lists "Professional" and no "Classic Portfolio".
- [ ] **1.4 Build the labels and the link.**
  - App label `Professional` with description "Projects, experience and résumé on plain pages" (DesktopWorkspaceContext.jsx:6).
  - Welcome button "Professional view" (App.jsx:131); Navbar back button "Switch to Creative" (Navbar.jsx:141).
  - `/professional` handled like `/classic`.
  - Grep the visible text "Classic Portfolio" across `src/` (palette, My Computer, Start menu, mobile) and replace it with "Professional"; keep the code identifiers.
- [ ] **1.5 Tests first: Professional is work only.**
  - Classic mode mounted: no link "After Hours", no link "Gear & Collections", no button "Ask anything", no text "Contour play"; a control matching `/See my creative side/` exists; Alt+K opens no dialog.
  - With `sessionStorage['kurt-os-classic'] = 'true'`, mounting `/after-hours` ends with `dataset.mode === undefined` and the After Hours app open, detected the way existing tests detect an open window. `/gear`, `/downtime` and `/outside-the-ide` likewise end with Gear & Collections open.
  - The palette in classic mode lists no "Open After Hours" or "Open Gear & Collections" and does list "Switch to Creative".
- [ ] **1.6 Build Professional's work-only view.**
  - **Interface:** `exitClassic(path: string = '/'): void`.
  - `/after-hours`, `/gear`, `/downtime` and `/outside-the-ide` in ClassicPortfolio.jsx render a small `CreativeHandoff` that calls `exitClassic(location.pathname)` once.
  - Remove the Navbar items and ContourFidget; add "See my creative side →" calling `exitClassic()`. ContourFidget's CSS is `src/styles/studio-shared.css:39–43`, and line 39 is shared with `.studio-sidebar-theme`, so edit that selector rather than deleting the rule.
  - Mount `<AskOverlay />` only outside classic mode.
  - Keep `AfterHoursPage` and `OutsideTheIdePage`: DesktopAppContent.jsx imports them for the Kurt-OS apps.
- [ ] **1.7 Verify in the browser.**
  - Run `npm run build`, then serve the build on 4174.
  - Update the verifiers listed under Reuse (boot expectations, "Open Classic Portfolio").
  - Run `node scripts/verify-portfolio-ui.mjs`, `node scripts/verify-retro-apps.mjs`, `node scripts/verify-mobile-polish.mjs` and `node scripts/verify-desktop-input.mjs`, each with `PORTFOLIO_PREVIEW_URL` pointing at the preview.
  - Save splash screenshots at 1440×900 and 375×812, dark and light, under `test-results/splash/`.

**Acceptance:**
- `npm test -- --run` shows 0 failed, and `npm run build` exits 0.
- The four verifiers end with their pass line.
- The splash screenshots show both buttons, with no overflow at 375px.

### Phase 2 — Honest, stronger content (provisional detail)

**Outcome:** every claim is one Kurt confirmed, and the PMPC work reads as case studies.

- [ ] **2.1 Tests first** (`tests/projectData.test.js`):
  - No string in `projectData.js` or `portfolioFacts.js` contains "30+ staff", "~3 months", "post-defense", "self-conducted security audit" or "unreleased work".
  - The `pmpcPis`, `pmpcGenMdse` and `pmpcWorkforce` entries each have a `caseStudy` with non-empty `problem`, `decision`, `implementation`, `tradeoffs` and `result`.
  - `portfolioProfile.proof` is a non-empty string.
  - The proof line renders on the desk welcome card and in `AboutSection` (both the Professional hero and the compact Kurt-OS/phone About).
  - The skills data includes "Vitest" and "Playwright"; Job Hunt Ledger's text or stack includes "REST API".
  - A project is titled "Better San Jose (BetterLGU)", and a timeline entry's title includes "Better San Jose".
  - A PMPC project dialog renders a closed `<details>` whose summary is "Full contribution list".
  - `index.html` description and OG description contain "People's Multi-Purpose Cooperative", and its JSON-LD has `worksFor.name` "People's Multi-Purpose Cooperative".
- [ ] **2.2 Proof line.** Add `portfolioProfile.proof` to `src/data/portfolioFacts.js` using the draft wording; render it in App.jsx (welcome card) and AboutSection.jsx, which covers the Professional hero and the compact About used by Kurt-OS and phones (DesktopAppContent.jsx:40–42).
- [ ] **2.3 Claim fixes in `src/data/projectData.js`.**
  - CS Form 6 (lines 139–142): replace the headcount, audit-trail and turnaround claims with the real constraint; keep "100% of frontend".
  - Gym (about lines 161–195): add "built solo; my thesis groupmates tested it" to the thesis description; remove "~3 months", "post-defense" and any wording that dates the rebuild; replace "self-conducted security audit" with "found security gaps in the first version and rebuilt it".
- [ ] **2.4 PMPC case studies.**
  - Write `caseStudy` objects for the three PMPC projects from `docs/research/case-study-drafts.md` and `docs/pmpc-contribution-audit.md`, using the numbers Kurt confirmed (DECISIONS.md 2026-12-02).
  - Keep "inherited" attribution, and keep deployed work separate from local or unverified work.
  - Show today's `highlights` under a closed `<details>` "Full contribution list" in the project dialog (Kurt-OS and Professional).
- [ ] **2.5 Stack, timeline, names.**
  - Add Testing (only tools a project on the site proves: Vitest and Playwright from this portfolio's build notes; Pest/PHPUnit only if the gym repo shown on the site has them).
  - Name Job Hunt Ledger's FastAPI backend a REST API.
  - Remove "note unreleased work" (projectData.js:269) and add a BetterLGU timeline entry with the résumé's dates.
  - Rename BetterLGU to "Better San Jose (BetterLGU)".
- [ ] **2.6 Search text** (`index.html`): description, OG and Twitter text lead with the PMPC role; JSON-LD gets `worksFor` People's Multi-Purpose Cooperative; update `public/sitemap.xml` lastmod.

**Acceptance:**
- Tests are green.
- The hub reviews all new copy against DECISIONS.md.
- Kurt approves the wording in the test step.

### Phase 3 — Ask the Duck (provisional detail)

**Outcome:** the prank is faster, funnier and works in Chrome.

**Files:** `src/components/common/AskOverlay.jsx`, `src/styles/ask.css`, `src/components/desktop/RubberDuck.jsx` (tooltip "Ask the duck"), the achievement list in RetroOSContext.jsx (find "Desk explorer"), My Computer's achievement list, and `tests/askOverlay.interaction.test.jsx`.

- [ ] **3.1 Tests first:**
  - The fetch to `https://ipwho.is/` happens once, only after submit.
  - With fake timers, after 15,000 ms the facts, the punchline and a "Search it yourself" button are all visible.
  - "Skip to the answer" shows everything at once.
  - `window.open` is never called by timers; clicking "Search it yourself" calls it once with `'https://www.google.com/search?q=' + encodeURIComponent(question)`.
  - Achievement id `duck`, titled "Rubber-ducked", unlocks when the punchline shows.
  - With reduced motion, everything shows at once.
  - The dialog contains a group or heading named "Visitor Properties", and the duck image has alt text naming it.
  - The Start menu lists "Ask the duck"; the achievements list has 7 entries, including "Rubber-ducked".
- [ ] **3.2 Build it:**
  - A Win98 window fronted by the duck. Lines type quickly (total run of 15 s or less).
  - Facts fill a "Visitor Properties" sheet with System, Network, Location and "Came from" groups (`describeLookup` and `describeBrowser` stay the data source).
  - The privacy lesson stays.
  - Punchline: the duck says it's a rubber duck that developers explain bugs to, and tells the visitor to say the question out loud; then the "Search it yourself" button.
  - Entry points on Creative: the desk duck, Alt+K and the Start menu.
  - Update the session achievement count from 6 to 7.

**Acceptance:** tests are green, and `node scripts/verify-retro-apps.mjs` passes.

### Phase 4 — Behind the scenes, docs, full check (provisional detail)

- [ ] **4.1 Repo cleanup:**
  - `git rm -r --cached .agents`; add `.agents/` and `test-results/` to `.gitignore`.
  - Delete `src/js/`, root `robots.txt` and root `sitemap.xml` (after confirming `dist/` gets them from `public/`), and `.github/workflows/deploy.yml` (after confirming Vercel deploys from Git).
  - `npm uninstall @fontsource/atkinson-hyperlegible @fontsource/pixelify-sans`; move `@vitejs/plugin-react` to devDependencies.
  - Remove `https://kurt-farinas.github.io` from the CSP `img-src` in index.html.
  - **Check:** `git ls-files .agents | wc -l` → `0`; `grep -c fontsource package.json` → `0`; `test -d src/js` fails; `npm run build` exits 0.
- [ ] **4.2 Tests first, then hosting** (`tests/hosting.test.js` reads `vercel.json`):
  - The rewrite sources to `/index.html` are exactly the app's paths: `/`, `/projects`, `/after-hours`, `/gear`, `/downtime`, `/outside-the-ide`, `/classic`, `/professional`. Grep `Route path=` and `navigate('/` first to confirm the list.
  - `/assets/(.*)` sends `Cache-Control: public, max-age=31536000, immutable`.
  - All paths send `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()` and `Content-Security-Policy: frame-ancestors 'self'`.
  - `public/404.html` exists and contains `<meta name="robots" content="noindex">` and a link to `/`.
- [ ] **4.3 Contact form test** (`tests/contact-form.test.jsx`, fetch mocked; read `sendContact` in RetroOSContext.jsx for the exact messages):
  - Missing fields → the error message, and fetch is not called.
  - A filled honeypot → fetch is not called.
  - Success → the success message.
  - Fetch rejects → the error message, and the draft is kept.
- [ ] **4.4 Docs:**
  - Update AGENTS.md and DESIGN.md: the two sides, the splash, the Professional naming, personal extras Creative only, the Ask the Duck section, the analytics rule, `src/js/` removed, the project order, 404 and headers, 7 achievements.
  - DECISIONS.md's analytics entry is already Locked (2026-12-02); nothing to change there.
  - **Hub check:** the project order in AGENTS.md matches the `projectData.js` order, and no "six projects" remains.
- [ ] **4.5 Full check:**
  - The AGENTS.md required validation, plus `verify-about-layout`, `verify-desktop-input` and `verify-mobile-polish`.
  - Push the branch; on its Vercel preview URL, `curl -sI` an unknown path → 404, `/assets/*.js` → immutable, `/` → nosniff; open the Résumé app and confirm the PDF preview still loads (framing is `'self'`).
- [ ] **4.6 Review:** a fresh `delegate:reviewer` gets this plan's approval section, the phase specs and the branch diff. There is no Codex audit (no money, member data or migrations; this is a static site).

## 6. Dependencies, uncertainties, next step

- **Order:** Phase 1 → 2 → 3 → 4. Phases 1 and 2 share App.jsx and AboutSection.jsx. Phase 3 only touches the prank files and could run beside Phase 2, but one builder keeps the PC to one working session.
- **Uncertainties:** Kurt's five confirmations in the approval section; whether the gym repo shown on the site has Pest/PHPUnit tests (check in 2.5); whether any app path is missing from the 4.2 list (grep first).
- **Next step:** Kurt approves → `note 279 "Plan approved"` → move #279 to `building` → start the builder session.

### Watch out for

1. **Replay boot while on Creative, then pick Professional.** Classic mode must turn on, and returning must not show the splash again. Test in 1.1.
2. **A Professional session opening `/after-hours`.** It must hand over once, with no redirect loop. Test in 1.5.
3. **Résumé PDF preview after the framing header.** `frame-ancestors 'self'` must still allow it. Checked on the Vercel preview in 4.5.
4. **Short landscape phones (375×667 rotated).** The splash buttons must fit without horizontal overflow. Screenshot in 1.7.
5. **A refresh on `/professional` or `/classic` on Vercel.** These must be in the rewrite list or they 404. Test in 4.2.

## Appendix A — Audit (2026-12-02)

Tests 118/118, build and theme check pass; live desktop 1.6 MB / LCP about 1.1 s, mobile 281 kB / about 1.0 s, /classic 924 kB / about 1.7 s; no console errors. Findings that drove this plan:
- **Claims:** "30+ staff" (CS Form 6), "~3 months" and the security-audit wording (gym), stale timeline note. The October flags on "solo-built", PIS corrections, résumé numbers and "100% frontend" were settled by Kurt's confirmations.
- **Skim:** no proof line; 3 s boot; PMPC case studies are feature lists; keyword gaps (testing, REST, performance, CI/CD).
- **Code and hosting:** `.agents/` (6,372 files, about 75 MB) in the public repo; the Ask prank's IP lookup to ipwho.is with coordinates; Vercel Analytics against the AGENTS.md rule; unknown URLs return 200; `/assets` served `max-age=0`; no security headers; unused fonts packages, `src/js/`, stale root robots/sitemap, GitHub Pages workflow; AGENTS.md project-order drift; no tests for /classic, /after-hours, /gear aliases or the contact form.

## Appendix B — Discovery log

Q1 professional first, keep 3D · Q2 visitor chooses Professional/Creative on the splash, waits for a click · Q3 keep Classic look · Q4 personal extras Creative only · Q5 no freelance path now · Q6 prank stays on Creative, improved · Q7 Ask the Duck (delegated) · Q8 Kurt's claim confirmations; gym rebuild kept, undated · Q9 all five technical fixes · Q10 Balanced.
