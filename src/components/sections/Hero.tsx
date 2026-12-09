import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { useProfileData } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

// Distinct steps of one hue family: the bar reads as one profile, not four products.
const MIX_SHADES = ['bg-primary', 'bg-primary/60', 'bg-primary/35', 'bg-primary/15'];

export function Hero() {
  const t = useT();
  const { profile } = useProfileData();

  return (
    <section
      id={t('slug.home')}
      data-section
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-16 pt-28"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div aria-hidden="true" className="top-light absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <motion.p {...enter(0)} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-40 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {profile.name}
          </motion.p>

          <motion.h1
            {...enter(0.08)}
            className="mt-8 text-balance text-[2.75rem] font-semibold leading-[0.95] tracking-[-0.035em] sm:text-6xl md:text-7xl xl:text-[5.5rem]"
          >
            {profile.role}
            <span className="block text-muted-foreground">{profile.roleAccent}</span>
          </motion.h1>

          <motion.p {...enter(0.16)} className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/85 md:text-xl">
            {profile.tagline}
          </motion.p>

          <motion.p {...enter(0.2)} className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </motion.p>

          <motion.ul
            {...enter(0.26)}
            className="mt-8 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-muted-foreground"
            aria-label="Expertise"
          >
            {profile.expertise.map((item, i) => (
              <li key={item} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="text-border">·</span>}
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div {...enter(0.32)} className="mt-10 flex flex-wrap gap-3">
            <a
              href={`#${t('slug.experience')}`}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              {t('hero.cta.experience')}
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-card"
              >
                <Download className="size-4" />
                {t('hero.cta.cv')}
              </a>
            )}
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-card"
            >
              {t('hero.cta.linkedin')}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Profile card: portrait when provided, then the positioning mix */}
        <motion.aside {...enter(0.4)} className="surface rounded-2xl p-6 lg:col-span-4">
          {profile.portrait && (
            <img
              src={profile.portrait}
              alt={profile.name}
              width={480}
              height={560}
              className="mb-6 aspect-[6/7] w-full rounded-xl object-cover grayscale-[20%]"
            />
          )}
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {t('hero.mix.title')}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground/70">{t('hero.mix.caption')}</p>
          </div>
          <div className="mt-5 flex h-2 gap-1 overflow-hidden rounded-full" aria-hidden="true">
            {profile.mix.map((m, i) => (
              <motion.span
                key={m.label}
                className={`${MIX_SHADES[i] ?? 'bg-primary/10'} h-full rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${m.weight}%` }}
                transition={{ duration: 1, delay: 0.6 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {profile.mix.map((m, i) => (
              <li key={m.label} className="flex items-center justify-between gap-4 text-sm">
                <span className="flex items-center gap-3">
                  <span className={`${MIX_SHADES[i] ?? 'bg-primary/10'} size-2 rounded-full`} aria-hidden="true" />
                  {m.label}
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{m.weight}%</span>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
