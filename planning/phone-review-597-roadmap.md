# Card #597: fix everything the phone and desktop reviews found

Findings list with pictures and code places: [phone-review-597-findings.md](phone-review-597-findings.md).

## For your approval

- **What gets fixed:** all 63 findings, the 32 old ones and 31 new ones (33-63), in 12 small parts, each with its own PR and go-live question. Bugs and word fixes go first.
- **Parts 1a and 1b, Back button:** Back closes the open window, story, picture or menu and stays on the page; `/professional` keeps its address; Back after switching sides or leaning in the room returns instead of leaving the site; no "Achievement unlocked" popup on the Professional side.
- **Parts 2-8:** words and facts; the Professional home on phones; project stories and big pictures; a contact form that sends straight to Kurt's inbox; Creative search, Start and windows (search will find all 7 projects); the three games on phones and laptops; more project pictures.
- **Two things code cannot fix:** the Better San Jose site is down (it times out from two networks): Kurt or Denver must bring it back on Hostinger. Until then "Visit website" is hidden and the code link stays. The AI Dev PH certificate says "kosaki": only AI Dev PH can issue a new one; until then it gets the caption "Issued to my username, kosaki".
- **Filled in by the planner, please check:** the payroll story will say the 1 to 2 hours came with the payroll pages before the new one-page payroll; ThinkQuest keeps the certificate's own words ("Local level"); the résumé line "Open to remote part-time and freelance work" stays.
- **Size:** balanced (Kurt's pick), about 30 to 38 hours of builder time over 3 to 5 days, rough. It waits for the duck card (#593) only where the same files are changed (the games and some words).
- **Live data:** none. No database. Each part can be undone by putting the old version back.
- **Done when:** every finding is fixed and seen on the live site on a phone, or named with why not.

## Handoff

- Hub: the planner session that started you (planner-597); your end-of-turn report reaches it
- Builder: Claude Opus 5.6 medium, because the parts are front-end changes with tests, one part per builder
- Card: #597
- Kurt's words: "all. but before that have another round, test on a phone and click theough like a real user just like on our workflow"; earlier "not up to 5. everything snd anyyhing any number"; and he asked for a desktop click-through too (mouse, keyboard, window resizing)
- Report: end your turn after each phase with a phase report (template in ~/.claude/planner-builder.md), max 400 characters
- Ask the hub on hard calls; never ask the user yourself: a decision only they can make goes to the hub too, as the question in your report
- Never use EnterWorktree or switch your session into another folder; use absolute paths (`git -C <path>`).
- Every full suite or browser run: `powershell -NoProfile -File C:\Users\Kurtong\.claude-pmpc\bin\heavy.ps1 "#597 <what>" <command>`, with `run_in_background`.

## 1. Status, goal and success criteria

Status: Approved (Kurt, Q564 = A, Balanced, Jan 2 2027); Part 1a first. #593 part 3 went live Jan 2 (PR #45), so Parts 2 and 7 no longer wait; #593 part 4 is still being built. Parts 2 and 7 wait for card #593 part 3 to be Live (shared files), part 6's colour fix avoids `src/styles/variables.css` until #593 part 4 is Live.

Goal: a recruiter on a phone or a laptop can read every project, get the résumé and contact Kurt without a dead end, a wrong fact or a confusing control.

Success: for each finding, its acceptance check passes, and after the part is live the finding is looked at again on the live site at 393 x 852 (and desktop where it showed there), with a picture.

## 2. Scope

Included: findings 1-32 and 33 onward from the findings file. Excluded: the duck and Ask the Duck (card #593); sending real messages through either form during checks; a real-iPhone Safari test (not possible here; see "What a professional would add").

## 3. Decisions and rationale

- **Locked — build size: Balanced** (Kurt, Q564 = A, Jan 2 2027). All three fix every finding and keep the project's required checks (tests, attack, screen check).
  - Minimal: one click-through after the last part; pictures only where a screen check needs them. About 24 to 30 hours of builder time, rough.
  - Balanced (recommended): per part, a short phone and desktop look at the changed screens on the Vercel preview, old and new pictures on one private page, and the same look on the live site after it goes live, which is Kurt's "seen on the live site on a phone". About 30 to 38 hours, rough.
  - Hardened: balanced plus an automatic phone layout check of every page and window (cut-off buttons, overlap, sideways scroll, 44px targets, Back) that every later change runs, and a weekly check of the outside project links. About 40 to 48 hours, rough.
- **Locked — fix all** (Kurt: "all", findings 11 and 28 included though they reverse earlier choices).
- **Locked — another test round first, phone and desktop** (Kurt, Jan 2).
- **Assumption — Better San Jose link hidden while the site is down**, code link kept; it comes back in a one-line change when the site answers (DECISIONS.md 2026-12-17: it is live work co-built with Denver Ballesteros).
- **Assumption — certificate caption "Issued to my username, kosaki"** until AI Dev PH reissues it.
- **Assumption — payroll wording:** "Preparing payroll went from a full day to about 1 to 2 hours with the earlier payroll pages; the one-page payroll went live in late December and has not run a real payroll yet." Kurt's number (DECISIONS.md 2026-12-27, Locked) is kept; only which version it belongs to is filled in.
- **Delegated — ThinkQuest:** keep the certificate entry (its own words: "Local level 2024-25") and remove the `awardsData` line.
- **Delegated — one way to switch story pictures:** the named tabs stay; arrows and numbered chips go; "View full screenshot" moves below the picture; swipe also switches (38).
- **Delegated — envelope (16):** becomes a copy icon labelled "Copy email"; starting an email is the contact form's job (part 5).
- **Delegated — both résumé buttons open the PDF in a new tab (18);** the Creative Résumé app keeps its window.
- **Delegated — contact form on Professional (9):** the same Web3Forms form as Creative, in the Professional look; the Gmail and email options stay as a second way.
- **Delegated — Start menu (25):** Portfolio group = Professional, About, Projects, Experience, Stack, Recognition, Résumé, Contact; Extras = After Hours, Gear, games, Achievements, Terminal, Credits. The desktop icons (`LAUNCHER_APPS`) do not change.
- **Delegated — home project cards (11):** role (`roleTag`) and the first sentence of `cardSummary`.
- **Assumption — docs files are not "the same files":** `AGENTS.md`, `DECISIONS.md`, `DESIGN.md` and `docs/desktop-guide.md` are edited by every card; each part merges `origin/main` before its PR.
- Options considered for the Back fix: (A) router entries with the same address and a `kfDialog` state, (B) `window.history.pushState` by hand, (C) a `#dialog` hash. A is picked: React Router stays the one owner of history (AGENTS.md: no direct DOM or new globals); B confuses the router's own index; C changes addresses that recruiters copy.

**Standards applied** (the builder adds 14-17 to `standards/web-portfolio.md` in part 1):
- Existing sheet lines 2 (dialog focus), 3 (name includes visible text), 4 (visible focus), 5 (44px targets), 12 (claims backed), 13 (problem, decision, result).
- 14. Back must not break: it goes one step back, closing an overlay before leaving the page. — Jakob Nielsen, "Top Ten Mistakes in Web Design" (breaking the Back button); Android "Back navigation" guidance (system Back dismisses dialogs and sheets).
- 15. Content reflows at 320 CSS px without sideways scrolling, and text has at least 4.5:1 contrast. — WCAG 2.2 SC 1.4.10 Reflow, SC 1.4.3 Contrast (Minimum).
- 16. Forms: every field has a visible label, errors say what is wrong next to the field, and the send result is announced. — WCAG 2.2 SC 3.3.1, 3.3.2, 4.1.3; GOV.UK Design System error message pattern.
- 17. Role words match across the site (a title is told the same way everywhere). — sheet line 12.

**What a professional would add** (not built without Kurt's pick):
1. A weekly check of the outside project links, which would have caught Better San Jose being down.
2. An automatic phone layout check of every page and window (cut-off buttons, overlap, sideways scroll, 44px targets).
3. Five minutes on Kurt's own phone after each part (Safari, the real keyboard, pinch zoom), which emulation cannot test.

## 4. Implementation plan

How it works today: Back only closes a story and its big picture (`ModalContext.jsx:113-118`, added Dec 27 so a story would not sit on the wrong page); no window adds a Back step, so Back leaves the page. `/professional` is rewritten to `/` (Dec 2, when the two sides came in) and a session flag keeps the side. Achievements live in `RetroOSContext.jsx`, shared by both sides, so their popup shows on Professional too.

Validation for every part: the part's narrow tests first (failing before the fix), then `npm test -- --run` and `npm run build` through `heavy.ps1`, `git diff --check`; visual parts also `npm run theme:check`, `node scripts/verify-portfolio-ui.mjs` and `node scripts/verify-retro-apps.mjs` against the production preview; attack (both Opus attackers when the part changes more than about 50 lines), the screen check (phone and desktop pictures), old and new pictures on one private page; after going live, the findings are looked at again on the live site on a phone.

**Watch out for:**
1. Two overlays at once (a story and its big picture): Back closes only the top one (part 1 test).
2. Closing a window with its button, then Back: must go to the page before, not reopen the window (part 1 test).
3. A direct visit to `/professional#projects` and a reload there (part 1 test).
4. The contact form sent twice by a double tap (part 5 test: one request).
5. A game started, then the phone rotated (part 7 check).

## 5. Phase-by-phase roadmap

### Rules for every Back step (Part 1a and 1b; Delegated, planner, after the builder read of this plan)

- R1. An overlay or lean opens with a router entry at the same address: `navigate(location, { state: { ...location.state, kfDialog: '<story|lightbox|resume|contact|palette|menu|lean>' } })`. Never `window.history` by hand (AGENTS.md).
- R2. Overlays follow the router location, not `window` `popstate`: an overlay is open only while an entry with its name is in the current state chain; when Back removes its entry, it closes. Story with its big picture: two entries; the current one names the top overlay.
- R3. Every close removes its own entry when that entry is on top (`navigate(-1)`): button, Escape, an empty spot, closing because the window got wide (`Navbar.jsx:102`), after Gmail (`Navbar.jsx:28`), the automatic sit-back (`DeskScene.jsx:149`) and the lean reset (`App.jsx:126`).
- R4. A hand-off (closing one thing because something else opens in the same tap: `CommandPalette.jsx:208-211`, `Navbar.jsx:112-114, 119, 124, 128`, an app opened from a lean or from the palette) replaces the closing entry (`replace: true` on the next navigation) instead of `navigate(-1)` and a push, so no empty step is left and no late Back races the push.
- R5. `ModalProvider` still works without a router (`useInRouterContext()`): no Back steps there. The tests that mount it alone keep passing unchanged: `content.behavior.test.jsx:38, 46`, `photoDeck.interaction.test.jsx:26`, `profile.behavior.test.jsx:18`, `wallWork.test.jsx:15`.
- R6. `ClassicPortfolio.jsx:33-37` re-scrolls only when the pathname or hash changes, not on every location object, so opening or closing an overlay at `#awards` does not scroll the page.
- R7. Tests use a real `BrowserRouter` in jsdom for the Back-timing cases (jsdom runs `history.back()` later, like a browser) and the `LocationProbe` pattern from `tests/app.smoke.test.jsx:16-20`; `MemoryRouter` alone cannot show the race.

### Part 1a: Back closes what is open (branch `feature/phone-review-597`)

Outcome: findings 10, 44 and 7 fixed, on both sides. Goes live alone. Prerequisites: none (no file shared with #593).

- [ ] **T1 Back closes the top overlay** (R1-R7). Files: `src/context/ModalContext.jsx` (open/close functions, the `popstate` effect at 113-118 goes), `src/components/layout/Navbar.jsx` (phone menu; closes at 28, 102; hand-offs at 112-114, 119, 124, 128), `src/components/common/CommandPalette.jsx:208-211`, `src/pages/ClassicPortfolio.jsx:33-37`; a new test file `tests/backSteps.test.jsx` rendering the real `ProjectModal`, `ScreenshotLightbox`, `ResumeModal`, contact dialog, `CommandPalette` and the phone menu inside `BrowserRouter`. Test first, each with the path and open state checked after Back: Back closes the résumé window and stays on `/`; the same for contact, palette and menu; story with picture: first Back closes only the picture, second the story; story closed with its button, then Back, goes to the page before (`/` to `/projects`, open, close, Back: `/`); Back from a story opened on `/projects` stays on `/projects`; palette to an app (hand-off), then Back: the page before the palette, no empty step; menu to contact, Back closes contact and the menu is not open; at `#awards`, open and close a certificate: `scrollIntoView` not called again. The old test at `tests/storyFaults.test.jsx:36` is replaced by these.
- [ ] **T2 Creative Back closes the overlay only.** With Recognition open and a certificate picture open, Back closes the picture and Recognition stays active; a story opened from search or from an already-open Projects closes on Back and the active window id is unchanged (findings 44, `E01`). Same test file, inside `DesktopWorkspaceProvider`.
- [ ] **T3 Achievement popup.** Files: `src/context/RetroOSContext.jsx:116-133`, the toast styles (`retro-os.css`, `studio-overlays.css`, `classic.css`). `unlock(id)` still saves the achievement; on Professional it shows nothing; on Creative the popup waits until no story is open and sits above the taskbar, not over Start. Test first (`tests/retro-os.behavior.test.jsx` near line 132; assert on `modal.toasts`, the harness has no `ToastContainer`): 7 stories on Professional save `reader` and add no toast; on Creative no toast while the seventh story is open, one toast after it closes.
- [ ] **T4 Docs and standards:** `docs/desktop-guide.md` (Back behaviour), `standards/web-portfolio.md` lines 14-17 above.
- Checks: `npx vitest run tests/backSteps.test.jsx tests/retro-os.behavior.test.jsx tests/storyFaults.test.jsx`; the five R5 tests; full suite and build through `heavy.ps1`; `node scripts/verify-mobile-polish.mjs` (its Back and Forward between Creative windows at lines 36-44 must still pass) and `verify-portfolio-ui.mjs` against the production preview.
- Acceptance: both Opus attackers (navigation for every visitor); a phone and desktop check of Back on the Vercel preview (story, picture, résumé, contact, menu, palette, Creative windows, quick double taps); after going live, the same short look on the live site.

### Part 1b: addresses, sides and the lean

Outcome: findings 12, 34 and 60 fixed. Goes live alone, after 1a. Prerequisites: 1a merged. #593 part 4 does not list `App.jsx` or `DeskScene.jsx`; check its progress file before starting.

- [ ] **T5 The Professional home is `/professional`.** Files: `src/context/DesktopWorkspaceContext.jsx:38, 134-160, 196-228`, `Navbar.jsx:76, 113, 119, 120, 135` (home checks treat `/professional` as home; section links go to `/professional#<id>`), `Footer.jsx:21`. The boot pick, a reload on `/` with the session flag, `/classic` and the footer home link all end on `/professional` (replace, no extra entry); scroll-spy and `aria-current` work there. Test first (`tests/app.smoke.test.jsx:70-77` changes: the behaviour changes by Kurt's "all"; the no-duplicate test at 91-97 keeps its rule): `/professional` and `/classic` end on `/professional`; boot pick ends there with no PUSH; a reload on `/professional#projects` opens Professional at Projects. Canonical stays `/` (no SEO change).
- [ ] **T6 Back after switching sides returns to the side before, both ways.** The side switch pushes an entry with `state.kfSide: 'professional' | 'creative'`; `classicMode` follows the location (`/professional` and `kfSide`) instead of being read once at load (`DesktopWorkspaceContext.jsx:134-137`); on shared paths (`/projects`) `kfSide` decides. Test first: Professional to Creative, Back: Professional at `/professional`; Creative to Professional, Back: Creative; the test at `app.smoke.test.jsx:184-193` (switch from Professional `/projects`) then Back: Professional Projects, not Creative Projects.
- [ ] **T7 Back from a lean sits up.** Files: `src/App.jsx:122-131` (`leaned`), `src/components/desktop/DeskScene.jsx:143-153` (`leanThen`, `sitBackWhen`). A lean adds an entry (`kfDialog: 'lean'`, R1); Back sits up and stays on the site; an app opened from a lean replaces the lean entry (R4). Test first: the lean's history logic as a small hook tested without WebGL (lean: one entry; Back: `leaned` false, path unchanged; lean then app: no leftover entry).
- Checks: `npx vitest run tests/app.smoke.test.jsx tests/backSteps.test.jsx`; full suite and build; `verify-mobile-polish.mjs`, `verify-camera-zoom.mjs`, `verify-portfolio-ui.mjs`.
- Acceptance: both Opus attackers; on the Vercel preview: copy `/professional` into a fresh browser (no question shown), reload, switch sides and Back both ways, lean and Back on a desktop with a GPU.

### Part 2: words and facts (after #593 part 3 is Live)

Findings 1 (hide the link while down), 3, 4 (CS Form No. 6 "Delivered"; the gym "Live demo"), 6 (the real address, or none), 13 (caption), 14, 19 (Languages: Java, PHP, JavaScript, TypeScript, SQL as listed elsewhere in Stack), 22 ("Feb – Mar 2026", 342 hours moved into the text), 26 (remove "through Web3Forms"), 27 ("Read résumé here"), 35, 36, 37, 40 (the About window too), 46 and 47 (a `Content-Disposition` header for `/resume.pdf` in `vercel.json`: a hosting change, named in the merge question). 50 is left as it is unless Kurt changes it. Files: `src/data/projectData.js`, `src/data/portfolioFacts.js`, `BrowserChrome.jsx`, `ProjectModal.jsx:81`, `PortfolioContactForm.jsx:11`, `DesktopAppContent.jsx:52`, `Hero.jsx:14`, the first-visit choice text, `vercel.json`, and the tests that pin the old words (`projectData.test.js`, `fewerWords.test.jsx`, `sentenceCase.test.js`, `hosting.test.js`, `verify-mobile-polish.mjs:69`, `verify-pro-craft.mjs:135`). If a changed fact is in `docs/resume.html`, it changes there too and the PDF is printed again (`node scripts/make-resume.mjs`). Two builders: 2a Professional facts (data files, Hero, BrowserChrome, ProjectModal line 81), 2b the Creative words, the first-visit words and the header.

### Part 3: the Professional home on phones

Findings 9 (second half: "Contact me" beside Résumé on phones), 11, 15 (two certificates per row on phones), 16, 17, 18, 20 (`text-wrap: balance`), 21 (the odd last card spans the row), 23 ("Creative" below 360 px, accessible name unchanged). Files: `Navbar.jsx`, `Hero.jsx`, `Footer.jsx`, `ProjectsSection.jsx`, `studio-home.css`, `classic.css`, `studio-shared.css`, tests. Screen check and old/new pictures.

### Part 4: project stories and big pictures

Findings 2, 8, 33 (stories and certificates, both sides: a full-width picture that can be pinch-zoomed), 38 (swipe), 49 (arrow keys move between the named tabs). Files: `ProjectModal.jsx` (tabs, arrows, chips, picture button), `ScreenshotLightbox.jsx`, `studio-overlays.css`, tests (`verify-portfolio-ui.mjs:270-276`). Shared by both sides: both get checked.

### Part 5: contact form on Professional

Finding 9 (first half). The Creative form's sending code reused in a Professional-look dialog; labels, errors, one request on a double tap, the result announced. Files: `Navbar.jsx` (contact dialog), the form component, CSS, `contact-form.test.jsx`. No real message is sent in checks (the request is faked with Web3Forms' real answer shape).

### Part 6a: Creative search and Start menu

Findings 24 (Projects, Résumé and Contact first; the Experience line names the current job), 41 (all 7 projects in search, built from `featuredProjectIds` and their titles and summaries), 25, 48 (no "Alt K", arrow-key hints or Desk lamp on touch screens), 63 (Up and Down move through Start). Files: `CommandPalette.jsx`, `DesktopWorkspace.jsx`, `retro-os.css`, `commandPalette.interaction.test.jsx`, `app.smoke.test.jsx`. `CommandPalette` is shared: Professional search gets the 7 projects too.

### Part 6b: Creative windows

Findings 26 (message box shorter so Send shows at 1366 x 768), 28 ("Swipe for more" and "1 of N"), 29 (two per row on phones), 30 (lighter text in dark, at least 4.5:1, the KF box, the Bugsweeper level and the pressed Start button; not in `variables.css` until #593 part 4 is Live), 39, 45 (on phones, only the achievements a phone can earn), 51 (the still room picture behind the loading box; after #593 part 4 if it touches the room picture files), 56 (Wallpaper and Desk lamp kept after reload), 62 (focus returns to what opened a closed window). Files: `retro-os.css`, `desktop.css`, `PhotoDeckShuffler.jsx`, `studio-after-hours.css`, `ResumeModal.jsx` or `DesktopAppContent.jsx`, `RetroOSContext.jsx`, the loading screen, tests.

### Part 7a: KurtOrdle (after #593 part 3 is Live)

Findings 32 (a random first word, at least 30 five-letter words, a colour key with the colours), 42, 43, 57, 61. Files: `RetroExtraApps.jsx` (KurtOrdle), `src/utils/retroGames.js`, `retro-os.css`, `retro-os.behavior.test.jsx`.

### Part 7b: Bugsweeper and BugHunter (after #593 part 3 is Live)

Findings 31 (fit the window at 1366 x 768 and 1280 x 720; on phones touch instructions instead of keys, the controls in view, strafe and map buttons), 32 (the board's rows for screen readers), 52, 53, 54, 55, 58, 59. Files: `RetroExtraApps.jsx` (Bugsweeper, BugHunter), `retro-os.css`, `bugsweeper.test.js`, `bughunter.test.js`, `verify-retro-apps.mjs`.

### Part 8: more project pictures

Finding 5: 2 or 3 more Verve pictures from a local Verve with made-up test accounts (DECISIONS.md 2026-12-17: logged-out pages or fake accounts only), and 2 or 3 Better San Jose pictures from a local build of its public pages (`C:\Users\Kurtong\bettersanjosecity-ne`). Files: `public/images/projects/*`, `public/optimized/*` (`node scripts/prepare-portfolio-assets.mjs`, `npm run images`), `projectData.js` screenshot lists, `projectData.test.js:214, 241-246`. Every picture looked at before commit: made-up names only. Verve needs Docker: open it only with 2 GB free, close it when done.

## 6. Dependencies, remaining uncertainties and next step

- Order: 1a, 1b, 2a, 2b, 3, 4, 5, 6a, 6b, 7a, 7b, 8; one builder at a time, each part on a new branch from the updated `main`. Parts 2 and 7 wait for #593 part 3 Live; part 6b's colour line waits for #593 part 4 or avoids `variables.css`.
- Kurt only: bring Better San Jose back (or ask Denver); ask AI Dev PH for a certificate in his name.
- Not checkable here: a real iPhone and Safari, the real on-screen keyboard.
- Next step: builder-597 builds Part 1a.
