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

const profile: ProfileLocalized = {
  ...profileBase,
  role: 'Senior Sales Executive.',
  roleAccent: 'Culture ingénieur.',
  tagline: 'Transformer des technologies complexes en croissance mesurable.',
  location: 'Basé à Lausanne, Suisse.',
  expertise: ['Vente grands comptes', 'Sales Engineering', 'SaaS', 'IoT', 'Énergie', 'IA'],
  mix: [
    { label: 'Vente & développement commercial', weight: 50 },
    { label: 'Sales Engineering', weight: 25 },
    { label: 'Entrepreneuriat & produit', weight: 15 },
    { label: 'IA & automatisation', weight: 10 },
  ],
};

const performance: PerformanceData = {
  kpis: [
    {
      id: 'sensors',
      kind: 'track',
      label: 'Capteurs IoT déployés',
      value: 200,
      suffix: '+',
      detail: 'LoRaWAN & Sigfox, projets multi-clients vendus et livrés',
      published: true,
    },
    {
      id: 'since',
      kind: 'track',
      label: 'Vente de technologie B2B depuis',
      value: 2020,
      year: true,
      detail: "D'abord fondateur, puis IoT, énergie et PropTech",
      published: true,
    },
    {
      id: 'markets',
      kind: 'track',
      label: 'Marchés',
      value: 2,
      detail: 'France · Suisse',
      published: true,
    },
    // ---- Chiffres masqués en production tant qu'ils ne sont pas validés ----
    {
      id: 'attainment',
      kind: 'attainment',
      label: 'Atteinte des objectifs commerciaux',
      value: null,
      suffix: ' %',
      detail: 'Période et périmètre à préciser',
      published: false,
    },
    {
      id: 'revenue',
      kind: 'revenue',
      label: "Chiffre d'affaires généré",
      value: null,
      prefix: 'CHF ',
      detail: 'CA facturé uniquement',
      published: false,
    },
    {
      id: 'contracts',
      kind: 'signed',
      label: 'Contrats négociés et signés',
      value: null,
      prefix: 'CHF ',
      detail: 'Valeur totale des contrats signés',
      published: false,
    },
    {
      id: 'expansion',
      kind: 'identified',
      label: 'Upsell & cross-sell identifiés',
      value: null,
      prefix: 'CHF ',
      detail: 'Opportunités sur comptes existants, non signées',
      published: false,
    },
  ],
  cycle: ['Découverte', 'Démo / POC', 'Proposition', 'Négociation', 'Déploiement', 'Extension'],
  markets: ['Énergie & bâtiment', 'PropTech', 'IoT / LoRaWAN', 'SaaS B2B', 'Secteur public', 'Restauration'],
  buyers: [
    'Régies immobilières',
    'Propriétaires',
    'Collectivités',
    'Sites industriels',
    'Immobilier tertiaire',
    'Chauffagistes',
  ],
};

