import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProfileData, type Experience as ExperienceItem } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Reveal, Section, SectionHeader, Tag } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

function Facet({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{title}</h4>
      <div className="mt-3 text-sm leading-relaxed text-foreground/90">{children}</div>
    </div>
  );
}

function Bullets({ items, accent }: { items: string[]; accent?: boolean }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className={cn('mt-2 size-1 shrink-0 rounded-full', accent ? 'bg-primary' : 'bg-muted-foreground/60')}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Detail({ exp, inline }: { exp: ExperienceItem; inline?: boolean }) {
  const t = useT();
  return (
    <motion.div
      key={exp.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3 }}
      className="surface rounded-2xl p-6 md:p-8"
    >
      {/* Inline (mobile) panels sit right under the timeline entry, which already shows this header */}
      <div className={cn('flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-6', inline && 'hidden')}>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{exp.company}</h3>
          <p className="mt-1 text-muted-foreground">{exp.role}</p>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          {exp.period}
          {exp.location && ` · ${exp.location}`}
        </p>
      </div>

      <div className={cn('grid gap-8 md:grid-cols-2', !inline && 'mt-6')}>
        <Facet title={t('experience.context')}>{exp.context}</Facet>
        <Facet title={t('experience.responsibilities')}>
          <Bullets items={exp.responsibilities} />
        </Facet>
        <Facet title={t('experience.clients')}>
          <div className="flex flex-wrap gap-2">
            {exp.clients.map((c) => (
              <Tag key={c}>{c}</Tag>
            ))}
          </div>
        </Facet>
        <Facet title={t('experience.technical')}>
          <div className="flex flex-wrap gap-2">
            {exp.technical.map((c) => (
              <Tag key={c}>{c}</Tag>
            ))}
          </div>
        </Facet>
        {exp.results.length > 0 && (
          <div className="md:col-span-2 rounded-xl border border-primary/20 bg-primary/[0.04] p-5">
            <Facet title={t('experience.results')}>
              <Bullets items={exp.results} accent />
            </Facet>
          </div>
        )}
        <div className="md:col-span-2">
          <Facet title={t('experience.skills')}>
            <p className="text-muted-foreground">{exp.skills.join(' · ')}</p>
          </Facet>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const t = useT();
  const { experiences } = useProfileData();
  const [selected, setSelected] = useState(0);
  const current = experiences[selected] ?? experiences[0];

  return (
    <Section id={t('slug.experience')} className="border-t border-border">
      <SectionHeader
        index="02"
        kicker={t('experience.kicker')}
        title={t('experience.title')}
        lead={t('experience.lead')}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Timeline selector */}
        <Reveal className="lg:col-span-5">
          <ol className="relative">
            <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-border" />
            {experiences.map((exp, i) => {
              const active = i === selected;
              return (
                <li key={exp.id} className="relative pl-9">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute left-0 top-6 size-[15px] rounded-full border-2 transition-colors',
                      active ? 'border-primary bg-primary/30' : 'border-border bg-background'
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-expanded={active}
                    aria-controls={`exp-panel-${exp.id}`}
                    className={cn(
                      'w-full rounded-xl px-4 py-4 text-left transition-colors',
                      active ? 'bg-card' : 'hover:bg-card/60'
                    )}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                      {exp.period}
                    </span>
                    <span className="mt-1 block text-lg font-medium tracking-tight">{exp.company}</span>
                    <span className="block text-sm text-muted-foreground">{exp.role}</span>
                    <span className={cn('mt-2 block text-sm leading-relaxed', active ? 'text-foreground/85' : 'text-muted-foreground')}>
                      {exp.summary}
                    </span>
                  </button>

                  {/* Inline detail on small screens */}
                  <AnimatePresence initial={false}>
                    {active && (
                      <motion.div
                        id={`exp-panel-${exp.id}`}
                        className="overflow-hidden lg:hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <div className="pb-4 pt-2">
                          <Detail exp={exp} inline />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* Detail panel on large screens */}
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-24">
            <AnimatePresence mode="wait">
              <Detail key={current.id} exp={current} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
