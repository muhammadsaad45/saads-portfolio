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
  heroHeadline: 'I build websites, online stores and web apps for businesses.',
  heroSubtext:
    'Custom-built, not templates. My work includes a school website and portal, an online store, and a WhatsApp assistant for shopkeepers.',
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
    summary: 'Selected projects',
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
    'During my Web Development Internship at bVoir Technologies, I built a full online store and put it live on AWS. I have also built a website and management portal for Wisdom Oak School, a voice assistant for shopkeepers, and a live security dashboard for my final year project.',
  ],
  characterStats: [
    { label: 'Captain', value: 'Muhammad Saad Tariq' },
    { label: 'Class', value: 'Full-Stack Web Developer' },
    { label: 'Academy', value: "B.S. CS · COMSATS Islamabad ('27)" },
    { label: 'Field Duty', value: 'Web Dev Intern · bVoir Technologies' },
    { label: 'Home Port', value: 'Islamabad, Pakistan' },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: 'wisdom-oak-school',
    number: '01',
    title: 'Wisdom Oak School: Website & Portal',
    category: 'School Website & Management Portal',
    badge: 'Client Production',
    description:
      'A public website and a management portal for Wisdom Oak School. The portal covers 55+ students in 4 classes, gives admins, teachers and parents their own logins, and prints admission slips and fee forms in English and Urdu.',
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
    title: 'bVoir Online Store',
    category: 'Online Store & Admin Area',
    badge: 'Internship Production',
    description:
      'An online store I built during my Summer 2026 internship at bVoir Technologies. Shoppers can pick product options and use discount codes, while staff run the store from a private admin area. Deployed on AWS.',
    role: 'Web Development Intern, bVoir Technologies',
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
    title: 'Dukandar AI: WhatsApp Assistant for Shops',
    category: 'AI Assistant for Small Businesses',
    badge: 'AI & Full-Stack',
    description:
      'Shopkeepers send a WhatsApp voice note and the assistant records sales, stock, expenses and customer credit, then replies out loud. It works in Urdu, Punjabi, Pashto, Sindhi, Saraiki, Balochi and English.',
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
    demoNote: 'Code hosted on GitHub by alina-279',
    repoUrl: 'https://github.com/alina-279/Dukandar-AI',
  },
  {
    id: 'shadowsoc-3d-console',
    number: '04',
    title: 'SHADOWSOC: Live Security Dashboard',
    category: 'Cybersecurity Dashboard',
    badge: 'Final Year Project',
    description:
      'My final year project. Decoy servers attract attackers, and the dashboard shows each attack on a 3D map as it happens, using machine learning to classify the attacker.',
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
    demoNote: 'University final year project',
  },
  {
    id: 'smart-campus-platform',
    number: '05',
    title: 'Smart Campus Help Desk',
    category: 'Campus Service Requests',
    badge: 'Full-Stack Web App',
    description:
      'A help desk for campus problems, from a broken projector to a lost ID card. Students send a request and follow its progress, and admins manage every request from their own dashboard.',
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
    demoNote: 'Student and admin dashboards',
  },
];

