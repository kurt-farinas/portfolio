# Card #597: review findings, round 1 and round 2

Round 1 (32 findings, Jan 2, fix-qpf1): pictures in `C:\Users\Kurtong\.claude-pmpc\inbox\qpf1\`.
Round 2 (phone click-through on the live site, Jan 2, planner-597): pictures in `C:\Users\Kurtong\.claude-pmpc\inbox\qpf2\`.
Status column: STILL (seen again in round 2), FIXED, or CANNOT CHECK.

Code places are from a read-only map of `origin/main` at 1974a2c (line numbers with ~ are estimates). Paths are relative to the repository root.

## Round 1

| # | Finding | Where in the code | Status in round 2 |
|---|---|---|---|
| 1 | Better San Jose "Visit website" times out | `src/data/projectData.js:225` `websiteUrl`; shown by `ProjectModal.jsx:215`, `src/pages/ProjectsPage.jsx:55` | STILL: port 443 times out from this PC and from a second network (Jan 2, 07:09) |
| 2 | Phone story: buttons cover the picture; three ways to switch pictures | `ProjectModal.jsx` tabs ~84-98, arrows ~127-146, chips ~150-168, "View Full Screenshot" ~123; `studio-overlays.css:28-41, 102` | STILL |
| 3 | Payroll: "1 to 2 hours" vs "has not run a real payroll yet" | `projectData.js:111, 118, 124, 125` | STILL |
| 4 | CS Form No. 6 tagged "Live UI" with no live link | `hris` has no `browserStatus`; `BrowserChrome.jsx:9` defaults to `LIVE UI` (gym also has none) | STILL |
| 5 | Verve and Better San Jose have one picture each | `projectData.js:72, 242`; pinned by `tests/projectData.test.js:214, 241-246` | STILL |
| 6 | Made-up address "<id>-case-study.local" | `ProjectModal.jsx:81`, shown by `BrowserChrome.jsx:16` | STILL |
| 7 | "Achievement unlocked" covers a story on Professional | `src/context/RetroOSContext.jsx:122, 127-133`; `ClassicPortfolio.jsx:53` renders `ToastContainer` | STILL |
| 8 | Screen-reader labels on picture buttons | `ProjectModal.jsx` ~103-122 (`div role="button"`, no label), chips ~160 (`role="tablist"` without `role="tab"`) | STILL |
| 9 | Contact only through Gmail; phone "Contact me" only in the menu | `src/components/layout/Navbar.jsx:20-33, 44, 124, 141-146`; `studio-shared.css:74` | STILL |
| 10 | Back leaves contact/résumé open or leaves the site; Back from a story skips the list | `src/context/ModalContext.jsx:113-118` (`popstate` closes only story and lightbox; no history entry pushed) | STILL |
| 11 | Home project cards: picture and name only | `src/components/sections/ProjectsSection.jsx:49-61` | STILL |
| 12 | `/professional` becomes `/` | `src/context/DesktopWorkspaceContext.jsx:38, 160` `navigate('/', { replace: true })` | STILL |
| 13 | A certificate says "kosaki" | `projectData.js:360-361` (`ai-dev-ph-all-four.png`, alt "issued to the kosaki account") | STILL |
| 14 | ThinkQuest twice ("School Level", "Local level") | `projectData.js:290-292` (`awardsData`) and `:373-375` (`certificatesData`; the certificate itself says Local Level) | STILL |
| 15 | Phone certificates one per row | `studio-home.css:67, 71`; `retro-os.css:412-414` | STILL |
| 16 | Envelope icon copies instead of starting an email | `Hero.jsx:24`, `Footer.jsx:50-60`, `ModalContext.jsx:120-127` (`copyEmail`) | STILL |
| 17 | Phone menu "Contact me" centered and plain | `Navbar.jsx:123-125`; `studio-shared.css:27-28, 44-47`; `classic.css:81` | STILL |
| 18 | Top Résumé opens a tab, footer icon opens a window | `Hero.jsx:14`; `Footer.jsx:61-66` | STILL |
| 19 | Stack "Languages" lists only Java | `src/data/portfolioFacts.js:22` | STILL |
| 20 | Headline "manage." alone (laptop) | `Hero.jsx:16`; `studio-home.css:8`; `classic.css:52, 85` | STILL |
| 21 | Seventh project card alone | `studio-home.css:19, 60`; `classic.css:63` | STILL |
| 22 | Internship date dash and "342 HOURS" | `projectData.js:280` | STILL |
| 23 | Tiny phones: "Switch to Creative" on two lines | `Navbar.jsx:128`; `classic.css:44-48`; `studio-shared.css:21-25` | STILL |
| 24 | Creative search: games before Projects; Experience line misses the job | `src/components/common/CommandPalette.jsx:43, 48, 62` | STILL |
| 25 | Start menu: Résumé and Contact under Extras; Credits below the edge | `DesktopWorkspace.jsx:186-187` (`apps.slice(0,8)`), order in `DesktopWorkspaceContext.jsx:5-21`; desktop icons come from `LAUNCHER_APPS`, not this order | STILL |
| 26 | Creative Contact: Send cut off (laptop); "through Web3Forms" | `PortfolioContactForm.jsx:11, 17`; `retro-os.css:184-192, 402` | STILL |
| 27 | "Open accessible résumé preview" | `DesktopAppContent.jsx:52` | STILL |
| 28 | After Hours photos: no swipe hint or count | `PhotoDeckShuffler.jsx:85-126`; `studio-after-hours.css:10-11, 46` | STILL |
| 29 | Gear on phones one per row | `studio-after-hours.css:22, 50, 57, 65, 68`; `OutsideTheIdePage.jsx:30-31`; `GearCard.jsx:157` | STILL |
| 30 | Dark mode: KF mark, Bugsweeper chosen level | `desktop.css:151-163`, `retro-os.css:309` (mark); `retro-os.css:156` (level: #1b1e22 on #747b84) | STILL |
| 31 | BugHunter/Bugsweeper cut off (laptop); BugHunter keyboard keys on phones | `RetroExtraApps.jsx:157, 163-164, 182-186, 248`; `retro-os.css:109, 131-132, 143-146, 163` | STILL |
| 32 | KurtOrdle same first word, 7 words, no colour key; Bugsweeper labels | `src/utils/retroGames.js:1, 3, 18`; `RetroExtraApps.jsx:27, 66, 310` | STILL (partly: Bugsweeper tiles read well; no colour key, no rows) |

## Round 2: old findings seen again

Professional pass (iPhone 15 emulation in Chromium, 375 x 667, 320 x 568, light and dark, Jan 2 07:31-07:40): 1-19 and 22-23 STILL; 20 and 21 are laptop-only (desktop pass). 10 is worse than described: Back from a story, a big screenshot or a certificate lands on Home or the page before; Back with the phone menu open leaves the site. 23 happens at 320 wide, not at 375.

## Round 2: new findings

Ranks: Critical (data lost or wrong, or a visitor cannot finish), High (broken, no other way), Medium (works but confusing), Low (looks only).

| # | Rank | Finding | Picture | Fix idea |
|---|---|---|---|---|
| 33 | Medium | Phone, story or certificate: the "full" picture is hardly bigger than in the story (343 px vs 325 px wide), so screenshot text stays unreadable; in landscape it is smaller than in the story (440 px vs about 810 px) | `P05-full-screenshot-no-bigger.png`, `P10-landscape-full-screenshot-smaller.png`, `P11-landscape-story-for-compare.png` | Full-width picture that can be pinch-zoomed or scrolled sideways |
| 34 | Medium | Phone: after "Switch to Creative", Back leaves the site (blank page) instead of returning to Professional | none (the result is a blank page) | The side switch adds a history entry; Back returns to the side before |
| 35 | Medium | Better San Jose story badge says "Co-built · Frontend Lead"; the card and Career say "Frontend Co-Developer" (`projectData.js:220-221`) | `P12-frontend-lead-vs-co-developer.png` | One title: "Co-built · Frontend Co-Developer" |
| 36 | Low | Career & Education reads Sep 2026, Nov 2026, Oct 2026, Sep 2022, Feb 2026 (`projectData.js:250-280`) | `P13-career-dates-out-of-order.png` | Full-time job first, then newest first (OJT before the college) |
| 37 | Low | General Merchandise badge "Inherited Website · Management" reads as if Kurt managed it; PIS and WorkForce say "Contributor" (`projectData.js:83`) | none | "Inherited Website · Contributor" |
| 38 | Low | Story pictures do not respond to a swipe (no touch handling in `ProjectModal.jsx`) | none (a gesture) | Swipe left and right changes the picture |
| 39 | Low | Phone: the Résumé window's preview is a large empty box (the PDF does not draw in a phone browser); Open in tab and Download work | `P08-resume-window.png` | On phones, no empty preview box: the two actions, or a picture of the page |
| 40 | Low | Professional says "Resume" (`Hero.jsx:14`); the first-visit screen and Creative say "Résumé" | `P01-pro-top.png` | One spelling: "Résumé" |

| 41 | High | Creative search, phone: "Verve", "pis", "payroll", "store", "cooperative" give "No matching commands"; only CS Form No. 6 and the gym are in search (`CommandPalette.jsx:99, 108`) | `C01-search-verve-nothing.png` | Search entries for all 7 projects, built from `featuredProjectIds` |
| 42 | Medium | KurtOrdle, phone: with the keyboard up, the row being typed is off screen; nothing says to tap the board (the text names Enter and Backspace keys) | `C02-kurtordle-keyboard-hides-board.png` | Current row scrolled into view, smaller tiles on short screens, "Tap the board to type" on touch screens |
| 43 | Medium | KurtOrdle, 393 x 659: after the last guess "The word was BUILD" is below the fold and row 6 is cut off, so the game seems to stop | `C03-kurtordle-result-below-fold.png` | Result message above the board |
| 44 | Medium | Creative Back: with a certificate picture open, Back closes it and also switches the window from Recognition to the app before (Projects); same for a story opened from search (goes with 10) | `C05-back-from-certificate-lands-in-projects.png` | Part 1's Back fix covers the Creative side too |
| 45 | Medium | Achievements, phone: 3 of 7 (Desk explorer, Paper trail, Curiosity) can only be earned in the 3D room, which phones never load (`DeskScene.jsx`) | `C04-achievements-need-3d-desk.png` | On phones, list only the ones a phone can earn ("4 of 4"), or give those three a phone way |
| 46 | Low | First visit on a phone: the Creative choice promises "My 3D retro desk", but phones get a flat drawing | none (words) | Touch-screen wording without "3D" |
| 47 | Low | Résumé download saves as `resume.pdf`, not the name the link asks for: the server sends `Content-Disposition: inline; filename="resume.pdf"`, which wins | none (a file name) | A `Content-Disposition` header for `/resume.pdf` in `vercel.json` with Kurt's name in the file name (a hosting change: named in that part's merge question; `vercel.json` is also changed by #593 part 3) |
| 48 | Low | Phone shows desktop-only hints: "Alt K" beside "Ask the duck…", "↑↓ navigate / esc close" in search, and a "Desk lamp" setting with no lamp to see | none (small text) | Hide them on touch screens |

| 49 | Low | Desktop, story dialog: Left and Right arrow keys do not change the picture, also with focus on the picture buttons | none (a key press) | Arrow keys switch the named tabs (the tabs pattern) |
| 50 | Low | Résumé: "Open to remote part-time and freelance work" (also Terminal `whoami`, `portfolioFacts.js:36`); a full-time recruiter may read it as "not looking for full time" | none (PDF text) | No change planned: the line is in the résumé since Oct 15 and fits the full-time PMPC job; Kurt confirms or changes it |
| 51 | Medium | Creative on desktop, slow 4G: at 2 s the screen is black with only a loading box and the taskbar; the room shows at about 7 s. DECISIONS.md 2026-12-26 (Locked) says the room picture shows at once | none (a moment in time; the desktop pass took none) | The still room picture shows first, behind the loading box |

| 52 | Medium | Bugsweeper, phone upright: Medium and Hard are greyed out with no visible reason (only a hover tooltip, "Widen the window for this board"); all three work at 852 x 393 | `E04-sweeper-levels-greyed-no-reason.png` | A visible line: "Turn your phone sideways for the bigger boards" |
| 53 | Medium | Bugsweeper at 320 x 568: the Easy board does not fit (332 px in a 306 px window), the 7th column is cut off and the window scrolls sideways | `E02-bugsweeper-cut-off-320.png` | Smaller tiles or padding below 360 px |
| 54 | Medium | BugHunter, landscape 852 x 393: the game picture is 216 x 136 in a mostly empty window and the start message covers it | `E03-bughunter-landscape-tiny.png` | On short screens, no intro text, the picture sized to the window height, controls beside it |
| 55 | Low | Bugsweeper, 393 x 659: "Board cleared" or "A bug got loose" is below the fold; with the board in view only the face changes, and the counter still reads 010 after a win | `E05-sweeper-win-message-below.png` | Result above the board; the counter shows 000 after a win |
| 56 | Low | Start: the Wallpaper and Desk lamp choices are lost on reload (Sound and CRT are kept) | none (a reload) | Save them like Sound and CRT |
| 57 | Low | KurtOrdle accepts non-words: "ZZZZZ" uses up a guess | none (a typed guess) | Check guesses against a word list; a non-word shakes the row and keeps the guess |
| 58 | Low | BugHunter: after "Game over" the status line still says "Ready." | none (one word) | The status says "Game over" |
| 59 | Low | Bugsweeper: a long press opens the tile instead of flagging it (Flag mode works) | none (a gesture) | A long press flags |

| 60 | Medium | Creative room, desktop: the browser's Back while leaned toward the window leaves the site (a lean adds no Back step; the on-screen ways back work) | none (a page change) | A lean adds a Back step; Back sits up (Part 1) |
| 61 | Low | KurtOrdle, desktop: after a click on the instructions or blank space in its window, typing does nothing until the board is clicked | none (key presses) | Any click in the game lets typing reach the board |
| 62 | Low | Kurt-OS, keyboard: after closing a window with Enter on its close button, focus goes to the whole desktop with no visible ring | none (focus) | Focus goes back to the icon or Start item that opened the window |
| 63 | Low | Start menu, keyboard: Up and Down do nothing; only Tab moves | none (key presses) | Up and Down move through the menu |

Last desktop pass (real GPU, 1440 x 900, 1280, 1024, 1920, light and dark): 1, 10 (also in the room: 60), 13, 14, 19, 20, 21, 22, 25, 26, 27 STILL; 30 STILL, and the pressed Start button is grey on grey; 31 STILL, cut off even at 1440 x 900; 32 partly: Bugsweeper tiles read well, KurtOrdle marks its tiles but has no colour key. "Resume" without the accent also shows in the About window (goes with 40). Fine: the room draws and drag to look works; the window, cat, frames, photo, certificate, tray, mic and monitor respond, and the on-screen Back, Escape and an empty spot return from a lean; all 8 icons and Start items open and close; windows survive resizing; keyboard reaches Start, opens and closes apps and returns to the desk; light theme readable in 12 apps; outside links answer except Better San Jose.
Note, not a site fault: after about 10 minutes of automated clicking, the live site answered the test browser with Vercel's "Failed to verify your browser, Code 29" (its bot check), so the rest of that pass ran on a local build of the same code. Real visitors are not expected to see it; live checks after each part should be short.

Second Creative phone pass (393 x 659, 375 x 667, 320 x 568, landscape, both themes, Jan 2 08:00-08:10): 29 STILL; 30 STILL in dark ("Easy 7×9" is #1b1e22 on #747b84, about 3.9:1), fine in light; 31 phone half STILL and worse: the keys W S A D Q E Space M are shown, the touch arrows and Fire start below the window, and there are no touch buttons for strafe or the map; 32 labels mostly fine ("Row 1, column 1, hidden"), but the grid has no rows for screen readers (0 `role="row"`, 63 cells). 44 is wider: open Projects from Start while it is already open (Credits opened before), open a story, Back: the story closes and Credits shows (`E01`). The "Achievement unlocked" popup also covers the whole taskbar, Start included (goes with 7). Fine: Bugsweeper Easy tiles are 44 px, flag mode, win and lose; KurtOrdle by tapping; BugHunter playable without a keyboard; the light theme (all 12 apps at 4.5:1 or better); slow 4G on `/after-hours` and `/gear`; theme, Sound and CRT kept after reload; 0 console errors.

Desktop pass (1440 x 900 down to 800 wide, mouse and keyboard, Jan 2 07:55-08:05): 18, 20 (at 1024 to 1920), 21, 24, 25 (the menu is cut off after KurtOrdle), 26 (at 1366 x 768 Send is below the fold in the monitor view and expanded), 30, 31 (at 1366 x 768 expanded Bugsweeper shows 42 of 63 Easy cells, 66 of 99 Medium, 84 of 140 Hard; BugHunter's view is cut in half in the monitor view) STILL; 2, 7, 10, 13, 17, 19, 22 also STILL on desktop; 41 also on desktop (`D01-search-verve-nothing.png`). The Professional keyboard pass held: focus visible, Escape closes, focus returns. Window drag, windows pulled back on screen after the browser shrinks, minimize and restore passed.

Also from the Creative phone pass: the certificate big view is barely bigger than its card on Creative too (goes with 33), and "Achievement unlocked" covers a story on the Creative side too (goes with 7: on Creative it waits until the story is closed).
Old findings, Creative phone pass (393 x 659, dark): 24, 25, 27, 28, 29 STILL; 26 STILL for the words (Send is reachable on the phone by scrolling; laptop half in the desktop pass); 30 STILL for the KF mark; 32 STILL (the colour key is words only, no colour beside each; 7 words and REACT first confirmed in code).

Checked with no problem (Professional, phone): first-visit question, the 404 page and its link home, `/projects#<id>`, no sideways scroll at 393, 375 or 320, theme kept after reload, no 3D download on the phone, slow 4G (first words at 2.5 s, nothing jumped), analytics blocked during the pass.
Could not check: a real iPhone or Safari (WebKit did not start; Chromium with iPhone settings was used), the real on-screen keyboard and pinch zoom, sending forms, the PDF on a real phone, LinkedIn (refuses scripts).
