# A better desk duck and Ask the Duck prank (card #593)

Status: **Ready for implementation after Kurt's yes.** Build size balanced (Q6, Locked). Plan attacked by both Opus attackers on Jan 1 (both failed it); their findings are fixed below (Decisions, last line). Approval pictures: https://claude.ai/artifact/AFspKu3rFPQYbBJtunwdVn (`C:\Users\Kurtong\.claude-pmpc\briefs\duck-593-shots\mock-*.png`).

## For your approval

1. Four small updates, each goes live on its own after your yes: truer facts, the fake-assistant act, "find you exactly?", and the new desk duck.
2. Fixed lines: fast Wi-Fi no longer reads "4g, 10 Mbps", Windows 11 is told from 10, an iPad no longer shows as a Mac, Brave, Edge on phones, DuckDuckGo and the Messenger, Facebook and Instagram browsers are named, the internet-address spot is called a guess, and "came directly" now says it may have been a link in an app or email.
3. New lines, no pop-up: graphics card, real screen size, battery, Android phone model, a VPN hint, how long they have been on the site, and how long they waited and how many letters they deleted before asking. A line a browser is known to fake (Firefox's graphics name, Safari's processor count) is left out, not shown wrong.
4. The act: the duck answers like an AI ("Sure! ... I just need to check a few things about you…"), adds a nosy remark to every fact, offers to find them exactly, then admits it is a rubber duck. The privacy lesson is one line. The window duck is the 24-pixel glasses duck with helpful, nosy and caught faces.
5. Location: only after they click "Find me" and say yes to the browser's own prompt. In the Philippines it names the nearest place of 1,000+ people (town, city or big district), and which one when many share the name; elsewhere it says how far they are from the internet-address guess. The site saves and sends nothing (the browser may ask its maker's location service, as on any map site). This needs two changes: the site's settings allow it to ask for location, and Credits gains one plain line for GeoNames, the place list. The run now waits at the offer instead of ending by itself.
6. The desk duck: bright yellow, round glasses, raised tail, wings, a proper beak, and a small wobble when clicked (none with reduced motion); the still room picture and the phone's flat desk drawing get the same duck. Phones still never load the 3D room.
7. Size: balanced. Rough time: 1 to 1.5 days of builder time for all four parts.
8. Risks: Safari and Firefox share less, so their visitors see fewer lines; the location prompt can feel pushy, so it only comes after a click.
9. Live data: none. Undo: yes, each part can be reverted.
10. Done when each part passes its tests, both attackers, a screen check and a click-through on phone and desktop, and you said yes to its merge.

Pictures of the new act (made-up visitor): https://claude.ai/artifact/AFspKu3rFPQYbBJtunwdVn

## Handoff

