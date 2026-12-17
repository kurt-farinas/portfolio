/* ========================================
   PROJECT DATA & SITE CONTENT  |  Single Source of Truth
   ======================================== */

export const featuredProjectIds = ['verve', 'pmpcPis', 'pmpcWorkforce', 'pmpcGenMdse', 'betterSanJose', 'gym', 'hris'];

export const projectDetails = {
  pmpcPis: {
    decisionSummary: "Extend financial workflows with traceable corrections, review controls, and clearer staff interfaces.",
    resultSummary: "Deployed accounting safeguards, batch review, opening balances, simpler member import, overdue-loan penalties, CDA-style statements, a duplicate-member merge tool, KaagapayAI for staff and members, and a redesign of every screen.",
    id: "pmpc-pis",
    title: "PMPC People's Information System",
    ticketId: "PMPC · Inherited System",
    roleTag: "Maintenance & Improvements",
    browserStatus: "DEPLOYED IMPROVEMENTS",
    badge: "Inherited System · Contributor",
    cardSummary: "Improve cooperative operations with audited accounting workflows, document controls, reporting, and responsive portals.",
    websiteUrl: "https://peoplesmpcoop.com/",
    desc: "Contributions: since September 16, 2026 (ongoing). My work improves financial operations, review safeguards, loans, member import, the staff and member assistant, and public, member, and staff interfaces.",
    caseStudy: {
      problem: "An inherited, live accounting system used by staff in all three offices. Saved financial records could be changed with little proof of why, the December 31, 2025 opening balances were not in the system, and Petty Cash requests could get stuck between accounting steps.",
      decision: "Add controls around changes instead of rewriting the system: approval-based corrections that keep the original and proposed values, and supporting evidence required only when a saved record changes, so daily entry stays fast. Existing ledger history, roles, and logins stay intact.",
      implementation: "Laravel, React, and Inertia.js. Corrections, reversals, and account-title requests write atomic audit history; no month is locked, but after the month-end window a change to a past month needs a recorded reason; the opening-balance import builds a review that flags ambiguous, duplicate, and broken lines before anything posts; member photos and signatures moved to private storage.",
      tradeoffs: "Historical ledger reconciliation is not claimed as part of this work. Several releases (batch actions, email sign-in, Excel Petty Cash entry, the staff-screen redesign) are logged as deployed without a signed-in live check, and KaagapayAI was not verified in a real staff chat on the live site. The system is inherited, so this covers my contributions, not the whole application.",
      result: "Imported the December 31, 2025 opening balances (28 lines, debits equal credits) and cleared 26 stuck Petty Cash requests by making requests finish their accounting steps automatically. Corrections, past-month reasons, overdue-loan penalties, and batch review are deployed for staff in all three offices."
    },
    highlights: [
      "Petty Cash and daily reporting: introduced separately tracked fund, loan, and collection balances, opening entries, bank deposits and reconciliation, and branded A4 disbursement reports with role-based signatories; refined allocation routing and date-aware balance checks. Later fixes added one-approval account fixes, cancelling stuck requests, and automatic completion of accounting steps.",
      "Accounting corrections: implemented pending Debit/Credit edits, posted-amount review, account-title change requests, and reversal/rebooking safeguards. Original/proposed values, reasons, reviewer decisions, and atomic audit history protect journal and General Ledger consistency.",
      "Review and traceability: added member-accounting tracking and manual matching, audited moves for eligible unjournaled Petty Cash entries, approval-based archive/restore, selected-batch journal approval, batch edit/move/archive and approve/decline actions, and search and paging on the Archive, Petty Cash, and Journal queues.",
      "Statements and opening balances: imported the December 31, 2025 opening balances from the financial-statement workbook, flagging ambiguous, duplicate, and broken lines; added statement review and print improvements, provisional labels for incomplete periods, and a General Ledger rewrite with balances by account type and a year-to-date default.",
      "Request and document workflows: delivered the Petty Cash requests table, submission-day filters, pagination, and review dialogs; added same-category supporting-document reuse, private previews, Remove/Undo controls, and immutable evidence for saved financial changes.",
      "Past-month controls and access: no month is locked; after the month-end window, a change to a past month needs a recorded reason, with audited corrections. Refined role and office authorization while preserving existing approval and administration boundaries. A Branch of Service list in Settings, an offices page for members without one, and before/after values on financial edit requests.",
      "Member operations and security: replaced the import with a simple three-step, staff-confirmed flow with profile suggestions; added member archive/restore, email sign-in, audited temporary passwords, private profile/signature delivery, and removal of a leftover profile page that let a member delete their own record.",
      "Staff and member assistant: KaagapayAI handles staff lookups, actions, and Petty Cash entry from Excel, and request cards for loan payments, time deposits, bank, e-wallet, journal, petty cash, reports, and treasurer reconciliation, on the Anthropic API since November 11, with a staff cost cap. Since December 9 it also answers members on Facebook Messenger. Not verified with a real staff chat on the live site.",
      "Redesign and portals: redesigned every public, member, and staff screen on November 23 (the staff pages were not walked live), then fixed looks, phone layouts, and accessibility in five audit batches. Added a news page with a Home page editor, a visitor counter, personal notification history, and a public privacy notice page; a code audit removed 12 unused packages and 12 dead endpoints.",
      "Loans and collections: overdue loans by member group with an Overdue list, collection of the 2% loan penalty alongside payments, a live side-by-side loan-form preview, a PMPC promissory note and data privacy consent on every loan, printed forms on PMPC masters, and a Record payment page.",
      "Statements and member records: financial statements that count every account, a Statement of Operation grouped the CDA way, a duplicate-member merge tool with undo files, possible-double-entry warnings, a Petty Cash Replenish Fund, and 6% yearly Savings Deposit interest paid semi-annually. A two-way Google Sheet link syncs share capital and savings with the cooperative's sheets, with conflicts reviewed by staff.",
      "Reliability and release scope: these groups have deployment records, but several releases (batch actions, email sign-in, Excel Petty Cash entry, the staff-screen redesign) are logged without a signed-in live check. Historical ledger reconciliation and the scan-reading import are not claimed; the scan-reading path was removed."
    ],
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    previewCallout: {
      label: "PUBLIC SITE",
      note: "The public homepage is shown; internal workflow work is documented in the case study."
    },
    slides: [{ src: "/images/projects/pmpc-pis-landing.webp", label: "People's MPC public landing page with membership, loan calculator, and member login navigation", tab: "Landing page" }]
  },
  verve: {
    decisionSummary: "Design the frontend features of a new social network and community game portal: the landing page, the Lobby feed, colour looks, badges, and staff review screens.",
    resultSummary: "Live at verveme.com. I built the landing page with its opening animation, the Lobby feed redesign, reactions and custom emoji, nine colour looks, badges, the staff review workspace, and a phone pass.",
    id: "verve",
    title: "Verve",
    ticketId: "Live Product · Frontend and UI/UX",
    stamp: "Live · Social Network & Game Portal",
    roleTag: "Frontend and UI/UX Developer",
    statusBadge: '<span class="status-dot-green"></span> Live Product',
    badge: "Frontend and UI/UX · Live Product",
    browserStatus: "LIVE SITE",
    cardSummary: "Frontend and UI/UX developer on a live social network and community game portal: landing page, feed, reactions, colour looks, badges, and staff review screens.",
    stackLine: "Frontend and UI/UX on a live social network and game portal: landing page, Lobby feed, colour looks and badges.",
    desc: "Verve is a live social network and community game portal with profiles, a feed, friends, and a public arcade. I work on the frontend and UI/UX, since November 25, 2026 (ongoing).",
    websiteUrl: "https://verveme.com",
    caseStudy: {
      problem: "A new social network and game portal needed a public face and everyday screens that feel like one product: a first page for visitors, a feed, friends and profile pages, and review screens for the staff who check what is published.",
      decision: "Build my frontend and UI/UX features as one set: a landing page with an opening animation, a redesigned Lobby feed, a set of colour looks, and a phone audit.",
      implementation: "Built with Next.js 16, TypeScript, Tailwind CSS v4, and shadcn/Radix components on Supabase, deployed on Vercel. I built the landing page and its opening animation, the Lobby feed with suggestion swipe rows, an \"Up top\" reaction and custom emoji, nine dark and colour looks with Graphite as the default, Verified and Campus Pioneer badges, the staff review and verification workspace, search suggestions, the friends page, and the profile and post look. A phone audit set a 12 px text floor and a floating tab bar. I also wrote Playwright end-to-end tests.",
      tradeoffs: "This entry covers my frontend and UI/UX work only. The screenshot shows the public landing page; the signed-in screens are not shown, because they hold member content.",
      result: "A live product at verveme.com with my landing page, feed, colour looks, badges, and staff review screens in use, and Playwright end-to-end tests."
    },
    highlights: [
      "Landing page: the public first page with an opening animation.",
      "Lobby feed: a redesigned feed with suggestion swipe rows, an \"Up top\" reaction, and custom emoji.",
      "Colour looks: nine dark and colour looks, with Graphite as the default.",
      "Badges and staff screens: Verified and Campus Pioneer badges, and a staff workspace for the review queue and verification.",
      "Phones: a phone audit with a 12 px text floor and a floating tab bar.",
      "Search, friends, and profiles: search suggestions, the friends page, and the profile and post look.",
      "Tests: Playwright end-to-end tests."
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "shadcn/Radix", "Supabase", "Vercel", "Playwright"],
    previewCallout: {
      label: "PUBLIC LANDING",
      note: "The public landing page, shown logged out; signed-in screens are not shown."
    },
    slides: [
      { src: "/images/projects/verve-landing.png", label: "Verve public landing page, logged out", tab: "Landing page" },
      { src: "/images/projects/verve-lobby.png", label: "Verve Lobby feed with Up top reactions and a game post, shown with a fake test account", tab: "Lobby feed", note: "Up top reactions and game posts in the feed.", focus: { zoom: 1.35, x: 0, y: 28 } },
      { src: "/images/projects/verve-looks.png", label: "Verve colour looks picker in Settings, shown with a fake test account", tab: "Colour looks", note: "Each member picks how Verve looks.", focus: { zoom: 1.25, x: 50, y: 80 } },
      { src: "/images/projects/verve-profile.png", label: "Verve profile page with member badges, shown with a fake test account", tab: "Profile and badges", note: "Verified and Pioneer badges on a profile page.", focus: { zoom: 1.4, x: 15, y: 74 } }
    ]
  },
  pmpcGenMdse: {
    decisionSummary: "Improve mobile retail workflows and build shared stock counting and monthly inventory reports with explicit data-completeness checks.",
    resultSummary: "Deployed mobile improvements, shared stock counting, monthly inventory reports, and the November 19 overhaul of stock correctness, audited finance reversals, shift-bound sales, and offline-sale settlement.",
    id: "pmpc-gen-mdse",
    title: "PMPC General Merchandise",
    ticketId: "PMPC · Inherited Website",
    roleTag: "Maintenance & Development",
    browserStatus: "DEPLOYED IMPROVEMENTS",
    badge: "Inherited Website · Management",
    cardSummary: "Improve mobile retail workflows and build shared stock counting, monthly inventory reports, and audited stock and finance controls.",
    desc: "Contributions: since September 16, 2026 (ongoing). Mobile improvements, shared stock counting, monthly inventory reports, and the November 19 stock-correctness and audit overhaul are deployed.",
    caseStudy: {
      problem: "Cashiers at the cooperative's General Merchandise store had no shared way to count stock and close a month: counts could overlap between cashiers, there was no ending-inventory report, and the inherited system was hard to use on phones.",
      decision: "Let cashiers claim products before counting so counts never overlap, value ending inventory as count quantity × saved cost, and leave missing counts visibly incomplete instead of guessing them.",
      implementation: "Shared stock counting (6 migrations) with product claims, count checks, stock revisions, and draft counts; a per-branch ending-inventory report with a movement journal and month-end balance report, using the September 30 count as the opening balance; a responsive mobile refresh checked at 320, 390, 768, and 1024 pixels; and a November 19 overhaul (4 migrations) that stops damaged or expired stock from being sold, restores the original stock batches when a sale is voided, audits reversals of expenses and supplier payments, binds each sale to its cashier, shift, and time, and holds offline sales for a manager to settle.",
      tradeoffs: "Inventory value is an estimate from saved costs, not replacement profit logic. The live cashier attendance punch, the scanner, and the printer are untested, and the checks after the overhaul were page and total checks, not a live sale.",
      result: "Shared stock counting, monthly ending-inventory reports, the mobile refresh, and the audit overhaul are deployed, so the store can close a month from shared counts with audited stock and finance reversals."
    },
    highlights: [
      "Deployed mobile interfaces: improved sidebar navigation, shell spacing, dashboards, product cards/forms, and profit/inventory report layouts, with larger touch targets, readable inputs, and preserved POS-specific cart behavior.",
      "Deployed shared stock counting: cashiers claim products so counts do not overlap, with count checks, stock revisions, and quarantine fields, plus a restricted, repeat-safe attendance link to WorkForce. No live punch has been exercised through it.",
      "Deployed monthly inventory reports: a per-branch ending-inventory report with saved-cost estimates (count quantity × saved cost), sales and variance totals, an inventory movement journal, a month-end balance report, a September 30 count as opening balance, count roll-back, and draft counts cashiers can record. Missing counts remain visibly incomplete.",
      "Deployed stock correctness and audit safeguards (November 19): damaged or expired stock is not sellable, voids restore the original batch layers, expense and supplier-payment reversals are audited, each sale is bound to its cashier, shift, and time, and offline sales are held and settled by a manager.",
      "Deployed store operations: count sessions with a scan-first count screen, receiving a whole delivery at once, cashier stock Adjust and Edit delivery, an Owner staff-changes review page and Daily Audit report, stock write-offs, Store GCash with its own balance and Owner reconciliation, recurring bills, and a product price history visible to all staff.",
      "Release scope: the mobile release was verified at 320, 390, 768, and 1024 pixels without live transactions. Later releases carry backup and asset-checksum records; the live cashier attendance punch, scanner, and printer are untested."
    ],
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "Vite"],
    previewCallout: {
      label: "PUBLIC LANDING",
      note: "Public landing page for the internal General Merchandise system."
    },
    slides: [
      { src: "/images/projects/pmpc-gen-mdse.jpg", label: "Public landing page for PMPC General Merchandise internal point-of-sale and inventory system", tab: "Landing page" },
      { src: "/images/projects/pmpc-gen-mdse-prototype.jpg", label: "Early local General Merchandise inventory prototype with synthetic data; this screen is not deployed as shown", tab: "Local prototype" }
    ]
  },
  pmpcWorkforce: {
    decisionSummary: "Extend attendance and payroll workflows while preserving employee ownership, HR review, and saved financial history.",
    resultSummary: "Deployed attendance, schedule, task board, four-step payroll wizard, leave filing, one payroll per month, 13th-month page and Excel, the \"Calm\" redesign, and HR account-setup improvements.",
    id: "pmpc-workforce",
    title: "PMPC WorkForce / DTR",
    ticketId: "PMPC · Inherited System",
    roleTag: "Maintenance & Improvements",
    browserStatus: "DEPLOYED IMPROVEMENTS",
    badge: "Inherited System · Contributor",
    cardSummary: "Improve attendance corrections, personal schedules, leave, payroll review, 13th-month pay, management exports, and HR-verified account setup.",
    desc: "Contributions: since September 16, 2026 (ongoing). All contribution groups below are deployed.",
    caseStudy: {
      problem: "In the inherited attendance and payroll system, payroll was prepared one employee at a time through a three-step review, deduction rules had been inferred from spreadsheets that disagreed between offices, and an attendance (DTR) mismatch blocked the save.",
      decision: "Pay hours straight from the DTR in a four-step payroll wizard with one batch per month and cutoff, flag DTR mismatches with notes instead of blocking the save, and have staff confirm each office's deductions instead of inferring them from old workbooks.",
      implementation: "Server-side calculation with peso-cent rounding and saved calculation snapshots, so reopening a cutoff never changes its figures; 13th-month drafts recalculated on the server; monthly Excel exports in management's October layout; schedules moved into effective-dated history and checked against a copy of the live data.",
      tradeoffs: "Pay formulas and the management workbook layout had to stay the same, so the wizard changes the workflow, not the rules. Payroll compliance is not independently certified, and the Dues page, Payroll day button, and Step 3 screen are logged without an on-screen live check.",
      result: "Cut payroll preparation and verification from a full day to about half a day; a finalized run covered 12 employees. Moving 5 schedule rows into effective-dated history was checked against 3,757 live values for 17 employees."
    },
    highlights: [
      "Attendance and self-service: improved employee/admin dashboards, mobile punch controls, four-punch timelines, attendance filters, correction requests, profile/notification interfaces, and responsive navigation. Added two-punch shifts for 12-hour staff, afternoon half days, a double-tap guard, and correcting a day from Attendance records. Strengthened employee ownership and reviewer permissions and reduced unnecessary clock-driven page rendering.",
      "Task board: built employee and admin task boards with private and office-wide tasks, multi-assign, assignment notifications, repeating tasks run by a daily generator, date spans, Today and Doing views, and a Dues page for recurring bills.",
      "Confirmed live fixes: repaired individual and bulk payslip PDFs and applied an effective-dated employee shift correction while preserving recorded punches, hours, saved payroll figures, and draft status.",
      "Deployed schedules and attendance: added personal workdays and shifts with effective-dated schedule history (migrated and checked against a copy of the live data), full Sunday–Saturday attendance weeks with subtotals, upcoming-day labels, elapsed-workday absence detection, rest-day handling, holiday calendars including marking a holiday from the dashboard, and an always-present workday setting with auto-fill.",
      "Deployed final DTR review: added a configured reviewer's full-month correction workflow for recorded, missing, and absent days, with required reasons, before/after history, recalculated status/hours, and pending-request protection.",
      "Deployed payroll preparation: replaced the input table with a four-step payroll wizard that pays hours from the DTR, one batch per month and cutoff, with office assignment, DTR mismatch flags, rate-change checks, peso-cent rounding, saved calculation snapshots, type-over on any number, DOLE holiday-work pay, and server-side 13th-month draft recalculation. Pre-hire payroll days and Export all DTRs were added.",
      "Deployed management exports: implemented monthly Excel workbooks in the October layout with office/cutoff sections, deduction details, typed totals and adjustment columns, sign-offs, a Prepared by signature, and layout/capacity safeguards; corrected workbook formatting and voucher balance.",
      "Calm redesign and feedback: the \"Calm\" look launched November 18 with punch steps on Home and Today, mini punch dots, live hours from the punch, and Rest day and Holiday labels, then reached every page with busy-guards, confirm-before-destroy, errors that focus the field, and download feedback; a top bar and page skeleton replace the full-screen loader.",
      "Leave and cutoffs: leave filing, approval, pay, and a points page with 7 vacation and 7 sick days a year; a filed leave prints as CS Form No. 6; a fill-up day, an attendance cutoff filter, cutoffs finalized only in order, cutoff ends that skip marked holidays, and payday before the cutoff ends.",
      "One payroll per month: a month can be paid as one payroll with full monthly amounts and a correct export table, and holidays apply to chosen offices and people.",
      "13th-month pay: a month-by-month 13th-month page, a printout and an Excel download in the management workbook's layout with signature names, and an editable sheet.",
      "Deployed HR and payslip controls: implemented employee identity confirmation, HR approval/return and office transfers, pre-setup payroll-office assignment, required private signature uploads, and finalized-only employee payslip access while retaining existing credentials, attendance links, and historical payroll.",
      "Reliability and release scope: improved request validation, atomic payroll persistence, loading/navigation behavior, and keyboard/form accessibility. Schedules, task board, final DTR review, the payroll wizard, leave, one-payroll months, the 13th-month page and Excel, the redesign, Excel exports, and HR account setup are deployed. The Dues page, Payroll day button, and Step 3 screen are logged without an on-screen live check. Payroll compliance is not independently certified."
    ],
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS"],
    previewCallout: {
      label: "SIGN-IN",
      note: "WorkForce access screen with empty credential fields; no employee or payroll records shown."
    },
    slides: [{ src: "/images/projects/pmpc-workforce.png", label: "PMPC WorkForce sign-in screen with empty employee ID and password fields; no employee or payroll data shown", tab: "Sign-in screen" }]
  },
  hris: {
    decisionSummary: "Build the React approval and print interfaces on Denver Ballesteros’s Laravel backend.",
    resultSummary: "Delivered the three-role leave workflow; earned a 98/100 OJT rating across 342 logged hours. Frontend ownership only.",
    id: "hris",
    title: "CS Form No. 6 Digitalization System",
    ticketId: "DepEd OJT Project",
    stamp: "98/100 OJT Rating (342 Hrs)",
    roleTag: "Frontend Ownership",
    statusBadge: '<span class="status-dot-amber"></span> Delivered to Division Office',
    badge: "DepEd OJT · Frontend Owner",
    desc: "DepEd San Jose's leave applications (CS Form No. 6) ran on paper, and most of the people filing them are 30 years old and above, so the screens had to stay simple. I owned 100% of frontend development for a web system that digitized the full Applicant → Admin → Approver workflow, replacing manual CS Form No. 6 routing with print-ready PDF output and signature uploads tied directly to the approval chain.",
    cardSummary: "Frontend owner for a three-role DepEd leave workflow built for staff mostly aged 30 and above. Built simple approval screens and print-ready forms.",
    caseStudy: {
      problem: "DepEd San Jose's leave approval process ran entirely on paper: CS Form No. 6 documents were printed, hand-signed, and physically routed between offices. Most users are 30 years old and above, so the interface had to stay clean, easy to read, and not overwhelming.",
      decision: "Implemented the React + Inertia.js frontend for a 3-role workflow (Applicant → Admin → Approver) on Denver Ballesteros's Laravel backend, replacing physical routing with digital state transitions and e-signature stamping.",
      implementation: "Owned 100% of frontend development: form validation, multi-step approval UI, role-gated views, and a print-optimized PDF engine using browser-native print stylesheets with verified e-signature image stamping.",
      tradeoffs: "Used browser-native print CSS for PDF generation instead of a server-side library (wkhtmltopdf/DomPDF) for simpler deployment. Output depends on client browser rendering, which is acceptable for internal division office use.",
      result: "System delivered and deployed to DepEd San Jose Division Office. Earned 98/100 OJT performance rating across 342 logged internship hours. Backend developed by Denver Ballesteros."
    },
    highlights: [
      "Earned a 98/100 Performance Rating across 342 logged OJT internship hours at DepEd San Jose Division Office.",
      "Implemented the frontend for a 3-role workflow: Applicant application submission → Admin verification → Approver digital sign-off.",
      "Print-Optimized PDF Engine: Formatted official CS Form No. 6 documents via browser-native print stylesheets with verified e-signature image stamping.",
      "Owned 100% of frontend development using React, Inertia.js, and Tailwind CSS."
    ],
    stack: ["React", "Inertia.js", "Tailwind CSS", "Laravel", "MySQL"],
    slides: [
      { src: 'hris-admin.png', label: 'Admin Dashboard', tab: 'Admin' },
      { src: 'hris-approver.png', label: 'Approver Interface', tab: 'Approver' },
      { src: 'hris-applicant.png', label: 'Applicant Form', tab: 'Applicant' }
    ]
  },
  gym: {
    decisionSummary: "Rebuild the tightly coupled PHP platform on Laravel rather than patching its security issues individually.",
    resultSummary: "Solo-built and defended the gym platform (my thesis groupmates tested it); the Laravel rebuild adds role-based access, QR attendance, POS, and analytics.",
    id: "gym",
    title: "Boiyet's Fitness Gym Management System",
    ticketId: "Thesis Project & Client Platform",
    stamp: "Laravel 12 Rebuild",
    roleTag: "Solo Full-Stack Developer",
    statusBadge: '<span class="status-dot-green"></span> Live Demo Rebuild',
    badge: "Solo Full-Stack · Laravel 12 Rebuild",
    cardSummary: "Solo rebuilt a gym management thesis platform on Laravel 12 with role-based access, QR attendance, POS, and analytics.",
    stackLine: "Solo-built thesis platform, rebuilt on Laravel 12 with role-based access, QR attendance, and a POS.",
    desc: "A member management and revenue platform I built solo for my thesis; my thesis groupmates tested it. I found security gaps in the first version and rebuilt it: the PHP build had public file storage and missing upload validation. Rearchitected on Laravel 12 with Inertia.js and React, covering 28 domain tables and 86 protected routes (92 total) with role-based access.\n\nBeyond core gym operations, the platform includes a relational workout plan builder (exercises, sets, reps, difficulty tiers), structured nutrition and meal planning with macro tracking, and client-facing progress logging for body metrics and completed workouts, giving trainers and clients a full coaching loop, not just administrative tooling.",
    caseStudy: {
      problem: "The first PHP version of my thesis had security gaps I found later: publicly accessible file storage, missing upload validation, no CSRF protection, and raw SQL queries vulnerable to injection.",
      decision: "Full rebuild on Laravel 12 with Inertia.js and React rather than patching. The original architecture made incremental fixes impractical because routing, auth, and data access were tightly coupled with no separation of concerns.",
      implementation: "Designed 28 normalized domain tables from scratch. Implemented 86 protected routes across 92 total with RBAC gates (Admin, Trainer, Client). Built contactless QR attendance with a 5-minute (300-second) server-side attendance state machine (checks in, returns 'already checked in' on repeat scans within 5 minutes, checks out and calculates duration after 5 minutes), POS with receipt generation, Chart.js analytics dashboards, and streamed CSV report exports with UTF-8 BOM for Excel/Sheets compatibility.",
      tradeoffs: "A full rebuild took longer than patching would have. Justified because the original had no middleware, and adding security retroactively would have required rewriting most controllers anyway.",
      result: "All original thesis features preserved with proper security (CSRF, validated uploads, private storage, parameterized queries). Public repository available for code inspection."
    },
    demoUrl: "https://gym-management-systemv2.vercel.app/",
    codeUrl: "https://github.com/kurt-farinas/gym-management-systemv2",
    highlights: [
      "Security-Driven Full-Stack Rebuild: Rearchitected on Laravel 12 with Inertia.js and React, covering 28 domain tables and 86 protected routes (92 total) with strict role-based access.",
      "Server-Side QR Attendance State Machine: 5-minute (300-second) server-side state machine that checks in, returns 'already checked in' on repeat scans within 5 minutes, and checks out with duration calculation after 5 minutes.",
      "Chart.js Analytics & Financials: Interactive revenue trend curves, expense breakdowns, net profit tracking, and member BMI/strength progress dashboards.",
      "POS Receipts & Streamed CSV Reports: POS receipt generation alongside streamed CSV financial reports with UTF-8 BOM for Excel/Sheets compatibility."
    ],
    stack: ["Laravel 12", "Inertia.js", "React", "Tailwind CSS", "MySQL", "QR"],
    slides: [
      { src: '/boiyets-landing.png', label: "Boiyet's Gym Landing Page", tab: 'Landing' },
      { src: '/gym-admin.png', label: 'Admin Dashboard · Financials & User Access', tab: 'Admin', note: 'Admin dashboard: revenue, expenses, and user access.' },
      { src: '/gym-trainer.png', label: 'Trainer Portal · Schedules & Client Tracking', tab: 'Trainer', note: 'Trainer portal: schedules and client tracking.' },
      { src: '/gym-client.png', label: 'Client Portal · QR Attendance & Profile', tab: 'Client', note: 'Client portal: QR attendance and profile.' }
    ]
  },
  betterSanJose: {
    decisionSummary: "Rebuild the frontend of a civic portal so residents can find services, scholarships, and business tax information in English and Filipino.",
    resultSummary: "Live site for San Jose City, Nueva Ecija, co-built with Denver Ballesteros. I designed and built the frontend.",
    id: "better-san-jose",
    title: "Better San Jose (BetterLGU)",
    ticketId: "Civic Portal · Co-built",
    stamp: "Live · Independent Civic Site",
    roleTag: "Frontend Co-Developer",
    statusBadge: '<span class="status-dot-green"></span> Live Civic Portal',
    badge: "Co-built · Frontend Lead",
    browserStatus: "LIVE SITE",
    cardSummary: "Co-built a live bilingual civic portal for San Jose City, Nueva Ecija. I designed and built the frontend; Denver Ballesteros built the weather, business-tax, and scholarship features.",
    desc: "Better San Jose (BetterLGU) is an independent civic portal for San Jose City, Nueva Ecija, with English and Filipino pages for city services, business taxes, scholarships, officials, and live weather. It is not the official city website, and says so on every page. I co-built it with Denver Ballesteros: he built the live weather-station proxy, the business tax pages and estimator, and the scholarship lookup; I designed and built the frontend since October 29, 2026, and I'm still improving it.",
    websiteUrl: "https://sanjose.betternuevaecija.org/",
    codeUrl: "https://github.com/denver6000/bettersanjosecity-ne",
    caseStudy: {
      problem: "Residents of San Jose City had services, tax schedules, and city contacts spread across separate pages, with no English and Filipino version in one place, and the portal needed a frontend of its own.",
      decision: "Design the frontend around what residents come to do, with an \"I need to\" finder and site-wide search, with a design system of its own.",
      implementation: "Built with Next.js, React, and TypeScript and exported as a static site. I designed the home page and hero, wrote the design tokens, header, footer, and component styles, added English and Filipino translations across the pages, built an accent-insensitive bilingual search, added real city officials, offices, and hotlines from the city's website, and worked on accessibility and performance.",
      tradeoffs: "The site is static and deliberately not an official city site. Live weather comes from a small PHP proxy that Denver built, and it falls back to a forecast when the station is offline.",
      result: "A live site at sanjose.betternuevaecija.org with a public repository. The deploy log records the releases, and the footer credits Denver Ballesteros and me."
    },
    highlights: [
      "Frontend Design: home page, illustrated hero, an \"I need to\" service finder, and a shared header and footer, with its own design tokens and stylesheets.",
      "Bilingual Site: English and Filipino translations across the home, inner, business tax, scholarship, and error pages, plus an accent-insensitive search that works in both languages.",
      "Real City Information: officials, offices, and hotlines taken from the city's website and shown on contact and office pages.",
      "Accessibility and Performance: visible focus, 44px phone targets, heading order and accessible names, self-hosted fonts, a trimmed icon set, and a responsive hero image.",
      "Co-built Scope: Denver Ballesteros built the weather-station proxy, the business tax pages and estimator, the scholarship lookup, and the Hostinger deploy; this is not the official city website."
    ],
    stack: ["Next.js", "React", "TypeScript", "PHP", "Hostinger"],
    slides: [
      { src: "/images/projects/better-san-jose.png", label: "Better San Jose (BetterLGU) home page with hero, search, and an I need to service finder", tab: "Home page" }
    ]
  }
};