export const additionalProjects: AdditionalProjectItem[] = [
  {
    id: 'inkboard-whiteboard',
    number: '06',
    title: 'InkBoard: Shared Whiteboard App',
    category: 'Mobile & Cross-Platform',
    summary:
      'A mobile whiteboard where several people can draw together in the same room and chat as they work.',
    highlights: [
      'Drawings appear for everyone in the room as they happen',
      'User accounts and built-in room chat',
    ],
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore'],
    repoUrl: 'https://github.com/muhammadsaad45/InkBoard-Collaborative-Whiteboard',
  },
  {
    id: 'lead-finder-auditor',
    number: '07',
    title: 'Business Lead Finder & Website Checker',
    category: 'Python Automation',
    summary:
      'A Python tool that finds local businesses, checks their websites for problems, and ranks the best sales leads in a spreadsheet.',
    highlights: [
      'Spots insecure, broken and non-mobile-friendly websites',
      'Adds a WhatsApp link and a 0–100 score for each lead',
    ],
    stack: ['Python 3.11', 'Asyncio', 'Google Places API', 'OpenStreetMap'],
  },
  {
    id: 'taskforge-api',
    number: '08',
    title: 'TaskForge: Task Management API',
    category: 'Cloud & DevOps',
    summary:
      'The backend for a task manager, built to practise automated testing and cloud deployment setup.',
    highlights: [
      'Documented API with automated tests',
      'Designed for deployment to AWS with Docker and Terraform',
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
        usageNote: 'Used for the Wisdom Oak website, the bVoir store and Dukandar AI.',
      },
      {
        name: 'React',
        slotCode: 'FE-02',
        usageNote: 'Used for dashboards, the Wisdom Oak portal and this website.',
      },
      {
        name: 'Angular 19',
        slotCode: 'FE-03',
        usageNote: 'Used for the student and admin dashboards in Smart Campus.',
      },
      {
        name: 'TypeScript',
        slotCode: 'FE-04',
        usageNote: 'Catches mistakes early, in both the pages you see and the server behind them.',
      },
      {
        name: 'Tailwind CSS',
        slotCode: 'FE-05',
        usageNote: 'Consistent styling, layouts for every screen size, and printable forms.',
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
        usageNote: 'The server side of the Wisdom Oak portal and Smart Campus.',
      },
      {
        name: 'FastAPI (Python)',
        slotCode: 'BE-02',
        usageNote: 'Runs the live data feed in SHADOWSOC and the TaskForge API.',
      },
      {
        name: 'MongoDB & Mongoose',
        slotCode: 'BE-03',
        usageNote: 'Stores products for the bVoir store and requests for Smart Campus.',
      },
      {
        name: 'PostgreSQL & SQLite',
        slotCode: 'BE-04',
        usageNote: 'Stores records for the Wisdom Oak portal, Dukandar AI, and TaskForge.',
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
        usageNote: 'Server setup and hosting for the bVoir store.',
      },
      {
        name: 'Docker',
        slotCode: 'CT-02',
        usageNote: 'Keeps an app running the same way on every machine.',
      },
      {
        name: 'Flutter & Firebase',
        slotCode: 'CT-03',
        usageNote: 'The mobile app, accounts and live drawing in InkBoard.',
      },
      {
        name: 'Google Gemini API',
        slotCode: 'CT-04',
        usageNote: 'Understands and answers voice notes in Dukandar AI.',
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
      'Clear service pages, contact forms, and search engine basics',
      'Fast-loading pages, tested before launch',
    ],
    idealFor: 'Schools, local businesses, studios, consultants, and growing teams',
  },
  {
    number: '02',
    title: 'E-commerce Development',
    station: 'merchant',
    stationTitle: 'Berth 02 · Merchant Galleon Rig',
    summary:
      'Online stores with a product catalogue, cart, checkout, and an admin area to run it all.',
    deliverables: [
      'Storefront with product options, discount codes, search, and cart',
      'Admin dashboard for products, stock, and order tracking',
      'Secure customer accounts and hosting setup',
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
      'Separate logins for admins, staff, and customers or parents',
      'Interactive dashboards, printable slips/invoices, and workflow tools',
      'Connections to WhatsApp, AI tools, and other systems you use',
    ],
    idealFor: 'Institutions and operations teams needing tailored management software',
  },
  {
    number: '04',
    title: 'Website Redesign and Improvements',
    station: 'repair',
    stationTitle: 'Berth 04 · Careening & Refit Dock',
    summary:
      'A faster, more modern version of the website you already have, with new features where you need them.',
    deliverables: [
      'A layout that works properly on phones',
      'Faster loading pages',
      'New features, hosting fixes, and a fresh look',
    ],
    idealFor: 'Existing websites that feel outdated, slow, or incomplete',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    waypoint: 'Port of Inquiry',
    description: 'We talk through your business, goals and audience.',
    detail: 'We agree what success looks like before any code is written.',
  },
  {
    number: '02',
    title: 'Plan',
    waypoint: 'Charting Table',
    description: 'I set out the pages, features and design direction.',
    detail: 'You get clear milestones to follow.',
  },
  {
    number: '03',
    title: 'Build',
    waypoint: 'Open Sea Craft',
    description:
      'I design and develop your website or app.',
    detail: 'Built in stages and tested on phones and desktops.',
  },
  {
    number: '04',
    title: 'Launch',
    waypoint: 'Harbour Arrival',
    description: 'I test it, put it live and hand it over.',
    detail: 'Includes final checks and documentation.',
  },
];

export const contactContent = {
  headline: 'Every adventure starts with a conversation.',
  subtext: "Have a project in mind? Let's build something worth exploring.",
  signOff: 'Thanks for sailing with me.',
};
