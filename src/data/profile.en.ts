import {
  hubspotDemoUrl,
  profileBase,
  type CaseStudy,
  type Experience,
  type LocalizedDataset,
  type PerformanceData,
  type Pillar,
  type ProfileLocalized,
  type ProjectItem,
} from './profile.shared';

// English is the reference language for the personal brand.

const profile: ProfileLocalized = {
  ...profileBase,
  role: 'Senior Sales Executive.',
  roleAccent: 'Engineering mindset.',
  tagline: 'Turning complex technology into measurable business growth.',
  location: 'Based in Lausanne, Switzerland.',
  expertise: ['Enterprise Sales', 'Sales Engineering', 'SaaS', 'IoT', 'Energy', 'AI'],
  mix: [
    { label: 'Sales & Business Development', weight: 50 },
    { label: 'Sales Engineering', weight: 25 },
    { label: 'Entrepreneurship & Product', weight: 15 },
    { label: 'AI & Automation', weight: 10 },
  ],
};

const performance: PerformanceData = {
  kpis: [
    {
      id: 'sensors',
      kind: 'track',
      label: 'IoT sensors deployed',
      value: 200,
      suffix: '+',
      detail: 'LoRaWAN & Sigfox, multi-client projects sold and delivered',
      published: true,
    },
    {
      id: 'since',
      kind: 'track',
      label: 'Selling B2B technology since',
      value: 2020,
      year: true,
      detail: 'Founder first, then IoT, energy and PropTech',
      published: true,
    },
    {
      id: 'markets',
      kind: 'track',
      label: 'Markets',
      value: 2,
      detail: 'France · Switzerland',
      published: true,
    },
    // ---- Figures below stay hidden in production until validated ----
    {
      id: 'attainment',
      kind: 'attainment',
      label: 'Sales target attainment',
      value: null,
      suffix: '%',
      detail: 'Period and scope to specify',
      published: false,
    },
    {
      id: 'revenue',
      kind: 'revenue',
      label: 'Revenue generated',
      value: null,
      prefix: 'CHF ',
      detail: 'Invoiced revenue only',
      published: false,
    },
    {
      id: 'contracts',
      kind: 'signed',
      label: 'Contracts negotiated & signed',
      value: null,
      prefix: 'CHF ',
      detail: 'Total contract value, signed',
      published: false,
    },
    {
      id: 'expansion',
      kind: 'identified',
      label: 'Upsell & cross-sell identified',
      value: null,
      prefix: 'CHF ',
      detail: 'Opportunities in existing accounts, not signed',
      published: false,
    },
  ],
  cycle: ['Discovery', 'Demo / POC', 'Proposal', 'Negotiation', 'Deployment', 'Expansion'],
  markets: ['Energy & buildings', 'PropTech', 'IoT / LoRaWAN', 'B2B SaaS', 'Public sector', 'Hospitality'],
  buyers: [
    'Property managers',
    'Building owners',
    'Local authorities',
    'Industrial sites',
    'Commercial real estate',
    'Heating contractors',
  ],
};