const experiences: Experience[] = [
  {
    id: 'technis',
    company: 'Technis / E-NNO',
    role: 'Senior Sales Executive',
    period: 'Depuis 2026',
    location: 'Suisse romande',
    summary:
      'Développement commercial des solutions E-NNO de télérelève et de supervision énergétique des bâtiments.',
    context:
      "Performance énergétique des bâtiments en Suisse romande, où la réglementation (comme l'indice de dépense de chaleur genevois, IDC) pousse propriétaires et régies à mesurer et déclarer leurs consommations.",
    responsibilities: [
      'Suivi et développement des comptes régies et propriétaires',
      'Chiffrage, devis et pipeline HubSpot',
      'Accompagnement des déclarations IDC (Genève)',
      'Coordination avec les équipes terrain et les chauffagistes',
    ],
    clients: ['Régies immobilières', 'Propriétaires', 'Chauffagistes'],
    technical: ['Télérelève', 'Couverture LoRa', 'Données énergétiques', 'Registres des bâtiments'],
    results: [
      'Création de Technis Target, base de ciblage couvrant plus de 113 000 bâtiments, pour prioriser la prospection et repérer les extensions chez les clients existants',
    ],
    skills: ['Gestion de comptes', 'Énergie & PropTech', 'Chiffrage', 'Sales intelligence'],
  },
  {
    id: 'heyliot',
    company: 'Heyliot',
    role: 'Chef de projet IoT & développement commercial (indépendant)',
    period: '2024 — 2026',
    summary: "Déploiements IoT multi-clients, de l'avant-vente à la mise en production.",
    context:
      "Solutions IoT pour collectivités, industrie et immobilier tertiaire : le client n'achète pas des capteurs, il achète une mesure fiable.",
    responsibilities: [
      'Avant-vente : démos, chiffrages et devis clients',
      'Relation client et développement des comptes (renouvellements, extensions)',
      'Coordination des équipes techniques et terrain',
      'Reporting clients via Looker Studio',
    ],
    clients: ['Collectivités', 'Industrie', 'Immobilier tertiaire'],
    technical: ['LoRaWAN', 'Sigfox', 'Déploiement capteurs', 'Looker Studio'],
    results: ['Plus de 200 capteurs déployés (LoRaWAN, Sigfox)', 'Renouvellements et extensions sur les comptes existants'],
    skills: ['Avant-vente', 'Développement de comptes', 'Pilotage de déploiement'],
  },
  {
    id: 'sensing-vision',
    company: 'Sensing Vision',
    role: 'Business Engineer IoT (CDI)',
    period: '2022 — 2024',
    summary: 'Développement commercial et technique sur le marché IoT B2B.',
    context: "Marché IoT B2B aux cycles de vente longs et techniques, avec une part de commande publique.",
    responsibilities: [
      'Prospection et qualification de leads B2B',
      'POC et démonstrations clients',
      "Réponses aux appels d'offres publics",
    ],
    clients: ['Comptes B2B', 'Acheteurs publics'],
    technical: ['Déploiements capteurs', 'Intégrations plateformes', 'Proof of concept'],
    results: [],
    skills: ['Prospection', 'Vente technique', "Appels d'offres"],
  },
  {
    id: 'restranslate',
    company: 'ResTranslate',
    role: 'Fondateur',
    period: 'Depuis 2020',
    summary: "Création et commercialisation d'un SaaS B2B de menus digitaux multilingues pour la restauration.",
    context: 'Des restaurants qui accueillent une clientèle internationale, avec peu de temps et de budget pour le digital.',
    responsibilities: [
      'Conception produit de A à Z',
      'Prospection terrain, closing et fidélisation',
      'Pricing et packaging (module de réservation à 80 €/mois)',
    ],
    clients: ['Restaurants', 'CHR'],
    technical: ['Traduction automatique (12 langues)', 'Diffusion QR, Google, réseaux', 'Pipeline OCR'],
    results: ['Produit en production et vendu à des restaurateurs', 'Deuxième ligne de produit : réservation en ligne'],
    skills: ['Entrepreneuriat', 'Go-to-market', 'Produit', 'Closing'],
  },
  {
    id: 'teaching',
    company: 'Enseignement',
    role: 'Enseignant IoT & objets connectés',
    period: 'Ponctuel',
    summary: "Cours sur l'IoT et les réseaux LPWAN pour le Master Stratégie digitale de l'Université de Rennes 1.",
    context: "Expliquer l'IoT et ses usages business à de futurs responsables du digital.",
    responsibilities: ['Cours sur les réseaux LPWAN (LoRa, Sigfox)', 'Ateliers pratiques de déploiement de capteurs'],
    clients: ['Étudiants du Master Stratégie digitale'],
    technical: ['LoRa', 'Sigfox', 'Capteurs'],
    results: [],
    skills: ['Expliquer simplement une technologie complexe'],
  },
];

const pillars: Pillar[] = [
  {
    id: 'business',
    title: 'Business & vente grands comptes',
    lead: 'Vente B2B complexe, du premier contact au contrat signé.',
    items: [
      'Vente complexe B2B',
      'Développement de nouveaux marchés',
      'Prospection stratégique',
      'Négociation',
      'Account management',
      'Go-to-market',
      "Appels d'offres publics et privés",
    ],
  },
  {
    id: 'engineering',
    title: 'Sales Engineering',
    lead: 'Parler aux ingénieurs et aux décideurs dans la même réunion.',
    items: [
      'Technical discovery',
      'Analyse des besoins clients',
      'Démonstrations & proof of concept',
      'Architecture de solutions',
      'IoT & LoRaWAN',
      'API & intégrations',
      'Coordination avec les équipes techniques',
    ],
  },
  {
    id: 'ai',
    title: 'IA, data & automatisation',
    lead: 'Des outils qui rendent une équipe commerciale plus rapide et mieux informée.',
    items: [
      'Agents IA',
      'MCP',
      'Sales intelligence',
      'Automatisation de la prospection',
      'Enrichissement de données',
      'Reporting & dashboards',
      "Aide à la décision",
      'Hermes Agent',
      'ClaudeClaw',
      'Infrastructure VPS & auto-hébergement',
    ],
  },
  {
    id: 'product',
    title: 'Entrepreneuriat & produit',
    lead: 'Concevoir, pricer et vendre mes propres produits.',
    items: [
      'Création de produits SaaS',
      'Product-market fit',
      'Acquisition clients',
      'Monétisation',
      'Prototypage',
      'Conception de solutions digitales',
    ],
  },
];

