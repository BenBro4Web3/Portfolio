// Shared types + language-independent data for the site.
// Every piece of copy lives in profile.fr.ts / profile.en.ts so a future update
// (new role, new KPI, new case study) is a data change, not a component change.

export interface ProfileBase {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  /** Path under /public (e.g. '/images/portrait.webp'). null → typographic hero, no photo. */
  portrait: string | null;
  /** Path under /public (e.g. '/cv/benjamin-brochard-cv.pdf'). null → CV buttons hidden. */
  cvUrl: string | null;
}

export interface ProfileLocalized extends ProfileBase {
  role: string;
  roleAccent: string;
  tagline: string;
  location: string;
  expertise: string[];
  /** Positioning mix shown in the hero card. Weights should add up to 100. */
  mix: { label: string; weight: number }[];
}

/**
 * Sales KPI. Nothing is shown in production unless `published` is true:
 * unpublished KPIs render in dev only, flagged "to validate".
 * Data ships in the public JS bundle (and the repo): only type a value here once it may be public.
 * `kind` keeps signed revenue, signed contracts, pipeline and identified
 * opportunities visibly distinct.
 */
export type KpiKind = 'revenue' | 'signed' | 'pipeline' | 'identified' | 'attainment' | 'track';

export interface Kpi {
  id: string;
  kind: KpiKind;
  label: string;
  /** Numeric value (animated) or null when not yet provided. */
  value: number | null;
  prefix?: string;
  suffix?: string;
  /** Render as a year (no thousands separator). */
  year?: boolean;
  /** Short qualifier under the number: scope, period, source. */
  detail: string;
  published: boolean;
}

export interface PerformanceData {
  kpis: Kpi[];
  /** Sales-cycle steps visualised as a light stepper. */
  cycle: string[];
  markets: string[];
  buyers: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  context: string;
  responsibilities: string[];
  clients: string[];
  technical: string[];
  results: string[];
  skills: string[];
}

export interface Pillar {
  id: 'business' | 'engineering' | 'ai' | 'product';
  title: string;
  lead: string;
  items: string[];
}

export interface CaseStudy {
  id: string;
  label: string;
  title: string;
  sector: string;
  context: string;
  challenge: string;
  strategy: string;
  technical: string;
  results: string[];
  learnings: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** Business value: the problem solved and for whom. */
  value?: string;
  url?: string;
  cta?: { label: string; url: string };
  tags: string[];
  image?: string;
  confidential?: boolean;
}

export interface SwissMarketData {
  title: string;
  lead: string;
  points: { title: string; text: string }[];
  note: string;
}

export interface AboutData {
  paragraphs: string[];
  takeaways: string[];
}

export interface ContactData {
  title: string;
  lead: string;
  intents: { label: string; subject: string }[];
}

export interface LocalizedDataset {
  profile: ProfileLocalized;
  performance: PerformanceData;
  experiences: Experience[];
  pillars: Pillar[];
  caseStudies: CaseStudy[];
  featuredProjects: ProjectItem[];
  labProjects: ProjectItem[];
  swissMarket: SwissMarketData;
  about: AboutData;
  contact: ContactData;
}

export const profileBase: ProfileBase = {
  name: 'Benjamin Brochard',
  email: 'benjamin.brochard@gmail.com',
  linkedin: 'https://www.linkedin.com/in/benjamin-brochard/',
  github: 'https://github.com/BenBro4Web3',
  portrait: null,
  cvUrl: null,
};

export const hubspotDemoUrl =
  'https://meetings.hubspot.com/nfcfeedback-pro?uuid=759b55e5-c849-4ac3-be86-fbfb42d82a11';
