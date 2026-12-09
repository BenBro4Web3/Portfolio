import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProfileData } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Reveal, Section, SectionHeader } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

export function CaseStudies() {
  const t = useT();
  const { caseStudies } = useProfileData();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const cs = caseStudies[selected] ?? caseStudies[0];

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (selected + delta + caseStudies.length) % caseStudies.length;
    setSelected(next);
    tabs.current[next]?.focus();
  };

  const steps = [
    { key: 'challenge', label: t('cases.challenge'), text: cs.challenge },
    { key: 'strategy', label: t('cases.strategy'), text: cs.strategy },
    { key: 'technical', label: t('cases.technical'), text: cs.technical },
  ];

  return (
    <Section id={t('slug.cases')} className="border-t border-border">
      <SectionHeader index="03" kicker={t('cases.kicker')} title={t('cases.title')} lead={t('cases.lead')} />

      <Reveal>
        <div
          role="tablist"
          aria-label={t('cases.kicker')}
          onKeyDown={onKeyDown}
          className="hide-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-2"
        >
          {caseStudies.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              id={`case-tab-${c.id}`}
              aria-selected={i === selected}
              aria-controls={`case-panel-${c.id}`}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => setSelected(i)}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm transition-colors',
                i === selected
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground'
              )}
            >
              <span className="mr-2 font-mono text-[11px] opacity-60">{String(i + 1).padStart(2, '0')}</span>
              {c.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.article
            key={cs.id}
            role="tabpanel"
            id={`case-panel-${cs.id}`}
            aria-labelledby={`case-tab-${cs.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid gap-4 lg:grid-cols-12"
          >
            {/* Context column */}
            <div className="surface flex flex-col justify-between rounded-2xl p-6 md:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">{cs.sector}</p>
                <h3 className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                  {cs.title}
                </h3>
              </div>
              <div className="mt-10">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t('cases.context')}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">{cs.context}</p>
              </div>
            </div>

            {/* Challenge → strategy → technical */}
            <div className="grid gap-4 lg:col-span-7">
              <ol className="surface divide-y divide-border rounded-2xl">
                {steps.map((s, i) => (
                  <li key={s.key} className="grid gap-2 p-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      <span className="mr-2 text-primary">{String(i + 1).padStart(2, '0')}</span>
                      {s.label}
                    </h4>
                    <p className="text-sm leading-relaxed text-foreground/90">{s.text}</p>
                  </li>
                ))}
              </ol>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-primary/25 bg-primary/[0.05] p-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                    {t('cases.results')}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                    {cs.results.map((r) => (
                      <li key={r} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="surface rounded-2xl p-6">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {t('cases.learnings')}
                  </h4>
                  <p className="mt-3 text-sm italic leading-relaxed text-foreground/85">“{cs.learnings}”</p>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </Section>
  );
}
