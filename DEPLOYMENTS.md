## 2027-01-02 22:15 — 6e7afe8 — Plain words on the Creative side, and a named résumé file (PR #60, part 2b)
- By: Claude Code (builder-597, part 2b), requested by Kurt Fariñas (yes via inbox Q576 A)
- Card: #597
- Code: f0a373b → 6e7afe8 (merge of PR #60, feature/phone-review-597-creative-words; reviewed at 8b5b63b). Hosting: vercel.json sends /resume.pdf with Content-Disposition `inline; filename="Kurt_Farinas_Resume.pdf"`.
- Migrations: none
- Backup: none (no database)
- Data changes: none
- Verified: Vercel production deployment succeeded; /, /projects, /professional and /resume.pdf return 200 after. In headless Chromium at 390 x 844 and 1440 x 900, before and after: the first visit and search say "My retro desk" on the phone and "My 3D retro desk" on the computer, Contact no longer names Web3Forms, "Read résumé here" opens the résumé and Back closes it, and the download is saved as Kurt_Farinas_Resume.pdf (was resume.pdf). The contact form was not sent. No page errors before or after. Not checked: a real iPhone.

## 2027-01-02 19:02 — 583114f — Back closes what is open (PR #48, part 1a)
- By: Claude Code (builder-597p), requested by Kurt Fariñas (yes via inbox Q570 A)
- Card: #597
- Code: 6978ed9 → 583114f (merge of PR #48, feature/phone-review-597; reviewed at 2446ff2)
- Migrations: none
- Backup: none (no database)
- Data changes: none
- Verified: Vercel production deployment succeeded; /, /projects, /professional and /resume.pdf return 200. In headless Chrome at 393 x 852 (both sides) and 1440 x 900 (Professional): with a story and its picture open, one Back left the site before; after, the first Back closes the picture, the second the story, and the page stays. Home opens at 393 (Professional) and 1440 (Creative). No console or page errors after.

## 2027-01-02 07:53 — b6f65db — Ask the Duck: find you exactly, with the browser's own location prompt (PR #45, part 3 of 4)
- By: Claude Code (planner-593c, built by builder-593), requested by Kurt Fariñas (yes via inbox, A)
- Card: #593
- Code: 1974a2c → b6f65db (merge of PR #45, feature/duck-593-locate; reviewed at 1481803). Hosting: vercel.json Permissions-Policy now geolocation=(self) (was geolocation=()); Credits gains the GeoNames line.
- Migrations: none
- Backup: none (no database)
- Data changes: none
- Verified: Vercel production deployment succeeded; /, /projects, /professional and /resume.pdf return 200 before and after; the live header reads `camera=(), microphone=(), geolocation=(self), payment=()`; one Ask the Duck run at 390 x 844 in headless Chrome before (no offer) and after (offer shown, "No thanks" answered, the no-thanks line and the reveal follow; no location asked), with no console or page errors either time.

## 2027-01-02 05:51 — c8c93f2 — Ask the Duck: the fake-assistant act and the glasses duck (PR #39, part 2 of 4)
- By: Claude Code (planner-593c, built by builder-593), requested by Kurt Fariñas (yes via inbox Q557 A)
- Card: #593
- Code: 13155a4 → c8c93f2 (merge of PR #39, feature/duck-593-act; reviewed at d68a36c)
- Migrations: none
- Backup: none (no database)
- Data changes: none
- Verified: Vercel production deployment succeeded; /, /projects, /professional and /resume.pdf return 200 before and after; one Ask the Duck run at 390 x 844 in headless Chrome before (part 1 lines, no opener) and after ("Sure! Great question" opener, remarks such as "noted.", rubber-duck reveal), with no console or page errors either time.

## 2027-01-02 04:08 — f653fe4 — Ask the Duck: truer, sharper facts (PR #37, part 1 of 4)
- By: Claude Code (planner-593c, built by builder-593), requested by Kurt Fariñas (yes via inbox Q556 A)
- Card: #593
- Code: 8669299 → f653fe4 (merge of PR #37, feature/duck-593; reviewed at 584a9f0)
- Migrations: none
- Backup: none (no database)
- Data changes: none
- Verified: Vercel production deployment succeeded; /, /projects, /professional and /resume.pdf return 200 before and after; one Ask the Duck run at 390 x 844 in headless Chrome before (old "Came from", "roughly at", "4g" lines) and after (new "This visit" group, no coordinates, no made-up speed), with no console or page errors either time.

## 2027-01-01 18:50 — f73794e — Professional side: bigger titles, more space and normal-word labels in the project, résumé and contact windows (PR #35, part 3 of 3)
- By: Claude Code (planner-592b), requested by Kurt Fariñas (yes via inbox, A)
- Card: #592
- Code: 22fe864 → f73794e (merge of PR #35, feature/premium-592-windows; reviewed at 8f6d00c; also carries part 2's deploy log)
- Migrations: none
- Backup: none (static site; roll back by reverting PR #35 or redeploying 22fe864 in Vercel)
- Data changes: none
- Verified: Vercel deployment succeeded on f73794e. Read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after, headless Chromium at 1440×900 and 390×844: /, /projects and /professional return 200 with no console or page errors, /resume.pdf downloads. After: new build index-rqz7Ecea.js (was index-Yshvj_U9.js); `scripts/verify-pro-craft.mjs` against the live site passes at 1440, 390 and 320 in both themes, the three dialogs included (opened and closed with Escape; the contact form was never sent). Not checked on live: a real phone, the PDF inside the résumé window, the Creative picture comparison (checked against main on the built site before the merge).

## 2027-01-01 18:14 — 22fe864 — Professional side: labels in normal words, bigger project and career rows (PR #34, part 2 of 3)
- By: Claude Code (planner-592b), requested by Kurt Fariñas (yes via inbox, A)
- Card: #592
- Code: ae7eb80 → 22fe864 (merge of PR #34, feature/premium-592-labels; reviewed at ec81b5e; also carries part 1's deploy log)
- Migrations: none
- Backup: none (static site; roll back by reverting PR #34 or redeploying ae7eb80 in Vercel)
- Data changes: none
- Verified: Vercel deployment succeeded on 22fe864. Read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after, headless Chromium at 1440×900 and 390×844: /, /projects and /professional return 200 with no console or page errors, /resume.pdf downloads. After: new build index-Yshvj_U9.js (was index-C70QLxXT.js); `scripts/verify-pro-craft.mjs` against the live site passes at 1440, 390 and 320 in both themes (labels "Public page", "Current role", "Sep 16, 2026 – present"; row sizes). Not checked on live: a real phone, the Creative picture comparison (checked against main on the built site before the merge).

## 2027-01-01 17:34 — ae7eb80 — Professional side: bigger type and more space (PR #33, part 1 of 3)
- By: Claude Code (planner-592b), requested by Kurt Fariñas (yes via inbox Q534 A)
- Card: #592
- Code: 219efeb → ae7eb80 (merge of PR #33, feature/premium-592; reviewed at a242392)
- Migrations: none
- Backup: none (static site; roll back by reverting PR #33 or redeploying 219efeb in Vercel)
- Data changes: none
- Verified: Vercel deployment succeeded on ae7eb80. Read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after, headless Chromium at 1440×900 and 390×844: /, /projects and /professional return 200 with no console or page errors, /resume.pdf downloads. After: new build index-C70QLxXT.js (was index-R2L1THO2.js); the Professional headline is 58px on a laptop and 40px on a phone (was 32px and 26px); `scripts/verify-pro-craft.mjs` against the live site passes at 1440, 390 and 320 in both themes. Not checked on live: a real phone, the Creative picture comparison (checked against main on the built site before the merge).

## 2026-12-31 02:44 — e27b751 — Notes clean-up: feature details moved out of AGENTS.md, commit/push/PR need no approval (PR #31)
- By: Claude Code (inbox), requested by Kurt Fariñas (yes via inbox Q457 A)
- Card: #571, #572
- Code: 7541ef4 → e27b751 (merge of PR #31, fix/571-agents-rules; reviewed at bc2393a). 7541ef4 (PR #29, card #563) has no entry of its own.
- Migrations: none
- Backup: none (documentation only)
- Data changes: none
- Verified: Vercel deployment succeeded; /, /projects, /professional and /resume.pdf return 200 on https://kurt-farinas-portfolio.vercel.app before and after. Page console not checked (no site code changed).

## 2026-12-30 16:23 — d12ccc4 — Clicked things go back, softer hover stop, logo share picture, PMPC public pages (PR #28)
- By: Claude Code (fix-563), requested by Kurt Fariñas (yes via inbox Q437 A)
- Card: #563
- Code: fa329cf → d12ccc4 (merge of PR #28, fix/click-back; reviewed at e16382b; also carries the already live 9c35996, PR #27)
- Migrations: none
- Backup: none (static site; roll back by redeploying the previous production build in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after, headless Chromium at 1440×900: /, /projects, /professional and /resume.pdf return 200, no console or page errors. After: new build index-RYEmqXSD.js; og:image is og-preview-logo.jpg and it and apple-touch-icon.png return 200; the three PMPC rows show the public first page; in the room, clicking the window leans in and the view returns by itself. Not checked on live: a real phone, how a chat app redraws an already shared link.

## 2026-12-28 02:49 — fa329cf — Faster desk start, smooth hover stop, and three small faults (PR #26)
- By: Claude Code (fix-553), requested by Kurt Fariñas (yes via inbox Q389 A)
- Card: #553, #554
- Code: 20b4e39 → fa329cf (merge of PR #26, fix/story-small-faults; reviewed at 3953366)
- Migrations: none
- Backup: none (static site; roll back by redeploying 20b4e39 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after, headless Chromium at 1440×900: /, /projects, /professional and /resume.pdf return 200. After: new build index-Q5JTIj1t.js; the 3D room comes alive with no console or page errors; a small hanging photo (/optimized/string/…/16.jpg.webp) is served; on the Professional side the story boxes have 16px padding (was 0) and browser Back closes the story (before it stayed open). The aborted PDF request in the Résumé frame is the same before and after. Not checked on live: the double-click on Continue in Gmail (the form is never submitted on live; checked on the built site), a real phone.

## 2026-12-27 20:19 — 20b4e39 — New résumé and search text that match the updated site (PR #25)
- By: Claude Code (fix-553), requested by Kurt Fariñas (yes via inbox Q372 A)
- Card: #553
- Code: a4583da → 20b4e39 (merge of PR #25, feature/resume-match-site; reviewed at 4c4afe8)
- Migrations: none
- Backup: none (static site; roll back by redeploying a4583da in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after, in headless Chromium at 1440×900: /, /projects, /professional and /resume.pdf return 200. After: /resume.pdf is 78,557 bytes (was 76,441), byte for byte public/resume.pdf; the page description has the new sentence "Built all the screens of DepEd's CS Form No. 6 leave system"; /#resume opens the Résumé window with its frame on /resume.pdf; no console or page errors, apart from the same aborted PDF request in the frame before and after (headless Chromium has no PDF viewer). The script name is unchanged (index-DgTcT5Aa.js; no app code changed). Not checked on live: the PDF drawn inside the window, a real phone.

## 2026-12-27 19:58 — a4583da — Fewer words, and project stories brought up to date with new pictures (PR #24, last part)
- By: Claude Code (planner-502k, builder-502j, builder-502k), requested by Kurt Fariñas (yes via inbox Q368 A)
- Card: #502
- Code: bcac125 → a4583da (merge of PR #24, feature/fewer-words; reviewed at e0c6a66)
- Migrations: none
- Backup: none (static site; roll back by redeploying bcac125 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) and /#about on a 390×844 phone return 200 with no console or page errors. After: new build index-DgTcT5Aa.js on every route, 28 s after the merge; the seven short project rows open their stories at 1440 and 375 wide, each with 4 to 7 contributions, no fold and every picture tab loading (20 pictures); no sideways scroll; the line about AI shows in About on both sides; /#my-computer opens Achievements; /projects#gym lands on its row; in the room the five frames and the microphone open with their pictures, the keyboard and mouse open nothing, a click on the monitor opens the screen and Back to desk returns; /resume.pdf is 200. Not checked on live: light mode, a real phone, the picture for computers without 3D.

## 2026-12-27 11:45 — dbcbf2e — Full wall of real work and a slim name bar (PR #21, look C part 3)
- By: Claude Code (planner-502h, builder-502h), requested by Kurt Fariñas (yes via inbox Q320 A)
- Card: #502
- Code: 255c012 → dbcbf2e (merge of PR #21, feature/full-wall; reviewed at a9b9b04)
- Migrations: none
- Backup: none (static site; roll back by redeploying 255c012 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) and /#about on a 390×844 phone return 200 with no console or page errors. After: new build index-Be4Wy6YK.js on every route checked; the five frames (Verve, Better San Jose, General Merchandise, AI Fluency, OJT certificate) and the FIFINE microphone each show their name and open with their picture; the keyboard and mouse open nothing; a click on the monitor opens the screen and Back to desk returns. Speed check before the merge: 8 of 8 lines pass.

## 2026-12-26 22:08 — 8e1ad32 — Faster start of the 3D desk, and it rests (PR #18, look C part 3b)
- By: Claude Code (planner-502h, builder-502i), requested by Kurt Fariñas (yes via inbox Q292 A)
- Card: #502
- Code: 72ca164 → 8e1ad32 (merge of PR #18, feature/fast-start; reviewed at c50926b)
- Migrations: none
- Backup: none (static site; roll back by redeploying 72ca164 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) and /#about on a 390×844 phone return 200 with no console or page errors. After: new build index-CP1tA8Wk.js on every route; the room picture shows first with the small loading panel at the bottom right, then the live room takes its place; the room draws 88 frames in 2 s after a mouse move, 0 after 10 s without one, and wakes at the next move (before: 60 at rest); phones, /professional and /projects do not ask for the room picture; Liquid Brun opens its photo; a click on the monitor opens the screen and Back to desk returns. Room ready, no slowdown, old and new in turns, 4 each: 2.6 s and 2.6 s (the very first load after the switch took 11.7 s).

## 2026-12-26 16:20 — 72ca164 — The desk keyboard and mouse open nothing (PR #17, look C part 3a)
- By: Claude Code (planner-502g), requested by Kurt Fariñas (yes via inbox Q274 A)
- Card: #502
- Code: bc88a68 → 72ca164 (merge of PR #17, feature/quiet-keyboard; reviewed at 64ccd58)
- Migrations: none
- Backup: none (static site; roll back by redeploying bc88a68 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) and /#about on a 390×844 phone return 200 with no console or page errors. After: new build index-Dan6QJKt.js; 27 spots on the keyboard and mouse show no name and no hand, and a click opens nothing; the Contact note still goes to the screen and a hanging photo shows its name; Hawas Ice opens its photo; a click on the monitor opens the screen and Back to desk returns. Not checked on live: light mode, a real phone, the picture for computers without 3D.

## 2026-12-26 05:52 — bc88a68 — Sit down at the desk (PR #16, look C part 2b)
- By: Claude Code (planner-502e, builder-502g), under Kurt Fariñas's standing night yes (inbox Q66 A), passed on by the inbox while he slept
- Card: #502
- Code: 8741082 → bc88a68 (merge of PR #16, feature/sit-down; reviewed at 2ac3acf)
- Migrations: none
- Backup: none (static site; roll back by redeploying 8741082 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) return 200 with no console or page errors. After: new build index-BEXUttDa.js, the same file as the tested build; the room opens from the chair; resting the mouse on the monitor does not open it, a click does; Hawas Ice shows its name, leans closer and opens its photo; Back and Back to desk return to the chair; /#about on a 390×844 phone opens About. During the switch /projects once served the old page, whose files were already gone (404 on its script and style); within a minute all 8 routes served the new build, and 24 of 24 repeated requests to three of them did. Speed check on the final code: 8 of 8 lines. Not checked on live: light mode, a real phone, the picture for computers without 3D.

## 2026-12-26 01:07 — 8741082 — Real 1990s desk objects (PR #15, look C)
- By: Claude Code (planner-502d, builder-502f), requested by Kurt Fariñas (yes via inbox Q249)
- Card: #502
- Code: 5dbc549 → 8741082 (merge of PR #15, feature/desk-objects; reviewed at 1487bcc)
- Migrations: none
- Backup: none (static site; roll back by redeploying 5dbc549 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) return 200 with no console or page errors. After: new build index-D5UF7sqo.js; the 3D room loads with no errors and shows the 1990s monitor, lettered keyboard, corded mouse, the FIFINE mic and the four perfumes; the screen still shows the 8 icons and no open window; /textures/reflection.webp is 200 (19 KB); /#about on a 390×844 phone opens About. Speed check on the final code: 8 of 8 lines. Not checked on live: light mode, a real phone, the picture for computers without 3D.

## 2026-12-25 22:52 — 5dbc549 — Deep sea screen with 8 big icons (PR #14, look C part 2a)
- By: Claude Code (planner-502d, builder-502d, builder-502e), requested by Kurt Fariñas (yes via inbox Q239)
- Card: #502
- Code: c750ba9 → 5dbc549 (merge of PR #14, feature/new-desktop; reviewed at d390758)
- Migrations: none
- Backup: none (static site; roll back by redeploying c750ba9 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects (1440×900) return 200 with no console or page errors. After: Vercel status success, new build index-DjS7MxUH.js; the 3D room loads with no errors, the desktop shows the 8 icons (Projects, Résumé, About, Contact, Experience, Recognition, After Hours, Terminal) and no open window; /#about on a 390×844 phone opens About. Speed check: run 1 passed 6 of 8 lines, the hub's rerun passed 8 of 8; no line failed twice; the part changes no 3D code. Not checked on live: light mode, a real phone, the picture for computers without 3D.

## 2026-12-25 16:38 — c750ba9 — Books, a globe and a radio on the wall shelf (PR #13)
- By: Claude Code (fix-533), requested by Kurt Fariñas (yes via inbox Q205)
- Card: #533
- Code: 4420d65 → c750ba9 (merge of PR #13, feature/shelf-books-radio; reviewed at 0b86cc5)
- Migrations: none
- Backup: none (static site; roll back by redeploying 4420d65 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional, /projects (1440×900) and / (390×844) return 200 with no console or page errors. After: Vercel deployment succeeded; the page serves the same JS and CSS files as a build of the reviewed code; the room shows the books, globe and radio on the shelf; /images/room/dark.png is identical to the repo file; /resume.pdf is 200, unchanged. Not checked on live: light mode, a real phone, the picture for computers without 3D beyond the file itself.

## 2026-12-25 14:55 — 4420d65 — Game items removed from the 3D room (PR #12)
- By: Claude Code (fix-533), requested by Kurt Fariñas (yes via inbox Q194)
- Card: #533
- Code: 24b0f8c → 4420d65 (merge of PR #12, fix/remove-game; reviewed at 4afe02d)
- Migrations: none
- Backup: none (static site; roll back by redeploying 24b0f8c in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional, /projects (1440×900) and / (390×844) return 200 with no console or page errors. After: Vercel deployment succeeded; the page serves the same JS and CSS files as a build of the reviewed code; the room shows the shelf with only books and vine; /images/room/dark.png is identical to the repo file; a removed cover picture is 404; /resume.pdf is 200, unchanged; /no-such-page is 404. Not checked on live: light mode, the Credits app, a real phone.

## 2026-12-25 12:23 — 24b0f8c — Real materials in the 3D room (PR #11)
- By: Claude Code (planner-502c, builder-502c), requested by Kurt Fariñas (yes via inbox Q176)
- Card: #502
- Code: d9b2f0c → 24b0f8c (merge of PR #11, feature/real-materials; reviewed at 7a9652b)
- Migrations: none
- Backup: none (static site; roll back by redeploying d9b2f0c in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects return 200 with no console or page errors. After: Vercel production build succeeded; at 1440×900 the room shows the new materials in dark and light mode, and all 13 material pictures load; /professional, /projects and a 390px phone view load none of them; /resume.pdf is 200 and /no-such-page 404. The speed check was not a full pass (4 of 6 lines inside the limits; the live version against itself 2 of 6); Kurt approved knowing that. Not checked on live: lamp off, a real phone, the picture for computers without 3D.

## 2026-12-25 00:57 — d9b2f0c — Warm sunset light in the 3D room (PR #10, look C part 1)
- By: Claude Code (planner-502c, builder-502, builder-502b), requested by Kurt Fariñas (yes via inbox Q168)
- Card: #502
- Code: 57c6d97 → d9b2f0c (merge of PR #10, feature/creative-look; reviewed at c0f1515)
- Migrations: none
- Backup: none (static site; roll back by redeploying 57c6d97 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app at 1440×900, before and after: /, /professional and /projects return 200 with no console or page errors. After: Vercel production build succeeded; the page serves the same JS and CSS files that were tested; at 00:57 the room shows the sunset window, lamp and bulbs on; /images/room/dark.png is 200 and the removed dark-night.png is 404; /resume.pdf is 200, unchanged. The speed check was not a full pass (5 of 6 lines inside the limits in each of three runs, a different line outside each time); Kurt approved knowing that. Not checked on live: light mode, phones, the picture for computers without 3D.

## 2026-12-18 02:10 — 36a6693 — Résumé matches the updated portfolio (PR #8)
- By: Claude Code (fix-460), requested by Kurt Fariñas (yes via inbox Q420)
- Card: #460
- Code: 8402a87 → 36a6693 (merge of PR #8, fix/resume-match-460; reviewed at 3f6c967; only public/resume.pdf changed)
- Migrations: none
- Backup: none (static site; roll back by redeploying 8402a87 in Vercel)
- Data changes: none
- Verified: read-only checks on https://kurt-farinas-portfolio.vercel.app, before and after: /, /professional and /projects return 200 (3,390 bytes, same page) and /no-such-page is 404, unchanged; /resume.pdf went from 83,545 to 76,441 bytes (the new one-page file, starts with %PDF). Not checked: browser console errors (no code changed, only the PDF) and how the PDF looks in a viewer on the live site.

## 2026-12-17 23:30 — bc1658b — Verve first in Featured Projects (PR #6)
- By: Claude Code (planner-459), requested by Kurt Fariñas; Kurt merged it himself
- Card: #459
- Code: 958ceca → bc1658b (merge of PR #6, fix/verve-first; reviewed at 76bf42e)
- Migrations: none
- Backup: none (static site; roll back by redeploying 958ceca in Vercel)
- Data changes: none
- Verified: Vercel production deployment for bc1658b succeeded. Before and after, on https://kurt-farinas-portfolio.vercel.app at 1440×900: /professional, /projects and / return 200 with no console or page errors; /no-such-page is 404 and /resume.pdf downloads, as before. After: the Professional Featured Projects order is Verve, PIS, WorkForce/DTR, General Merchandise, Better San Jose, Gym, CS Form No. 6; the Verve image loads; no owner name in the served JS. Draft PR #5 (project stacks) was closed without merging at Kurt's request.

## 2026-12-17 21:24 — 958ceca — Portfolio details up to date, Verve added, two projects removed (PR #4)
- By: Claude Code (planner-459), requested by Kurt Fariñas; Kurt clicked Merge himself
- Card: #459
- Code: ce88eb6 → 958ceca (merge of PR #4, feature/portfolio-update; reviewed at ad203c8)
- Migrations: none
- Backup: none (static site; roll back by redeploying ce88eb6 in Vercel)
- Data changes: none
- Verified: Vercel production deployment for 958ceca succeeded. Before and after, on https://kurt-farinas-portfolio.vercel.app at 1440×900: /professional, /projects and / return 200 with no console or page errors, and /no-such-page returns 404 (same as before). After: /projects shows Verve; /resume.pdf is 83,545 bytes, the same as the committed file; /images/projects/verve-landing.png returns 200, and the deleted Job Hunt Ledger and Kanban images return 404. Not checked on live: phone view and the 3D room (no layout change; verifiers passed on the PR preview).

## 2026-12-02 17:19 — 5d50ac9 — Side-switch fixes (PR #3)
- By: Claude Code, requested by Kurt Fariñas
- Card: #283
- Code: ddb8912 → 5d50ac9 (merge of PR #3, fix/side-switch-leftovers)
- Migrations: none
- Backup: none (static site; roll back by redeploying ddb8912 in Vercel)
- Data changes: none
- Verified: Vercel production build for 5d50ac9 succeeded. On https://kurt-farinas-portfolio.vercel.app at 1440×900: after /professional, a reload on /projects stays Professional; Switch to Creative there goes to / with the desk (room) view; a Professional session opening /gear#fragrances opens Gear & Collections and keeps the hash; the live bundle has the "Hear the duck out" hint; / returns 200 and an unknown path 404. Not checked on live: phone view (no layout change).

## 2026-12-02 17:09 — e089d6f — Professional and Creative sides (PR #2)
- By: Claude Code, requested by Kurt Fariñas
- Card: #279
- Code: 1b3b67b → e089d6f (merge of PR #2, feature/professional-creative)
- Migrations: none
- Backup: none (static site; roll back by redeploying 1b3b67b in Vercel)
- Data changes: none
- Verified: Vercel production build for e089d6f succeeded. On https://kurt-farinas-portfolio.vercel.app: /, /professional, /classic, /projects, /after-hours, /gear and /resume.pdf return 200; /no-such-page returns 404 with the noindex page; / sends all four security headers; /assets/index-DcpUcOeM.js (the same bundle Kurt tested on the PR preview) is cached immutable for a year; resume.pdf is 75,319 bytes, the same as the local file; a fresh tab shows the Professional/Creative splash with the proof line. Not checked on live: the duck run and the 3D room (Kurt tested both on the preview build).

## 2026-11-16 15:12 — 32cbe6c — Résumé rewritten with XYZ bullets and ATS formatting
- By: Claude Code, requested by Kurt Fariñas
- Card: #91
- Code: 161816b → 32cbe6c
- Migrations: none
- Backup: none (static site; roll back by redeploying 4fce173 in Vercel)
- Data changes: none
- Verified: git push to main; https://kurt-farinas-portfolio.vercel.app/resume.pdf is 75,319 bytes, the same as the local file. The PDF is one page with selectable text (read back before upload). Not checked: how it renders in a browser PDF viewer on the live site.

## 2026-11-16 14:56 — 161816b — Certificates gallery; résumé lists new certificates
- By: Claude Code, requested by Kurt Fariñas
- Card: #90
- Code: 12b3689 → 161816b
- Migrations: none
- Backup: none (static site; roll back by redeploying 25ebc0f in Vercel)
- Data changes: none
- Verified: git push to main; on https://kurt-farinas-portfolio.vercel.app/ resume.pdf (76,413 bytes) and three sampled certificate images match the local files, and the live JS bundle contains the "Certificates and badges" gallery. Not checked: the gallery on the live site at 375px or in the light theme.

## 2026-11-16 14:47 — 12b3689 — Better San Jose worded as Kurt's own frontend design
- By: Claude Code, requested by Kurt Fariñas
- Card: #89
- Code: 62dad13 → 12b3689
- Migrations: none
- Backup: none (static site; roll back by redeploying 9c2758b in Vercel)
- Data changes: none
- Verified: git push to main; on https://kurt-farinas-portfolio.vercel.app/ resume.pdf is 74,881 bytes, the same as the local file, and the live JS bundle contains "designed and built the frontend". Not checked: the dialog text on the live Projects page.

## 2026-11-16 14:43 — 62dad13 — Fit Job Hunt Ledger screenshot; résumé names Better San Jose
- By: Claude Code, requested by Kurt Fariñas
- Card: #88
- Code: da5fbf3 → 62dad13
- Migrations: none
- Backup: none (static site; roll back by redeploying d7a09c6 in Vercel)
- Data changes: none
- Verified: git push to main; on https://kurt-farinas-portfolio.vercel.app/ the cropped and full Job Hunt Ledger images and resume.pdf (74,888 bytes, now naming Better San Jose in the summary and Projects) match the local files. Not checked: how the cropped image and second slide look on the live Projects page.

## 2026-11-16 14:39 — da5fbf3 — Add Kanban Board and BetterLGU San Jose City projects
- By: Claude Code, requested by Kurt Fariñas
- Card: #86, #87
- Code: 09c24f5 → da5fbf3
- Migrations: none
- Backup: none (static site; roll back by redeploying 1f553c0 in Vercel)
- Data changes: none
- Verified: git push to main; on https://kurt-farinas-portfolio.vercel.app/ resume.pdf (74,721 bytes) and both new optimized images match the local files, and the live JS bundle contains the BetterLGU copy. Not checked: how the two new project cards and dialogs look on the live Projects page in each theme.

## 2026-11-16 14:29 — 09c24f5 — Live-site screenshots; test-count claims removed
- By: Claude Code, requested by Kurt Fariñas
- Card: #85
- Code: 14b6adb → 09c24f5
- Migrations: none
- Backup: none (static site; roll back by redeploying 5d0f7ea in Vercel)
- Data changes: none
- Verified: git push to main; on https://kurt-farinas-portfolio.vercel.app/ resume.pdf, pmpc-workforce.png, boiyets-landing.png, pmpc-pis-landing.webp and pmpc-gen-mdse.jpg are byte-for-byte the same size as the local files, and the live JS bundle no longer contains "119 Passing". Not checked: how the new images look on the live Projects page in each theme.

## 2026-11-16 14:23 — 14b6adb — Refresh PMPC case studies and résumé through Nov 16
- By: Claude Code, requested by Kurt Fariñas
- Card: #84
- Code: b907bd5 → 14b6adb
- Migrations: none
- Backup: none (static site; roll back by redeploying 3923adf in Vercel)
- Data changes: none
- Verified: git push to main; https://kurt-farinas-portfolio.vercel.app/resume.pdf returns 200 at 72,232 bytes (the new file) and the live JS bundle contains the new PIS copy (KaagapayAI). Not checked on the live site: the case-study dialogs in each theme, or the PDF opened in a viewer.

## 2026-11-16 05:12 — 3923adf — Weak GPUs step down sooner; lighter room view
- By: Claude Code, requested by Kurt Fariñas
- Card: #66
- Code: ed7b73e → 3923adf
- Migrations: none
- Backup: none (static site; roll back by redeploying ed7b73e in Vercel)
- Data changes: none
- Verified: Vercel build succeeded; on https://kurt-farinas-portfolio.vercel.app/ at 20x CPU throttle the "Use the lighter view" link appears and switches to the room picture with no canvas; with the GPU disabled the room picture (dusk capture) still loads in both themes with 9 hotspots. The smoothness gain on a real weak-GPU PC is not verified.

## 2026-11-16 04:51 — 83f905a — Room picture for PCs without usable WebGL
- By: Claude Code, requested by Kurt Fariñas
- Card: #66
- Code: eb26308 → 83f905a
- Migrations: none
- Backup: none (static site; roll back by redeploying eb26308 in Vercel)
- Data changes: none
- Verified: Vercel build succeeded; on https://kurt-farinas-portfolio.vercel.app/ with Chromium --disable-gpu --disable-software-rasterizer (both themes) there is no canvas, room/*-night.png.webp loads with 9 hotspots, the Projects hotspot opens Projects in the expanded desktop, Back to desk returns to the picture, and there are no page errors; with the GPU on, the 3D room and projected desktop load as before.

## 2026-11-16 04:19 — 610797a — Cut the desk-load freeze from the monitor snapshot
- By: Claude Code, requested by Kurt Fariñas
- Card: #65
- Code: 4ba3281 → 610797a
- Migrations: none
- Backup: none (static site; roll back by redeploying 4ba3281 in Vercel)
- Data changes: none
- Verified: Vercel build succeeded; live DeskScene-DwSdysc4.js contains the new style list; profile-desk-performance.mjs against https://kurt-farinas-portfolio.vercel.app at 4x CPU throttle shows the worst load frame at 1,267 ms (was about 3,900 ms) and a steady 16.7 ms idle; the monitor overview snapshot renders correctly in dark and light themes.

## 2026-11-16 03:46 — e3bd706 — Preload Classic Portfolio chunk
- By: Claude Code, requested by Kurt Fariñas
- Card: #55
- Code: da120ed → e3bd706
- Migrations: none
- Backup: none (static site; roll back by redeploying da120ed in Vercel)
- Data changes: none
- Verified: Vercel build succeeded; on https://kurt-farinas-portfolio.vercel.app/ at 1440px the ClassicPortfolio-CYlQjNZ1.js chunk downloads without a click, and clicking Classic Portfolio shows the classic page immediately with no blank screen.

## 2026-11-16 02:05 — e6b6a0d — Boot screen, preview polish and lazy-loaded apps
- By: Claude Code, requested by Kurt Fariñas
- Card: #55
- Code: 423a82b → e6b6a0d
- Migrations: none
- Backup: none (static site; roll back by redeploying 423a82b in Vercel)
- Data changes: none
- Verified: Vercel build succeeded; https://kurt-farinas-portfolio.vercel.app/ serves index-D5o06Hs9.js (same as the local build) with the new "Click or press any key to skip." boot text and no old boot buttons; /resume.pdf returns 200.