const experiences: Experience[] = [
  {
    id: 'technis',
    company: 'Technis / E-NNO',
    role: 'Senior Sales Executive',
    period: 'Since 2026',
    location: 'French-speaking Switzerland',
    summary:
      'Business development for E-NNO remote metering and building energy monitoring solutions.',
    context:
      'Building energy performance in French-speaking Switzerland, where regulation (such as the Geneva heat index, IDC) puts owners and property managers under pressure to measure and report consumption.',
    responsibilities: [
      'Managing and growing property manager and owner accounts',
      'Pricing, quotes and HubSpot pipeline',
      'Supporting heat index (IDC) filings in Geneva',
      'Coordinating field teams and heating contractors',
    ],
    clients: ['Property managers', 'Building owners', 'Heating contractors'],
    technical: ['Remote metering', 'LoRa coverage', 'Energy data', 'Building registers'],
    results: [
      'Built Technis Target, a targeting base covering 113,000+ buildings, to prioritise prospecting and spot expansion in existing accounts',
    ],
    skills: ['Account management', 'Energy & PropTech', 'Pricing', 'Sales intelligence'],
  },
  {
    id: 'heyliot',
    company: 'Heyliot',
    role: 'IoT Project Manager & Business Development (freelance)',
    period: '2024 — 2026',
    summary:
      'Multi-client IoT deployments, from pre-sales to go-live.',
    context:
      'IoT solutions for local authorities, industry and commercial real estate: clients buy a reliable measurement outcome, not sensors.',
    responsibilities: [
      'Pre-sales: demos, pricing and client quotes',
      'Client relationships and account growth (renewals, expansions)',
      'Coordinating technical and field teams',
      'Client reporting via Looker Studio',
    ],
    clients: ['Local authorities', 'Industry', 'Commercial real estate'],
    technical: ['LoRaWAN', 'Sigfox', 'Sensor deployment', 'Looker Studio'],
    results: ['200+ sensors deployed (LoRaWAN, Sigfox)', 'Renewals and expansions on existing accounts'],
    skills: ['Pre-sales', 'Account growth', 'Delivery management'],
  },
  {
    id: 'sensing-vision',
    company: 'Sensing Vision',
    role: 'IoT Business Engineer (full-time)',
    period: '2022 — 2024',
    summary: 'Sales and technical development on the B2B IoT market.',
    context:
      'B2B IoT market with long, technical sales cycles and a share of public procurement.',
    responsibilities: [
      'B2B lead prospecting and qualification',
      'POCs and live customer demonstrations',
      'Public tender responses',
    ],
    clients: ['B2B accounts', 'Public buyers'],
    technical: ['Sensor deployments', 'Platform integrations', 'Proof of concept'],
    results: [],
    skills: ['Prospecting', 'Technical selling', 'Public tenders'],
  },
  {
    id: 'restranslate',
    company: 'ResTranslate',
    role: 'Founder',
    period: 'Since 2020',
    summary: 'Built and sold a B2B SaaS of multilingual digital menus for hospitality.',
    context:
      'Restaurants serving international guests, with little time and budget for digital tools.',
    responsibilities: [
      'End-to-end product design',
      'Field prospecting, closing and customer retention',
      'Pricing and packaging (booking module at €80/month)',
    ],
    clients: ['Restaurants', 'Hospitality'],
    technical: ['Automatic translation (12 languages)', 'QR, Google and social distribution', 'OCR pipeline'],
    results: ['Product live and sold to hospitality customers', 'Second product line: online booking'],
    skills: ['Entrepreneurship', 'Go-to-market', 'Product', 'Closing'],
  },
  {
    id: 'teaching',
    company: 'Teaching',
    role: 'IoT & Connected Objects lecturer',
    period: 'Occasional',
    summary: 'IoT and LPWAN lectures for the Digital Strategy Master’s programme at the University of Rennes 1.',
    context: 'Explaining IoT and its business uses to future digital leaders.',
    responsibilities: ['LPWAN networks (LoRa, Sigfox) lectures', 'Hands-on sensor deployment workshops'],
    clients: ['Digital Strategy Master’s students'],
    technical: ['LoRa', 'Sigfox', 'Sensors'],
    results: [],
    skills: ['Explaining complex technology simply'],
  },
];

