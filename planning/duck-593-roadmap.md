# A better desk duck and Ask the Duck prank (card #593)

Status: **Draft: approaches done, build size asked (Q6).** No plan yet. Planner: planner-593b (brief `C:\Users\Kurtong\.claude-pmpc\briefs\planner-593b.md`).

Kurt's words (Jan 1 2027): "also can you make the duck better and the prank, make it more accurate and better prank"

## How it works today, and why

- **The prank** (`src/components/common/AskOverlay.jsx`, `src/styles/ask.css`, test `tests/askOverlay.interaction.test.jsx`). Built Dec 2 2026 (Phase 3 of `planning/portfolio-improvement-roadmap.md`), replacing the Oct 2026 "Ask anything" prank. Opens from the desk duck, Alt+K, Start menu and the command palette, on the Creative side only (DECISIONS.md: personal extras are Creative only). The visitor types a question; the duck "thinks", makes one lookup to ipwho.is (2.5 s timeout), fills a Win98 "Visitor Properties" sheet (System, Network, Location, Came from), says none of it needed permission and how to limit it, then admits it is a rubber debugging duck and offers "Search it yourself" (Google, only on click). Whole run within 15 s; Skip and reduced motion show it all at once; unlocks "Rubber-ducked". The one lookup is the only third-party request besides Vercel Analytics (DECISIONS.md, Locked, 2026-12-02).
- **The desk duck** (`src/components/desktop/RubberDuck.jsx`, 24 lines): six plain shapes (body ball, tail cone, head ball, flattened beak ball, two eye balls), merged into one static mesh (MergeStatic) for speed, sitting on top of the monitor at its right (the code comment's "front-left of the desk" is stale; moved Oct 21 2026). In the warm room light it reads olive, not yellow, and the beak is a flat brown blob (picture: `C:\Users\Kurtong\.claude-pmpc\jobs\a2a26621\tmp\shots\today-desk-duck.png`; whole room: `desk-full.png` in the same folder). A click leans closer, then opens the prank (DECISIONS.md, Locked, Dec 25). The dialog's duck is a 16x16 pixel SVG.
- Picture of today's prank, with a made-up IP (203.0.113.42, "Example Telecom", Quezon City): `C:\Users\Kurtong\.claude-pmpc\jobs\a2a26621\tmp\shots\today-prank.png`.

## What today's lines get wrong (checked in the code, Jan 1 2027)

- "your connection feels like 4g at about 10 Mbps": Chrome reports 4g and caps the speed at 10 Mbps, so fast Wi-Fi reads as a slow phone line.
- "you are on Windows" / macOS: the browser's text is frozen, so Windows 10 and 11 look the same; Brave shows as Chrome; in-app browsers (Messenger, Facebook, Instagram, LinkedIn) are not named.
- "roughly at 14.68, 121.04": the IP lookup's city centre, shown as if it were the visitor's spot.
- "no referrer, so you came here directly": also shown for links from apps and email, which send no referrer.
- Memory: the browser rounds and caps it.

## Settled

- Facts: the prank code, entry points and limits above.
- Constraint (brief): nothing new is read without the visitor's own click or the browser's permission prompt; nothing stored or sent anywhere new without Kurt's yes.
- Constraint: the site blocks location, camera and microphone on purpose (`vercel.json` Permissions-Policy, pinned by `tests/hosting.test.js`). Turning location on is a hosting change that needs Kurt's yes.
- Constraint: design options are made in Claude Design, in rounds, with impeccable, with pictures; no gradients; no new library without Kurt's yes.
- Card #592 (Professional side) is merged (PR #33); no shared files expected.
- **Locked (Q1, Kurt Jan 1 2027, "A B"):** fix the wrong lines and add sharper true facts with no pop-up, AND exact location through the browser's own permission prompt. His pick is his yes to changing `geolocation=()` in `vercel.json` (and `tests/hosting.test.js`) so this site may ask; the merge question names it.
- **Locked (Q2, Kurt Jan 1 2027, "A"):** the fake assistant act. The duck replies like a real AI ("Sure! To answer that, I just need to check a few things…"), comments on each fact as it reads the visitor, then asks whether they want to be found exactly, then the reveal (rubber duck). The privacy lesson shrinks to one line at the end.
- **Locked (Q3, Kurt Jan 1 2027, "A"):** both ducks as one character. The desk duck gets a real rubber-duck shape (raised tail, wing bumps, a proper beak, a yellow that stays yellow in the warm light) and a small wobble when clicked, none with reduced motion. The prank window's duck gets bigger and changes face through the act (helpful, nosy, caught). Look options go to Kurt through the inbox.
- **Locked (Q4 round 2, Kurt Jan 1 2027, "C"):** the debug duck: the bright rubber duck (#ffd84a body, #f08a24 beak, round-2 recipe below) in small round glasses; in the prank window a 24x24 pixel duck in the Kurt-OS icon style (black `--pix-k` outline, `--pix-*` colours) with helpful, nosy and caught faces, the glasses slipping down one pixel row when caught. Canvas board: R2C.
- **Not decided:** the Impeccable skill update (v4.13.22). Do not update it; the inbox asks Kurt separately.
- **Locked (Q5, Kurt Jan 1 2027, inbox Q543 = "C"):** once the visitor allows location, the duck names the nearest town for the Philippines only, from a town list shipped with the site (GeoNames, credit line in Credits) and loaded only after the visitor allows; everyone else gets how far the browser's spot is from the internet-address guess and how exact the browser's spot is. Nothing is sent to a map service. Measure the list's real size before the plan.

## Questions (one at a time, through the inbox)

- Q1 What "more accurate" means: answered A+B (see Settled).
- Q2 What "better prank" means: answered A (see Settled).
- Q3 Which duck: answered A (see Settled).
- Q4 The duck's look, round 1 (asked Jan 1): Claude Design canvas https://claude.ai/artifact/NnnRWqcL9VEyzJwCeCXaU1 (slug b0745fcc-e861-40a3-b2d4-16bfc2009702), overview picture `C:\Users\Kurtong\.claude-pmpc\jobs\a2a26621\tmp\shots\duck-looks-round1.png`. A classic bath duck, B sticker (outline, toon material), C 1990s low-poly, D debug duck (A + round glasses that slip when caught), E assistant duck (big eyes, brow, tip balloon). Recommended D. Generator for the boards: `C:\Users\Kurtong\.claude-pmpc\jobs\a2a26621\tmp\gen.py`. Impeccable ran as a refinement of the incumbent look (no PRODUCT.md; init not run).
- Q4 round 1 answer (Kurt, Jan 1): none picked; "make the duck match the look of portfolio".
- Q4 round 2 (asked Jan 1): same canvas, row "Round 2". Overview `C:\Users\Kurtong\.claude-pmpc\jobs\a2a26621\tmp\shots\duck-looks-round2.png`. Each desk duck was rendered in the real room (throwaway trial in this worktree, since removed); each prank duck uses the Kurt-OS pixel icon rules (16x16 grid or 24x24, black `--pix-k` outline, `--pix-*` colours). A icon duck (`--pix-y` #f2c94c body, `--pix-o` #b4702a beak, 16px), B bright rubber (#ffd84a, beak #f08a24, 24px), C debug duck (B + round glasses, 24px with glasses that slip when caught), D ivory desk toy (#f0e2c2, oxblood beak #8a3434, 16px in `--retro-icon-ink` ivory). Recommended C. Generator: `...\tmp\gen2.py`.

## Trial duck recipe (round 2 renders; for the builder)

Facing +z inside today's group (position [1.7, 4.07, -1.3], rotation y 0.35), wrapped in `<group scale={1.15}>`, all `meshStandardMaterial` with `emissive` = the body colour at `emissiveIntensity` 0.22 to 0.3 (without it the warm light turns the yellow olive):
- body sphere r 0.2 (32x20) at [0, 0.13, -0.02] scale [1, 0.62, 1.3]; chest sphere r 0.14 at [0, 0.16, 0.1] scale [1, 0.9, 1]
- tail cone (0.1, 0.22, 20) at [0, 0.24, -0.29] rotation x -0.6
- wings: sphere r 0.09 at [±0.17, 0.17, -0.05], rotation [0.2, 0, ±0.12], scale [0.3, 0.6, 1.5]
- head sphere r 0.125 at [0, 0.37, 0.07]
- beak: sphere r 0.07 at [0, 0.35, 0.2] scale [1.25, 0.32, 1.1]; lower beak r 0.055 at [0, 0.325, 0.19] scale [1.1, 0.28, 0.9], darker
- eyes: sphere r 0.02 at [±0.06, 0.4, 0.17] in `colors.noteInk`; glint r 0.007 at [±0.055, 0.41, 0.188], white
- glasses (C): torus (0.034, 0.005) at [±0.06, 0.4, 0.18] rotation y ±0.5; bridge cylinder r 0.004 length 0.06 at [0, 0.405, 0.2] rotation z 90°
- roughness: body 0.28 (rubber) to 0.45 (ivory), beak 0.35
- Q5 Approaches (asked Jan 1): how to name the place once the visitor allows location: answered C (see Settled).
- Q6 Build size (asked Jan 1, planner-593b): A minimal (everything picked, simplest form, fixes plus three new facts: graphics card, screen, battery; rough 4 to 6 hours), B balanced (A plus the other sharp facts: in-app browsers, Android model, VPN hint, time here and hesitation; fake-browser tests, a network check that nothing new is sent, click-through and screen check; rough 1 to 1.5 days), C hardened (B plus real-browser runs in Chrome, Firefox and Safari engines, every location failure, a size limit on the town list, a frame check on the desk duck; rough 2 to 3 days). Recommended B.

## Still unclear

- Whether the prank should use what the visitor did on the site (time here, apps opened, typing hesitation): in-page only, nothing sent.

## Excluded

- Nothing stored or sent about visitors beyond the one lookup (Locked, DECISIONS.md).
- The Professional side gets no prank (Locked).

## Handoff for a fresh planner (written Jan 1 2027, planner-593 context full)

- Card #593, column planning, blocked on Q5. Worktree `C:\xampp\htdocs\portfolio\.claude\worktrees\duck-593`, branch `feature/duck-593` (pushed; only this file). Canvas https://claude.ai/artifact/NnnRWqcL9VEyzJwCeCXaU1.
- Settled: Q1 to Q4 above (all Locked). Kurt's words for the Handoff block: "also can you make the duck better and the prank, make it more accurate and better prank"; Q4 round 1: "make the duck match the look of portfolio".
- Q5 as sent to Kurt: once the visitor allows location, how does the duck say where they are? A) a built-in list of towns and cities (GeoNames, free with a credit line in Credits; loaded only after the visitor allows, rough size 300 to 400 KB for the world) B) no town name: how far the browser's spot is from the IP guess and how exact it is C) A for the Philippines only (rough 50 to 150 KB), B elsewhere. Recommended C. Sizes are rough, not measured: measure before the plan.
- Proposed parts (small parts, one PR and go-live question each), to confirm in the plan: 1) the facts: fix the wrong lines (connection 4g/10 Mbps, Windows 10 vs 11 via `userAgentData.getHighEntropyValues`, Brave, in-app browsers, IP city centre wording, referrer wording, memory as "at least"), add true ones with no pop-up (graphics card via WebGL, Android model, battery, screen size, VPN hint from IP timezone vs clock, time spent and hesitation before asking), and the location step behind the visitor's click with `geolocation=(self)` in vercel.json and tests/hosting.test.js; 2) the act: fake assistant script, one comment per fact, the "find you exactly?" offer, the reveal, one-line privacy lesson, the 24px pixel duck with three faces, still about 15 s plus the opt-in step, Skip and reduced motion kept; 3) the desk duck: round-2 recipe, glasses, a small wobble on click, none with reduced motion, demand rendering kept (MergeStatic stays inside an animated group).
- Next steps: get Q5, ask build size, write the plan sections (feature-planner), attack the plan with both Opus attackers (it reads visitor data), show For your approval, then start builder-593 per the brief `C:\Users\Kurtong\.claude-pmpc\briefs\planner-593.md`.
- Pictures live in `C:\Users\Kurtong\.claude-pmpc\jobs\a2a26621\tmp\shots\` (job folder; copy any the plan needs before this job is deleted).
