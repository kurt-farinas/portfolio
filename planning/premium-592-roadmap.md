# Card #592: premium craft on the Professional side

## For your approval

- **What changes:** only how the Professional side is set. The headline is almost twice as big (58px laptop, 40px phone) with tighter letters. Section titles are twice as big (40px, 30px on phone). There is more space between sections (112px, 72px on phone). The intro text is 19px. The small capital labels read as normal words ("Current role"). The side menu loses its outlines, and Résumé is the one filled button. You saw this in the round 2 pictures.
- **What stays:** the same layout, fonts, colours, words, pictures, links, dark/light choice and the Creative side (the desk), exactly as they are. There is no new library or font.
- **How it is built:** in 3 small parts, each with its own before/after pictures and its own go-live question: (1) type and spacing on every section, (2) labels and the project and career rows, (3) the project, résumé and contact windows.
- **Size:** Balanced, your pick: the 3 parts, plus a new check that fails if the sizes or spacing drift. Rough time: about 1 day in total.
- **Risk:** low. It is style only, so it can be undone by reverting each part. Nothing touches data. No live change happens without your yes on each part.
- **Done when:** the Professional pages match the round 2 pictures at phone (390px) and laptop (1440px) in both themes, the Creative side looks exactly the same as before, and all checks pass.

## Handoff

- Hub: planner-592b (the first planner, planner-592, is stopped); your end-of-turn report reaches it
- Builder: Claude Opus 5.6 medium, because the work is CSS scoped to one mode inside a large shared stylesheet set, and the Creative side must not move
- Card: #592
- Kurt's words: "https://carylatienza.com/ why does this looks so premium", "does that portfolio premium look cant it be applied to my portfolio and verve?", "i meant like the looks of it. not directly apply to my portfolio and verve. like applly it on how it made to look premium", then A to the craft pass: "yes, as shown. Plan it for the whole Professional side: same layout, fonts, colours and words."
- Report: end your turn after each phase with a phase report (template in ~/.claude/planner-builder.md), max 400 characters
- Ask the hub on hard calls; never ask the user yourself: a decision only he can make goes to the hub too, as the question in your report
- Worktree: C:\xampp\htdocs\portfolio\.claude\worktrees\premium-592, branch feature/premium-592 (docs only so far). Each part: its own branch from updated origin/main in the same worktree.
- Reference pictures: C:\Users\Kurtong\.claude-pmpc\briefs\mockups-592\craft (compare-*.png is the target; craft.css is the throwaway CSS that made them, injected with `!important`; do not copy it as is)

## 1. Status, goal, success

