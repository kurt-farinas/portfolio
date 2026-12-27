# PMPC contribution copy audit

Reviewed October 15, 2026. Coverage begins September 16, 2026, the user-confirmed handover/employment boundary. This is a contribution-area inventory for portfolio copy, not a new certification of production behavior. Source repositories were read only. Prior deployment records establish the labels below; no operational transactions were performed for this audit.

## PIS

Source root: `C:/xampp/htdocs/peoples-information-system`.

| Contribution area | Evidence reviewed | Copy/status decision |
| --- | --- | --- |
| Petty Cash categories, opening entries, bank deposits/reconciliation, daily report and signatories | CHANGELOG.md, 2.11.0–2.11.2 (September 16) | Include handover-period additions, not ownership of the whole system. |
| Allocation routing and historical balance checks | CHANGELOG.md, 2.11.4 and 2.13.1 | Describe the corrected root-fund/date-aware behavior; omit superseded 2.11.3 allocation guidance. |
| Pending edits, posted corrections, reversals, account-title requests and financial audit | CHANGELOG.md, 2.11.1, 2.11.5, 2.12.0, 2.13.0 | Include grouped review/correction work; do not imply unrestricted edits of approved records. |
| Member-accounting matching, fund moves, archive/restore, batch review and GL scope | CHANGELOG.md, 2.13.0–2.14.0; REQUESTS.md PIS-009, PIS-036–037 | Include implemented workflows; current tracker records selected-batch and GL-scope fixes Live. |
| Request table, submission-date filtering, pagination, dialogs, document reuse and saved-change evidence | REQUESTS.md PIS-001–003, PIS-011, PIS-015–016, PIS-024; CHANGELOG.md 2.17.0 | Replace stale local-only queue claim with deployed improvements. Optional new-transaction documents and mandatory saved-change evidence are distinct. |
| Month controls, office/role permissions, importing, member security | REQUESTS.md PIS-007, PIS-012, PIS-019, PIS-038, PIS-049–050; CHANGELOG.md 2.17.0–2.17.1 | Include reviewed import staging and manual scan entry, not OCR or completed real-source imports. Do not repeat superseded assigned-office-only policy from 2.16.0. |
| Public/auth/member/staff interfaces, photographs and notifications | REQUESTS.md PIS-025–034, PIS-040, PIS-046–047, PIS-051; docs/forest-theme-restoration-2026-10-14.md | Tracker and release note record Live. Notification controls/status UI verified; audible speaker output and all-role/device delivery not established. |
| Navigation, member detail and source-link repairs | REQUESTS.md PIS-038–039, PIS-041, PIS-043–045 | Include maintenance contribution without exposing records or implying historical ledger reconciliation. |

Deferred reconciliation, unstarted report repair, OCR, and unsupported complete compliance claims are excluded. REQUESTS.md includes older local-only narrative alongside newer Live evidence; the newer dated evidence takes precedence.

## WorkForce / DTR

Source root: `C:/xampp/htdocs/pmpc-mngnt-system`.