export const timelineData = [
  {
    id: "pmpc-role",
    date: "SEP 16, 2026 – PRESENT",
    title: "Junior Full-Stack Developer | People's Multi-Purpose Cooperative",
    desc: "Work on the People's Information System, WorkForce / DTR, and General Merchandise website. Project entries describe my contributions and separate deployed from local work.",
    badge: "CURRENT ROLE",
    isFeatured: true
  },
  {
    id: "verve-role",
    date: "NOV 2026 – PRESENT",
    title: "Frontend and UI/UX Developer | Verve",
    desc: "Frontend and UI/UX work on a live social network and community game portal: landing page, Lobby feed, colour looks, badges, and staff review screens.",
    badge: "LIVE PRODUCT",
    isFeatured: true
  },
  {
    id: "better-san-jose-role",
    date: "OCT 2026 – PRESENT",
    title: "Frontend Co-Developer | Better San Jose (BetterLGU)",
    desc: "Designed and built the frontend of a live bilingual (English/Filipino) civic portal for San Jose City, Nueva Ecija, co-built with Denver Ballesteros, and still improving it.",
    badge: "LIVE CIVIC PORTAL",
    isFeatured: true
  },
  {
    id: 1,
    date: "SEP 2022 – JUL 2026",
    title: "BS Computer Science | STI College San Jose",
    desc: "Coursework included software engineering, database architecture, and object-oriented programming.",
    badge: "PRESIDENTIAL LIST (2022)",
    isFeatured: true
  },
  {
    id: 2,
    date: "FEB - MAR 2026 (342 HOURS)",
    title: "Software Developer Intern (OJT) | DepEd San Jose",
    desc: "Led the React, Inertia.js, and Tailwind CSS frontend for three approval roles, e-signatures, and print-ready forms. Denver Ballesteros developed the Laravel backend. Earned a 98/100 OJT rating.",
    badge: "98/100 OJT RATING",
    isFeatured: true
  },
  {
    id: 3,
    date: "NOVEMBER 2025",
    title: "Gym Management System | Thesis Defense (Defended)",
    desc: "Solo-built and defended a PHP/MySQL gym system with Admin, Trainer, and Client portals, low-stock POS alerts, and QR attendance with duplicate-scan protection; my thesis groupmates tested it.",
    badge: "THESIS DEFENDED",
    isFeatured: true
  }
];