const caseStudies: CaseStudy[] = [
  {
    id: 'iot',
    label: 'Vente de solutions IoT',
    title: 'Vendre une mesure fiable, pas des capteurs',
    sector: 'IoT · Collectivités · Industrie · Immobilier',
    context: 'Projets IoT multi-clients pour des collectivités, des sites industriels et de l’immobilier tertiaire.',
    challenge:
      "Les acheteurs doutaient de la couverture radio, de l'autonomie et de la fiabilité des données, et plusieurs interlocuteurs devaient valider avant toute commande.",
    strategy:
      'Commencer par une démo ou un petit POC sur site, puis chiffrer un déploiement par phases lié au cas d’usage prioritaire du client.',
    technical:
      'Choix des capteurs LoRaWAN et Sigfox, vérification de couverture, planification avec les équipes terrain, reporting Looker Studio.',
    results: ['Plus de 200 capteurs déployés sur les projets clients', 'Renouvellements et extensions sur les comptes existants'],
    learnings: 'Un pilote qui fonctionne sur le site du client lève plus d’objections que n’importe quelle présentation.',
  },
  {
    id: 'energy',
    label: 'Énergie & PropTech',
    title: 'La réglementation comme porte d’entrée',
    sector: 'Énergie · Bâtiment · Suisse romande',
    context:
      'Télérelève et supervision énergétique de bâtiments résidentiels et tertiaires, vendues aux régies et aux propriétaires.',
    challenge:
      'Les régies gèrent de grands parcs avec peu de temps ; la supervision énergétique entre en concurrence avec beaucoup d’autres priorités.',
    strategy:
      'Partir d’une obligation existante, comme la déclaration IDC à Genève, montrer comment la supervision la simplifie, puis étendre au reste du parc.',
    technical:
      'Croisement des registres publics des bâtiments, des données IDC et de la couverture LoRa pour qualifier un bâtiment avant le premier appel.',
    results: ['Ciblage qualifié sur plus de 113 000 bâtiments en Suisse romande'],
    learnings: 'Un prospect écoute quand on connaît déjà son bâtiment mieux qu’un argumentaire générique.',
  },
  {
    id: 'accounts',
    label: 'Développement de comptes',
    title: 'Faire croître les comptes existants grâce à la donnée',
    sector: 'Énergie · IoT · Comptes clés',
    context: 'Des clients déjà équipés sur une partie de leur parc, avec d’autres bâtiments ou sites éligibles.',
    challenge: 'Les opportunités d’extension restaient cachées dans des tableurs et n’étaient pas revues systématiquement.',
    strategy:
      'Revoir régulièrement le parc de chaque compte, classer les bâtiments par potentiel et arriver en revue de compte avec une proposition concrète.',
    technical:
      'Un serveur MCP branché à Claude classe le parc de chaque client par offre, à partir du parc installé, de la couverture et des données bâtiment.',
    results: ['Revue systématique du potentiel d’extension intégrée au suivi des comptes'],
    learnings: 'Le nouveau chiffre d’affaires le moins cher se trouve souvent chez les clients que l’on sert déjà bien.',
  },
  {
    id: 'tenders',
    label: "Appels d'offres",
    title: 'De la réponse aux appels d’offres à l’outil dédié',
    sector: 'Commande publique · B2B',
    context: "Réponses aux appels d'offres publics pour des solutions IoT chez Sensing Vision.",
    challenge:
      'Les appels d’offres pertinents sont dispersés sur plusieurs plateformes, les délais sont courts et chaque réponse prend des jours.',
    strategy:
      'Qualifier tôt et ne répondre qu’aux appels d’offres gagnables ; réutiliser un contenu structuré d’une réponse à l’autre.',
    technical:
      'A donné naissance à BidSight : détection automatique, scoring de pertinence et rédaction assistée par IA.',
    results: ['Produit BidSight construit à partir de cette expérience des appels d’offres'],
    learnings: 'Renoncer au mauvais appel d’offres est le premier gain de productivité.',
  },
  {
    id: 'saas',
    label: 'Création de SaaS',
    title: 'Fonder, pricer et vendre un SaaS B2B',
    sector: 'Restauration · SaaS',
    context: 'ResTranslate : menus digitaux multilingues pour les restaurants qui accueillent une clientèle internationale.',
    challenge:
      'Les restaurateurs ont peu de temps, peu de budget digital et sont difficiles à joindre en dehors du service.',
    strategy:
      'Prospection terrain, démo sur le propre menu du restaurateur, tarif mensuel simple et deuxième ligne de produit (réservation en ligne) pour augmenter la valeur par compte.',
    technical:
      'Traduction automatique en 12 langues, diffusion QR et Google, pipeline OCR pour intégrer rapidement les menus.',
    results: ['Produit en production et vendu à des restaurateurs', 'Module de réservation à 80 €/mois par restaurant'],
    learnings: 'Porter tout le cycle, du produit à l’encaissement, change la façon d’écouter un client.',
  },
];

