export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | 'UTeM FYP & Coursework'
    | 'Hackathon'
    | 'AI & MCP'
    | 'Trading Systems'
    | 'Community / Freelance'
    | 'Diploma & Hardware';
  year: string;
  badge: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  hciDecisions: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  repoUrl?: string;
  screenshotUrl?: string;
  wireframeUrl?: string;
  galleryPhotos?: { src: string; caption: string }[];
  accentColor: string;
  walkthroughFrames: {
    step: string;
    title: string;
    caption: string;
    uiHint: string;
  }[];
}

export interface AcademicItem {
  id: string;
  period: string;
  institution: string;
  program: string;
  field: string;
  location: string;
  status: string;
  highlight: string;
  description: string;
  coursework: string[];
  achievements: string[];
  photoUrl?: string;
  photoCaption?: string;
  secondaryPhotoUrl?: string;
  secondaryPhotoCaption?: string;
  industrialTraining?: {
    company: string;
    role: string;
    summary: string;
    points: string[];
  };
}

export interface QualityItem {
  id: string;
  title: string;
  tagline: string;
  scoreLabel: string;
  description: string;
  evidenceProject: string;
  evidenceDetail: string;
}

export const PROFILE = {
  fullName: 'Muhammad Danial Hakim Bin Mohd Saofi',
  shortName: 'Danial Hakim',
  monogram: 'DH',
  courseCode: 'UTeM · Year 3 Software Development',
  targetRole: 'Software Developer · UI/UX Engineer · Full-Stack & AI Systems',
  headline:
    'Bridging Civil & Electrical Engineering discipline with Full-Stack Software Development, UI/UX Craft, and Intelligent AI Systems.',
  bio:
    'Year 3 Bachelor of Computer Science (Software Development) student at UTeM (FTMK), backed by a UTeM Diploma in Electrical Engineering (including industrial training at VTech) and Civil Engineering foundations at SM Teknik Melaka.',
  availability: 'Software Developer',
  email: 'hdanial211@gmail.com',
  phone: '010-271 9558',
  phoneHref: '+60102719558',
  cutoutPhoto: '/assets/danial-3d-cutout.png',
  gradPhoto: '/assets/danial-utem-grad.jpg',
  spatialBgPhoto: '/assets/danial-spatial-bg.jpg',
  spatialFgPhoto: '/assets/danial-spatial-fg.png',
  links: {
    github: 'https://github.com/hdanial211',
    linkedin: 'https://www.linkedin.com/in/danial-hakim-753b2a452/',
    jobstreet: 'https://my.jobstreet.com/profiles/danial-hakim-8xtsvgvcsr',
  },
};