| Contribution area | Evidence reviewed | Copy/status decision |
| --- | --- | --- |
| Employee/admin attendance UI, punches, corrections, navigation, task/profile/notification refinements, validation, accessibility and performance | CHANGELOG.md handover-period entries above baseline 0.1.0; relevant dashboard, DTR and request source | Describe improvements to inherited functionality, not original creation of payroll/DTR. Do not claim complete WCAG compliance from changelog wording. |
| Individual/bulk PDF repair and effective-dated shift correction | docs/payroll-pdf-live-repair-2026-10-14.md; CHANGELOG.md live shift entry | Confirmed deployed fixes. PDF release explicitly did not deploy the newer office-payroll workflow. |
| Personal schedules, workdays, full-week attendance, absence/rest-day/holiday rules and always-present option | October 15 git subjects and CHANGELOG.md; Employee model, Holiday model, attendance/dashboard/print controllers | Deployed; confirmed live on peoplescoopdtr.online by Kurt on October 16, 2026. Missing-punch absence detection must respect personal workdays, not imply every weekday is a workday. |
| Configured final DTR correction with history/reasons and pending-request protection | CHANGELOG.md October 15 final-check entry and DTR controller/routes; Kurt's confirmation | Deployed; confirmed live on peoplescoopdtr.online by Kurt on October 16, 2026. No private reviewer IDs in portfolio. |
| Office payroll table, late minutes, reviewed deductions, batch confirmation, rounding/snapshots, 13th-month recalculation | CHANGELOG.md latest entries; OfficePayrollCalculator, PayrollController, ThirteenthMonthCalculator; Kurt's confirmation | Describe current table workflow, not superseded three-step review. Deployed; confirmed live on peoplescoopdtr.online by Kurt on October 16, 2026. |
| Monthly Excel and capacity/layout/voucher fixes | CHANGELOG.md; ManagementPayrollExport; docs/payroll-office-rules.md | Current code/changelog overrides stale three-person Main Office capacity in older document. Names-only signatories; no claim of signature pictures in Excel. Deployed; confirmed live on peoplescoopdtr.online by Kurt on October 16, 2026. |
| HR identity review, office assignment/transfer, signatures, finalized-only employee payslips | CHANGELOG.md; AccountSetupService, SubmitAccountSetupRequest; docs/account-setup-and-payslip-release.md | Latest code/changelog requires signature, overriding older optional-signature prose. Deployed; confirmed live on peoplescoopdtr.online by Kurt on October 16, 2026. |

Git dates/subjects corroborate October 15 changes but are not sole authorship or deployment evidence. Baseline inherited features and individual employee details are excluded. Neither an Unreleased heading nor local tests prove a production release or payroll compliance.

## General Merchandise

Source root: `C:/Users/Kurtong/OneDrive - STI College San Jose/Documents/ChatGPT/People’s Coop Gen. Mdse/mobile-work`.

| Contribution area | Evidence reviewed | Copy/status decision |
| --- | --- | --- |
| Navigation, spacing, dashboard/product/report responsive layouts and POS cart preservation | DEPLOYED.md, mobile-changed-files.json, source under resources/js | October 1 deployed mobile improvements, verified at 320/390/768/1024px. POS-specific behavior was checked locally, not with live transactions. |
| Cost × count valuation, explicit zero entries, authorization, stale-stock and finalization safeguards | INVENTORY_MONTHLY_REPORT.md; inventory count source and tests | Implemented and locally verified October 9; not merely proposed and not deployed. |
| Branch/month closing selection, sales/purchases/expenses/profit, completeness and reconciliation, printable report | INVENTORY_MONTHLY_REPORT.md; monthly report source and tests | Implemented locally. Missing evidence stays incomplete; inventory equation is not presented as replacement profit logic. No claim of archived or Excel report exports. |

No deployment evidence supersedes the local-only inventory/report release boundary. Synthetic screenshots remain labelled as local prototypes; no production financial data is added.

## Portfolio integration

Only PMPC descriptive fields change in src/data/projectData.js. Existing cards, classic views, dialogs and simulated terminal consume these shared fields. No component, API, route, dependency, screenshot, outbound link, metadata or hosting configuration change is needed. Existing six-project ordering and inherited badges remain intact.

## Validation

- Production build, theme check and git diff whitespace check passed. Build retains the existing large dynamically loaded scene-chunk warning.
- All 17 test files / 89 tests passed with one worker after concurrent browser runs caused unrelated 5-second unit timeouts. The existing mobile credibility assertion now checks deployed/local wording instead of requiring the superseded unreleased label.
- All 12 PMPC dialog combinations passed at 1440/375px in dark/light: contribution period, inherited attribution, loaded images, reachable final highlights, no modal horizontal overflow, Escape and trigger-focus restoration. Captures: test-results/pmpc-contributions/.
- Additional checks passed for PMPC screenshot lightboxes and nested Escape behavior in both themes, direct PDF response, resume app preview/download, and scene-chunk failure recovery. Classic mode reads the updated shared summaries at desktop and phone widths.
- Full verify-portfolio-ui.mjs was run but stopped at the unrelated After Hours photo-deck double-click expectation (line 290). Full verify-retro-apps.mjs was run twice and stopped at the boot Sound: Off expectation (line 15); the observed shell instead exposes Mute sound after boot. These suites are not reported as passed and their underlying behavior was not changed by this content task.
- Preview: http://127.0.0.1:4174/projects. No commit, push or deployment was performed.