const pillars: Pillar[] = [
  {
    id: 'business',
    title: 'Business & Enterprise Sales',
    lead: 'Complex B2B sales, from first contact to signed contract.',
    items: [
      'Complex B2B sales',
      'New market development',
      'Strategic prospecting',
      'Negotiation',
      'Account management',
      'Go-to-market',
      'Public & private tenders',
    ],
  },
  {
    id: 'engineering',
    title: 'Sales Engineering',
    lead: 'Speaking to engineers and decision-makers in the same meeting.',
    items: [
      'Technical discovery',
      'Customer needs analysis',
      'Demos & proof of concept',
      'Solution architecture',
      'IoT & LoRaWAN',
      'APIs & integrations',
      'Working with technical teams',
    ],
  },
  {
    id: 'ai',
    title: 'AI, Data & Automation',
    lead: 'Tools that make a sales team faster and better informed.',
    items: [
      'AI agents',
      'MCP',
      'Sales intelligence',
      'Prospecting automation',
      'Data enrichment',
      'Reporting & dashboards',
      'Decision support',
      'Hermes Agent',
      'ClaudeClaw',
      'VPS infrastructure & self-hosting',
    ],
  },
  {
    id: 'product',
    title: 'Entrepreneurship & Product',
    lead: 'Building, pricing and selling my own products.',
    items: [
      'SaaS product creation',
      'Product-market fit',
      'Customer acquisition',
      'Monetisation',
      'Prototyping',
      'Digital solution design',
    ],
  },
];

const caseStudies: CaseStudy[] = [
  {
    id: 'iot',
    label: 'IoT solution sales',
    title: 'Selling measurement outcomes, not sensors',
    sector: 'IoT · Local authorities · Industry · Real estate',
    context:
      'Multi-client IoT projects for local authorities, industrial sites and commercial real estate.',
    challenge:
      'Buyers were sceptical about radio coverage, battery life and data reliability, and several stakeholders had to agree before any order.',
    strategy:
      'Lead with a demo or a small proof of concept on the client site, then price a phased rollout tied to the use case the client cares about.',
    technical:
      'LoRaWAN and Sigfox sensor selection, coverage checks, deployment planning with field teams, reporting in Looker Studio.',
    results: ['200+ sensors deployed across client projects', 'Renewals and expansions on existing accounts'],
    learnings:
      'A working pilot on the client site removes more objections than any slide deck.',
  },
  {
    id: 'energy',
    label: 'Energy & PropTech',
    title: 'Using regulation as a door opener',
    sector: 'Energy · Buildings · French-speaking Switzerland',
    context:
      'Remote metering and energy monitoring for residential and commercial buildings, sold to property managers and owners.',
    challenge:
      'Property managers handle large portfolios with limited time; energy monitoring competes with many other priorities.',
    strategy:
      'Start from an obligation they already have, such as the Geneva heat index (IDC) filing, and show how monitoring makes it simpler before extending to the rest of the portfolio.',
    technical:
      'Cross-referencing public building registers, heat index data and LoRa coverage to qualify buildings before the first call.',
    results: ['Qualified targeting across 113,000+ buildings in French-speaking Switzerland'],
    learnings:
      'A prospect listens when you already know their building better than a generic pitch would.',
  },
  {
    id: 'accounts',
    label: 'Account development',
    title: 'Growing existing accounts with data',
    sector: 'Energy · IoT · Key accounts',
    context:
      'Customers already equipped on part of their portfolio, with more buildings or sites that could benefit.',
    challenge:
      'Expansion opportunities were hidden in spreadsheets and not reviewed systematically.',
    strategy:
      'Review each account portfolio regularly, rank the buildings by potential and bring a concrete proposal to the account review.',
    technical:
      'An MCP server connected to Claude ranks each customer portfolio by offer, using installed base, coverage and building data.',
    results: ['Systematic expansion review built into account management'],
    learnings: 'The cheapest new revenue usually sits in accounts you already serve well.',
  },
  {
    id: 'tenders',
    label: 'Public tenders',
    title: 'From answering tenders to building a tool for it',
    sector: 'Public procurement · B2B',
    context: 'Public tender responses for IoT solutions at Sensing Vision.',
    challenge:
      'Relevant tenders are scattered across platforms, deadlines are short and each response takes days.',
    strategy:
      'Qualify early and only answer tenders the offer can win; reuse structured content across responses.',
    technical:
      'Led to BidSight: automatic tender detection, relevance scoring and AI-assisted response writing.',
    results: ['BidSight product built from this tender experience'],
    learnings: 'Saying no to the wrong tender is the first productivity gain.',
  },
  {
    id: 'saas',
    label: 'SaaS creation',
    title: 'Founding, pricing and selling a B2B SaaS',
    sector: 'Hospitality · SaaS',
    context: 'ResTranslate: multilingual digital menus for restaurants with international guests.',
    challenge:
      'Restaurant owners have little time, low digital budgets and are hard to reach outside service hours.',
    strategy:
      'Field prospecting, live demos on the owner’s own menu, simple monthly pricing and a second product line (online booking) to increase account value.',
    technical:
      'Automatic translation into 12 languages, QR and Google distribution, OCR pipeline to onboard menus quickly.',
    results: ['Product live and sold to hospitality customers', 'Booking module priced at €80/month per restaurant'],
    learnings:
      'Owning the whole cycle, from product to cash, changes how you listen to customers.',
  },
];