const featuredProjects: ProjectItem[] = [
  {
    id: 'restranslate',
    title: 'ResTranslate',
    subtitle: 'SaaS B2B — Fondateur',
    description:
      'Menus digitaux traduits en 12 langues, diffusés par QR code, Google Business et réseaux sociaux. Complété par un module de réservation en ligne.',
    value: 'Aide les restaurants à vendre à une clientèle internationale sans réimprimer leurs cartes.',
    url: 'https://restranslate.com/',
    cta: { label: 'Réserver une démo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Go-to-market', 'Restauration'],
    image: '/images/projects/restranslate.webp',
  },
  {
    id: 'bidsight',
    title: 'BidSight',
    subtitle: "IA appliquée aux appels d'offres",
    description:
      "Détection automatique des appels d'offres, scoring de pertinence et rédaction assistée par IA. Suivi complet : signaux, opportunités, soumissions.",
    value: "Permet aux équipes commerciales de se concentrer sur les appels d'offres réellement gagnables.",
    cta: { label: 'Réserver une démo', url: hubspotDemoUrl },
    tags: ['IA', "Appels d'offres", 'SaaS'],
    image: '/images/projects/bidsight.webp',
  },
  {
    id: 'biencible',
    title: 'Biencible',
    subtitle: 'Intelligence commerciale immobilière',
    description:
      'Agrège les nouveaux biens, les rapproche automatiquement des critères clients, avec veille concurrentielle et vue cartographique.',
    value: "L'agent appelle le bon client en premier, quelques minutes après la parution d'un bien.",
    cta: { label: 'Réserver une démo', url: hubspotDemoUrl },
    tags: ['Data immobilière', 'Matching', 'SaaS'],
    image: '/images/projects/biencible.webp',
  },
  {
    id: 'sales-intelligence-mcp',
    title: 'Sales Intelligence - Real Estate MCP',
    subtitle: 'MCP & automatisation — Avant-vente · Upsell',
    description:
      'Carte de ciblage et serveur MCP couvrant plus de 113 000 bâtiments en Suisse romande (registre fédéral RegBL, IDC genevois, couverture LoRa, propriétaires et régies), branchés à Claude via des skills métier.',
    value: "Qualifie un prospect avant le premier appel et fait ressortir le potentiel d'extension chez les clients existants.",
    tags: ['MCP', 'Claude', 'Avant-vente', 'Upsell'],
    image: '/images/projects/sales-intelligence-mcp.webp',
    confidential: true,
  },
];

