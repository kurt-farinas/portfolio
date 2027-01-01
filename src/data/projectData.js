/* ========================================
   PROJECT DATA & SITE CONTENT  |  Single Source of Truth
   ======================================== */

export const featuredProjectIds = ['verve', 'pmpcPis', 'pmpcWorkforce', 'pmpcGenMdse', 'betterSanJose', 'gym', 'hris'];

export const projectDetails = {
  pmpcPis: {
    decisionSummary: "Add checks around the live system instead of rewriting it.",
    resultSummary: "Staff in three offices fix mistakes with approval, finish petty cash without stuck requests, and print reports from the system.",
    id: "pmpc-pis",
    title: "PMPC People's Information System",
    ticketId: "PMPC · Inherited System",
    roleTag: "Maintenance & Improvements",
    browserStatus: "DEPLOYED IMPROVEMENTS",
    badge: "Inherited System · Contributor",
    cardSummary: "Safer corrections, petty cash that no longer gets stuck, and reports straight from a cooperative's accounting system.",
    websiteUrl: "https://peoplesmpcoop.com/",
    desc: "Contributions: since September 16, 2026 (ongoing). An inherited system: this covers my work, not the whole application.",
    caseStudy: {
      problem: "Staff in three offices work in this accounting system. Saved records could change with little proof, petty cash requests got stuck, and the opening balances were missing.",
      decision: "Add checks around changes instead of rewriting a live system: a correction to a posted record needs approval, and the old and new amounts stay on record.",
      implementation: "Corrections, reversals and account changes go through review. Petty cash requests finish their accounting steps by themselves. Statements, cash flow and prints come straight from the books.",
      tradeoffs: "Some newer pages, such as cash flow and year close, are live but not yet checked with a real sign-in. I do not claim to have reconciled the old books.",
      result: "The December 31, 2025 opening balances are in (28 lines, debits equal credits), and every stuck petty cash request was cleared."
    },
    highlights: [
      "Corrections: approval first, old and new amounts on record, safe reversals.",
      "Petty cash: separate fund, loan and collection balances, bank deposits, and a daily report with signature lines.",
      "Reports: financial statements, cash flow, Excel files and prints from the books.",
      "Loans and members: overdue list with the 2% penalty, printed loan papers, three-step member import, and a two-way Google Sheet link.",
      "KaagapayAI: an assistant for staff, and for members on Facebook Messenger.",
      "Design: every public, member and staff screen redesigned.",
      "Safety: limits on sign-in tries, private photos and signatures, and 50 known package warnings down to 0."
    ],
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    previewCallout: {
      label: "PUBLIC PAGE",
      note: "The public first page, shown logged out. Screens inside use made-up data."
    },
    slides: [
      { src: "/images/projects/pmpc-pis-landing.webp", label: "The cooperative's public front page", tab: "Public page" },
      { src: "/images/projects/pmpc-pis-petty-cash.jpg", label: "A Petty Cash journal waiting for review, with equal debits and credits; made-up data", tab: "Petty Cash" },
      { src: "/images/projects/pmpc-pis-member.jpg", label: "A member's profile with savings and share capital; made-up data", tab: "Member profile" }
    ]
  },
  verve: {
    decisionSummary: "Rework the front page and the everyday screens as one set.",
    resultSummary: "Live at verveme.com, with my front page and app screens.",
    id: "verve",
    title: "Verve",
    stamp: "Live · Social Network",
    roleTag: "Frontend and UI/UX Developer",
    badge: "Frontend and UI/UX",
    browserStatus: "LIVE SITE",
    cardSummary: "The front page, feed, chats and profiles of a live social network, checked on phone sizes.",
    desc: "My work since November 25, 2026 (ongoing).",
    websiteUrl: "https://verveme.com",
    caseStudy: {
      problem: "A new social network needed a front page that shows what it is, and everyday screens that feel like one product.",
      decision: "Rework the front page and the app screens as one set, and check them on phone sizes.",
      implementation: "The front page opens with an animation from the logo and tells the story in five chapters. In the app I redesigned the feed, log in and sign up, and added chat themes, photos that grow to full screen, and profile cards.",
      tradeoffs: "It is a team product: this covers my screens only. The picture shows the public front page, not signed in.",
      result: "My front page and app screens are live at verveme.com."
    },
    highlights: [
      "Front page: opening animation, new first screen and five chapters.",
      "App: feed, chat themes, full-screen photos, profile cards, log in and sign up.",
      "Small touches: a drawn sticker set, an \"Up top\" high five, and undo after deleting a post.",
      "Phones: checked at iPhone and Android sizes, with readable text and a floating tab bar.",
      "Staff: redesigned screens for reviewing posts and members.",
      "Tests: Playwright browser tests."
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Radix", "Supabase", "Vercel", "Playwright"],
    previewCallout: {
      label: "PUBLIC LANDING",
      note: "The public landing page, shown logged out; signed-in screens are not shown."
    },
    slides: [
      { src: "/images/projects/verve-landing.png", label: "Verve front page, not signed in", tab: "Front page" }
    ]
  },
  pmpcGenMdse: {
    decisionSummary: "Let cashiers claim products before counting, and keep every correction on record.",
    resultSummary: "The store counts stock together, can sell when the internet is down, and counts the drawer and GCash apart at closing.",
    id: "pmpc-gen-mdse",
    title: "PMPC General Merchandise",
    ticketId: "PMPC · Inherited Website",
    roleTag: "Maintenance & Development",
    browserStatus: "DEPLOYED IMPROVEMENTS",
    badge: "Inherited Website · Management",
    cardSummary: "Shared stock counting, a faster till that also sells offline, and closing totals that add up, for a cooperative's store.",
    desc: "Contributions: since September 16, 2026 (ongoing). An inherited system: this covers my work, not the whole application.",
    caseStudy: {
      problem: "Cashiers had no shared way to count stock, so counts could overlap and there was no month-end report. The system was also hard to use on phones.",
      decision: "Let cashiers claim products before they count. Keep selling without internet and send the sales later. Record every correction instead of erasing it.",
      implementation: "Month-end stock value is the counted quantity times the saved cost, and a missing count stays marked as missing. Each sale belongs to one cashier, shift and time. A cancelled sale puts the stock back where it came from.",
      tradeoffs: "Stock value is an estimate from saved costs. Offline selling, the receipt printer and the scanner are not yet checked on the store's own devices.",
      result: "The store uses it for its daily sales, and can close a month from shared counts."
    },
    highlights: [
      "Stock: counting together without double counts, and a month-end report with every stock movement.",
      "Till: type a quantity, press Enter to add and pay, and keep selling without internet.",
      "Closing: cash drawer and GCash counted apart, with a daily audit report for the owner.",
      "Corrections: cancelled sales, reversed payments and price changes stay on record.",
      "Phones: menus, product pages and reports that fit small screens.",
      "Speed and safety: a slow dashboard query from 359 to 55 milliseconds, and 174 known package warnings down to 0."
    ],
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "Vite"],
    previewCallout: {
      label: "PUBLIC PAGE",
      note: "The public first page, shown logged out. Screens inside use made-up data."
    },
    slides: [
      { src: "/images/projects/pmpc-gen-mdse.jpg", label: "Sign-in page with empty fields", tab: "Sign-in" },
      { src: "/images/projects/pmpc-gen-mdse-till.jpg", label: "The till with a cart of four products (three in view) and the change to give; made-up data", tab: "Till" },
      { src: "/images/projects/pmpc-gen-mdse-count.jpg", label: "Reviewing a stock count before closing it; made-up data", tab: "Stock count" },
      { src: "/images/projects/pmpc-gen-mdse-audit.jpg", label: "The owner's Daily Audit: sales, costs and stock value of one day; made-up data", tab: "Daily Audit" }
    ]
  },
  pmpcWorkforce: {
    decisionSummary: "Pay hours straight from the time records, and ask about anything missing or wrong. Every question is answered before the payroll is final.",
    resultSummary: "Preparing payroll went from a full day to about 1 to 2 hours, checking hours and absences included.",
    id: "pmpc-workforce",
    title: "PMPC WorkForce / DTR",
    ticketId: "PMPC · Inherited System",
    roleTag: "Maintenance & Improvements",
    browserStatus: "DEPLOYED IMPROVEMENTS",
    badge: "Inherited System · Contributor",
    cardSummary: "Attendance, leave, overtime and payroll for a cooperative's staff. Preparing payroll went from a full day to about 1 to 2 hours.",
    desc: "Contributions: since September 16, 2026 (ongoing). An inherited system: this covers my work, not the whole application.",
    caseStudy: {
      problem: "Payroll was prepared one employee at a time, the offices' deduction sheets disagreed, and a wrong time record blocked the save.",
      decision: "Pay hours straight from the time records, and ask about anything missing or wrong. Every question is answered before the payroll is final.",
      implementation: "The server computes every amount, and a finished payroll keeps its figures. The newest version is one page shaped like the office's Excel sheet, with missing items in yellow. A day corrected after it was paid is asked about in the next payroll.",
      tradeoffs: "The one-page payroll went live in late December and has not run a real payroll yet; most other new pages are not yet checked with a real sign-in. The pay rules follow the office's accountant; no outside body has certified them.",
      result: "A full day of payroll work became about 1 to 2 hours, checking hours and absences included."
    },
    highlights: [
      "Payroll: one page like the Excel, missing items in yellow, a 13th month page, Excel files and payslips.",
      "Attendance: punches on a phone, two-punch and half-day shifts, and corrections with the reason on record.",
      "Overtime and leave: filed and approved online, then read by payroll.",
      "Schedules: own shifts and rest days for each employee, with past schedules kept.",
      "Tasks: boards for staff and admin, with repeating tasks.",
      "Design: new first screens and one menu for everyone.",
      "Safety: a limit on sign-in tries, and 90 known package warnings down to 0."
    ],
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS"],
    previewCallout: {
      label: "PUBLIC PAGE",
      note: "The public first page, shown logged out. Screens inside use made-up data."
    },
    slides: [
      { src: "/images/projects/pmpc-workforce.png", label: "Sign-in page with empty fields", tab: "Sign-in" },
      { src: "/images/projects/pmpc-workforce-payroll.jpg", label: "The payroll page, shaped like the office Excel, with missing items in yellow; made-up data", tab: "Payroll" },
      { src: "/images/projects/pmpc-workforce-staff.jpg", label: "Staff Home with today's punches, this cutoff and the last payslip; made-up data", tab: "Staff Home" },
      { src: "/images/projects/pmpc-workforce-admin.jpg", label: "Admin Home with a to-do list and who is in today; made-up data", tab: "Admin Home" }
    ]
  },
  hris: {
    decisionSummary: "Keep every screen simple, because most of the people filing are 30 and above.",
    resultSummary: "Delivered to the division office. My internship was rated 98/100 over 342 hours.",
    id: "hris",
    title: "CS Form No. 6 Digitalization System",
    ticketId: "DepEd OJT Project",
    stamp: "98/100 OJT Rating (342 Hrs)",
    roleTag: "Frontend Ownership",
    statusBadge: "<span class=\"status-dot-amber\"></span> Delivered to Division Office",
    badge: "DepEd OJT · Frontend Owner",
    desc: "I built all the screens; Denver Ballesteros built the backend.",
    cardSummary: "DepEd leave forms, moved from paper to the web. I built all the screens; Denver Ballesteros built the backend.",
    caseStudy: {
      problem: "Leave forms (CS Form No. 6) were printed, signed by hand and carried between offices. Most of the people filing are 30 and above, so the screens had to stay simple.",
      decision: "Three steps online: the applicant files, the admin checks, the approver signs.",
      implementation: "I built every screen in React and Inertia.js: the form, the admin and approval pages, the signature upload, and a print layout of the official form.",
      tradeoffs: "The browser does the printing, so the paper can look a little different from one browser to another.",
      result: "Delivered to the DepEd San Jose Division Office. My internship was rated 98/100 over 342 hours."
    },
    highlights: [
      "Applicants: a step-by-step leave form that checks the answers.",
      "Admins and approvers: their own pages to check, approve or disapprove a leave.",
      "Print: the official form, with the signature in place.",
      "Backend: built by Denver Ballesteros in Laravel."
    ],
    stack: ["React", "Inertia.js", "Tailwind CSS", "Laravel", "MySQL"],
    slides: [
      { src: "/images/projects/hris-form.jpg", label: "The leave form, step 2 of 3: choosing the type of leave; made-up data", tab: "Leave form" },
      { src: "/images/projects/hris-approver.jpg", label: "The admin's step: filling in the leave credits, with the later steps still locked; made-up data", tab: "Admin step" },
      { src: "/images/projects/hris-print.jpg", label: "The official form, ready to print, with the signature in place; made-up data", tab: "Printed form" }
    ]
  },
  gym: {
    decisionSummary: "Rebuild it on Laravel instead of patching the first version.",
    resultSummary: "Defended in November 2025. The rebuild is online as a demo, with public code.",
    id: "gym",
    title: "Boiyet's Fitness Gym Management System",
    ticketId: "Thesis Project",
    stamp: "Laravel 12 Rebuild",
    roleTag: "Solo Full-Stack Developer",
    statusBadge: "<span class=\"status-dot-green\"></span> Live Demo",
    badge: "Solo Full-Stack",
    cardSummary: "My thesis: a gym system for admins, trainers and members. I built it alone, then rebuilt it on Laravel 12 for better security.",
    desc: "My thesis, built alone. The rebuild is a demo with made-up data.",
    caseStudy: {
      problem: "The first PHP version had security gaps: public file storage, unchecked uploads, no CSRF protection and raw SQL.",
      decision: "Rebuild it on Laravel 12, because sign-in, pages and data were too tangled to fix one by one.",
      implementation: "28 tables and three roles: admin, trainer and member. Trainers make workout and meal plans; members log workouts, meals and body measurements.",
      tradeoffs: "It is a thesis demo with made-up data, not in use at a gym.",
      result: "Defended in November 2025. The rebuild is online as a demo, and its code is public."
    },
    demoUrl: "https://gym-management-systemv2.vercel.app/",
    codeUrl: "https://github.com/kurt-farinas/gym-management-systemv2",
    highlights: [
      "First version (PHP): built alone and defended, with QR attendance and low-stock POS alerts; my thesis groupmates tested it.",
      "Rebuild: private files, checked uploads, CSRF protection and safe database queries.",
      "Trainers: client list, notes, workout plans and meal plans.",
      "Members: workout, meal and body logs, booking requests and chat.",
      "Admins: users, equipment, and totals for income and repairs."
    ],
    stack: ["Laravel 12", "Inertia.js", "React", "Tailwind CSS", "MySQL"],
    slides: [
      { src: "/images/projects/gym-trainer-plan.jpg", label: "Trainer: making a workout plan for a member; made-up data", tab: "Trainer" },
      { src: "/images/projects/gym-member-plans.jpg", label: "Member: workout and meal plans from the trainer; made-up data", tab: "Member" },
      { src: "/images/projects/gym-equipment.jpg", label: "Admin: the equipment list with one machine under repair; made-up data", tab: "Admin" },
      { src: "/boiyets-landing.png", label: "Front page of the Laravel version", tab: "Front page" }
    ]
  },
  betterSanJose: {
    decisionSummary: "Build the pages around what residents come to do.",
    resultSummary: "Live, with a service finder, a search in both languages, and real city offices and hotlines.",
    id: "better-san-jose",
    title: "Better San Jose (BetterLGU)",
    ticketId: "Civic Portal · Co-built",
    stamp: "Live · Independent Civic Site",
    roleTag: "Frontend Co-Developer",
    badge: "Co-built · Frontend Lead",
    browserStatus: "LIVE SITE",
    cardSummary: "A live city guide in English and Filipino for San Jose City, Nueva Ecija, co-built with Denver Ballesteros.",
    desc: "Co-built with Denver Ballesteros since October 29, 2026, and I'm still improving it.",
    websiteUrl: "https://sanjose.betternuevaecija.org/",
    codeUrl: "https://github.com/denver6000/bettersanjosecity-ne",
    caseStudy: {
      problem: "City services, taxes and contacts were spread across separate pages, with no English and Filipino version in one place.",
      decision: "Start from what residents need: an \"I need to\" finder and one search for the whole site.",
      implementation: "I designed and built the pages, both languages, the search and the look. Denver Ballesteros built the live weather, the business tax pages and the scholarship lookup.",
      tradeoffs: "It is an independent site, not the official city website, and says so on every page.",
      result: "Live since 2026 with public code. I started on October 29, 2026, and I'm still improving it."
    },
    highlights: [
      "Design: home page, header, footer and a look of its own.",
      "Two languages: English and Filipino pages, and a search that works in both.",
      "City information: officials, offices and hotlines from the city's website.",
      "Easy to use: works by keyboard, with large phone buttons and fast pages."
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
    desc: "Work on the People's Information System, WorkForce / DTR, and the General Merchandise store system.",
    badge: "CURRENT ROLE",
    isFeatured: true
  },
  {
    id: "verve-role",
    date: "NOV 2026 – PRESENT",
    title: "Frontend and UI/UX Developer | Verve",
    badge: "LIVE PRODUCT",
    isFeatured: true
  },
  {
    id: "better-san-jose-role",
    date: "OCT 2026 – PRESENT",
    title: "Frontend Co-Developer | Better San Jose (BetterLGU)",
    badge: "LIVE CIVIC PORTAL",
    isFeatured: true
  },
  {
    id: 1,
    date: "SEP 2022 – JUL 2026",
    title: "BS Computer Science | STI College San Jose",
    desc: "Coursework included software engineering, database architecture, and object-oriented programming. Thesis: gym system, defended Nov 2025.",
    badge: "PRESIDENTIAL LIST (2022)",
    isFeatured: true
  },
  {
    id: 2,
    date: "FEB - MAR 2026 (342 HOURS)",
    title: "Software Developer Intern (OJT) | DepEd San Jose",
    desc: "Built all the screens of the leave form system in React and Inertia.js, for three approval roles. Denver Ballesteros built the Laravel backend.",
    badge: "98/100 OJT RATING",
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
    id: "deped-sipp-ojt",
    title: "DepEd SIPP OJT Certificate of Completion",
    issuer: "DepEd Schools Division of San Jose City · Feb 2 – Mar 31, 2026",
    date: "Apr 23, 2026",
    image: "/images/certificates/deped-sipp-ojt.jpg",
    alt: "Department of Education Schools Division of San Jose City certificate of completion for the On-The-Job Training Program under the Student Internship Program, given to Kurt Vincent F. Fariñas on April 23, 2026"
  },
  {
    id: "thinkquest-champion",
    title: "ThinkQuest Champion | Tagisan ng Talino",
    issuer: "STI College San Jose · Certificate of Academic Excellence · Local level 2024-25",
    date: "Mar 3, 2025",
    image: "/images/certificates/thinkquest-champion.jpg",
    alt: "STI College San Jose Certificate of Academic Excellence awarded to Kurt Vincent F. Fariñas, Champion, Think Quest, Tagisan ng Talino 2024-25 Local Level, given on March 3, 2025"
  }
];

// What the picture dialog needs for a certificate: picture, caption, link and link text.
export const certificatePreview = cert => [cert.image, cert.title + ' | ' + cert.issuer + ' | ' + cert.date, cert.verifyUrl || null, cert.verifyUrl ? 'VERIFY CERTIFICATE' : null];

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