const featuredProjects: ProjectItem[] = [
  {
    id: 'restranslate',
    title: 'ResTranslate',
    subtitle: 'B2B SaaS — Founder',
    description:
      'Digital menus translated into 12 languages, distributed via QR code, Google Business and social media. Extended with an online booking module.',
    value: 'Helps restaurants sell to international guests without printing new menus.',
    url: 'https://restranslate.com/',
    cta: { label: 'Book a demo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Go-to-market', 'Hospitality'],
    image: '/images/projects/restranslate.webp',
  },
  {
    id: 'bidsight',
    title: 'BidSight',
    subtitle: 'AI for public tenders',
    description:
      'Automatic tender detection with relevance scoring and AI-assisted response writing. Tracks the full cycle: signals, opportunities, submissions.',
    value: 'Lets sales teams spend their time on tenders they can actually win.',
    cta: { label: 'Book a demo', url: hubspotDemoUrl },
    tags: ['AI', 'Public tenders', 'SaaS'],
    image: '/images/projects/bidsight.webp',
  },
  {
    id: 'biencible',
    title: 'Biencible',
    subtitle: 'Sales intelligence for real estate',
    description:
      'Aggregates new listings, matches them automatically against client criteria, with competitive monitoring and a map view.',
    value: 'Real estate agents call the right client first, minutes after a listing appears.',
    cta: { label: 'Book a demo', url: hubspotDemoUrl },
    tags: ['Real estate data', 'Matching', 'SaaS'],
    image: '/images/projects/biencible.webp',
  },
  {
    id: 'sales-intelligence-mcp',
    title: 'Sales Intelligence - Real Estate MCP',
    subtitle: 'MCP & automation — Pre-sales · Upsell',
    description:
      'Targeting map and MCP server covering 113,000+ buildings in French-speaking Switzerland (federal building register, Geneva heat index, LoRa coverage, owners and property managers), connected to Claude through business skills.',
    value: 'Qualifies prospects before the first call and surfaces expansion potential in existing accounts.',
    tags: ['MCP', 'Claude', 'Pre-sales', 'Upsell'],
    image: '/images/projects/sales-intelligence-mcp.webp',
    confidential: true,
  },
];

