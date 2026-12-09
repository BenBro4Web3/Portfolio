import {
  hubspotDemoUrl,
  profileBase,
  type Experience,
  type LocalizedDataset,
  type ProfileLocalized,
  type ProjectItem,
  type SkillCategory,
  type Stat,
} from './profile.shared';

const profile: ProfileLocalized = {
  ...profileBase,
  title: 'Curious, open-minded &',
  titleHighlight: 'all-rounder',
  subtitle: 'Project management · Business development · Automation',
  description:
    'I love understanding, building and selling practical solutions. IoT, SaaS, automation, client relationships — what drives me is solving real-world problems and winning people over.',
  objective:
    'Open to full-time roles or freelance missions in project management, B2B business development, automation and reporting.',
};

const stats: Stat[] = [
  { value: '200+', label: 'sensors deployed' },
  { value: '12', label: 'languages (ResTranslate)' },
  { value: '3+', label: 'years leading IoT' },
  { value: '7', label: 'shipped projects' },
];

const experiences: Experience[] = [
  {
    company: 'Technis / E-NNO',
    role: 'Senior Sales Executive',
    period: 'Since 2026',
    description:
      'Business development for E-NNO remote metering and building energy monitoring solutions in French-speaking Switzerland.',
    highlights: [
      'Managing and growing property manager and owner accounts',
      'Pricing, quotes and HubSpot pipeline',
      'Supporting heat index (IDC) filings in Geneva',
      'Coordination with field teams and heating contractors',
    ],
  },
  {
    company: 'Heyliot',
    role: 'IoT Project Manager & Business Development (freelance)',
    period: '2024 — 2026',
    description:
      'End-to-end management of multi-client IoT deployments (local authorities, industry, commercial real estate), from pre-sales to go-live.',
    highlights: [
      'Pre-sales: demos, pricing and client quotes',
      '200+ sensors deployed (LoRaWAN, Sigfox)',
      'Client relationships and account growth (renewals, expansions)',
      'Coordination of technical and field teams',
      'Client reporting via Looker Studio',
    ],
  },
  {
    company: 'Sensing Vision',
    role: 'IoT Business Engineer (full-time)',
    period: '2022 — 2024',
    description:
      'Sales and technical development on the B2B IoT market.',
    highlights: [
      'B2B lead prospecting and qualification',
      'POCs and live customer demonstrations',
      'Sensor deployments and platform integrations',
      'Public tender responses',
    ],
  },
  {
    company: 'ResTranslate',
    role: 'Founder',
    period: 'Since 2020',
    description:
      'Building a B2B SaaS of multilingual digital menus for the hospitality industry.',
    highlights: [
      'End-to-end product design',
      'Automatic translation in 12 languages',
      'Multi-channel distribution (QR, Google, social)',
      'Field prospecting, closing and customer retention (hospitality)',
    ],
  },
  {
    company: 'Teaching',
    role: 'IoT & Connected Objects lecturer',
    period: 'Occasional',
    description:
      'Engineering school lectures on IoT and LPWAN networks.',
    highlights: [
      'LPWAN networks (LoRa, Sigfox) lectures',
      'Hands-on sensor deployment workshops',
    ],
  },
];

const skillCategories: SkillCategory[] = [
  { category: 'Project management', icon: '🎯', items: ['Scoping', 'Steering', 'Acceptance', 'Planning', 'Coordination'] },
  { category: 'IoT & Networks', icon: '📡', items: ['LoRaWAN', 'Sigfox', 'NB-IoT', 'Sensors', 'IoT Platforms'] },
  { category: 'Automation', icon: '⚡', items: ['Google Sheets', 'Apps Script', 'Zapier', 'Make', 'OCR'] },
  { category: 'Reporting & Data', icon: '📊', items: ['Looker Studio', 'Dashboards', 'KPIs', 'QGIS'] },
  { category: 'Sales & CRM', icon: '💼', items: ['Salesforce', 'HubSpot', 'Pipedrive', 'B2B prospecting'] },
  { category: 'Design & Tools', icon: '🎨', items: ['Figma', 'Canva', 'Webflow', 'Pennylane'] },
];