const labProjects: ProjectItem[] = [
  {
    id: 'resa-restranslate',
    title: 'ResTranslate Résa',
    subtitle: 'Réservation en ligne pour restaurants',
    description: 'Widget de réservation intégrable, sans commission, 80 €/mois par restaurant.',
    cta: { label: 'Réserver une démo', url: hubspotDemoUrl },
    tags: ['SaaS', 'Réservation'],
    image: '/images/projects/resa-restranslate.webp',
  },
  {
    id: 'backyard-valderuz',
    title: 'Backyard Ultra Val-de-Ruz',
    subtitle: 'Site événementiel — Suisse',
    description: 'Inscription de 150 coureurs, parcours interactif avec GPX, FR/DE/EN.',
    url: 'https://backyard-valderuz.ch',
    tags: ['Événement', 'Multilingue'],
    image: '/images/projects/backyard-valderuz.webp',
  },
  {
    id: 'atelier-architecte',
    title: "aAa — Atelier d'Architecture Associés",
    subtitle: "Site d'agence d'architecture",
    description: 'Projets, partenaires et approche d’une agence spécialisée en réhabilitation et rénovation énergétique.',
    url: 'https://atelier-architecte.fr/',
    tags: ['Site web', 'Architecture'],
    image: '/images/projects/atelier-architecte.webp',
  },
  {
    id: 'generation-auto-passion',
    title: 'Génération Auto Passion',
    subtitle: 'Site de négociant automobile premium',
    description: 'Vitrine avec parcours de contact et estimation de reprise.',
    tags: ['Site web', 'Lead gen'],
    image: '/images/projects/generation-auto-passion.webp',
  },
  {
    id: 'breizh-car-clean',
    title: 'Breizh Car Clean',
    subtitle: 'Site de service local',
    description: 'SEO local et parcours de contact pour un service de nettoyage auto à domicile.',
    url: 'https://breizh-car-clean.fr/',
    tags: ['Site web', 'SEO local'],
    image: '/images/projects/breizh-car-clean.webp',
  },
  {
    id: 'ocr-menus',
    title: 'OCR semi-automatique',
    subtitle: 'Outil interne',
    description: 'Extraction et adaptation des menus clients pour l’onboarding ResTranslate.',
    tags: ['OCR', 'Automatisation'],
    confidential: true,
  },
  {
    id: 'quittances-pennylane',
    title: 'Quittances & factures',
    subtitle: 'Outil interne',
    description: 'Quittances et factures semi-automatiques, synchronisées avec Pennylane.',
    tags: ['Facturation', 'Automatisation'],
    confidential: true,
  },
  {
    id: 'qgis-converter',
    title: 'Convertisseur QGIS',
    subtitle: 'Outil interne',
    description: 'Fusion de calques QGIS pour visualiser des réseaux sur une seule carte.',
    tags: ['SIG', 'Data'],
    confidential: true,
  },
];

export const profileFR: LocalizedDataset = {
  profile,
  performance,
  experiences,
  pillars,
  caseStudies,
  featuredProjects,
  labProjects,
  swissMarket: {
    title: 'Basé à Lausanne. Actif dans toute la Suisse romande.',
    lead:
      'Je vends de la technologie à des clients suisses au quotidien : régies, propriétaires, chauffagistes et équipes techniques. Je sais comment les décisions se prennent ici, et à quel rythme.',
    points: [
      {
        title: 'Présence locale',
        text: 'Basé dans la région lausannoise, je mène des cycles de vente longs avec des clients du canton de Vaud, de Genève et du reste de la Suisse romande.',
      },
      {
        title: 'Culture B2B suisse',
        text: 'Décisions consensuelles, fiabilité plutôt que promesses, relations dans la durée. J’adapte le cycle de vente en conséquence.',
      },
      {
        title: 'Immobilier & énergie',
        text: 'Connaissance concrète de la gérance immobilière, des registres des bâtiments et de la réglementation énergétique comme l’IDC genevois.',
      },
      {
        title: 'Adoption technologique',
        text: 'J’aide les éditeurs à expliquer ce que leur produit change pour un client suisse, dans les termes du client.',
      },
    ],
    note:
      'Ouvert aux échanges avec des entreprises qui s’intéressent au marché suisse, en tant que pair et contact, en toute transparence avec mon employeur actuel.',
  },
  about: {
    paragraphs: [
      "Je suis un commercial B2B qui lit la documentation technique. J'ai commencé par fonder et vendre mon propre SaaS, puis j'ai passé plusieurs années à vendre et livrer des projets IoT avant de rejoindre l'énergie et la PropTech en Suisse.",
      "Ce parcours me donne un avantage simple : je peux travailler le matin avec une équipe d'ingénieurs, l'après-midi avec un directeur financier, et m'assurer que les deux conversations décrivent le même projet.",
      'Je construis aussi des outils — agents IA avec Hermes Agent et ClaudeClaw, pipelines de données, petits SaaS — et je maintiens l’infrastructure VPS qui rend ces services disponibles. Surtout pour rendre mon propre travail commercial plus rapide et mieux informé.',
    ],
    takeaways: [
      'Vend des solutions technologiques complexes',
      'Comprend la technologie qu’il vend',
      'Construit des outils qui améliorent la performance commerciale',
    ],
  },
  contact: {
    title: 'Transformons des technologies complexes en opportunités business.',
    lead: 'Le plus simple est de m’écrire par email ou sur LinkedIn. Je réponds personnellement.',
    intents: [
      { label: 'Partenariats stratégiques', subject: 'Partenariat stratégique' },
      { label: 'Développement commercial', subject: 'Développement commercial' },
      { label: 'Technologie & innovation', subject: 'Technologie & innovation' },
      { label: 'Networking professionnel', subject: 'Networking' },
    ],
  },
};
