# Decisions

Project-wide decisions that outlast a single feature, newest first. Labels: **Locked** (Kurt decided), **Delegated** (an agent decided at Kurt's request), **Assumption** (an agent filled it in; Kurt has not confirmed), **Open**.

## 2026-12-17 — Portfolio brought up to date (card #459)

- **Locked — six projects, two removed.** The portfolio shows 6 projects: PIS, WorkForce/DTR, General Merchandise, Better San Jose, the gym platform and CS Form No. 6 (the featured order on both sides). Job Hunt Ledger and Kanban are removed from the portfolio completely: Projects, lists, links, command palette, terminal, timeline, tests, docs, and their pictures. Their repos stay as they are. Decided by Kurt. This replaces the old "keep all eight projects" rule. Technologies backed only by them (Python, FastAPI, SQLite) left the Stack app, and so did Pest, which nothing showed.
- **Locked — ongoing work shows only a start date.** Better San Jose and the three PMPC systems say "since <start date>" and "ongoing" or "still improving it", never an end date or a length. Kurt: "why mention the duration of my part on better san jose, just say when i started and just say still currently improving it". Finished items keep their dates (education, the DepEd OJT with its 342 hours, certificates).
- **Locked — screenshots come only from fake or public data.** Project screenshots are taken from fake test data (a fresh database filled by the repo's own seeders) or from public pages. Never member, client or staff data, real names, or private screens. Brief given by Kurt.

## 2026-12-02 — Professional first, Creative kept (card #279)

- **Locked — two sides.** The portfolio is professional first. Visitors see two sides: **Professional** (the former Classic Portfolio: plain pages, projects, experience, résumé) and **Creative** (Kurt-OS, the 3D retro desk). Decided by Kurt. Reason: "since im starting my own professional life, but i dont wanna abandon that 3d interactive retro desktop".
- **Locked — the first visit asks.** A first-time visitor to `/` chooses Professional or Creative on the boot splash, and the splash waits for a click (no countdown). Direct links skip the question. Decided by Kurt, who picked this over a countdown to Creative and over asking nothing.
- **Locked — personal extras are Creative only.** After Hours, Gear & Collections, Contour play and the Ask prank appear only on the Creative side. Professional shows work only, plus a link to the Creative side. Decided by Kurt.
- **Locked — claims Kurt confirmed.** The gym thesis version was built solo (the other listed thesis authors tested it); the PIS Debit/Credit edits and account-title change requests are Kurt's work; the résumé numbers are accurate; Kurt owned 100% of the CS Form No. 6 frontend. The site never states when the gym Laravel rebuild happened. Decided by Kurt. Reason: these replace the October 2026 "claims at risk" flags with Kurt's first-hand account.
- **Locked — analytics.** Vercel Web Analytics (cookieless page views) stays, and it is the only analytics allowed. The Creative-side Ask prank's IP lookup is the only other third-party request, and its result is shown only to the visitor who triggered it. Proposed by Claude; Kurt approved it with the plan in planning/portfolio-improvement-roadmap.md on 2026-12-02.