## November 16, 2026 refresh

Scope: contributions September 16–November 16, 2026. Evidence is each system's DEPLOYMENTS.md (PIS read from origin/main, since the checked-out branch is stale), CHANGELOG/REQUESTS, and the General Merchandise report dated October 30, 2026. Scouted read-only; live sites were not checked.

- **PIS**: 177 logged deploys (Oct 22–Nov 16). New: batch register actions, December 31, 2025 opening balances, simpler staff-confirmed member import, member archive/restore, email sign-in, KaagapayAI staff assistant (live Nov 11, Anthropic API; Gemini/Ollama/Qwen trials not adopted), public-site redesign and Home page editor, code audit. Scan-reading (OCR-style) import was removed. Batch actions, email sign-in and Excel Petty Cash entry are logged without a signed-in live check. Every human commit is Kurt's under two identities; three October 28 commits are authored "Claude".
- **WorkForce/DTR**: 99 logged deploys (Oct 17–Nov 13). New: task board, repeating tasks, Today and Dues views, dashboard holidays. Extended: two-punch/half-day rules, effective-dated schedules, four-step payroll wizard, October-layout Excel with sign-offs. The Dues page, Payroll day button and Step 3 screen are logged as not seen live.
- **General Merchandise**: shared stock counting, monthly ending-inventory report, movement journal and month-end balance report are deployed (Oct 29–Nov 10). This supersedes the earlier local-only label for inventory valuation and monthly reports. Payment/refund/stock-batch/offline-sale audit safeguards remain local. "Stale-stock safeguards" has no deploy evidence and was dropped. Mobile widths 320/390/768/1024 were verified for the October 1 release only.
- **Open items**: test-count claims (gym 119 Pest, DepEd 19 PHPUnit, WorkForce 480) were removed from site copy and résumé on Nov 16 at Kurt's request; Job Hunt Ledger is not on the résumé.

## December 17, 2026 refresh (November 17 – December 17)

Scope: contributions since September 16, 2026, with the window now open-ended (shown as "ongoing"). Evidence is each system's DEPLOYMENTS.md entry headings, quoted below; an entry counts as deployed only when it has a Verified line. Most Verified lines are page loads, status codes and read-only checks, not signed-in click-throughs. No people's names or amounts are used.