const publicProjects: ProjectItem[] = [
  {
    id: 'restranslate',
    title: 'ResTranslate',
    subtitle: 'B2B SaaS — Multilingual digital menus',
    description:
      'Digital menus translated into 12 languages with multi-channel distribution (QR code, Google Business, social media). Integrated Looker Studio dashboard.',
    url: 'https://restranslate.com/',
    cta: { label: 'Demo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Multi-language', 'QR Code', 'Looker Studio'],
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    image: '/images/projects/restranslate.png',
    isPublic: true,
  },
  {
    id: 'resa-restranslate',
    title: 'ResTranslate Résa',
    subtitle: 'SaaS — Online booking for restaurants',
    description:
      'Online booking module embeddable in 2 minutes. Responsive widget, customizable (colors, logo, time slots), available 24/7, commission-free. €80/month per restaurant.',
    cta: { label: 'Request a demo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Booking', 'Widget', 'Hospitality'],
    gradient: 'linear-gradient(135deg, #6366f1, #a855f7)',
    image: '/images/projects/resa-restranslate.jpg',
    isPublic: true,
  },
  {
    id: 'breizh-car-clean',
    title: 'Breizh Car Clean',
    subtitle: 'Showcase site — On-site car cleaning',
    description:
      'Web presence and local acquisition for a mobile car cleaning service. Local SEO and contact funnel.',
    url: 'https://breizh-car-clean.fr/',
    cta: { label: "Visit Maxime's website", url: 'https://breizh-car-clean.fr/' },
    tags: ['Showcase site', 'Local SEO', 'Lead gen'],
    gradient: 'linear-gradient(135deg, #10b981, #22c55e)',
    image: '/images/projects/breizh-car-clean.png',
    isPublic: true,
  },
  {
    id: 'generation-auto-passion',
    title: 'Génération Auto Passion',
    subtitle: 'Premium vehicles — Buy, sell, import',
    description:
      'Premium showcase plus contact and trade-in estimate funnel for a high-end car dealer.',
    url: 'https://generationautopassion.com/',
    cta: { label: "Find your car on Rani's website", url: 'https://generationautopassion.com/' },
    tags: ['Showcase site', 'Lead gen', 'Automotive'],
    gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
    image: '/images/projects/generation-auto-passion.png',
    isPublic: true,
  },
  {
    id: 'backyard-valderuz',
    title: 'Backyard Ultra Val-de-Ruz',
    subtitle: 'Event site — Ultra-endurance race',
    description:
      'Showcase and registration platform for a Backyard Ultra event in Switzerland. Limited slots management (150 runners), interactive course with GPX download, multilingual FR/DE/EN.',
    url: 'https://backyard-valderuz.ch',
    cta: { label: "Register on Eliot's website", url: 'https://backyard-valderuz.ch' },
    tags: ['Event site', 'Sport', 'Multilingual'],
    gradient: 'linear-gradient(135deg, #16a34a, #22d3ee)',
    image: '/images/projects/backyard-valderuz.jpg',
    isPublic: true,
  },
  {
    id: 'atelier-architecte',
    title: "aAa — Atelier d'Architecture Associés",
    subtitle: 'Showcase site — Architecture firm',
    description:
      'Showcase website for an architecture firm based in Bordeaux and Lot-et-Garonne (France): social housing rehabilitation, renovation, extensions and energy retrofits. Presents projects, partners, approach and news.',
    url: 'https://atelier-architecte.fr/',
    cta: { label: "Explore the firm's projects", url: 'https://atelier-architecte.fr/' },
    tags: ['Showcase site', 'Architecture', 'Renovation'],
    gradient: 'linear-gradient(135deg, #ea580c, #f59e0b)',
    image: '/images/projects/atelier-architecte.jpg',
    isPublic: true,
  },
  {
    id: 'bidsight',
    title: 'BidSight',
    subtitle: 'SaaS — AI-powered tender monitoring & response',
    description:
      'Platform that automatically detects public tenders with relevance scoring and AI-assisted response writing. Full cycle tracking: signals, opportunities, submissions.',
    cta: { label: 'Request a demo', url: hubspotDemoUrl },
    tags: ['SaaS', 'AI', 'Public tenders', 'Monitoring'],
    gradient: 'linear-gradient(135deg, #1e3a5f, #3b82f6)',
    image: '/images/projects/bidsight.png',
    isPublic: true,
  },
];

const privateProjects: ProjectItem[] = [
  {
    id: 'technis-target',
    title: 'Technis Target',
    subtitle: 'MCP tools & automation — Pre-sales qualification · Operations · Upsell',
    description:
      'MCP server and real-estate targeting map for French-speaking Switzerland (113,000+ buildings): federal building register (RegBL), Geneva heat index (SITG), measured LoRa coverage, property managers and owners, priority score. Plugged into Claude through business skills to qualify pre-sales prospects, automate operations (field tickets, offline gateways, heat index filings, HubSpot / Airtable quotes) and spot expansion potential in existing accounts.',
    tags: ['MCP', 'Claude', 'Automation', 'Pre-sales', 'Upsell', 'GIS'],
    gradient: 'linear-gradient(135deg, #0f766e, #22d3ee)',
    image: '/images/projects/technis-target.jpg',
    isPublic: false,
  },
  {
    id: 'biencible',
    title: 'Biencible',
    subtitle: 'SaaS — Property/client matching for real estate agents',
    description:
      'Real estate prospecting platform: aggregates new listings, automatically matches them against client criteria, competitive monitoring and map view. Fast screener (1 click per listing) with continuously refreshed data.',
    cta: { label: 'Request a demo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Real estate', 'Matching', 'Prospecting'],
    gradient: 'linear-gradient(135deg, #0f3d3e, #14b8a6)',
    image: '/images/projects/biencible.jpg',
    isPublic: true,
  },
];

const internalProjects: ProjectItem[] = [
  {
    id: 'ocr-menus',
    title: 'Semi-automatic OCR',
    subtitle: 'Adapting client menus',
    description:
      'OCR pipeline to automatically extract and adapt ResTranslate clients menus.',
    tags: ['OCR', 'Automation', 'Apps Script'],
    gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
    isPublic: false,
  },
  {
    id: 'quittances-pennylane',
    title: 'Rent receipts & invoices',
    subtitle: 'Pennylane integration',
    description:
      'Semi-automatic generation of rent receipts and invoices, synced with Pennylane.',
    tags: ['Pennylane', 'Billing', 'Automation'],
    gradient: 'linear-gradient(135deg, #14b8a6, #06b6d4)',
    isPublic: false,
  },
  {
    id: 'qgis-converter',
    title: 'QGIS converter',
    subtitle: 'Network visualization',
    description:
      'Tool to convert and merge QGIS layers to visualize networks on a single map view.',
    tags: ['QGIS', 'GIS', 'Data'],
    gradient: 'linear-gradient(135deg, #6366f1, #3b82f6)',
    isPublic: false,
  },
];

const rotatingWords = ['imagine', 'learn', 'design', 'sell', 'deploy'];

export const profileEN: LocalizedDataset = {
  profile,
  stats,
  experiences,
  skillCategories,
  publicProjects,
  privateProjects,
  internalProjects,
  rotatingWords,
};
