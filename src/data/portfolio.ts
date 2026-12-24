// ============================================================================
// PORTFOLIO CONTENT — MUHAMMAD SAAD TARIQ
// Populated with verified projects, technical skills, and contact details.
// ============================================================================

export type ProjectMockupType =
  | 'wisdom-oak'
  | 'ecommerce'
  | 'dukandar'
  | 'shadowsoc'
  | 'smart-campus';

export type ShipyardStationType = 'hull' | 'merchant' | 'control' | 'repair';

export interface IslandDestination {
  id: string;
  code: string;
  islandName: string;
  sectionLabel: string;
  href: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  badge:
    | 'Client Production'
    | 'Internship Production'
    | 'AI & Full-Stack'
    | 'Final Year Project'
    | 'Full-Stack Web App';
  description: string;
  role: string;
  contribution: string[];
  stack: string[];
  mockupType: ProjectMockupType;
  demoNote: string;
  repoUrl?: string;
}

export interface AdditionalProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
}

export interface SkillItem {
  name: string;
  slotCode: string;
  usageNote: string;
}

export interface SkillCategory {
  id: 'frontend' | 'backend' | 'tools';
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ServiceItem {
  number: string;
  title: string;
  station: ShipyardStationType;
  stationTitle: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  waypoint: string;
  description: string;
  detail: string;
}

export const identity = {
  name: 'Muhammad Saad Tariq',
  shortName: 'Saad Tariq',
  title: 'Freelance Web Developer',
  location: 'Islamabad, Pakistan',
  coordinates: '33.6844° N, 73.0479° E',
  heroHeadline: 'Every great journey starts with an idea.',
  heroSubtext:
    'I build thoughtful digital experiences, websites and applications that help businesses move forward.',
  availability: 'Currently accepting new projects.',
};

export const islands: IslandDestination[] = [
  {
    id: 'home',
    code: '00',
    islandName: 'Windmill Village',
    sectionLabel: 'Home',
    href: '#home',
    summary: 'East Blue departure coast',
  },
  {
    id: 'about',
    code: '01',
    islandName: 'Harbour Village',
    sectionLabel: 'About',
    href: '#about',
    summary: 'Meet the developer behind the ship',
  },
  {
    id: 'projects',
    code: '02',
    islandName: 'Creation Archipelago',
    sectionLabel: 'Projects',
    href: '#projects',
    summary: 'Flagship builds & engineering outposts',
  },
  {
    id: 'skills',
    code: '03',
    islandName: 'Training Grounds',
    sectionLabel: 'Skills',
    href: '#skills',
    summary: 'Frontend, backend, cloud & AI arsenal',
  },
  {
    id: 'services',
    code: '04',
    islandName: 'The Shipyard',
    sectionLabel: 'Services',
    href: '#services',
    summary: 'Websites, stores & custom apps',
  },
  {
    id: 'process',
    code: '05',
    islandName: 'Navigation Room',
    sectionLabel: 'Process',
    href: '#process',
    summary: 'Discover, Plan, Build, Launch',
  },
  {
    id: 'contact',
    code: '06',
    islandName: 'Sunset Harbour',
    sectionLabel: 'Contact',
    href: '#contact',
    summary: 'Send a dispatch & start a project',
  },
];

export const contactInfo = {
  email: 'saadtq45@gmail.com',
  whatsappNumber: '+92 320 9895913',
  whatsappHref: 'https://wa.me/923209895913',
  githubLabel: 'github.com/muhammadsaad45',
  githubHref: 'https://github.com/muhammadsaad45',
  isPlaceholderContact: false,
};

export const aboutContent = {
  headline: 'Meet the person behind the ship.',
  paragraphs: [
    "I'm Muhammad Saad Tariq, a Computer Science student at COMSATS University Islamabad (Expected 2027) and a freelance full-stack web developer based in Islamabad, Pakistan.",
    'During my Web Development Internship at bVoir Technologies, I architected and shipped a Next.js 15 and MongoDB e-commerce platform to AWS EC2 with Nginx and PM2. Beyond internship work, I have built real client software for Wisdom Oak School, voice-first AI workflows in Dukandar AI, and real-time security and campus web platforms.',
  ],
  characterStats: [
    { label: 'Captain', value: 'Muhammad Saad Tariq' },
    { label: 'Class', value: 'Full-Stack Web Developer' },
    { label: 'Academy', value: "B.S. CS · COMSATS Islamabad ('27)" },
    { label: 'Field Duty', value: 'Web Dev Intern · bVoir Technologies' },
    { label: 'Home Port', value: 'Islamabad, Pakistan' },
  ],
  priorities: [
    'Good design',
    'Clean implementation',
    'Performance',
    'Usability',
    'Maintainability',
    'Solving actual business problems',
  ],
};

export const projects: ProjectItem[] = [
  {
    id: 'wisdom-oak-school',
    number: '01',
    title: 'Wisdom Oak School — Website & Full-Stack LMS',
    category: 'Client Website & School Management Portal',
    badge: 'Client Production',
    description:
      'Shipped a multi-page Next.js school website from Figma design tokens alongside a full-stack React, Node.js, and SQLite LMS managing 55+ students across 4 classes with 3-role RBAC and bilingual English/Urdu printable documents.',
    role: 'Full-Stack Developer & Designer (Client Delivery)',
    contribution: [
      'Built the public Next.js 16 & Tailwind CSS website with scroll-reveal animations and headless Playwright visual QA',
      'Engineered the full-stack LMS portal (React, Vite, Express, SQLite) with Admin, Teacher, and Parent role-based access control',
      'Implemented student records, attendance, marks, diary updates, and batch-printable bilingual English/Urdu admission slips & bank fee challans',
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'SQLite',
      'Tailwind CSS',
      'Playwright',
    ],
    mockupType: 'wisdom-oak',
    demoNote: 'Real client delivery for Wisdom Oak School (Jhelum)',
  },
  {
    id: 'bvoir-ecommerce-platform',
    number: '02',
    title: 'bVoir Full-Stack E-commerce Platform',
    category: 'E-commerce Storefront, Admin & AWS Deployment',
    badge: 'Internship Production',
    description:
      'Architected and delivered a full-stack e-commerce platform during my Summer 2026 internship at bVoir Technologies—featuring subdocument product variants, a promotional coupon engine, NextAuth RBAC, and live AWS EC2 deployment.',
    role: 'Web Development Intern — bVoir Technologies',
    contribution: [
      'Designed extensible MongoDB/Mongoose schemas with custom subdocument product variants and promotional coupon logic',
      'Integrated NextAuth session lifecycle, Cloudinary media management, Recharts admin analytics, and protected admin routes',
      'Deployed to an AWS EC2 Ubuntu instance behind Nginx reverse proxy and PM2, provisioning SSD swap space to prevent OOM build crashes',
    ],
    stack: [
      'Next.js 15',
      'React',
      'TypeScript',
      'MongoDB',
      'Mongoose',
      'NextAuth.js',
      'Tailwind CSS',
      'AWS EC2',
      'Nginx & PM2',
    ],
    mockupType: 'ecommerce',
    demoNote: 'Public GitHub repository available',
    repoUrl: 'https://github.com/muhammadsaad45/Ecommerce-Store',
  },
  {
    id: 'dukandar-ai',
    number: '03',
    title: 'Dukandar AI — Voice-First WhatsApp Assistant',
    category: 'Multilingual AI & Business Operations',
    badge: 'AI & Full-Stack',
    description:
      'End-to-end Next.js, TypeScript, and SQLite business assistant connecting Meta WhatsApp Cloud API webhooks with Google Gemini 2.5 Flash Multimodal and TTS APIs across Urdu, Punjabi, Pashto, Sindhi, Saraiki, Balochi, and English.',
    role: 'Full-Stack & AI Systems Developer',
    contribution: [
      'Built Meta WhatsApp Cloud API webhook verification, audio download, and spoken MP3 voice-note replies via Gemini TTS & lamejs',
      'Implemented 10 SQLite-backed Gemini function-calling tools for inventory, sales, purchases, expenses, and customer credit (udhaar/khata) ledgers',
      'Added conversational ambiguity guardrails plus an interactive browser voice simulator for live testing',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Google Gemini API',
      'WhatsApp Cloud API',
      'SQLite',
    ],
    mockupType: 'dukandar',
    demoNote: 'Public GitHub repository available',
    repoUrl: 'https://github.com/alina-279/Dukandar-AI',
  },
  {
    id: 'shadowsoc-3d-console',
    number: '04',
    title: 'SHADOWSOC — Real-Time 3D Threat SOC',
    category: 'Security Telemetry & 3D WebGL Console',
    badge: 'Final Year Project',
    description:
      'Real-time security operations web console streaming live Cowrie, Dionaea, and Conpot honeypot telemetry via Python asyncio, FastAPI, and Server-Sent Events (SSE) into a Three.js 3D topology interface with LightGBM classification.',
    role: 'Lead Full-Stack & Security Console Engineer (FYP)',
    contribution: [
      'Engineered an asyncio + FastAPI + SSE telemetry pipeline streaming live honeypot events to a Three.js WebGL topology console (with 2D fallback)',
      'Integrated a 548-feature LightGBM attacker classifier (~7 ms inference) with SHAP explainability and MITRE ATT&CK search',
      'Implemented PBKDF2 authentication, 4-tier RBAC, Elasticsearch logging, and automated pytest + Playwright E2E test suites',
    ],
    stack: [
      'FastAPI',
      'Python',
      'TypeScript',
      'Three.js',
      'SSE',
      'LightGBM',
      'Elasticsearch',
      'Playwright',
    ],
    mockupType: 'shadowsoc',
    demoNote: 'Final Year Project — Real-time honeypot SOC platform',
  },
  {
    id: 'smart-campus-platform',
    number: '05',
    title: 'Smart Campus Service Request Platform',
    category: 'MEAN Stack Role-Based Web Application',
    badge: 'Full-Stack Web App',
    description:
      'Standalone Angular 19 single-page application paired with a hardened Node.js, Express.js, and MongoDB REST API for managing campus service tickets across role-scoped Student and Admin dashboards.',
    role: 'Full-Stack Developer (Angular & Express API)',
    contribution: [
      'Built standalone Angular 19 routes with auth guards, HTTP token interceptors, and dedicated Student & Admin ticket dashboards',
      'Engineered an Express.js + Mongoose REST API with JWT authentication and a 5-stage ticket state-machine workflow',
      'Hardened endpoints with express-validator input checks, Helmet security headers, and rate limiting',
    ],
    stack: [
      'Angular 19',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Helmet',
    ],
    mockupType: 'smart-campus',
    demoNote: 'Hardened MEAN-stack university service workflow app',
  },
];

export const additionalProjects: AdditionalProjectItem[] = [
  {
    id: 'inkboard-whiteboard',
    number: '06',
    title: 'InkBoard — Collaborative Real-Time Whiteboard',
    category: 'Mobile & Cross-Platform',
    summary:
      'Cross-platform collaborative whiteboard built with Flutter and Firebase featuring real-time multi-user drawing, room collaboration, and live chat.',
    highlights: [
      'Real-time stroke synchronization & room state via Cloud Firestore',
      'Firebase Authentication & integrated room chat',
    ],
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    repoUrl: 'https://github.com/muhammadsaad45/InkBoard-Collaborative-Whiteboard',
  },
  {
    id: 'lead-finder-auditor',
    number: '07',
    title: 'Business Lead-Finder & Async Website Auditor',
    category: 'Python Automation',
    summary:
      'Fast Python 3.11 CLI tool that discovers local businesses via Google Places API or OpenStreetMap, audits websites asynchronously, and outputs sales-ranked CSV reports.',
    highlights: [
      'Detects missing HTTPS, broken domains, missing mobile viewports & CTA gaps',
      'Normalizes local phone numbers into +92 wa.me WhatsApp links with 0–100 lead scores',
    ],
    stack: ['Python 3.11', 'Asyncio', 'Google Places API', 'OpenStreetMap'],
  },
  {
    id: 'taskforge-api',
    number: '08',
    title: 'TaskForge — Cloud & DevOps Task REST API',
    category: 'Cloud & DevOps',
    summary:
      'Containerized Python & FastAPI task-management service structured for CI/CD, Terraform AWS Free Tier infrastructure, and automated pytest verification.',
    highlights: [
      'Modular FastAPI architecture with GET /health and OpenAPI Swagger docs',
      'Designed for Docker Compose, GitHub Actions OIDC, and Terraform EC2 + Caddy',
    ],
    stack: ['Python', 'FastAPI', 'Docker', 'PostgreSQL', 'Terraform', 'pytest'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces, responsive layout systems & interactive motion',
    items: [
      {
        name: 'Next.js 15',
        slotCode: 'FE-01',
        usageNote: 'App Router storefronts, school portals, API webhooks, and SSR/SSG production builds.',
      },
      {
        name: 'React',
        slotCode: 'FE-02',
        usageNote: 'Interactive dashboards, LMS views, and component-driven interfaces.',
      },
      {
        name: 'Angular 19',
        slotCode: 'FE-03',
        usageNote: 'Standalone SPAs with route guards, HTTP interceptors, and role-scoped portals.',
      },
      {
        name: 'TypeScript',
        slotCode: 'FE-04',
        usageNote: 'End-to-end type safety across React/Next.js frontends and Node/Express backends.',
      },
      {
        name: 'JavaScript',
        slotCode: 'FE-05',
        usageNote: 'ES6+ async workflows, browser audio/DOM APIs, and form validation.',
      },
      {
        name: 'Tailwind CSS',
        slotCode: 'FE-06',
        usageNote: 'Token-driven design systems, responsive grids, and printable document layouts.',
      },
      {
        name: 'Three.js / WebGL',
        slotCode: 'FE-07',
        usageNote: 'Real-time 3D network & honeypot topology visualization in SHADOWSOC.',
      },
      {
        name: 'HTML5 & CSS3',
        slotCode: 'FE-08',
        usageNote: 'Semantic landmarks, accessible forms, print styles, and crisp pixel animations.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and Databases',
    subtitle: 'APIs, real-time streams, auth & data modeling',
    items: [
      {
        name: 'Node.js & Express',
        slotCode: 'BE-01',
        usageNote: 'Hardened REST APIs with express-validator, Helmet, rate limiting, and RBAC.',
      },
      {
        name: 'FastAPI (Python)',
        slotCode: 'BE-02',
        usageNote: 'Async Python backends, SSE telemetry streams, and ML inference endpoints.',
      },
      {
        name: 'MongoDB & Mongoose',
        slotCode: 'BE-03',
        usageNote: 'Subdocument product variants, ticket state machines, and relational references.',
      },
      {
        name: 'PostgreSQL & SQLite',
        slotCode: 'BE-04',
        usageNote: 'Normalized transactional stores for Wisdom Oak LMS, Dukandar AI, and TaskForge.',
      },
      {
        name: 'REST APIs & SSE',
        slotCode: 'BE-05',
        usageNote: 'Predictable CRUD contracts, Meta WhatsApp webhooks, and live Server-Sent Events.',
      },
      {
        name: 'NextAuth & JWT RBAC',
        slotCode: 'BE-06',
        usageNote: 'Session lifecycles, PBKDF2/bcrypt hashing, and multi-role protected routes.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Cloud, Tools & AI',
    subtitle: 'Deployment, testing, mobile & AI integrations',
    items: [
      {
        name: 'AWS EC2 & Linux',
        slotCode: 'CT-01',
        usageNote: 'Ubuntu server setup, Nginx reverse proxy, PM2 process daemonization, and SSD swap.',
      },
      {
        name: 'Docker',
        slotCode: 'CT-02',
        usageNote: 'Containerized APIs and reproducible local/cloud service environments.',
      },
      {
        name: 'Git & GitHub',
        slotCode: 'CT-03',
        usageNote: 'Feature branching, pull requests, and clean repository workflows.',
      },
      {
        name: 'Playwright & pytest',
        slotCode: 'CT-04',
        usageNote: 'Automated E2E browser testing, visual QA audits, and Python API test suites.',
      },
      {
        name: 'Flutter & Firebase',
        slotCode: 'CT-05',
        usageNote: 'Cross-platform mobile UI with Firebase Auth and Cloud Firestore sync (InkBoard).',
      },
      {
        name: 'Google Gemini API',
        slotCode: 'CT-06',
        usageNote: 'Multimodal voice understanding, function calling, and TTS audio generation.',
      },
    ],
  },
];

export const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Business Websites',
    station: 'hull',
    stationTitle: 'Berth 01 · Keel & Hull Framing',
    summary:
      'Professional websites that help businesses establish credibility and attract customers.',
    deliverables: [
      'Custom responsive design tailored to your brand',
      'Clear service pages, inquiry flows, and SEO fundamentals',
      'Fast loading performance and Playwright-verified QA',
    ],
    idealFor: 'Schools, local businesses, studios, consultants, and growing teams',
  },
  {
    number: '02',
    title: 'E-commerce Development',
    station: 'merchant',
    stationTitle: 'Berth 02 · Merchant Galleon Rig',
    summary:
      'Online stores with product catalogues, shopping carts, checkout functionality and administrative systems.',
    deliverables: [
      'Customer storefront with variants, coupons, search, and cart',
      'Admin dashboard for products, stock, and order tracking',
      'NextAuth/JWT security, MongoDB integration, and cloud deployment',
    ],
    idealFor: 'Retail brands and businesses selling physical or digital products',
  },
  {
    number: '03',
    title: 'Custom Web Applications',
    station: 'control',
    stationTitle: 'Berth 03 · Helm & Control Deck',
    summary:
      'Custom-built applications, booking systems, dashboards and business management tools.',
    deliverables: [
      'Multi-role RBAC portals (Admin, Staff, Customer/Parent views)',
      'Interactive dashboards, printable slips/invoices, and workflow tools',
      'Structured REST APIs, AI/WhatsApp integrations, and database modeling',
    ],
    idealFor: 'Institutions and operations teams needing tailored management software',
  },
  {
    number: '04',
    title: 'Website Redesign and Improvements',
    station: 'repair',
    stationTitle: 'Berth 04 · Careening & Refit Dock',
    summary:
      'Modernization, responsive improvements, performance optimization and new functionality.',
    deliverables: [
      'Mobile responsiveness and layout polish',
      'Speed, asset, and Core Web Vitals optimization',
      'API integrations, Nginx/PM2 deployment fixes, and UI modernization',
    ],
    idealFor: 'Existing websites that feel outdated, slow, or incomplete',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    waypoint: 'Port of Inquiry',
    description: "Understand the client's business, requirements, goals and audience.",
    detail: 'Clarifying what success looks like before writing a single line of code.',
  },
  {
    number: '02',
    title: 'Plan',
    waypoint: 'Charting Table',
    description: 'Define the scope, functionality, structure and design direction.',
    detail: 'Establishing clear milestones, information architecture, and technical stack.',
  },
  {
    number: '03',
    title: 'Build',
    waypoint: 'Open Sea Craft',
    description:
      'Develop the website or application with attention to design, functionality and quality.',
    detail: 'Iterative frontend and backend implementation tested across real viewports.',
  },
  {
    number: '04',
    title: 'Launch',
    waypoint: 'Harbour Arrival',
    description: 'Test, deploy and hand over the finished product.',
    detail: 'Final QA checks, SEO metadata, production deployment, and clean documentation.',
  },
];

export const contactContent = {
  headline: 'Every adventure starts with a conversation.',
  subtext: "Have a project in mind? Let's build something worth exploring.",
  signOff: 'Thanks for sailing with me.',
};