export const ACADEMIC_HISTORY: AcademicItem[] = [
  {
    id: 'utem-bcs',
    period: '2023 – Present (Current)',
    institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    program: 'Bachelor of Computer Science (Software Development) with Honours',
    field: 'Faculty of Information and Communication Technology (FTMK)',
    location: 'Durian Tunggal, Melaka',
    status: 'Active · Year 3',
    highlight: 'Best Project Award (UI/UX & AI) — WeDRIVE FYP · 2nd Place Hackathon',
    description:
      'Specializing in end-to-end software architecture, human-computer interaction, software testing, and intelligent interfaces. Built production-grade web platforms, constraint-solver academic schedulers, and AI workflows.',
    coursework: [
      'Human-Computer Interaction (UI/UX)',
      'Database & Web Platform Engineering',
      'Workshop II (Intelligent Scheduling)',
      'Software Testing & QA',
      'FYP — WeDRIVE AI Car Rental',
    ],
    achievements: [
      'Best Project (UI/UX & AI) for WeDRIVE Final Year Project',
      '2nd Place Winner — Hackathon (MBXplore Night Market Navigator)',
      'Shipped Next.js, Java HTTP, Python OR-Tools & Supabase systems',
    ],
    photoUrl: '/assets/personal/hackathon-cert.jpg',
    photoCaption: '2nd Place Certificate — Hackathon: Battle of Coders (D\'FTMK Technity 2026)',
    secondaryPhotoUrl: '/assets/personal/hackathon-win.jpg',
    secondaryPhotoCaption: 'Battle of Coders Hackathon Award — FTMK UTeM',
  },
  {
    id: 'utem-diploma',
    period: 'Pre-Degree Tertiary',
    institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    program: 'Diploma in Electrical Engineering',
    field: 'Faculty of Electrical Engineering (FKE)',
    location: 'Durian Tunggal, Melaka',
    status: 'Graduated',
    highlight: 'UTeM Convocation Graduate · Includes Industrial Training at VTech',
    description:
      'Mastered electrical circuits, microcontroller interfacing with Arduino IDE, C++ programming, and computer hardware repair — completed with compulsory Diploma Industrial Training in Electrical & QA Testing at VTech.',
    coursework: [
      'Arduino IDE & C++ Embedded Systems',
      'Electrical Circuit Analysis',
      'Digital Logic Design',
      'Computer Repair & Diagnostics',
      'VTech Industrial Training (QA)',
    ],
    achievements: [
      'Graduated from UTeM with strong hands-on embedded & hardware proficiency',
      'Completed compulsory Diploma Industrial Training at VTech (electrical testing & fault isolation)',
      'Transitioned into Bachelor of Computer Science (Software Development)',
    ],
    photoUrl: '/assets/personal/convo-lake.jpg',
    photoCaption: 'UTeM Convocation Portrait (Lakeside Scroll)',
    secondaryPhotoUrl: '/assets/personal/convo-closeup.jpg',
    secondaryPhotoCaption: 'UTeM Diploma Electrical Convocation',
    industrialTraining: {
      company: 'VTech',
      role: 'Diploma Industrial Training — Electrical & QA Testing',
      summary:
        'Compulsory UTeM Diploma attachment applying structured circuit diagnostics, testing verification, and root-cause fault isolation in manufacturing.',
      points: [
        'Executed systematic hardware testing and cross-team engineering documentation',
        'Translated manufacturing QA discipline directly into automated software testing workflows',
      ],
    },
  },
  {
    id: 'sm-teknik',
    period: 'Secondary Technical Education',
    institution: 'Sekolah Menengah Teknik Melaka (SM Teknik Melaka)',
    program: 'Kejuruteraan Awam (Civil Engineering)',
    field: 'Technical & Engineering Stream',
    location: 'Melaka',
    status: 'Completed',
    highlight: 'Spatial Design & CAD Foundations (AutoCAD & SketchUp)',
    description:
      'Developed early precision in technical drawing, spatial ergonomics, and structural problem-solving using AutoCAD and SketchUp — skills that continue to shape grid geometry and visual layout in my UI/UX design.',
    coursework: [
      'Civil Engineering Fundamentals',
      'AutoCAD Technical Drafting',
      'SketchUp 3D Modeling',
      'Engineering Mathematics',
    ],
    achievements: [
      'Built strong spatial geometry & blueprint reading fluency',
      'Started a multidisciplinary trajectory spanning Civil, Electrical, and Software',
    ],
  },
];