const labProjects: ProjectItem[] = [
  {
    id: 'resa-restranslate',
    title: 'ResTranslate Résa',
    subtitle: 'Online booking for restaurants',
    description: 'Embeddable booking widget, commission-free, €80/month per restaurant.',
    cta: { label: 'Book a demo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Booking'],
    image: '/images/projects/resa-restranslate.webp',
  },
  {
    id: 'backyard-valderuz',
    title: 'Backyard Ultra Val-de-Ruz',
    subtitle: 'Event website — Switzerland',
    description: 'Registration for 150 runners, interactive course with GPX download, FR/DE/EN.',
    url: 'https://backyard-valderuz.ch',
    tags: ['Event', 'Multilingual'],
    image: '/images/projects/backyard-valderuz.webp',
  },
  {
    id: 'atelier-architecte',
    title: "aAa — Atelier d'Architecture Associés",
    subtitle: 'Architecture firm website',
    description: 'Projects, partners and approach of a firm specialised in renovation and energy retrofits.',
    url: 'https://atelier-architecte.fr/',
    tags: ['Website', 'Architecture'],
    image: '/images/projects/atelier-architecte.webp',
  },
  {
    id: 'generation-auto-passion',
    title: 'Génération Auto Passion',
    subtitle: 'Premium car dealer website',
    description: 'Showcase with contact and trade-in estimate funnel.',
    tags: ['Website', 'Lead gen'],
    image: '/images/projects/generation-auto-passion.webp',
  },
  {
    id: 'breizh-car-clean',
    title: 'Breizh Car Clean',
    subtitle: 'Local service website',
    description: 'Local SEO and contact funnel for a mobile car cleaning service.',
    url: 'https://breizh-car-clean.fr/',
    tags: ['Website', 'Local SEO'],
    image: '/images/projects/breizh-car-clean.webp',
  },
  {
    id: 'ocr-menus',
    title: 'Semi-automatic OCR',
    subtitle: 'Internal tool',
    description: 'Extracts and adapts client menus for ResTranslate onboarding.',
    tags: ['OCR', 'Automation'],
    confidential: true,
  },
  {
    id: 'quittances-pennylane',
    title: 'Rent receipts & invoices',
    subtitle: 'Internal tool',
    description: 'Semi-automatic receipts and invoices, synced with Pennylane.',
    tags: ['Billing', 'Automation'],
    confidential: true,
  },
  {
    id: 'qgis-converter',
    title: 'QGIS converter',
    subtitle: 'Internal tool',
    description: 'Merges QGIS layers to show networks on a single map.',
    tags: ['GIS', 'Data'],
    confidential: true,
  },
];

export const profileEN: LocalizedDataset = {
  profile,
  performance,
  experiences,
  pillars,
  caseStudies,
  featuredProjects,
  labProjects,
  swissMarket: {
    title: 'Based in Lausanne. Working across French-speaking Switzerland.',
    lead:
      'I sell technology to Swiss buyers every day: property managers, owners, contractors and technical teams. I know how decisions are made here and how long they take.',
    points: [
      {
        title: 'Local presence',
        text: 'Based in the Lausanne region, running long sales cycles with customers across Vaud, Geneva and the rest of French-speaking Switzerland.',
      },
      {
        title: 'Swiss B2B culture',
        text: 'Consensus-driven decisions, reliability over promises, long-term relationships. I adapt the sales cycle accordingly.',
      },
      {
        title: 'Real estate & energy',
        text: 'Hands-on knowledge of property management, building registers and energy regulation such as the Geneva heat index (IDC).',
      },
      {
        title: 'Technology adoption',
        text: 'I help technology vendors explain what their product changes for a Swiss customer, in the customer’s terms.',
      },
    ],
    note:
      'Happy to exchange with companies looking at the Swiss market, as a peer and contact, in full transparency with my current employer.',
  },
  about: {
    paragraphs: [
      'I am a B2B sales executive who reads technical documentation. I started by founding and selling my own SaaS, then spent several years selling and delivering IoT projects before moving into energy and PropTech in Switzerland.',
      'That path gives me a simple advantage: I can sit with an engineering team in the morning, a CFO in the afternoon, and make sure both conversations describe the same project.',
      'I also build tools — AI agents with Hermes Agent and ClaudeClaw, data pipelines, small SaaS products — and I maintain the VPS infrastructure that keeps these services available. Mostly to make my own sales work faster and better informed.',
    ],
    takeaways: [
      'Sells complex technology solutions',
      'Understands the technology he sells',
      'Builds tools that improve sales performance',
    ],
  },
  contact: {
    title: "Let's turn complex technology into business opportunities.",
    lead: 'The best way to reach me is by email or LinkedIn. I reply personally.',
    intents: [
      { label: 'Strategic partnerships', subject: 'Strategic partnership' },
      { label: 'Business development', subject: 'Business development' },
      { label: 'Technology & innovation', subject: 'Technology & innovation' },
      { label: 'Professional networking', subject: 'Networking' },
    ],
  },
};
