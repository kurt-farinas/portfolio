# PMPC portfolio screenshot provenance

Updated October 13, 2026. Each entry records its public, synthetic, or local screenshot source.

- `pmpc-pis-landing.webp`: Public https://peoplesmpcoop.com/ landing page captured on October 13, 2026 at 1425×990 from the top of the page, with the first carousel slide selected. The live date/time label is omitted so it does not become stale. No sign-in or private records were involved. This current public landing page replaces the previous screenshot in the card and case study.

- `pmpc-pis.png`: `C:/xampp/htdocs/peoples-information-system/output/admin-editorial-qa/finance-desktop.png`. Local Finance workspace with synthetic records, documented in that QA directory's verification notes. Not a screenshot of real cooperative finances.
- `pmpc-gen-mdse.jpg`: Screenshot of the public https://genmdse.peoplesmpcoop.com/ landing page captured on October 13, 2026 at 1440×900. The page identifies itself as the internal General Merchandise system and includes the public branch-sales graphic as displayed. No sign-in or application actions were used.
- `pmpc-workforce.png`: User-provided WorkForce sign-in screenshot captured October 13, 2026. The employee ID and password fields are empty; no employee or payroll records are shown.
- `pmpc-workforce-dashboard.png`: Retained employee dashboard preview rendered from WorkForce `resources/js/Pages/Employee/Dashboard.jsx` and its EmployeeLayout/UI components using compiled application CSS. Captured at 1440px on October 12 in an isolated loopback preview. Identity is synthetic (Demo Employee, DEMO-001); attendance, tasks, notifications and payroll are empty. No database, credentials, production session or financial records were used. This image is retained but is no longer the selected portfolio screenshot.

Card previews use a 16:10 frame with `contain`; dialogs and lightboxes retain each original image's dimensions and full image.

- Refreshed November 16, 2026 from the live public pages with headless Chrome: `pmpc-pis-landing.webp` (https://peoplesmpcoop.com/, 1425×958, top clock bar cropped), `pmpc-gen-mdse.jpg` (https://genmdse.peoplesmpcoop.com/, 1440×900), `pmpc-workforce.png` (https://peoplescoopdtr.online/ sign-in, 1440×900, empty fields), and `public/boiyets-landing.png` (https://gym-management-systemv2.vercel.app/ landing, 1440×900; shows the demo's published test accounts). No sign-in or private records were used. The gym Admin/Trainer/Client screenshots were not retaken because they need a sign-in.

- `better-san-jose.png`: Public https://sanjose.betternuevaecija.org/ home page captured November 16, 2026 at 1440×900 with headless Chrome. No sign-in or private data. Independent civic site, not the official city website; co-built with Denver Ballesteros (repo https://github.com/denver6000/bettersanjosecity-ne).

- `public/images/certificates/`: Certificate images added November 16, 2026 from Kurt's own files. Claude Academy badges (3) and the TESDA certificate are renders of the issued PDFs; the two AI Dev PH certificates stitch each PDF's two pages into one image and show the account name "kosaki"; the DepEd SIPP OJT certificate is the supplied scan rotated upright and trimmed. Verify links: Claude Academy badges via academy.claude.com/verify, AI Dev PH via course.marwieang.com/verify; TESDA and DepEd have none online (TESDA certificate code SH5x4rOcYA).

- `verve-landing.png`: Public https://verveme.com/ landing page captured December 26, 2026 at 1440×900 with headless Chrome, logged out, after the page's new wording went live ("Don't just scroll. Play."). Nothing was created and no one was signed in; no member, post or signed-in screen is shown. It replaces the December 17 capture.

- Refreshed December 27, 2026 after the new sign-in pages went live (card #549), 1440×900, headless Chrome, not signed in, fields empty: `pmpc-gen-mdse.jpg` (https://genmdse.peoplesmpcoop.com/login) and `pmpc-workforce.png` (https://peoplescoopdtr.online/login). They replace the November 16 captures.

- `pmpc-gen-mdse-count.jpg`: The Store's stock count screen, captured December 27, 2026 at 1440×900 from a local practice copy of the live code (store commit e23fc39), filled only by the store's own made-up seed data (`tests/e2e/practice.mjs`, guide `.claude/skills/verify-store`). No live site, member or staff record. It replaces `pmpc-gen-mdse-prototype.jpg`, the October prototype.
