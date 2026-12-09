import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLanguage, useT } from '@/i18n/LanguageContext';
import type { TranslationKey } from '@/i18n/translations';

const NAV: Array<[TranslationKey, TranslationKey]> = [
  ['nav.home', 'slug.home'],
  ['nav.experience', 'slug.experience'],
  ['nav.cases', 'slug.cases'],
  ['nav.expertise', 'slug.expertise'],
  ['nav.projects', 'slug.projects'],
  ['nav.about', 'slug.about'],
  ['nav.contact', 'slug.contact'],
];

export function Header() {
  const { isScrolled } = useScrollPosition();
  const [open, setOpen] = useState(false);
  const t = useT();
  const { lang, setLang } = useLanguage();

  const links = NAV.map(([label, slug]) => ({ name: t(label), id: t(slug) }));
  const active = useActiveSection(links.map((l) => l.id));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const LanguageToggle = ({ className }: { className?: string }) => (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-background/60 p-0.5 font-mono text-[11px]',
        className
      )}
      role="group"
      aria-label={t('nav.language')}
    >
      {(['fr', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l}
          className={cn(
            'rounded-full px-2.5 py-1 uppercase tracking-wider transition-colors',
            lang === l ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        isScrolled || open ? 'border-b border-border bg-background/80 backdrop-blur-xl' : 'border-b border-transparent'
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t('nav.skip')}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href={`#${t('slug.home')}`} className="flex items-center gap-2.5 text-sm font-medium tracking-tight">
          <span className="grid size-7 place-items-center rounded-md border border-border bg-card font-mono text-[11px]">
            BB
          </span>
          <span className="hidden sm:inline">Benjamin Brochard</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'relative rounded-full px-3 py-1.5 text-[13px] transition-colors',
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full border border-border bg-card"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle className="hidden lg:inline-flex" />
          <button
            className="rounded-md p-2 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="flex flex-col px-6 pb-6 pt-2">
              {links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? 'location' : undefined}
                  className={cn(
                    'border-b border-border py-3 text-base transition-colors',
                    active === link.id ? 'text-foreground' : 'text-muted-foreground'
                  )}
                >
                  {link.name}
                </a>
              ))}
              <LanguageToggle className="mt-5 self-start" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