Status: Done for the portfolio: all three parts live on Jan 1 (PR #33, #34, #35). Verve comes later on the same card. Goal: the Professional side feels premium through craft alone: stronger type contrast, more space, restraint (one filled action, fewer outlines, no shouting labels). Success: computed sizes match the numbers below at 1440 and 390 in both themes; Creative pages pixel-identical to main; every existing check passes.

## 2. Scope

Included: everything rendered under `:root[data-mode='classic']` (the Professional side): home sections (hero, about, projects, career, stack, recognition), the nav/side menu, footer, and in part 3 the classic-mode project, résumé and contact dialogs.

Excluded: the Creative side (Kurt-OS, room, games, boot splash), Verve (later on this card), any word, colour, font, picture, route, metadata or data change, new libraries or fonts, motion.

## 3. Decisions

- **Locked:** craft only, no new design; round 1 looks A to E dropped (Kurt, Jan 1). Whole Professional side, as shown in round 2 (Kurt, Q2 = A). Not a yes to ship: each part gets its own go-live question.
- **Locked (project rule):** the two sides never swap looks (AGENTS.md); no gradients (Kurt); the 16px body, 44px targets and 3px focus outlines stay.
- **Locked:** build size Balanced (Kurt, Q3 = B): 3 parts, each with its own go-live question, and the new `scripts/verify-pro-craft.mjs`. Left out under this size: checks at 768px and 1100px, and a Creative picture comparison at every width (the Creative check runs at 1440 and 390 only).
- **Delegated:** the way to build it. There is one sensible way: CSS custom properties and rules in `src/styles/classic.css`, the file already scoped to `:root[data-mode='classic']`. Other ways were ruled out: per-component styles spread the change over many files, and a new theme system is far larger than a style pass.
- **Delegated:** sentence-case labels are made in the two Professional section components with a small display helper. The data in `projectData.js` stays uppercase, so the Creative side and `tests/projectData.test.js` are untouched. If a component turns out to be shared with the Creative side, stop and ask the hub. **Delegated (hub, Jan 1):** `TimelineSection` is shared with the Creative Experience app, so it applies the helper only when `useDesktopWorkspace().classicMode` is true; `ProjectsSection` renders only on the Professional side.
- **Assumption:** the contour drawing at the right edge of the Professional page stays. It counts as the personal touch the reference has one of.

**Standards applied:** `standards/web-portfolio.md` rules 3 to 6 (names, focus, 44px targets, reduced motion); type contrast, spacing and one-accent measurements taken from the reference on Jan 1 (headline 75px over 18px body, section padding 144px, one ink, one muted, one accent); WCAG 2.2 SC 1.4.3 contrast (the muted text keeps its current colours); SC 1.4.10 reflow (no horizontal scroll at 320px).

**What a professional would add (not built without Kurt's pick):** (1) a real type scale as tokens shared with Verve later; (2) a tabular-figure setting for dates in the career list; (3) a short scroll entrance for section titles, off under reduced motion.

## 4. Implementation plan

Target values (laptop / phone, phone from `max-width: 760px`):

- Hero headline `.studio-hero-name`: 58px / 40px, weight 600, line-height 1.04, letter-spacing -0.045em, max-width 21ch.
- Section titles (`.studio-section h2`, `.studio-stack-heading h2`): 40px / 30px, weight 600, line-height 1.08, letter-spacing -0.04em.
- Section top padding `.studio-section`: 112px / 72px; `.studio-about` (it follows the hero): 48px / 36px.
- Intro `.studio-about-copy p`: 19px / 17px, line-height 1.6, max-width 34em.
- Project titles `.studio-project-title`: 22px / 20px; row gap `.studio-project-list`: 56px / 40px.
- Career titles `.studio-timeline-copy h3`: 21px; item padding 28px top and bottom.
- Labels (`.studio-proof`, `.studio-project-preview-label`, `.studio-timeline-meta p`): body font, 14px, no letter spacing, sentence case ("Current role", "Public page", "Sep 16, 2026 – present"); OJT, PMPC, DTR, DepEd and UI/UX keep their capitals.
- Side menu `.studio-navbar` and `.studio-back-to-os`: no outline on laptop; the phone top bar keeps its bottom line. The hero Résumé action is filled with `var(--ink)` on `var(--paper)`, fully round, 44px tall.

Check the target through what a visitor sees: a new `scripts/verify-pro-craft.mjs` (Playwright, production preview) reads computed styles on `/professional` at 1440x900 and 390x844 in both themes, checks there is no horizontal overflow at 320px, and compares Creative screenshots (`/` Kurt-OS at 1440 and 390) against main.

## 5. Roadmap

### Phase 1: type and spacing (one builder, about 3 files)

- [x] Test first: `scripts/verify-pro-craft.mjs` with expectations: hero 58px at 1440 and 40px at 390; `#projects h2` 40px and 30px; `#projects` padding-top 112px and 72px; `.studio-about-copy p` 19px and 17px; no horizontal overflow at 320px. Run it on main and show it fail.
- [x] Files: `src/styles/classic.css` (add tokens `--pro-hero`, `--pro-title`, `--pro-section-gap`, `--pro-lead` under `:root[data-mode='classic']` with the phone values in one `@media (max-width: 760px)` block, then the rules above, with no `!important` unless a rule is shown to need it). Read the matching rules in `src/styles/studio-home.css` and `studio-shared.css` first.
- [x] Side menu outlines and the filled Résumé action.
- [x] Check: `node scripts/verify-pro-craft.mjs` passes; `npm test -- --run`, `npm run build`, `npm run theme:check`, `git diff --check`, `node scripts/verify-portfolio-ui.mjs`, `node scripts/verify-retro-apps.mjs`, `node scripts/verify-fewer-words.mjs` on the production preview (full runs through heavy.ps1).
- [x] Before/after pictures at 390 (top, projects, career) and 1440 (top), both themes; attack (style change over 50 lines: both Opus attackers), screen check, click-through per `~/.claude/qa-pass.md`. Go-live question.

### Phase 2: labels and rows (one builder, about 4 files)

- [x] Test first: `verify-pro-craft.mjs` expects `#ticket-pmpc-pis` to show "Public page" and the first career badge "Current role" on `/professional`, and the Creative Projects app to still show "PUBLIC PAGE".
- [x] Files: `src/components/sections/TimelineSection.jsx:17` and `ProjectsSection.jsx:31` render the label through `sentenceCase(text)` (keeps OJT, PMPC, DTR, DepEd, UI/UX); the helper goes in `src/utils/` with a unit test (`sentenceCase('98/100 OJT RATING')` is '98/100 OJT rating'; `sentenceCase('SEP 16, 2026 – PRESENT')` is 'Sep 16, 2026 – present'). Confirm with grep that both components render only on the Professional side.
- [x] `classic.css`: label font, size and spacing; project and career title sizes and gaps. Update `verify-portfolio-ui.mjs:246-248` only if they read the Professional page (spec change), never the Creative one. (They read the Creative page, so they stay as they were.)
- [x] Added while building (**Delegated**, builder): the separate Professional Projects page (`ProjectsPage.jsx`) shows the same label under its pictures, so it reads "Public page" too; the Creative Projects app keeps "PUBLIC PAGE". Row titles use letter-spacing -0.02em, as in the approved pictures.
- [x] Same checks, pictures, attack, click-through; go-live question.

### Phase 3: windows (one builder, about 3 files)

- [x] The classic-mode project case study, résumé and contact dialogs get the same title scale and spacing (title 30px, section gaps 24px), focus containment unchanged.
- [x] Extend `verify-pro-craft.mjs` to open each dialog at 390 and 1440 and check the title size and that focus returns on close.
- [x] Same checks, pictures, attack, click-through; go-live question. Update `DESIGN.md` and `docs/desktop-guide.md` with the Professional type scale.

**Watch out for:** long project titles at 40px on a 320px phone (overflow); the dark theme's muted text at 19px (contrast); `.studio-section h2` also matching a heading inside a dialog; the Creative side reusing a `studio-*` class under classic mode; the résumé button losing its 44px height when its padding changes.

## 6. Dependencies and next step

Phases run in order (they share `classic.css`). Nothing runs in parallel. Plan approved (Q522 = A). Phase 1 live (PR #33, ae7eb80, Jan 1). Phase 2: builder-592b on `feature/premium-592-labels`.