export const awardsData = [
  {
    id: "thinkquest-champ",
    title: "ThinkQuest Champion | Tagisan ng Talino",
    issuer: "STI College San Jose · School Level · Mar 2025",
    category: "Academic Competition",
    isChampion: true
  },
  {
    id: "alumni-president",
    title: "Alumni President | Batch 2026 Graduates",
    issuer: "STI College San Jose · Batch 2026",
    category: "Leadership",
    isChampion: false
  },
  {
    id: "cisco-cyber",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy · Sep 2025",
    category: "Industry Certification",
    isChampion: false
  },
  {
    id: "java-oracle",
    title: "Java Fundamentals | Terms 1 & 2",
    issuer: "Oracle Academy · 2023",
    category: "Technical Certification",
    isChampion: false
  },
  {
    id: "deped-sipp",
    title: "DepEd SIPP OJT Certificate of Completion",
    issuer: "DepEd Schools Division Office of San Jose City · Feb - Mar 2026",
    category: "Internship Credential",
    isChampion: false
  }
];

export const certificatesData = [
  {
    id: "claude-ai-capabilities",
    title: "AI capabilities and limitations",
    issuer: "Claude Academy · Course completion badge",
    date: "Nov 16, 2026",
    image: "/images/certificates/claude-academy-ai-capabilities-limitations.png",
    alt: "Claude Academy course completion badge: AI capabilities and limitations, presented to Kurt Vincent F. Fariñas",
    verifyUrl: "https://academy.claude.com/verify/e3a993e086f09c8806d42329e77232e5"
  },
  {
    id: "claude-ai-fluency",
    title: "AI Fluency: Framework and foundations",
    issuer: "Claude Academy · Course completion badge",
    date: "Nov 16, 2026",
    image: "/images/certificates/claude-academy-ai-fluency.png",
    alt: "Claude Academy course completion badge: AI Fluency, Framework and foundations, presented to Kurt Vincent F. Fariñas",
    verifyUrl: "https://academy.claude.com/verify/a70af94a367bb252c3d9ee389f8287c3"
  },
  {
    id: "claude-human-agent-teams",
    title: "Building effective human-agent teams (beta)",
    issuer: "Claude Academy · Course completion badge",
    date: "Nov 16, 2026",
    image: "/images/certificates/claude-academy-human-agent-teams.png",
    alt: "Claude Academy course completion badge: Building effective human-agent teams (beta), presented to Kurt Vincent F. Fariñas",
    verifyUrl: "https://academy.claude.com/verify/d34ab0ed4d3054ee948791585895a549"
  },
  {
    id: "tesda-ai",
    title: "Fundamentals of Artificial Intelligence",
    issuer: "TESDA Online Program · Certificate of Completion",
    date: "Nov 9, 2026",
    image: "/images/certificates/tesda-fundamentals-of-ai.png",
    alt: "TESDA Online Program certificate of completion for Fundamentals of Artificial Intelligence, issued to Kurt Vincent Fernando Fariñas, certificate code SH5x4rOcYA"
  },
  {
    id: "aidev-all-four",
    title: "Fundamentals of AI-Driven Development",
    issuer: "AI Dev PH (Discord community) · All four courses",
    date: "Oct 19, 2026",
    image: "/images/certificates/ai-dev-ph-all-four.png",
    alt: "AI Dev PH certificate of completion for completing all four AI Dev PH courses, issued to the kosaki account",
    verifyUrl: "https://course.marwieang.com/verify/MWA-UJ6C-W2SH"
  },
  {
    id: "aidev-fundamentals",
    title: "Fundamentals of AI-Driven Development",
    issuer: "AI Dev PH (Discord community) · Building and shipping software with AI",
    date: "Oct 16, 2026",
    image: "/images/certificates/ai-dev-ph-fundamentals.png",
    alt: "AI Dev PH certificate of completion for the course on building and shipping software with AI, issued to the kosaki account",
    verifyUrl: "https://course.marwieang.com/verify/MWA-LXG3-JCY9"
  },
  {
    id: "deped-sipp-ojt",
    title: "DepEd SIPP OJT Certificate of Completion",
    issuer: "DepEd Schools Division of San Jose City · Feb 2 – Mar 31, 2026",
    date: "Apr 23, 2026",
    image: "/images/certificates/deped-sipp-ojt.jpg",
    alt: "Department of Education Schools Division of San Jose City certificate of completion for the On-The-Job Training Program under the Student Internship Program, given to Kurt Vincent F. Fariñas on April 23, 2026"
  }
];