export const PERSONAL_QUALITIES: QualityItem[] = [
  {
    id: 'leadership',
    title: 'Leadership',
    tagline: 'Coordinating technical sprints & team deliverables',
    scoreLabel: 'Team Lead',
    description:
      'Led architecture alignment, sprint coordination, and UI/UX integration across 5-member UTeM team builds and hackathon sprints.',
    evidenceProject: 'WeDRIVE & BITP3123 Builds',
    evidenceDetail:
      'Aligned database schemas, API contracts, and frontend interfaces so teammates delivered cohesive demos under tight deadlines.',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    tagline: 'Civil → Electrical → Software',
    scoreLabel: '3 Engineering Domains',
    description:
      'Thrives across unfamiliar domains: transitioned from Civil CAD at SM Teknik Melaka to UTeM Diploma in Electrical Engineering (including VTech industrial training), and now Full-Stack Software, UI/UX Systems, AI MCP tooling, and Rust.',
    evidenceProject: 'Cross-Disciplinary Path',
    evidenceDetail:
      'Self-taught TypeScript/Next.js architecture, Model Context Protocol (MCP) servers, Rust CLI tooling, and automated scripting alongside degree coursework.',
  },
  {
    id: 'testing',
    title: 'Software Testing & QA',
    tagline: 'Verification-first engineering discipline',
    scoreLabel: 'E2E & API QA',
    description:
      'Applies QA rigor developed during UTeM Diploma industrial training at VTech to software validation — verifying auth boundaries, Postman API contracts, and automated Playwright E2E assertions.',
    evidenceProject: 'WeDRIVE & BITP3123 API',
    evidenceDetail:
      'Built Postman API suites, JWT validation checks, and Playwright browser verifications to catch regressions before release.',
  },
  {
    id: 'uiux',
    title: 'UI/UX Craft',
    tagline: 'Calm, structured interfaces with low cognitive load',
    scoreLabel: 'Best UI/UX & AI',
    description:
      'Designs with clear hierarchy, bilingual EN/BM accessibility, Light/Dark adaptability, and intentional progressive disclosure.',
    evidenceProject: 'WeDRIVE & MBXplore',
    evidenceDetail:
      'Awarded Best UI/UX & AI for WeDRIVE after designing frictionless guest browsing before sign-in.',
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    tagline: 'Responsive, tactile web interfaces',
    scoreLabel: 'React · Next.js · TS',
    description:
      'Builds crisp interactive interfaces in React, Next.js, and modern CSS — from spatial depth cards and bus seat maps to bilingual theme systems.',
    evidenceProject: 'WeDRIVE · MBXplore · Trip Pagoh',
    evidenceDetail:
      'Implemented live filtering, custom theme switchers, searchable SVG/grid seat maps, and responsive layouts.',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    tagline: 'From constraint solvers to hardware diagnostics',
    scoreLabel: 'Root-Cause Focus',
    description:
      'Breaks complex problems into deterministic steps — optimizing faculty timetables with Python OR-Tools, tuning trading risk rules, or repairing PC hardware.',
    evidenceProject: 'FTMK Timetable & Hardware Repair',
    evidenceDetail:
      'Combined Next.js, Express/Prisma, and Python OR-Tools to eliminate manual timetable clashes.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'web',
    category: 'Web & UI/UX Craft',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'UI/UX Prototyping'],
  },
  {
    id: 'backend',
    category: 'Backend, Systems & QA',
    skills: ['Java (HTTP Server)', 'Python (FastAPI / OR-Tools)', 'C++', 'SQL / PostgreSQL / MySQL', 'Software Testing & QA'],
  },
  {
    id: 'ai',
    category: 'AI & Agent Tooling',
    skills: ['Model Context Protocol (MCP)', 'AI Assistant Integration', 'RSI / Signal Engines', 'Telegram Bot Automation'],
  },
  {
    id: 'trading',
    category: 'Rust CLI & Automation Systems',
    skills: ['Rust CLI Systems', 'MetaQuotes Language 5 (MQL5)', 'MetaQuotes Language 4 (MQL4)', 'MetaEditor', 'Deterministic Risk Rules'],
  },
  {
    id: 'hardware',
    category: 'Hardware, Embedded & CAD',
    skills: ['Arduino IDE', 'AutoCAD', 'SketchUp', 'Computer Repair & Diagnostics', 'Electrical Troubleshooting'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'wedrive',
    title: 'WeDRIVE — AI Car Rental Platform',
    subtitle: 'UTeM Final Year Project · Best Project Award (UI/UX & AI)',
    category: 'UTeM FYP & Coursework',
    year: '2026',
    badge: 'Best UI/UX & AI',
    role: 'Lead UI/UX Designer & Full-Stack AI Developer',
    summary:
      'Smart vehicle rental platform in Melaka featuring 23 live vehicles, AI Spotlight matching, AI Assistant, 360° indicators, and EN/BM + Day/Night controls.',
    problem:
      'Traditional local car rentals rely on fragmented WhatsApp chats with unclear vehicle availability, hidden daily rates, and poor mobile usability.',
    solution:
      'Designed a calm Guest Showroom letting travelers filter 23 cars upfront by rate and availability, paired with AI Spotlight matching and Melaka destination guides.',
    hciDecisions: [
      'Progressive Disclosure: Guests compare 23 vehicles and daily rates upfront before signing in to reserve.',
      'User Control & Freedom: Instant EN/BM toggle and System/Day/Night theme switcher in the header.',
      'Recognition over Recall: Structured car spec tags and Melaka landmark pairing.',
    ],
    techStack: ['UI/UX Design', 'AI Assistant', 'HTML5 / CSS3', 'JavaScript', 'Playwright E2E'],
    metrics: [
      { label: 'Award', value: 'Best UI/UX & AI' },
      { label: 'Live Fleet', value: '23 Vehicles' },
      { label: 'Avg Rating', value: '4.9 ★' },
    ],
    liveUrl: 'https://wedrive.website',
    repoUrl: 'https://github.com/hdanial211/WeDRIVE',
    screenshotUrl: '/assets/projects/wedrive.png',
    wireframeUrl: '/assets/wireframes/wedrive-wireframe.png',
    accentColor: '#0047ff',
    walkthroughFrames: [
      {
        step: '01 / Guest Showroom',
        title: 'Frictionless Discovery Above the Fold',
        caption: 'Users immediately see fleet count (23 choices), starting price (RM 95/day), and rental date selectors.',
        uiHint: 'Hick’s Law: Focused 3-input rental search',
      },
      {
        step: '02 / AI Matching',
        title: 'AI Spotlight & Conversational Assistant',
        caption: 'Surfaces recommended vehicles alongside a floating AI Assistant for instant travel guidance.',
        uiHint: 'Norman’s Signifiers: Distinct AI status tags',
      },
      {
        step: '03 / Local Context',
        title: 'Explore Melaka Route Pairing',
        caption: 'Pairs Melaka spots (Jonker Walk, Klebang, River Cruise) directly with suited car classes.',
        uiHint: 'Mental Model Alignment',
      },
      {
        step: '04 / Accessibility',
        title: 'Bilingual & Day/Night Theme Controls',
        caption: 'Empowers local drivers and international tourists with instant language and luminance switching.',
        uiHint: 'Shneiderman Rule #7: Internal locus of control',
      },
    ],
  },
  {
    slug: 'mbxplore',
    title: 'MBXplore — Melaka Night Market Navigator',
    subtitle: 'Hackathon Project · 2nd Place Winner',
    category: 'Hackathon',
    year: '2026',
    badge: '2nd Place Hackathon',
    role: 'Frontend Architect & UI/UX Lead',
    summary:
      'Bilingual (BM/EN) night market navigator and vendor stall booking platform connecting Melaka visitors with active markets, stalls, and calendars.',
    problem:
      'Pasar malam schedules across Melaka rotate nightly, making it hard for visitors to know which markets are open tonight and difficult for vendors to register stalls.',
    solution:
      'Built an editorial dual-audience platform with live market keyword search, Tonight status filtering, and a 3-step vendor onboarding flow.',
    hciDecisions: [
      'Bilingual Accessibility: Seamless BM/EN navigation tailored to Melaka locals and tourists.',
      'Visual Contrast & Hierarchy: Clear terracotta focal actions against dark charcoal/cream surfaces.',
      'Simple 3-Step Onboarding: Lowers cognitive friction for micro-food vendors.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Supabase REST', 'Netlify'],
    metrics: [
      { label: 'Placement', value: '#2 Winner' },
      { label: 'Audience', value: 'Visitors + Vendors' },
      { label: 'Hosting', value: 'Netlify Live' },
    ],
    liveUrl: 'https://tranquil-puppy-9a14d5.netlify.app/index.html',
    repoUrl: 'https://github.com/hdanial211/mbxplore',
    screenshotUrl: '/assets/projects/mbxplore.png',
    wireframeUrl: '/assets/wireframes/mbxplore-wireframe.png',
    galleryPhotos: [
      {
        src: '/assets/personal/hackathon-win.jpg',
        caption: 'Tempat Kedua · DTC Battle of Coders Hackathon 2026 (RM 250)',
      },
      {
        src: '/assets/personal/hackathon-cert.jpg',
        caption: 'Certificate of Achievement — Second Place D\'FTMK Technity 2026',
      },
    ],
    accentColor: '#b45309',
    walkthroughFrames: [
      {
        step: '01 / Live Search',
        title: 'Pasaran Aktif Sekarang Hero',
        caption: 'Immediate active status indicator and live search bar for markets, food, and local vendors.',
        uiHint: 'Visibility of System Status',
      },
      {
        step: '02 / Tonight Filter',
        title: 'Pasaran Buka Malam Ini',
        caption: 'Surfaces markets open tonight instead of forcing users through static weekly tables.',
        uiHint: 'Task-Centered Information Organisation',
      },
      {
        step: '03 / Vendor Flow',
        title: '3-Step Stall Booking',
        caption: 'Guides vendors through Find a Market → Browse Vendors → Book Stall with direct WhatsApp support.',
        uiHint: 'Progressive Onboarding',
      },
    ],
  },
  {
    slug: 'investment-ai-mcp',
    title: 'Bitcoin Investment AI & Custom MCP Server',
    subtitle: 'AI Signal Automation, FastAPI, Luno API & Model Context Protocol',
    category: 'AI & MCP',
    year: '2026',
    badge: 'AI + Custom MCP',
    role: 'AI Systems & Backend Engineer',
    summary:
      'Intelligent BTC/MYR automation platform combining a Python FastAPI signal engine, Telegram alerts, Next.js dashboard, and a 10-tool custom MCP server.',
    problem:
      'Crypto market monitoring requires checking multiple dashboards manually and lacks standardized AI agent controls with safe capital boundaries.',
    solution:
      'Built an automated RSI + Moving Average engine connected to Luno API, Telegram alerts, and a dedicated Python MCP server (`server.py`) with strict capital limits.',
    hciDecisions: [
      'Safe AI Agent Affordances: Exposes 10 scoped MCP tools (`get_signal`, `get_portfolio`, `toggle_bot`) for human-in-the-loop oversight.',
      'Hard Safety Constraints: Configurable `MAX_CAPITAL_MYR` caps prevent runaway automated orders.',
      'Multi-Channel Telemetry: Combines Next.js UI charts with mobile Telegram push alerts.',
    ],
    techStack: ['Python FastAPI', 'MCP Server', 'Next.js', 'Luno API', 'Telegram Bot', 'SQLite'],
    metrics: [
      { label: 'MCP Tools', value: '10 Endpoints' },
      { label: 'Strategy', value: 'RSI + MA Engine' },
      { label: 'Safety', value: 'Hard Cap Guard' },
    ],
    liveUrl: 'https://investment-ai-t.vercel.app',
    repoUrl: 'https://github.com/hdanial211/Investment-AI_T',
    screenshotUrl: '/assets/projects/investment-ai.png',
    wireframeUrl: '/assets/wireframes/investment-ai-wireframe.png',
    accentColor: '#0047ff',
    walkthroughFrames: [
      {
        step: '01 / Signal Core',
        title: 'RSI & Moving Average Evaluation',
        caption: 'Continuously evaluates BTC/MYR threshold crossovers on Luno against deterministic buy/sell rules.',
        uiHint: 'Predictable AI Automation',
      },
      {
        step: '02 / MCP Server',
        title: 'Model Context Protocol Bridge',
        caption: 'Lets AI agents inspect live prices, check P&L, and pause/resume schedules safely via typed MCP tools.',
        uiHint: 'Command & Agent Interaction Paradigm',
      },
      {
        step: '03 / Dashboard & Alerts',
        title: 'Next.js Telemetry + Telegram Alerts',
        caption: 'Mirrors real-time trade history and safety caps across web UI and mobile chat.',
        uiHint: 'Immediate Status Feedback',
      },
    ],
  },
  {
    slug: 'rust-mql5-trading',
    title: 'Algorithmic Trading Systems (Rust CLI & MQL4/MQL5)',
    subtitle: 'Low-Latency Rust Tooling & MetaTrader Expert Advisors',
    category: 'Trading Systems',
    year: '2026',
    badge: 'Rust · MQL4/MQL5',
    role: 'Quantitative Systems Developer',
    summary:
      'Dedicated algorithmic trading engineering stack spanning a Rust trading CLI (`TRADING-RUST-ANTIGRAVITY-CLI-`), `ALGO-V2` engines, and MetaEditor MQL4/MQL5 Expert Advisors.',
    problem:
      'Discretionary chart execution suffers from emotional hesitation, inconsistent lot sizing, and slow multi-pair monitoring across MetaTrader terminals.',
    solution:
      'Engineered deterministic MQL4/MQL5 Expert Advisors in MetaEditor paired with a high-speed Rust CLI workflow for structured journaling, execution discipline, and risk control.',
    hciDecisions: [
      'CLI Speed & Clarity: Structured Rust terminal commands minimize latency during trade diagnostics.',
      'Modular Risk Parameters: Explicit stop-loss, lot-size, and cooldown inputs prevent parameter misconfiguration.',
    ],
    techStack: ['Rust', 'MQL5', 'MQL4', 'MetaEditor', 'Algorithmic Risk', 'CLI Tooling'],
    metrics: [
      { label: 'Core Runtime', value: 'Rust CLI' },
      { label: 'Terminals', value: 'MQL4 & MQL5' },
      { label: 'Focus', value: 'Deterministic Risk' },
    ],
    repoUrl: 'https://github.com/hdanial211/TRADING-RUST-ANTIGRAVITY-CLI-',
    screenshotUrl: '/assets/projects/rust-trading.png',
    wireframeUrl: '/assets/wireframes/rust-trading-wireframe.png',
    accentColor: '#0f766e',
    walkthroughFrames: [
      {
        step: '01 / Rust CLI',
        title: 'High-Speed Rust Automation & Telemetry',
        caption: 'Provides deterministic CLI workflows for trade logging, market diagnostics, and execution checks.',
        uiHint: 'Command Language Precision',
      },
      {
        step: '02 / MQL4 & MQL5 EAs',
        title: 'MetaEditor Expert Advisors',
        caption: 'Implements rule-based entry, trailing, and risk management directly inside MetaTrader 4 & 5.',
        uiHint: 'Zero-Emotion Rule Execution',
      },
    ],
  },
  {
    slug: 'ftmk-timetable',
    title: 'FTMK Intelligent Academic Timetable System',
    subtitle: 'UTeM Workshop II (BITU 3923) · Constraint Optimization',
    category: 'UTeM FYP & Coursework',
    year: '2025–2026',
    badge: 'UTeM FTMK System',
    role: 'Full-Stack & Solver Developer',
    summary:
      'Automated university timetable generator for UTeM FTMK built with Next.js 14, Express.js + Prisma + PostgreSQL, Excel parsers, and Python OR-Tools.',
    problem:
      'Manual timetable scheduling across 20 weekly slots, rooms, lecturers, and student cohorts is error-prone and creates hard clashes.',
    solution:
      'Built a 3-tier platform that ingests Excel workload sheets automatically, solves hard/soft constraints via Python OR-Tools, and renders conflict-free grids.',
    hciDecisions: [
      'Chunked Weekly Grid: Separates 20 slots across 5 days with explicit lunch and break buffers.',
      'Automated Excel Upload: Eliminates repetitive manual form entry for coordinators.',
    ],
    techStack: ['Next.js 14', 'Express.js', 'Prisma', 'PostgreSQL', 'Python OR-Tools'],
    metrics: [
      { label: 'Weekly Grid', value: '20 Slots × 5 Days' },
      { label: 'Solver', value: 'Python OR-Tools' },
      { label: 'Institution', value: 'UTeM FTMK' },
    ],
    repoUrl: 'https://github.com/hdanial211/Academic-Timetable',
    screenshotUrl: '/assets/projects/ftmk-timetable.png',
    wireframeUrl: '/assets/wireframes/ftmk-timetable-wireframe.png',
    accentColor: '#0f766e',
    walkthroughFrames: [
      {
        step: '01 / Excel Parser',
        title: 'Automated Workload Extraction',
        caption: 'Parses lecturer loads, room types, and subject codes directly from faculty spreadsheets.',
        uiHint: 'Error Prevention',
      },
      {
        step: '02 / OR-Tools Solver',
        title: 'Conflict-Free Constraint Engine',
        caption: 'Computes clash-free weekly slots respecting mandatory rest gaps and room capacities.',
        uiHint: 'Zero-Clash Guarantee',
      },
    ],
  },
  {
    slug: 'food-delivery-platform',
    title: 'Multi-Role Food Delivery Platform',
    subtitle: 'UTeM BITP3123 Team Project · Java Backend & MySQL',
    category: 'UTeM FYP & Coursework',
    year: '2025',
    badge: 'Java + MySQL + JWT',
    role: 'Backend, Security & Team Collaborator',
    summary:
      'Three-portal ordering and delivery tracking platform built with pure Java HTTP Server, normalized 7-table MySQL schema, HS256 JWT + BCrypt, and Docker.',
    problem:
      'Coordinating order states across Customer, Restaurant, and Rider roles safely without race conditions or SQL vulnerabilities.',
    solution:
      'Designed normalized MySQL schemas with prepared statements, custom HS256 JWT authentication, role-gated endpoints, and shared Postman API documentation.',
    hciDecisions: [
      'Role Separation: Distinct workflows for Customer ordering, Kitchen fulfillment, and Rider delivery tracking.',
      'Consistent JSON Errors: Clear HTTP status feedback simplifies frontend state recovery.',
    ],
    techStack: ['Java HTTP Server', 'MySQL', 'JWT (HS256)', 'BCrypt', 'Docker', 'Postman'],
    metrics: [
      { label: 'Schema', value: '7 Tables' },
      { label: 'Portals', value: '3 User Roles' },
      { label: 'Security', value: 'JWT + BCrypt' },
    ],
    repoUrl: 'https://github.com/hdanial211/food-delivery-platform',
    screenshotUrl: '/assets/projects/food-delivery.png',
    wireframeUrl: '/assets/wireframes/food-delivery-wireframe.png',
    accentColor: '#047857',
    walkthroughFrames: [
      {
        step: '01 / 7-Table ERD',
        title: 'Normalized Relational Design',
        caption: 'Connects users, restaurants, food items, orders, payments, and live delivery tracking.',
        uiHint: 'Data Integrity',
      },
      {
        step: '02 / JWT Security',
        title: 'Prepared Queries & Auth Layer',
        caption: 'Protects every endpoint with BCrypt password hashing and HS256 token verification.',
        uiHint: 'Defensive Engineering',
      },
    ],
  },
  {
    slug: 'trip-pagoh-3h2m',
    title: 'Trip Pagoh ➔ Perak ➔ Penang Companion App',
    subtitle: 'Live Community Web App · Interactive Bus Seat Map & Itinerary',
    category: 'Community / Freelance',
    year: '2026',
    badge: 'Live GitHub Pages',
    role: 'Solo Designer & Frontend Developer',
    summary:
      'Mobile-first 44-passenger trip web app featuring a live-searchable bus seat plan, 3-day tabbed itinerary, packing checklist, Google Maps links, and 1-click WhatsApp share.',
    problem:
      'Chartered bus trips circulate messy PDFs where passengers struggle to locate their seat number, departure time, or homestay pin.',
    solution:
      'Created an interactive web app where typing any passenger name highlights their exact seat (`1A`–`11D`) alongside interactive packing checkboxes.',
    hciDecisions: [
      'Natural Spatial Mapping: Coach seat diagram mirrors physical bus rows (`Kokpit`, `Pintu Masuk`, `B1–B11`).',
      '1-Click WhatsApp Export: Minimizes coordination friction for organizers.',
    ],
    techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'GitHub Pages', 'Interactive Grid'],
    metrics: [
      { label: 'Capacity', value: '44 Pax Map' },
      { label: 'Schedule', value: '3D2N Tabs' },
      { label: 'Live URL', value: 'GitHub Pages' },
    ],
    liveUrl: 'https://hdanial211.github.io/trip-pagoh-perak-penang/',
    repoUrl: 'https://github.com/hdanial211/trip-pagoh-perak-penang',
    screenshotUrl: '/assets/projects/trip-pagoh.png',
    wireframeUrl: '/assets/wireframes/trip-pagoh-wireframe.png',
    accentColor: '#0284c7',
    walkthroughFrames: [
      {
        step: '01 / Spatial Map',
        title: '44-Passenger Coach Blueprint',
        caption: 'Mirrors physical front-to-back rows with live passenger search and driver color coding.',
        uiHint: 'Natural Mapping Principle',
      },
      {
        step: '02 / Day Filters',
        title: 'Filterable 3-Day Schedule & Map Pins',
        caption: 'Switch between Hari 1–3 with direct Google Maps triggers for every checkpoint.',
        uiHint: 'Progressive Disclosure',
      },
    ],
  },
  {
    slug: 'vtech-electrical-qa',
    title: 'Diploma Electrical Projects, VTech Training & CAD',
    subtitle: 'UTeM Diploma Attachment at VTech · Arduino/C++, AutoCAD & SketchUp',
    category: 'Diploma & Hardware',
    year: 'Diploma Era',
    badge: 'Diploma · Electrical & CAD',
    role: 'UTeM Diploma Graduate · VTech Industrial Trainee',
    summary:
      'UTeM Diploma industrial training at VTech paired with microcontroller builds (Arduino IDE & C++), PC repair, and SM Teknik Melaka CAD drafting (AutoCAD & SketchUp).',
    problem:
      'Manufacturing and hardware environments require strict safety adherence, methodical fault isolation, and clean engineering documentation.',
    solution:
      'Executed hardware diagnostics and technical drafting routines that formed the analytical foundation of my software QA and UI engineering habits.',
    hciDecisions: [
      'Physical Ergonomics Awareness: Hardware experience informs tactile digital affordances and error constraints.',
      'QA Checklist Discipline: Directly powers software edge-case testing.',
    ],
    techStack: ['Electrical Testing', 'Arduino IDE', 'C++', 'AutoCAD', 'SketchUp', 'Computer Repair'],
    metrics: [
      { label: 'Programme', value: 'UTeM Diploma' },
      { label: 'Attachment', value: 'VTech QA' },
      { label: 'CAD Tools', value: 'AutoCAD · C++' },
    ],
    accentColor: '#43413c',
    walkthroughFrames: [
      {
        step: '01 / Industrial QA',
        title: 'VTech Electrical Diagnostics',
        caption: 'Structured testing, fault tracking, and cross-team engineering documentation.',
        uiHint: 'Root-Cause Engineering',
      },
      {
        step: '02 / Embedded & CAD',
        title: 'Arduino IDE, AutoCAD & SketchUp',
        caption: 'Bridging physical hardware prototyping and 3D modeling with software logic.',
        uiHint: 'Hardware-to-Software Precision',
      },
    ],
  },
];

export const NAV_PAGES = [
  { path: '/', label: 'Home', short: 'Home', description: 'Spatial 3D Portrait & Portfolio Overview' },
  { path: '/about', label: 'About & Qualities', short: 'Qualities', description: 'Year 3 UTeM Bio, Flipping Strength Cards & Skills' },
  { path: '/academics', label: 'Academic History', short: 'Academics', description: 'UTeM CS (Year 3), Diploma (incl. VTech) & SM Teknik Melaka' },
  { path: '/works', label: 'Works & Projects', short: 'Works', description: '8 Projects & Interactive Case Studies (Before/After)' },
  { path: '/contact', label: 'Contact', short: 'Contact', description: 'Details, vCard & Inquiry Form' },
];
