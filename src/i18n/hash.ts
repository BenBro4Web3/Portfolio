import type { Lang } from './LanguageContext';

// [fr, en] anchor pairs — keep in sync with the 'slug.*' keys in translations.ts
const SLUG_PAIRS: Array<[string, string]> = [
  ['accueil', 'home'],
  ['performance', 'performance'],
  ['parcours', 'experience'],
  ['etudes-de-cas', 'case-studies'],
  ['expertise', 'expertise'],
  ['marche-suisse', 'swiss-market'],
  ['projets', 'projects'],
  ['a-propos', 'about'],
  ['contact', 'contact'],
];

// Anchors from the previous version of the site, so old shared links still land.
const LEGACY_ALIASES: Record<string, string> = {
  competences: 'expertise',
  skills: 'expertise',
};

function resolve(raw: string): string {
  return LEGACY_ALIASES[raw] ?? raw;
}

export function translateHash(hash: string, toLang: Lang): string {
  if (!hash || hash === '#') return '';
  const raw = resolve(hash.startsWith('#') ? hash.slice(1) : hash);
  for (const [fr, en] of SLUG_PAIRS) {
    if (raw === fr || raw === en) {
      return '#' + (toLang === 'fr' ? fr : en);
    }
  }
  return '#' + raw;
}

export function isKnownSlug(slug: string): boolean {
  const s = resolve(slug);
  return SLUG_PAIRS.some(([fr, en]) => fr === s || en === s);
}