export const gearCatalogData = [
  {
    id: "mchose-ace60",
    title: "MCHOSE Ace 60 Pro",
    category: "Keyboard",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    specs: "Magnetic Switches · 0.005mm RT Accuracy · 8K Polling · 0.1ms Latency · Hot-Swappable",
    desc: "Hall effect magnetic switch keyboard customized for rapid actuation, 8,000Hz polling rate, ultra-low input latency, and tactile typing precision during engineering & gaming.",
    icon: "keyboard",
    tags: ["Hall Effect", "0.005mm RT", "8K Polling", "0.1ms Latency"],
    url: "https://shopee.ph/MCHOSE-Ace60-Pro-Hall-Effect-Magnetic-Switch-Gaming-Keyboard-0.1ms-Latency-0.005mm-RT-Accuracy-8K-Polling-Rate-RGB-Hot-swappable-Gaming-Keyboard-i.1545423268.44003548801?extraParams=%7B%22display_model_id%22%3A290295496052%2C%22model_selection_logic%22%3A3%7D",
    featured: true,
    images: [
      {
        src: "/images/outside/mchose-ace60.jpg",
        caption: "MCHOSE Ace 60 Pro — Magnetic switches with 0.005mm rapid trigger accuracy and 8K polling",
        alt: "MCHOSE Ace 60 Pro Keyboard Overview"
      },
    ]
  },
  {
    id: "attack-shark-x6",
    title: "Attack Shark X6",
    category: "Mouse",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    specs: "PAW3395 Sensor · 49g Ultralight · Tri-Mode Wireless · RGB Magnetic Dock",
    desc: "Tri-mode wireless gaming mouse equipped with PixArt PAW3395 flagship optical sensor and magnetic quick-charge dock.",
    icon: "mouse",
    tags: ["PAW3395", "49g", "Tri-Mode Wireless", "RGB Dock"],
    url: "https://shopee.ph/Attack-Shark-X6-Wireless-Ergonomic-Gaming-Mouse-Adjustable-DPI-Wired-2.4G-Bluetooth-High-Precision-Rechargeable-Mice-i.1672861652.40931474667?extraParams=%7B%22display_model_id%22%3A426019836346%2C%22model_selection_logic%22%3A3%7D",
    featured: false,
    images: [
      {
        src: "/images/outside/attack-shark-x6.jpg",
        caption: "Attack Shark X6 on magnetic RGB fast-charging dock",
        alt: "Attack Shark X6 Wireless Mouse"
      }
    ]
  },
  {
    id: "koorui-24e3",
    title: "Koorui G2411P (24E3 V2)",
    category: "Display",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    specs: "24\" FHD 1080p · 200Hz IPS · 1ms MPRT · FreeSync / G-Sync · Powered by HKC",
    desc: "High-refresh 200Hz FHD IPS panel delivering smooth frame pacing, accurate color reproduction, and zero screen tearing for engineering workflows and tactical gaming.",
    icon: "display",
    tags: ["200Hz IPS", "1ms MPRT", "FHD 1080p", "FreeSync"],
    url: "https://shopee.ph/Koorui-G2411P-(24E3-V2-powered-by-HKC)-24-Monitor-G2711P-27-FHD-IPS-200Hz-GamingMonitor-COD-i.199257947.20253645196?extraParams=%7B%22display_model_id%22%3A247851053729%2C%22model_selection_logic%22%3A3%7D",
    featured: false,
    images: [
      {
        src: "/images/outside/koorui-24e3.jpg",
        caption: "Koorui G2411P 200Hz IPS — Crisp text rendering and fast motion clarity",
        alt: "Koorui G2411P Display"
      }
    ]
  },
  {
    id: "salnotes-zero",
    title: "7Hz Salnotes Zero",
    category: "Audio",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    specs: "10mm Dynamic Driver · Metal Faceplate · 0.78mm 2-Pin Detachable Cable · Hi-Fi Tuning",
    desc: "In-Ear Monitors tuned with neutral sound signature for acoustic clarity, spatial awareness, and fatigue-free listening across long coding sessions.",
    icon: "audio",
    tags: ["10mm Driver", "Detachable Cable", "Hi-Fi Tuning", "IEM"],
    url: "https://shopee.ph/7Hz-Salnotes-Zero-TYPE-C-3.5mm-10mm-Dynamic-Driver-In-Ear-Earphone-HIFI-Audio-Music-Earbuds-Headset-0.78mm-Detachable-Cable-i.418622941.23676487815?extraParams=%7B%22display_model_id%22%3A59687074016%2C%22model_selection_logic%22%3A3%7D",
    featured: false,
    images: [
      {
        src: "/images/outside/salnotes-zero.jpg",
        caption: "7Hz Salnotes Zero IEMs with custom braided 2-pin cable",
        alt: "7Hz Salnotes Zero In-Ear Monitors"
      }
    ]
  },
  {
    id: "fifine-k678",
    title: "FIFINE K678",
    category: "Microphone",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    icon: "audio",
    featured: false,
    images: [
      {
        src: "/images/outside/fifine-k678.png",
        caption: "FIFINE K678 on a boom arm",
        alt: "FIFINE K678 microphone mounted on a black boom arm"
      }
    ]
  },
  {
    id: "asus-tuf-a15",
    title: "ASUS TUF Gaming A15 (2023)",
    category: "Compute & Battlestation",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    specs: "AMD Ryzen 7 · NVIDIA GeForce RTX 40-Series · 144Hz FHD · MUX Switch + Advanced Optimus",
    desc: "My primary development and gaming battlestation engineered for high-performance compile cycles and high-intensity gaming.",
    icon: "laptop",
    tags: ["Ryzen 7", "RTX 40-Series", "MUX Switch", "Dev Rig"],
    url: "https://www.asus.com/ph/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a15-2023/",
    featured: true,
    images: [
      {
        src: "/images/outside/asus-tuf-a15.jpg",
        caption: "ASUS TUF Gaming A15 (2023) — Primary development and gaming powerhouse",
        alt: "ASUS TUF Gaming A15 (2023) Battlestation Rig"
      }
    ]
  },
  {
    id: "iphone-11",
    title: "iPhone 11",
    category: "Mobile Device",
    section: "desk",
    sectionTitle: "Desk Setup and Gear",
    specs: "Liquid Retina HD Display · A13 Bionic · 4K Video · Viewport Testing",
    desc: "Everyday communications device and handheld viewport for verifying responsive web builds, mobile layouts, and touch UX.",
    icon: "smartphone",
    tags: ["A13 Bionic", "Liquid Retina", "Mobile Testing", "iOS"],
    url: "https://support.apple.com/kb/SP804",
    featured: false,
    images: [
      {
        src: "/images/outside/mobile-device.jpg",
        caption: "iPhone 11 — Handheld viewport for mobile layout inspection and responsive testing",
        alt: "iPhone 11 Mobile Testing Device"
      }
    ]
  },
  {
    id: "gym-kit",
    title: "Gym & Progressive Training Kit",
    category: "Fitness & Health",
    section: "edc",
    sectionTitle: "Snapshots",
    specs: "Lifting Straps · Protein Shaker · Progressive Overload Logbook",
    desc: "The physical discipline behind the thesis. Regular barbell and dumbbell training that directly inspired the architecture of Boiyet's Gym Management System.",
    icon: "dumbbell",
    tags: ["Push/Pull/Legs", "Progressive Overload", "Thesis Origin"],
    url: null,
    featured: true,
    images: [
      {
        src: "/images/outside/gym-training.jpg",
        caption: "Barbell station & training setup — The offline consistency engine",
        alt: "Gym Training & Progressive Overload"
      },
      {
        src: "/images/outside/gym-gear.jpg",
        caption: "Heavy-duty lifting straps, shaker, and workout logs",
        alt: "Lifting Essentials"
      }
    ]
  },
  {
    id: "tactical-gaming",
    title: "Tactical & Sandbox Setup",
    category: "Tactical Gaming",
    section: "edc",
    sectionTitle: "Snapshots",
    specs: "Tactical Team Play · Logic Sandboxes · Low-Latency Voice Channels",
    desc: "Strategy, team coordination, and logic puzzle sandboxes for unwinding after intense coding sessions with friends.",
    icon: "gamepad",
    tags: ["Tactical Play", "Sandbox Building", "Voice Comms", "Team Strategy"],
    url: null,
    featured: false,
    images: [
      {
        src: "/images/outside/gaming-setup.jpg",
        caption: "Tactical and sandbox session environment with low-latency comms",
        alt: "Tactical Gaming Rig Setup"
      }
    ]
  },
  {
    id: "hawas-ice",
    title: "Rasasi Hawas Ice",
    category: "Fresh Aquatic & Citrus",
    section: "rituals",
    sectionTitle: "Fragrance Collection",
    specs: "Frozen Apple · Italian Bergamot · Lemon · Star Anise · Plum · Ambergris",
    desc: "Crisp icy aquatic fragrance opening with frosty apple and bright citrus, drying down into smooth ambergris, driftwood, and clean musk.",
    icon: "perfume",
    tags: ["Frozen Apple", "Italian Bergamot", "Ambergris", "Beast Mode"],
    url: "https://shopee.ph/Dubai-Shop-Hawas-Ice-Her-Tropical-Perfumes-i.325803687.24497320511?extraParams=%7B%22display_model_id%22%3A321003737550%2C%22model_selection_logic%22%3A3%7D",
    featured: true,
    images: [
      {
        src: "/images/outside/hawas-ice.jpg",
        caption: "Rasasi Hawas Ice — Icy frozen apple, Italian citrus, and ambergris",
        alt: "Rasasi Hawas Ice Perfume Bottle"
      }
    ]
  },
  {
    id: "afnan-sce",
    title: "Afnan Supremacy Collector's Edition",
    category: "Smoky Fruity Chypre",
    section: "rituals",
    sectionTitle: "Fragrance Collection",
    specs: "Pineapple · Blackcurrant · Apple · White Birch · Smoke · Ambergris · Oakmoss",
    desc: "Extrait de parfum featuring bold pineapple and blackcurrant balanced by smoky birch wood, earthy oakmoss, and rich ambergris.",
    icon: "perfume",
    tags: ["Pineapple", "Blackcurrant", "Smoky Birch", "Extrait de Parfum"],
    url: "https://shopee.ph/Afnan-Supremacy-Collectors-Edition-EDP-Perfume-100ML-i.325803687.44858179840?extraParams=%7B%22display_model_id%22%3A356401554492%2C%22model_selection_logic%22%3A3%7D",
    featured: false,
    images: [
      {
        src: "/images/outside/afnan-sce.jpg",
        caption: "Afnan Supremacy Collector's Edition — Smoky pineapple, birch, and oakmoss",
        alt: "Afnan Supremacy Collector's Edition Bottle"
      }
    ]
  },
  {
    id: "liquid-brun",
    title: "Liquid Brun · French Avenue",
    category: "Warm Spicy Gourmand",
    section: "rituals",
    sectionTitle: "Fragrance Collection",
    specs: "Bourbon Vanilla · Cinnamon · Orange Blossom · Cardamom · Praline · Guaiac Wood",
    desc: "Luxurious warm spicy profile inspired by PdM Althair with creamy bourbon vanilla, toasted cinnamon, orange blossom, and rich woody undertones.",
    icon: "perfume",
    tags: ["Bourbon Vanilla", "Cinnamon", "Althair DNA", "Warm Gourmand"],
    url: "https://shopee.ph/Liquid-Brun-100ML-l-Limited-Edition-150ML-by-French-Avenue-(PDM-Althair)-i.325803687.40556445433?extraParams=%7B%22display_model_id%22%3A345664012222%2C%22model_selection_logic%22%3A3%7D",
    featured: true,
    images: [
      {
        src: "/images/outside/liquid-brun.jpg",
        caption: "Liquid Brun by French Avenue — Bourbon vanilla, toasted cinnamon, and praline",
        alt: "Liquid Brun French Avenue Bottle"
      }
    ]
  },
  {
    id: "jaguar-red",
    title: "Jaguar Classic Red",
    category: "Fruity Aromatic Wood",
    section: "rituals",
    sectionTitle: "Fragrance Collection",
    specs: "Raspberry · Blueberry · Bergamot · Jasmine · Cedarwood · Amber · Tonka Bean",
    desc: "Smooth dynamic daily wear opening with tart red and blue berries, deepening into cedarwood, warm amber, and creamy tonka bean.",
    icon: "perfume",
    tags: ["Red Berries", "Warm Amber", "Cedarwood", "Daily Scent"],
    url: "https://shopee.ph/Jaguar-Classic-Red-Jaguar-for-men-i.220864586.26781305475?extraParams=%7B%22display_model_id%22%3A215932815162%2C%22model_selection_logic%22%3A3%7D",
    featured: false,
    images: [
      {
        src: "/images/outside/jaguar-red.jpg",
        caption: "Jaguar Classic Red — Sweet berries, cedarwood, and tonka bean",
        alt: "Jaguar Classic Red Perfume Bottle"
      }
    ]
  }
];

