import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SEOHead } from '@/components/seo/SEOHead';
import { useLanguage } from '@/i18n/LanguageContext';
import { translateHash } from '@/i18n/hash';
import { Hero } from '@/components/sections/Hero';
import { Performance } from '@/components/sections/Performance';
import { Experience } from '@/components/sections/Experience';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Expertise } from '@/components/sections/Expertise';
import { SwissMarket } from '@/components/sections/SwissMarket';
import { Projects } from '@/components/sections/Projects';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

/** Scroll to the URL anchor after lazy load, mapping old (#competences) or other-language anchors. */
function useInitialAnchor() {
  const { hash, pathname } = useLocation();
  const { lang } = useLanguage();
  useEffect(() => {
    if (!hash) return;
    const target = translateHash(hash, lang);
    if (target !== hash) window.history.replaceState(null, '', pathname + target);
    const frame = requestAnimationFrame(() => {
      document.getElementById(target.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
    // Only on first render of a language version
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
}

export default function Home() {
  useInitialAnchor();
  return (
    <div className="relative isolate">
      <SEOHead />
      <Hero />
      <Performance />
      <Experience />
      <CaseStudies />
      <Expertise />
      <SwissMarket />
      <Projects />
      <About />
      <Contact />
    </div>
  );
}