- Hub: the planner session that started you (planner-593b); your end-of-turn report reaches it
- Builder: Claude Opus 5.6 medium, because every part reads visitor data (and part 3 location) and needs its tests run between steps, which Gemini cannot do
- Card: #593
- Kurt's words: "also can you make the duck better and the prank, make it more accurate and better prank" (Jan 1 2027); on the look: "make the duck match the look of portfolio" (the attackers get these)
- Report: end your turn after each part with a phase report (template in ~/.claude/planner-builder.md), max 400 characters
- Ask the hub on hard calls; never ask the user yourself: a decision only they can make goes to the hub too, as the question in your report
- Build one part per builder, in order 1, 2, 3, 4. Part 1 is on `feature/duck-593` (this plan's branch). Each later part starts on a new branch from the updated `origin/main` in the same worktree: `feature/duck-593-act`, `feature/duck-593-locate`, `feature/duck-593-desk`.
- Worktree `C:\xampp\htdocs\portfolio\.claude\worktrees\duck-593`. Never use EnterWorktree or any tool that switches your session into another folder; use absolute paths (`git -C <path>`, `cd <path> && ...` inside one command).
- Every full test suite or whole browser run goes through `powershell -NoProfile -File C:\Users\Kurtong\.claude-pmpc\bin\heavy.ps1 "#593 <what>" <command>`, with `run_in_background`. Narrow runs (`npx vitest run tests/<file>`) run directly.
- After each step: commit, push, and add two lines to `planning/duck-593-progress.md` (what is done, what is next).
- Each part ends with **Attack and test** (global CLAUDE.md): both Opus attackers (visitor data, high-stakes), a screen check (fresh `sonnet` agent, effort `high`) from phone and desktop pictures, and the click-through in `~/.claude/qa-pass.md` (no guide for this app: Claude in Chrome or playwright-cli on the production preview, 390 x 844 and 1440 x 900, old and new pictures on one private artifact page). Then open the PR and report.

## 1. Status, goal and success criteria

- Goal: the prank feels uncannily accurate and never says anything false, the duck act is funnier, and both ducks look like one character that fits the portfolio.
- Success: every line the prank shows is true for the browser it runs in, or it is left out (unit tests per line with real browser strings); the run reaches the offer within 11 s and ends within 4.5 s of the answer (before part 3: within 15 s); location is read only after the visitor's click and the browser's yes; no request goes anywhere new (test); both ducks match the picked look R2C (screen check and Kurt's pictures).

## 2. Scope

Included: the four parts below, docs (`docs/desktop-guide.md` Ask the Duck, `DESIGN.md` line 126), one new `DECISIONS.md` entry (part 3), the `AGENTS.md` Hosting line (part 3).

Excluded:
- Nothing stored or sent about visitors beyond the one lookup (DECISIONS.md, Locked); no map service; no coordinates shown on screen.
- The Professional side gets no prank (Locked).
- Hardened extras (Q6): real-browser runs in Chrome, Firefox and Safari engines, a size limit test on the place list, a frame-time check on the wobble beyond the room speed check.
- Remarks that use what the visitor did on the site (apps opened, games played): not asked; listed under "What a professional would add".
- The Impeccable skill update: not decided; not part of this card.

## 3. Decisions and rationale

- **Locked (Q1, Kurt Jan 1, "A B"):** fix the wrong lines and add sharper true facts with no pop-up, and exact location through the browser's own prompt. His pick is his yes to changing `geolocation=()` in `vercel.json` (and `tests/hosting.test.js`); the merge question names it.
- **Locked (Q2, Kurt Jan 1, "A"):** the fake-assistant act: AI-style reply, a comment on each fact, the "find you exactly?" offer, the rubber-duck reveal, a one-line privacy lesson.
- **Locked (Q3, Kurt Jan 1, "A"):** both ducks as one character; the desk duck wobbles on click (none with reduced motion); the window duck is bigger and changes face.
- **Locked (Q4 round 2, Kurt Jan 1, "C"):** the debug duck. Canvas https://claude.ai/artifact/NnnRWqcL9VEyzJwCeCXaU1, board R2C; pictures `C:\Users\Kurtong\.claude-pmpc\briefs\duck-593-shots\duck-R2C.png`, `room-glasses.png`, `duck3d-glasses.png`.
- **Locked (Q5, Kurt Jan 1, inbox Q543 "C"):** place names for the Philippines only, from a list shipped with the site (GeoNames), loaded only after the visitor allows; elsewhere the distance from the internet-address guess and how exact the fix is.
- **Locked (Q6, Kurt Jan 1, "B"):** balanced build size.
- **Delegated (planner):** four parts, not three: the act and the location step are separate PRs so each stays near 10 files. Order 1 facts, 2 act, 3 location, 4 desk duck (part 3 slots into part 2's script; part 4 is independent but shares the docs).
- **Delegated (planner):** facts move out of `AskOverlay.jsx` into `src/utils/visitorFacts.js` (pure functions, like the other `src/utils` modules) so each line gets a unit test with real browser strings.
- **Delegated (planner):** the place list is GeoNames "cities1000" (places of 1,000+ people), Philippine rows only. Measured Jan 1: 4,563 places, 121.5 KB as `[name, lat, lon]` with 3 decimals, 43.2 KB gzip, 36.0 KB brotli. It holds towns, cities and big districts (Quiapo, Taguig, Marikina City), so "nearest place", not strictly "town". Source: download.geonames.org refused connections from this PC on Jan 1 (ports 80 and 443), so use its GitHub copy `https://raw.githubusercontent.com/lutangar/cities.json/master/cities.json` (GeoNames cities1000, CC BY 4.0, 17.3 MB); the official `cities1000.zip` is the same data if it answers.
- **Delegated (planner):** a place is named only when the fix is inside the Philippines box (lat 4.2 to 21.3, lon 116.0 to 127.0), the fix is accurate to 5 km or better, and the nearest place is at most 25 km away; within 5 km it says "near", farther it says how far. 1,285 of the 4,563 places share a name with another (San Miguel 21 times, San Isidro 18); for those the duck adds the nearest place whose name is unique ("the one 3.4 km from Cabiao"). The list starts loading on the Find me click, for every visitor, so the request (a same-site file with no coordinates) tells the host only that someone clicked, never where they are.
- **Delegated (planner):** the desk duck cannot wobble inside `MergeStatic` today: it freezes every matrix under it (`matrixWorldAutoUpdate = false`, `MergeStatic.jsx:66-70`), and the guide says "Never wrap animated meshes". Part 4 adds a `freeze` prop (default `true`) and the duck uses `freeze={false}`, rotating its clickable owner group, so it stays about 6 draw calls instead of about 14 unmerged. (The old handoff's "MergeStatic stays inside an animated group" would not move.)
- **Delegated (planner, from the attack):** the offer always waits for a click, also with reduced motion and after Skip; Skip only speeds up the lines and is hidden while the offer shows. So part 3 drops "within 15 s" for the whole run: ask to offer under 11 s, answer to done under 4.5 s.
- **Delegated (planner, from the attack):** the Credits credit is plain text ("Place names from GeoNames, CC BY 4.0."), no link, in the same paragraph, so `fewerWords.test.jsx:150` (no links) stays. It widens the rule "Credits only says what Kurt-OS is built with" (`AGENTS.md:35`, DECISIONS.md 2026-12-27): the merge question names it.
- **Assumption:** remarks are one short aside on the same line as each fact ("> your processor runs 12 threads at once — plenty for one question."), not extra lines, so the run stays within 15 s. Exact words in part 2.
- **Assumption:** focus does not jump to "Find me" when the offer appears (the log announces it), so a visitor pressing Enter cannot start the browser prompt by accident.
- **Assumption:** the sheet's "Came from" group becomes "This visit" (referrer, time here, hesitation).
- **Assumption:** the desk duck's lower beak uses the beak colour without the glow, so it reads darker without a new colour token.
- **Plan attack (Jan 1, attack-opus-5-6 and attack-opus-5-5, both fail), fixed in this plan:** screen size is read in CSS pixels, so it is multiplied by the pixel ratio; Firefox's graphics name is a stand-in (", or similar", "Mozilla"), so it is left out, as are software renderers; Safari reports 4 or 8 processors and Brave randomizes it, so that line is left out there and elsewhere says "your browser says"; a full battery while charging is also what a desktop PC reports, so it is left out; memory is rounded, so "your browser rounds your memory to"; "denied" can come from the system, so "your browser said no"; a place far from the fix is given with its distance; the browser may use its maker's location service (approval text); the offer waits, so the 15 s rule and the existing tests change; reduced motion and Skip no longer answer the offer; Credits stays link-free; the list loads on the click, not only for Philippine fixes; browser names for Edge on phones, Mi Browser, DuckDuckGo and Android Messenger and Facebook; "your device calls itself"; hosting companies are named as such; the IP place is "IP lookups place that address"; remarks that could be false were changed; the lesson no longer overclaims; the room picture and the phone drawing get the new duck; the duck box is 72px inside its padding; the recipe names which parts glow; the fake tests (screen input, Safari-like) were rewritten with exact values.
- **Delegated (builder, part 1, Jan 2, from the attack on the code; these replace the exact texts in Part 1):** no speed under 10 Mbps (Chromium gives a made-up 1.5 or 2.7 until it has measured); Macs, iPhones and iPads say "your browser draws your screen at ..." (they scale to the panel); Brave also loses memory, graphics, battery and screen; no screen line while the page is zoomed, "about" when the browser rounded the size; only real deletes count (not input methods or autocorrect); an app or Chromium browser nobody can name is not called Chrome; touch "Linux" (an Android desktop-site request) is left out.

### Standards applied

- `standards/web-portfolio.md` rule 11 (collect only what is needed, only after the visitor's action, show it to them, store nothing; RA 10173 Sec. 11, GDPR Art. 5(1)(c)) and rule 10 (restrictive Permissions-Policy; OWASP Secure Headers): `geolocation=(self)` opens location to this site only.
- W3C Geolocation API (https://www.w3.org/TR/geolocation/): the browser asks, secure context only, `geolocation` is a policy-controlled feature; ask in response to a click, never on load (Lighthouse "Requests the geolocation permission on page load" audit).
- User-Agent Client Hints (https://wicg.github.io/ua-client-hints/) and Microsoft "Detect Windows 11 using User-Agent Client Hints" (https://learn.microsoft.com/microsoft-edge/web-platform/how-to-detect-win11): `platformVersion` major 13 or more is Windows 11, 1 to 12 is Windows 10.
- MDN Network Information (`downlink` capped at 10 Mbps in Chromium) and Device Memory (rounded to a power of two and capped, https://www.w3.org/TR/device-memory/): the lines say "at least" and "rounds". WebKit `NavigatorBase.cpp` (hardwareConcurrency 4 or 8) and Firefox `SanitizeRenderer.cpp` (stand-in graphics names): those lines are left out there. CSSOM View (https://www.w3.org/TR/cssom-view-1/): `screen.width` is in CSS pixels.
- WAI-ARIA APG modal dialog pattern and WCAG 2.2: 4.1.3 Status Messages (the `role="log"` live region), 2.3.3 Animation from Interactions (reduced motion stops the wobble), 2.5.8 Target Size (the house 44px rule for Find me and No thanks).
- CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/): credit GeoNames with a link and the licence in Credits.
- `standards/realtime-3d.md`: no new lights, measure draw calls before and after, run the room speed check before part 4 goes live.

### What a professional would add (not built without Kurt's pick)

1. After the reveal, a "hide this" link per browser to its own privacy settings help page, opened only on click.
2. Remarks that use what the visitor did here (apps opened, games won, achievements), read in the page only.
3. An accuracy list in `docs/` (which browser shows which line), re-checked when Chrome or Safari freeze more of their text.

## 4. Implementation plan

### User flow (after all four parts)

1. Visitor opens Ask the Duck (desk duck click with wobble and lean, Alt+K, Start menu, command palette), types a question. The page counts how long they waited before typing and how many letters they deleted, in memory only.
2. On Ask: helpful face, "Sure! Great question. To answer that, I just need to check a few things about you…". The one ipwho.is lookup and the browser extras (hints, battery, Brave, graphics) start together; extras are capped at 800 ms, the lookup at 2.5 s.
3. Nosy face: the Visitor Properties sheet fills group by group (System, Network, Location, This visit), each line with its remark.
4. Offer: "i can narrow that down. want me to find you exactly?" [Find me] [No thanks]. It waits for the visitor, also with reduced motion or after Skip (Skip is hidden while it shows).
5. Find me: the place list starts loading and the browser's own prompt shows. Yes: the Location group gains the place or distance lines. No, timeout or no device fix: one duck line, then on.
6. Caught face (glasses slip): the confession, the rubber-duck line, the one-line lesson, then Search it yourself (Google, only on click). The Rubber-ducked achievement unlocks as today.

### Edge cases (decided)

- Close at any time (Escape, Close, backdrop) bumps the sequence; late lookups, extras and positions add nothing.
- Reduced motion or Skip: all remaining lines at once, but the offer still waits for a click. Two flags, not one: `instant` (reduced motion or Skip: no pauses) and the offer's own wait. Skip while locating stops waiting and ignores a late fix.
- Missing APIs (Safari, Firefox, in-app browsers): the line is left out, never guessed, and no console error (jsdom tests stub `HTMLCanvasElement.prototype.getContext` as `tests/app.smoke.test.jsx:38` does).
- The graphics read makes one small WebGL context on a new canvas, reads the renderer, then calls `WEBGL_lose_context`. No Three.js, so phones still never download the 3D scene.
- The place list import fails (offline): no place line, the distance line if the lookup had a spot.

### Reuse and changes to existing code

- `src/components/common/AskOverlay.jsx`: keep the provider, Alt+K, focus (`useDialogFocus`), the sequence guard (`sequenceRef`, `cancelSequence`, `wait`, `skip`), the 2.5 s lookup, the Search button and `unlock('duck')`. Replace `detectOs`, `detectBrowser`, `describeBrowser`, `describeLookup`, `groupFor` (lines 35-95) with imports from `visitorFacts.js`; `SHEET_GROUPS` (line 19) becomes `FACT_GROUPS`.
- `tests/askOverlay.interaction.test.jsx` keeps its harness (lines 1-60) and its tests; imports and expected lines change.
- `src/components/desktop/RubberDuck.jsx` (24 lines) is replaced; `MergeStatic.jsx` gains one prop.

### Validation (every part)

`npm test -- --run`, `npm run build`, `git diff --check` (full suite through `heavy.ps1`). Visual parts (2, 3, 4) also `npm run theme:check`, `node scripts/verify-portfolio-ui.mjs` and `node scripts/verify-retro-apps.mjs` against the production preview; part 4 also `node scripts/verify-camera-zoom.mjs` (its duck press, lines 153-155) and the speed check in `docs/desktop-guide.md` "Rendering performance". Desktop and 375px, dark and light.

## 5. Phase-by-phase roadmap

### Part 1: truer, sharper facts (branch `feature/duck-593`)

Outcome: the sheet shows only true lines, with the new ones; the act is unchanged otherwise. Goes live alone.

**Files**
- Create `src/utils/visitorFacts.js`; create `tests/visitorFacts.test.js`.
- Change `src/components/common/AskOverlay.jsx`: lines 15-19 (constants), 35-95 (moved out), 110-128 (add `openedAtRef`, `firstKeyRef`, `deletedRef`), 181-230 (`runSequence`: run `readExtras` beside the lookup; `LINE_DELAY` 400), 280-283 (`onChange` counts deleted letters), 297 (`FACT_GROUPS`).
- Change `tests/askOverlay.interaction.test.jsx`: imports (line 4) and expected lines; add the tests below.
- Change `docs/desktop-guide.md` (Ask the Duck paragraph) and `DESIGN.md` line 126 (group names).

**Interfaces** (`src/utils/visitorFacts.js`)
- `FACT_GROUPS = ['System', 'Network', 'Location', 'This visit']`
- Fact: `{ id: string, group: FACT_GROUPS[number], text: string }`. Ids: `os`, `model`, `cpu`, `memory`, `gpu`, `screen`, `battery`, `browser`, `clock` (System); `ip`, `isp`, `connection`, `vpn` (Network; a hosting company folds the VPN hint into `isp`); `place` (Location); `referrer`, `time-here`, `hesitation` (This visit). Part 2 keys remarks by id; part 3 adds `exact-place`, `exact-distance`.
- `readExtras(nav = navigator, capMs = 800) -> Promise<{ hints: object, battery: object|null, brave: boolean, gpu: string }>`: `nav.userAgentData?.getHighEntropyValues(['platformVersion', 'model'])`, `nav.getBattery?.()`, `nav.brave?.isBrave?.()`, and the WebGL renderer (`gl.RENDERER` unless it is `WebKit WebGL`, then `WEBGL_debug_renderer_info`); each missing or late value falls back to `{}`, `null`, `false`, `''`.
- `describeBrowser({ nav, screen, devicePixelRatio, referrer, now, extras, visit }) -> Fact[]` (sync). `visit = { sinceLoadMs, firstKeyMs, deleted }`.
- `lookupFacts(data, browserOffsetSeconds) -> Fact[]`.
- `gpuName(renderer) -> string` ('' for stand-ins and software: contains `or similar`, equals `Mozilla`, `Apple GPU` or `WebKit WebGL`, or matches `SwiftShader`, `llvmpipe`, `Basic Render Driver`), `inAppBrowser(userAgent) -> string` ('' or Messenger (`Messenger`, `Orca-Android`), Facebook (`FBAN`, `FBAV`, `FB_IAB`), Instagram, LinkedIn (`LinkedInApp`), TikTok (`BytedanceWebview`, `musical_ly`), LINE (`Line/`), Snapchat; Messenger checked before Facebook).
- Browser names add Edge on phones (`EdgA/`, `EdgiOS/`), Mi Browser (`MiuiBrowser`), DuckDuckGo (`DuckDuckGo/`), Yandex (`YaBrowser`), checked before Chrome and Safari.
- No version is read from the user-agent text (Android's is frozen at "10; K", macOS's at 10.15.7): versions come only from hints.
- Facts appear in `FACT_GROUPS` order.

**Test first** (`tests/visitorFacts.test.js`; exact texts)
- os: Windows Chrome UA with hints `{ platformVersion: '15.0.0' }` → `you are on Windows 11`; `'10.0.0'` → `you are on Windows 10`; no hints → `you are on Windows`. Mac Safari UA with `maxTouchPoints: 5` → `you are on an iPad`; with `0` → `you are on macOS`; Chromium Mac with `'14.5.0'` → `you are on macOS 14`. Android UA (`Linux; Android 10; K`) with `{ platformVersion: '14.0.0', model: 'SM-S918B' }` → `you are on Android 14` and (model) `your device calls itself SM-S918B`; the same UA without hints → `you are on Android` and no model fact. Windows with `'0.0.0'` → `you are on Windows`.
- cpu: Chrome UA, `hardwareConcurrency: 12` → `your browser says your processor runs 12 threads at once`; Safari UA, any iPhone or iPad UA, or `brave: true` → no cpu fact. memory: `deviceMemory: 8` → `your browser rounds your memory to 8 GB`.
- gpu: `gpuName('ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU (0x00002560) Direct3D11 vs_5_0 ps_5_0, D3D11)')` = `NVIDIA GeForce RTX 3060 Laptop GPU`; `gpuName('ANGLE (Intel, Intel(R) UHD Graphics 620 (0x00005917) Direct3D11 vs_5_0 ps_5_0, D3D11)')` = `Intel(R) UHD Graphics 620`; `gpuName('ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)')` = `Apple M2`; `gpuName('Mali-G78')` = `Mali-G78`; `gpuName('Apple GPU')` = `''`; `gpuName('ANGLE (NVIDIA, NVIDIA GeForce GTX 980 Direct3D11 vs_5_0 ps_5_0), or similar')` = `''`; `gpuName('Mozilla')` = `''`; `gpuName('ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)')` = `''`. Line: `your graphics chip is NVIDIA GeForce RTX 3060 Laptop GPU`.
- screen (real pixels = CSS size × pixel ratio, rounded): `{ width: 1536, height: 864 }`, dpr `1.25` → `your screen is 1920 × 1080`; `{ width: 393, height: 852 }`, dpr `3` → `your screen is 1179 × 2556`; `{ width: 1920, height: 1080 }`, dpr `1` → `your screen is 1920 × 1080`.
- battery: `{ level: 0.43, charging: false }` → `your battery is at 43% and not charging`; `{ level: 0.43, charging: true }` → `your battery is at 43% and charging`; `{ level: 1, charging: true }` → no battery fact (a desktop PC reports the same); `null` → no battery fact.
- browser: `brave: true`, `language: 'en-PH'` → `you browse with Brave, in en-PH`; UA containing `FBAN/MessengerForiOS` → `you browse inside Messenger, in en-PH`; UA containing `Instagram 300.0` → `you browse inside Instagram, in en-PH`; Edge UA → `you browse with Edge, in en-PH`; `EdgA/120` → Edge; `EdgiOS/120` → Edge; `MiuiBrowser/17` → `you browse with Mi Browser, in en-PH`; `DuckDuckGo/5` → `you browse with DuckDuckGo, in en-PH`; `FB_IAB/Orca-Android` → `you browse inside Messenger, in en-PH`; `FB_IAB/FB4A` → `you browse inside Facebook, in en-PH`.
- clock: unchanged text `your timezone is <zone>, so it is <time> for you`.
- connection: `{ effectiveType: '4g', downlink: 10 }` → `your connection is at least 10 Mbps (browsers stop counting at 10)`; `{ downlink: 1.45, type: 'cellular' }` → `your connection is on mobile data, about 1.45 Mbps`; `{ downlink: 10, type: 'wifi', saveData: true }` → `your connection is on Wi-Fi, at least 10 Mbps (browsers stop counting at 10), with Data Saver on`; `{}` → no connection fact.
- lookup, with `{ success: true, ip: '203.0.113.7', city: 'Quezon City', region: 'Metro Manila', country: 'Philippines', connection: { isp: 'Example Fiber', type: 'isp' }, timezone: { offset: 28800 } }` and browser offset `28800` → exactly `your IP address is 203.0.113.7`, `your internet comes from Example Fiber`, `IP lookups place that address around Quezon City, Metro Manila, Philippines (a guess, not your door)`; no `roughly at` line. Browser offset `-28800` → adds (`vpn`) `your clock and your IP address are in different time zones: a VPN, or are you travelling?`. `connection: { isp: 'Example Host', type: 'hosting' }` → the isp fact reads `your traffic leaves through Example Host, a hosting company, which usually means a VPN`, with no `vpn` fact. `{ success: false }` → `[]`.
- referrer: `https://www.linkedin.com/feed/` → `you came from www.linkedin.com`; `''` with a Messenger UA → `you tapped a link inside Messenger`; `''` otherwise → `no referrer: you typed the address, used a bookmark, or tapped a link in an app or email`.
- visit: `{ sinceLoadMs: 245000, firstKeyMs: 6200, deleted: 9 }` → `you have been on this site for 4 minutes` and `you waited 6 seconds before typing, and deleted 9 letters on the way`; `{ sinceLoadMs: 35000, firstKeyMs: 400, deleted: 1 }` → `you have been on this site for 35 seconds` and `you started typing right away, and deleted 1 letter on the way`; `{ firstKeyMs: 6200, deleted: 0 }` → `you waited 6 seconds before typing`; `{ firstKeyMs: 1000, deleted: 0 }` → `you waited 1 second before typing`; `sinceLoadMs: 60000` → `for 1 minute`, `119000` → `for 1 minute` (minutes round down, seconds round to nearest, 0 s is "right away"); `firstKeyMs: null` → no hesitation fact. Deleted letters: each input event adds `max(0, previous length − new length)`, so an autocorrect swap of equal or longer length adds nothing.
- Safari-like nav (Mac Safari UA, `maxTouchPoints: 0`, `hardwareConcurrency: 8`, `language: 'en-US'`, screen `{ width: 1440, height: 900 }`, dpr 2, no `userAgentData`, `connection`, `getBattery`, `deviceMemory`, `brave`, referrer `''`, visit `{ sinceLoadMs: 35000, firstKeyMs: 6200, deleted: 0 }`) → ids exactly `['os', 'screen', 'browser', 'clock', 'referrer', 'time-here', 'hesitation']`, texts `you are on macOS`, `your screen is 2880 × 1800`, `you browse with Safari, in en-US`, the clock line, the no-referrer line, `you have been on this site for 35 seconds`, `you waited 6 seconds before typing`.
- `readExtras` with `getBattery` and `getHighEntropyValues` that never resolve → resolves at 800 ms (fake timers) with `battery: null`, `hints: {}`.

**Test first** (`tests/askOverlay.interaction.test.jsx`)
- Worst case (the lookup answers at 2,499 ms with every field and a time-zone offset unlike the browser's, every browser extra stubbed on a Chrome Android UA with hints: all 17 facts): the punchline shows before 15,000 ms of fake time (600 + 2,500 + 17 × 400 + 4 × 1,100 = 14,300). The existing test at line 117 (lookup never answers) stays.
- Nothing new is sent: after a full run, `fetch` was called once, with `https://ipwho.is/`; `navigator.sendBeacon` (stubbed) and `XMLHttpRequest.prototype.open` (spied) never called.
- Hesitation: open, wait 6,000 ms, type `helo`, delete 1 letter, type `lo`, ask → the sheet contains `you waited 6 seconds before typing, and deleted 1 letter on the way`.

**Check**: `npx vitest run tests/visitorFacts.test.js tests/askOverlay.interaction.test.jsx` passes; then the full validation above through `heavy.ps1`.

**Acceptance**: tests above green; click-through on phone (390 x 844) and desktop in Chrome: every line true for that browser; old and new pictures; both attackers and the screen check with no serious finding open.

### Part 2: the act and the window duck (branch `feature/duck-593-act`)

Outcome: the fake-assistant act with remarks and three faces. Goes live alone (no location yet: confession follows the facts).

**Files**: `src/components/common/AskOverlay.jsx` (script, `face` state, `DuckPicture` lines 314-321), `src/styles/ask.css` (`.ask-duck` gets `box-sizing: content-box; width: 72px; height: 72px` with its 4px padding and 2px border outside, so each of the 24 cells is exactly 3px; pixel duck fills from `--pix-*`; `.ask-remark`), `tests/askOverlay.interaction.test.jsx`, `docs/desktop-guide.md`, `DESIGN.md` line 126.

**Interfaces**: `face: 'helpful' | 'nosy' | 'caught'`; `DuckPicture({ face })` renders the 24 x 24 grid for that face as one `<path>` per colour (like `RetroIcon`), `data-face={face}`, `aria-label` `A rubber duck, looking helpful` / `A rubber duck, reading your details` / `A rubber duck, caught out` (the existing check at test line 82 looks for "rubber duck"). Grids: `C:\Users\Kurtong\.claude-pmpc\briefs\duck-593-shots\duck24-grids.txt` (letters map to `--pix-k`, `--pix-y`, `--pix-o`, `--pix-w`, `--pix-l`); picture `duck-R2C.png` there. `REMARKS`: object from fact id to text.

**Script** (exact)
- Opener (helpful, kind `assistant`): `Sure! Great question. To answer that, I just need to check a few things about you…`, then 900 ms.
- Facts (nosy), each `<fact text><span class="ask-remark"> — <remark></span>`. Remarks: os `noted.`; model `fancy.`; cpu `plenty for one question.`; memory `and that is only what the browser admits.`; gpu `games or spreadsheets?`; screen `so this is what you see me on.`; battery `i will be quick.`; browser `good taste.`; clock `right on time.`; ip `every site gets this one.`; isp `say hi to them for me.`; connection `i can work with that.`; vpn `i see you.`; place `close, but not close enough.`; referrer `thanks for coming.`; time-here `i noticed.`; hesitation `take your time. i was watching.`
- Reveal (caught), 1,100 ms each: `ok, confession: i'm not an AI. i'm a rubber duck.`; `developers explain their bugs to me, and the answer usually shows up while they talk. so say your question out loud. still stuck?`; lesson: `none of that needed your permission, and every site can read it. a VPN hides your IP address; privacy-focused browsers trim the rest.`
- Worst case: 900 + 2,500 + 17 × 400 + 3 × 1,100 = 13,500 ms.

**Test first**: faces go `helpful` (after ask) → `nosy` (first fact) → `caught` (confession); the cpu line reads `your processor runs 12 threads at once — plenty for one question.`; worst case done before 15,000 ms; Skip and reduced motion end on `caught` with every line shown; the lesson is exactly one line; the opener is the first spoken line.

**Check**: `npx vitest run tests/askOverlay.interaction.test.jsx`; full validation with the visual scripts.

**Acceptance**: as part 1, plus the screen check judges the 24px duck crisp at 72px in both themes.

### Part 3: find you exactly (branch `feature/duck-593-locate`)

Outcome: the offer, the browser prompt, the Philippine place name or the distance. Goes live alone.

**Files**: `vercel.json` line 42 and `tests/hosting.test.js` line 27 (`geolocation=(self)`); `AGENTS.md` Hosting line 18 ("turns off camera, microphone and payment, and lets only this site ask for location, after the duck's Find me click") and line 35 (Credits: "what Kurt-OS is built with, and the GeoNames credit for the place names"); create `scripts/make-ph-towns.mjs` and `src/data/phTowns.json`; `src/utils/visitorFacts.js`; `src/components/common/AskOverlay.jsx`; `tests/visitorFacts.test.js`; `tests/askOverlay.interaction.test.jsx`; `src/components/desktop/RetroExtraApps.jsx` line 208 (append `Place names from GeoNames, CC BY 4.0.` to the one paragraph, no link) and `tests/fewerWords.test.jsx` lines 144-151 (still one `<p>` and no links, now also contains `GeoNames`); `DECISIONS.md` (new entry); `docs/desktop-guide.md`.

**Interfaces**
- `scripts/make-ph-towns.mjs <cities.json>`: keeps `country === 'PH'`, writes `src/data/phTowns.json` as `[[name, lat, lon], ...]` with a fourth item `1` when the name is shared by another row, lat and lon rounded to 3 decimals, sorted by name. Expect 4,563 rows, 1,285 of them shared, about 125 KB.
- `PH_BOX = { south: 4.2, north: 21.3, west: 116.0, east: 127.0 }`
- `distanceKm(a, b) -> number` (haversine, radius 6371 km; `a`, `b` = `{ latitude, longitude }`)
- `nearestPlace(point, places, { unique = false } = {}) -> { name, km, shared } | null` (with `unique`, only rows without the shared flag)
- `askPosition(geo = navigator.geolocation) -> Promise<{ status: 'ok', position: { latitude, longitude, accuracy } } | { status: 'denied' | 'unavailable' }>`, options `{ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }`; no `geolocation` counts as unavailable.
- `placeFacts(position, lookup, loadPlaces = () => import('../data/phTowns.json').then(module => module.default)) -> Promise<Fact[]>`

**Texts** (exact): offer `i can narrow that down. want me to find you exactly?` with buttons `Find me` and `No thanks` (44px, inside the log; focus stays put; Skip hidden meanwhile); status `the duck is locating you…`; no thanks `suit yourself. i already know plenty.`; denied `fair. your browser said no.`; unavailable `your device would not say. lucky you.`; place within 5 km `found you: near <name>, give or take <accuracy>`, 5 to 25 km `found you: <km> from <name>, give or take <accuracy>`, a shared name adds ` (the one <km> from <unique name>)` after the name, + distance `that is <km> from where your IP address put you`; elsewhere `found you: <km> from where your IP address put you, give or take <accuracy>`; no lookup spot `found you, give or take <accuracy>`. Accuracy under 1,000 m: whole metres (`20 m`), else 1 decimal km. Distance under 1 km: metres rounded to 10 (`350 m`); under 10 km: 1 decimal (`5.6 km`); else whole (`11 km`). Remarks: exact-place `got you.`; exact-distance `your IP address was only a guess.`. Lesson when allowed: `only the exact spot needed your yes. every site can read the rest: a VPN hides your IP address; privacy-focused browsers trim the rest.` A fix less accurate than 5 km names no place.

**Test first** (hand-worked: 1° of latitude = 111.195 km)
- `distanceKm({ latitude: 10, longitude: 123 }, { latitude: 10.05, longitude: 123 })` ≈ 5.56 (±0.01); `(14, 121)` to `(14.1, 121)` ≈ 11.12.
- With places `[['Alpha', 14, 121], ['Beta', 14.1, 121]]`: point `(14.01, 121)` → `{ name: 'Alpha', km ≈ 1.11 }`; `(14.3, 121)` → Beta ≈ 22.24 km, text `found you: 22 km from Beta, give or take 20 m`; `(14.4, 121)` → Beta ≈ 33.36 km, not named.
- Shared names, places `[['San Isidro', 14, 121, 1], ['Cabiao', 14.03, 121], ['San Isidro', 16, 122, 1]]`, point `(14.001, 121)`, accuracy 20 → `found you: near San Isidro (the one 3.3 km from Cabiao), give or take 20 m` (the nearest unique-name place to the named place: 0.03 × 111.195 = 3.34 km). Accuracy 6,000 m → no place fact.
- `placeFacts({ latitude: 14.01, longitude: 121, accuracy: 20 }, { latitude: 14.2, longitude: 121 }, fixture)` → `found you: near Alpha, give or take 20 m` and `that is 21 km from where your IP address put you` (0.19 × 111.195 = 21.13 km).
- Outside the box `(48.85, 2.35)`, lookup `(48.9, 2.35)`, accuracy 35 → `found you: 5.6 km from where your IP address put you, give or take 35 m` (the loader is started by the Find me click in the flow, not by `placeFacts`: `placeFacts` takes the loaded list's promise).
- Sabah-like `(6.0, 116.1)` with the fixture → no place fact (nearest is far), distance only.
- Flow: Find me with a stubbed `getCurrentPosition` success → the loader called once on the click, the two lines appear in Location; denied (`code: 1`) → the denied line; timeout (`code: 3`) → unavailable line; No thanks → the no-thanks line, `getCurrentPosition` and the loader never called; Skip during the facts and reduced motion → the offer still shows and waits (advance 60,000 ms: no confession, `getCurrentPosition` not called); close while the prompt is open, then resolve → no new lines.
- The existing tests that run to the end (`tests/askOverlay.interaction.test.jsx` lines 104, 117, 126, 136, 146, 154) answer the offer with a helper `answerOffer('No thanks')`; their time limits count only up to the offer.
- Timing: ask to offer under 11,000 ms worst case; answer to done under 4,500 ms.
- Nothing new sent: the coordinates never appear in any `fetch` call; `fetch` called once.
- `tests/hosting.test.js`: `camera=(), microphone=(), geolocation=(self), payment=()`.

**Check**: `node scripts/make-ph-towns.mjs <downloaded cities.json>` prints 4,563; `npx vitest run tests/visitorFacts.test.js tests/askOverlay.interaction.test.jsx tests/hosting.test.js tests/fewerWords.test.jsx`; `npm run build` lists a separate `phTowns` chunk and the entry chunk within 1 KB of before; on the Vercel preview, `curl -sI <preview url> | grep -i permissions-policy` shows `geolocation=(self)`.

**Acceptance**: click-through with Chrome's location override (made-up spots: one in the Philippines, one abroad; never the real spot), allow and deny both tried; old and new pictures; attackers and screen check clear. The merge question names the `vercel.json` change.

### Part 4: the desk duck (branch `feature/duck-593-desk`)

Outcome: the debug duck on the monitor with a wobble on click. Goes live alone.

**Files**: `src/components/desktop/RubberDuck.jsx` (replace), `src/components/desktop/MergeStatic.jsx` (line 25 signature, lines 66-71 freeze guarded), `src/styles/variables.css` line 28 (`--desk-duck: #ffd84a; --desk-duck-beak: #f08a24`, and the light-theme copy if one exists), `src/components/desktop/MobileWorkbench.jsx` lines 82-84, the two room pictures and their optimized copies, create `tests/rubberDuck.test.js`, `docs/desktop-guide.md` ("1990s desk objects" and "Rendering performance" sentences about MergeStatic and the duck; fix the stale "front-left of the desk" comment), `DESIGN.md`.

**Interfaces**: `MergeStatic({ children, deps = [], freeze = true })`; `export function duckWobble(elapsed, still) -> { tilt: number }`: `tilt = 0.18 × sin(2π × 3 × elapsed) × (1 − elapsed / 0.6)` for `0 ≤ elapsed < 0.6`, else 0; 0 when `still`. The clickable owner group keeps `userData.label 'Ask the duck'`, position `[1.7, 4.07, -1.3]`, rotation y `0.35`; a click starts the wobble (reduced motion from `DesktopWorkspaceContext`) and calls `onPress(event, openAsk)` as today; `useFrame` sets the owner's `rotation.z` and calls `invalidate()` only while wobbling (the `WindowCat.jsx` pattern).

**Shape**: the round-2 recipe below with the glasses, inside `<group scale={1.15}>`.

**Also**: the still room picture (shown before the 3D room and on PCs without WebGL) is re-captured: `node scripts/capture-room-pictures.mjs`, then `node scripts/prepare-portfolio-assets.mjs` and `npm run images` (guide, "Room picture"); the phone's flat desk drawing (`src/components/desktop/MobileWorkbench.jsx` lines 82-84) gets round glasses (two 2px-stroke circles in `--desk-note-ink` and a bridge), and its colours follow the new tokens.

**Test first** (`tests/rubberDuck.test.js`): `duckWobble(0, false).tilt` = 0; `duckWobble(1 / 12, false).tilt` ≈ 0.155 (0.18 × 1 × 0.8611, ±0.001); `duckWobble(0.7, false).tilt` = 0; `duckWobble(1 / 12, true).tilt` = 0.

**Check**: `npx vitest run tests/rubberDuck.test.js tests/deskObjects.test.js`; draw calls before and after (the guide's "Measure draw calls" step; expect at most +3); `node scripts/verify-camera-zoom.mjs`; the speed check (`speed-gate.mjs 1440x900:6 2560x1440:6`, live build on 4181, branch on 4182) through `heavy.ps1`.

**Acceptance**: desktop click-through (hover label, click, wobble visible, which proves `freeze={false}` moves it; lean; dialog opens; reduced motion: no wobble); the room picture shows the new duck (WebGL off); the phone desk drawing at 390 x 844; a close-up picture next to `room-glasses.png`; screen check; attackers. The duck's shadow stays still during the 0.6 s wobble (shadows redraw only on set changes): accepted, it ends at rest.

### Trial duck recipe (round 2 renders)

Facing +z inside the owner group, wrapped in `<group scale={1.15}>`, all `meshStandardMaterial`. Only the body parts glow (`emissive` = body colour, `emissiveIntensity` 0.25) and the upper beak (beak colour, 0.22); without it the warm light turns the yellow olive. Eyes, glints, glasses and the lower beak do not glow. Glasses: `colors.noteInk`, roughness 0.3.
- body sphere r 0.2 (32x20) at [0, 0.13, -0.02] scale [1, 0.62, 1.3]; chest sphere r 0.14 at [0, 0.16, 0.1] scale [1, 0.9, 1]
- tail cone (0.1, 0.22, 20) at [0, 0.24, -0.29] rotation x -0.6
- wings: sphere r 0.09 at [±0.17, 0.17, -0.05], rotation [0.2, 0, ±0.12], scale [0.3, 0.6, 1.5]
- head sphere r 0.125 at [0, 0.37, 0.07]
- beak: sphere r 0.07 at [0, 0.35, 0.2] scale [1.25, 0.32, 1.1]; lower beak r 0.055 at [0, 0.325, 0.19] scale [1.1, 0.28, 0.9], beak colour without emissive
- eyes: sphere r 0.02 at [±0.06, 0.4, 0.17] in `colors.noteInk`; glint r 0.007 at [±0.055, 0.41, 0.188], white
- glasses: torus (0.034, 0.005) at [±0.06, 0.4, 0.18] rotation y ±0.5; bridge cylinder r 0.004 length 0.06 at [0, 0.405, 0.2] rotation z 90°
- roughness: body 0.28, beak 0.35

### Watch out for

1. The visitor closes the dialog while the browser's location prompt is open (part 3 test: a late position adds nothing).
2. Skip or reduced motion before the offer, and Skip while locating (part 3 tests: the offer still waits; a late fix is ignored).
3. Safari, Firefox and in-app browsers lacking most APIs (part 1 Safari-like test).
4. A browser API that never answers (part 1 `readExtras` cap test).
5. A fix inside the Philippines box but outside the country (part 3 Sabah test).

## 6. Dependencies, remaining uncertainties and next step

- Order: 1 → 2 → 3 (3 slots into 2's script) → 4 (independent; after 3 to avoid doc conflicts). No parallel builders.
- Uncertain: how many extras each browser really gives (the click-through records it); Chrome may log a notice for `WEBGL_debug_renderer_info` in Firefox, avoided by reading `gl.RENDERER` first; the GitHub copy of GeoNames may lag the official file (the credit still holds).
- Next step: Kurt's yes on **For your approval**, then `note 593 "Plan approved"`, move to `building`, start `builder-593` for part 1.

## Discovery record

- How it works today (Jan 1 2027): the prank (`AskOverlay.jsx`, `ask.css`, test `tests/askOverlay.interaction.test.jsx`) was built Dec 2 2026 (Phase 3 of `planning/portfolio-improvement-roadmap.md`). Creative only (DECISIONS.md). One ipwho.is lookup (2.5 s timeout) fills a Win98 "Visitor Properties" sheet, then the lesson and the rubber-duck admission; within 15 s; Skip and reduced motion show all; unlocks Rubber-ducked. The desk duck (`RubberDuck.jsx`) is six merged shapes on the monitor top; in the warm light it reads olive. A click leans closer, then opens the prank (DECISIONS.md, Locked, Dec 25). The dialog duck is a 16x16 pixel SVG. Pictures: `C:\Users\Kurtong\.claude-pmpc\briefs\duck-593-shots\today-prank.png`, `today-desk-duck.png`, `desk-full.png`.
- Wrong today (checked in the code): "4g at about 10 Mbps" on fast Wi-Fi (Chrome caps it); Windows 10 and 11 look the same; Brave shows as Chrome; in-app browsers not named; iPads report a Mac; "roughly at 14.68, 121.04" is the IP lookup's city centre; "came here directly" also for app and email links; memory is rounded and capped; "CPU cores" are really threads.
- Questions asked: Q1 to Q6, answers in Decisions. Q4 round 1 (A classic, B sticker, C low-poly, D debug, E assistant): none picked, "make the duck match the look of portfolio". Q4 round 2 (A icon 16px, B bright rubber 24px, C debug duck, D ivory): C. Generators `gen.py`, `gen2.py` and the 24px grids `duck24-grids.txt` are in the pictures folder.
- ipwho.is fields used (its documentation, checked Jan 1): `timezone.offset` (seconds), `connection.type` (`hosting` among others), `city`, `region`, `country`, `latitude`, `longitude`; the security flags are paid only and not used.