export const snapshotsDeckData = [
  {
    id: "deck-photo-1",
    title: "After Hours Snapshot 01",
    subtitle: "A view from above",
    date: "Snapshot 01",
    src: "/images/outside/1.jpg",
    alt: "Aerial view over mountain terraces",
    caption: "After Hours snapshot 01"
  },
  {
    id: "deck-photo-2",
    title: "After Hours Snapshot 02",
    subtitle: "A quiet moment away from the screen",
    date: "Snapshot 02",
    src: "/images/outside/2.jpg",
    alt: "After Hours personal snapshot 02",
    caption: "After Hours snapshot 02"
  },
  {
    id: "deck-photo-3",
    title: "After Hours Snapshot 03",
    subtitle: "A personal view beyond the IDE",
    date: "Snapshot 03",
    src: "/images/outside/3.jpg",
    alt: "After Hours personal snapshot 03",
    caption: "After Hours snapshot 03"
  },
  {
    id: "deck-photo-4",
    title: "After Hours Snapshot 04",
    subtitle: "Small details from the day",
    date: "Snapshot 04",
    src: "/images/outside/4.jpg",
    alt: "After Hours personal snapshot 04",
    caption: "After Hours snapshot 04"
  },
  {
    id: "deck-photo-5",
    title: "After Hours Snapshot 05",
    subtitle: "A meal shared away from the desk",
    date: "Snapshot 05",
    src: "/images/outside/5.jpg",
    alt: "A shared meal and drink",
    caption: "After Hours snapshot 05"
  },
  {
    id: "deck-photo-6",
    title: "After Hours Snapshot 06",
    subtitle: "A different kind of screen time",
    date: "Snapshot 06",
    src: "/images/outside/6.jpg",
    alt: "After Hours personal snapshot 06",
    caption: "After Hours snapshot 06"
  },
  {
    id: "deck-photo-7",
    title: "After Hours Snapshot 07",
    subtitle: "Life outside the workbench",
    date: "Snapshot 07",
    src: "/images/outside/7.jpg",
    alt: "After Hours personal snapshot 07",
    caption: "After Hours snapshot 07"
  },
  {
    id: "deck-photo-8",
    title: "After Hours Snapshot 08",
    subtitle: "Another frame from the archive",
    date: "Snapshot 08",
    src: "/images/outside/8.jpg",
    alt: "After Hours personal snapshot 08",
    caption: "After Hours snapshot 08"
  },
  {
    id: "deck-photo-9",
    title: "After Hours Snapshot 09",
    subtitle: "The setup after the sprint",
    date: "Snapshot 09",
    src: "/images/outside/9.jpg",
    alt: "A development and gaming setup",
    caption: "After Hours snapshot 09"
  },
  {
    id: "deck-photo-10",
    title: "After Hours Snapshot 10",
    subtitle: "Between sets at the gym",
    date: "Snapshot 10",
    src: "/images/outside/10.jpg",
    alt: "Kurt taking a mirror selfie at the gym, framed by a weight machine",
    caption: "After Hours snapshot 10"
  },
  {
    id: "deck-photo-11",
    title: "After Hours Snapshot 11",
    subtitle: "A gaming café session with friends",
    date: "Snapshot 11",
    src: "/images/outside/11.jpg",
    alt: "Kurt and three friends wearing headsets at a gaming café",
    caption: "After Hours snapshot 11"
  },
  {
    id: "deck-photo-12",
    title: "After Hours Snapshot 12",
    subtitle: "Another round at the gaming café",
    date: "Snapshot 12",
    src: "/images/outside/12.jpg",
    alt: "Kurt and three friends with headsets at gaming café computers",
    caption: "After Hours snapshot 12"
  },
  {
    id: "deck-photo-13",
    title: "After Hours Snapshot 13",
    subtitle: "Small figures on a window ledge",
    date: "Snapshot 13",
    src: "/images/outside/13.jpg",
    alt: "Two small ceramic figurines on a dark wooden ledge beside a window",
    caption: "After Hours snapshot 13"
  },
  {
    id: "deck-photo-14",
    title: "After Hours Snapshot 14",
    subtitle: "A seminar day with the laptop",
    date: "Snapshot 14",
    src: "/images/outside/14.jpg",
    alt: "A laptop and mouse on a wooden desk in a seminar room with a presentation on screen",
    caption: "After Hours snapshot 14"
  },
  {
    id: "deck-photo-15",
    title: "After Hours Snapshot 15",
    subtitle: "Ramen worth the detour",
    date: "Snapshot 15",
    src: "/images/outside/15.jpg",
    alt: "A bowl of black ramen with pork belly, a soft-boiled egg and green onions",
    caption: "After Hours snapshot 15"
  },
  {
    id: "deck-photo-16",
    title: "After Hours Snapshot 16",
    subtitle: "A neon street at dusk",
    date: "Snapshot 16",
    src: "/images/outside/16.jpg",
    alt: "A busy street lined with neon signs under a pink and blue dusk sky",
    caption: "After Hours snapshot 16"
  },
  {
    id: "deck-photo-17",
    title: "After Hours Snapshot 17",
    subtitle: "A brick-built desk companion",
    date: "Snapshot 17",
    src: "/images/outside/17.jpg",
    alt: "A black and white building-brick figure of a character with pink bow and long ears",
    caption: "After Hours snapshot 17"
  },
  {
    id: "deck-photo-18",
    title: "After Hours Snapshot 18",
    subtitle: "Sky after sunset",
    date: "Snapshot 18",
    src: "/images/outside/18.jpg",
    alt: "A pink and purple sunset sky over a rooftop and trees",
    caption: "After Hours snapshot 18"
  },
  {
    id: "deck-photo-19",
    title: "After Hours Snapshot 19",
    subtitle: "A cake with a message",
    date: "Snapshot 19",
    src: "/images/outside/19.jpg",
    alt: "A small round cake decorated with piped frosting and a handwritten message for Kurt",
    caption: "After Hours snapshot 19"
  },
  {
    id: "deck-photo-20",
    title: "After Hours Snapshot 20",
    subtitle: "A pickup in the riverbed",
    date: "Snapshot 20",
    src: "/images/outside/20.jpg",
    alt: "A gray pickup truck parked in shallow river water on a rocky bank",
    caption: "After Hours snapshot 20"
  },
  {
    id: "deck-photo-21",
    title: "After Hours Snapshot 21",
    subtitle: "A covered shopping arcade",
    date: "Snapshot 21",
    src: "/images/outside/21.jpg",
    alt: "A crowded covered shopping arcade with colorful signs and a glass roof",
    caption: "After Hours snapshot 21"
  },
  {
    id: "deck-photo-22",
    title: "After Hours Snapshot 22",
    subtitle: "A table with friends",
    date: "Snapshot 22",
    src: "/images/outside/22.jpg",
    alt: "Kurt and friends seated at a table at an open-air restaurant",
    caption: "After Hours snapshot 22"
  },
  {
    id: "deck-photo-23",
    title: "After Hours Snapshot 23",
    subtitle: "Window seat view",
    date: "Snapshot 23",
    src: "/images/outside/23.jpg",
    alt: "An airplane window showing another jet on the airport apron",
    caption: "After Hours snapshot 23"
  },
  {
    id: "deck-photo-24",
    title: "After Hours Snapshot 24",
    subtitle: "A foggy mountain road",
    date: "Snapshot 24",
    src: "/images/outside/24.jpg",
    alt: "A vehicle on a wet road through tall pine trees in heavy fog",
    caption: "After Hours snapshot 24"
  },
  {
    id: "deck-photo-25",
    title: "After Hours Snapshot 25",
    subtitle: "Street-side with friends",
    date: "Snapshot 25",
    src: "/images/outside/25.jpg",
    alt: "Kurt and friends sitting together on a sidewalk outside closed shutters",
    caption: "After Hours snapshot 25"
  },
  {
    id: "deck-photo-26",
    title: "After Hours Snapshot 26",
    subtitle: "Looking up at the pines",
    date: "Snapshot 26",
    src: "/images/outside/26.jpg",
    alt: "Tall pine trees seen from below against a blue sky",
    caption: "After Hours snapshot 26"
  },
  {
    id: "deck-photo-27",
    title: "After Hours Snapshot 27",
    subtitle: "Pizza for the table",
    date: "Snapshot 27",
    src: "/images/outside/27.jpg",
    alt: "Two thin-crust pizzas cut into slices on a wooden board",
    caption: "After Hours snapshot 27"
  },
  {
    id: "deck-photo-28",
    title: "After Hours Snapshot 28",
    subtitle: "Steak with mushrooms",
    date: "Snapshot 28",
    src: "/images/outside/28.jpg",
    alt: "A steak topped with mushrooms in dark sauce, with a fork and knife",
    caption: "After Hours snapshot 28"
  },
  {
    id: "deck-photo-29",
    title: "After Hours Snapshot 29",
    subtitle: "The city after dark",
    date: "Snapshot 29",
    src: "/images/outside/29.jpg",
    alt: "A crowded city intersection at night lit by large neon billboards",
    caption: "After Hours snapshot 29"
  },
  {
    id: "deck-photo-30",
    title: "After Hours Snapshot 30",
    subtitle: "Ramen in a booth",
    date: "Snapshot 30",
    src: "/images/outside/30.jpg",
    alt: "A bowl of ramen on a wooden counter inside a private dining booth",
    caption: "After Hours snapshot 30"
  },
  {
    id: "deck-photo-31",
    title: "After Hours Snapshot 31",
    subtitle: "Convenience-store snacks",
    date: "Snapshot 31",
    src: "/images/outside/31.jpg",
    alt: "Friends sharing snacks and drinks at a counter in a convenience store",
    caption: "After Hours snapshot 31"
  },
  {
    id: "deck-photo-32",
    title: "After Hours Snapshot 32",
    subtitle: "Reflections by the stairs",
    date: "Snapshot 32",
    src: "/images/outside/32.jpg",
    alt: "A person reflected in a glass door beside a staircase and garden",
    caption: "After Hours snapshot 32"
  },
  {
    id: "deck-photo-33",
    title: "After Hours Snapshot 33",
    subtitle: "Clouds over the lake",
    date: "Snapshot 33",
    src: "/images/outside/33.jpg",
    alt: "Wispy clouds over a wide lake and hills, seen from a railing",
    caption: "After Hours snapshot 33"
  },
  {
    id: "deck-photo-34",
    title: "After Hours Snapshot 34",
    subtitle: "A selfie with a friend",
    date: "Snapshot 34",
    src: "/images/outside/34.jpg",
    alt: "Kurt and a friend taking a selfie in a room with gaming chairs",
    caption: "After Hours snapshot 34"
  },
  {
    id: "deck-photo-35",
    title: "After Hours Snapshot 35",
    subtitle: "A castle under blue sky",
    date: "Snapshot 35",
    src: "/images/outside/35.jpg",
    alt: "A large stone castle with towers against a blue sky",
    caption: "After Hours snapshot 35"
  },
  {
    id: "deck-photo-36",
    title: "After Hours Snapshot 36",
    subtitle: "Grill night",
    date: "Snapshot 36",
    src: "/images/outside/36.jpg",
    alt: "A tabletop grill with sliced meat and dipping sauces, with friends seated behind",
    caption: "After Hours snapshot 36"
  },
  {
    id: "deck-photo-37",
    title: "After Hours Snapshot 37",
    subtitle: "A quiet lake",
    date: "Snapshot 37",
    src: "/images/outside/37.jpg",
    alt: "A calm lake framed by forested hills under a blue evening sky",
    caption: "After Hours snapshot 37"
  },
  {
    id: "deck-photo-38",
    title: "After Hours Snapshot 38",
    subtitle: "A slow visitor",
    date: "Snapshot 38",
    src: "/images/outside/38.jpg",
    alt: "A snail crawling across a concrete path, photographed up close",
    caption: "After Hours snapshot 38"
  }
];