- **PIS** (about 100 code releases since November 17). New and deployed: "Redesign release: the new look for every screen" (Nov 23; staff pages not walked live); "KaagapayAI Phase 1" through "Phase 2c" and four live-test fix rounds, then Messenger ("KaagapayAI on Facebook Messenger ... public (Meta app Live)", Dec 9; "Not verified: real staff chat on live"); "Google Sheet link switched on" (Nov 23); overdue loans and 2% penalty collection (Nov 25); "Merge tool released" (Nov 25); financial statements counting every account and a CDA-style Statement of Operation (Nov 27); possible-double-entries page and Petty Cash Replenish Fund (Nov 28 – Dec 1); "/privacy" (Dec 6); Savings Deposit interest 6% a year (Dec 9); UI audit fixes in five batches (Dec 11–14); printed forms on PMPC masters (Dec 12); "Record payment page" (Dec 13). **Superseded:** "monthly financial locks with a five-working-day grace period" was replaced on Nov 24 by "No locked months; a reason for past months after the month-end window" (deploy d8615183c). The "613 members" count is stale and no current figure is confirmed, so the site says "all three offices". **Local only, not claimed:** the CASH 2027 sheet sync (card #452). Member photos and the staff profile page (Dec 16–17) are logged only on unmerged docs branches and are not claimed.
- **WorkForce/DTR.** Deployed: "Launch: PMPC WorkForce redesign (Calm look)" (Nov 18) and "Clear feedback on every action, and look D on every page" (Nov 23); "Fill up day, Attendance cutoff filter, cutoff end skips marked holidays" and leave filing with 7 vacation and 7 sick days (Nov 27); "Finalize cutoffs only in order; print a filed leave as CS Form No. 6" (Nov 28); "One payroll for a month" and "Holidays apply to chosen offices and people" (Dec 9); the 13th-month page, printout, Excel layout and download (Dec 15–16); "Payday before the cutoff ends" (Dec 16). **Still true:** the Dues page, Payroll day button and Step 3 screen have no on-screen live check.
- **General Merchandise.** **Superseded:** "audit safeguards are built locally and not deployed" is wrong. "Overhaul: stock correctness, finance reversals, shared-till handover" was deployed Nov 19 with a Verified line (damaged or expired stock not sellable, voids restore original batch layers, audited reversals of expenses and supplier payments, each sale bound to its cashier, shift and time, offline sales held and settled by a manager); the checks were pages and totals, and no sale had arrived after the deploy. Also deployed: count sessions and "Receive a whole delivery at once" (Nov 18), the Owner staff-changes page and "Daily Audit report" (Nov 19–20), "Stock write-offs", "Store GCash: own balance, Owner reconcile, close-shift check" and recurring bills (Dec 2), and "Product price history, visible to all staff" (Dec 9). **Still true:** no entry confirms a live cashier attendance punch through the link, and no entry mentions the scanner or printer.
- **Better San Jose.** No commits after November 13, so nothing new is claimed; the site now shows only the start date (October 29, 2026) and "still improving it", per Kurt.

## December 27, 2026 refresh

Scope: every project story brought up to date and shortened (card #502, part 4b). Sources are each system's DEPLOYMENTS.md on origin/main (dates below), the gym's own code and a local copy of it, and Kurt's answers of December 27. The seven stories went from about 3,590 to about 1,590 words, so older deployed work that is no longer named here was shortened away, not withdrawn, unless it says **Superseded**. No people's names or private amounts are used.

- **PIS.** **Superseded:** "a change to a past month needs a recorded reason" (no reason is asked since Nov 24; the change itself is still recorded). "26 stuck Petty Cash requests" became "every stuck petty cash request was cleared" (the last 12 were closed Dec 17). "Imported the opening balances" became "are in" (Kurt: entered and approved). New: cash flow page, Excel statements and full prints (Dec 21), close the year (Dec 21), new member profile page (Dec 17), package warnings 50 to 0 and a sign-in limit per account (Dec 25). **Still true:** most new pages have no signed-in check on the live site.
- **WorkForce/DTR.** **Superseded:** the "four-step payroll wizard" (payroll is one page like the Excel sheet since Dec 26-27), the "Calm" look (replaced Dec 24), and "half a day" of payroll work (Kurt: about 1 to 2 hours, checking hours and absences included; his own number, no log measures it, and not a result of the one-page payroll, which has not run a real payroll yet). New: yellow boxes for missing items (Dec 26), a corrected day asked about in the next payroll (Dec 27), overtime filed and approved online (Dec 25), 13th month page (Dec 15-25), one menu and new first screens (Dec 24-25), package warnings 90 to 0 (Dec 25).
- **General Merchandise.** **Superseded:** "not a live sale" as the check of the overhaul (the store sells on it every day). New: the till reopens and sells with no internet (Dec 22), cash drawer and GCash counted apart at closing (Dec 24), package warnings 174 to 0 (Dec 25), type a quantity and press Enter to add and pay (Dec 27), the dashboard query from 359 to 55 milliseconds (Dec 22). **Still true:** offline selling, the receipt printer and the scanner are not checked on the store's own devices.
- **Verve.** **Superseded:** "game portal", "public arcade" and "nine dark and colour looks". New: the front page rebuilt with its opening and five chapters (Dec 22), chat themes, undo after deleting a post, full-screen photos, redesigned log in and sign up.
- **CS Form No. 6.** "Owned 100% of frontend" became "I built all the screens" (Kurt). The e-signature is called a signature, not a verified one.
- **Gym.** Only what works from a screen of the Laravel version is claimed for it; each line was tried on December 27 in a local copy with made-up data (three sign-ins, plans, notes, logs, booking request, chat, adding a user and equipment, totals). QR attendance and low-stock alerts belong to the first PHP version and are named so; receipts are no longer claimed. **Superseded:** "86 protected routes" and "Chart.js Analytics".
- **Better San Jose.** Nothing new since November 13; shorter words, and who built what is named.
- **Pictures.** New ones from practice copies; sources in public/images/projects/README.md.
