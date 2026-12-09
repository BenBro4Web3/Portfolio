import { useProfileData, type Kpi } from '@/data/profile';
import { useLanguage, useT } from '@/i18n/LanguageContext';
import type { TranslationKey } from '@/i18n/translations';
import { CountUp, Reveal, Section, SectionHeader, Tag } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

// Unpublished KPIs are a preview for the site owner: visible in `bun dev`, never in a build.
const SHOW_UNPUBLISHED = import.meta.env.DEV;

function KpiCard({ kpi, locale }: { kpi: Kpi; locale: string }) {
  const t = useT();
  const pending = !kpi.published;
  return (
    <div
      className={cn(
        'flex min-h-[188px] flex-col justify-between rounded-2xl p-6 transition-colors',
        pending ? 'border border-dashed border-amber-400/40 bg-amber-400/[0.03]' : 'surface hover:border-foreground/20'
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {t(`kpi.${kpi.kind}` as TranslationKey)}
        </span>
        {pending && <span className="font-mono text-[10px] text-amber-300/90">{t('performance.pending')}</span>}
      </div>
      <div>
        <p className="text-4xl font-semibold tracking-tight md:text-5xl">
          {kpi.value === null ? (
            <span className="text-muted-foreground/50">
              {kpi.prefix}—{kpi.suffix}
            </span>
          ) : (
            <CountUp value={kpi.value} locale={locale} prefix={kpi.prefix} suffix={kpi.suffix} group={!kpi.year} />
          )}
        </p>
        <p className="mt-3 text-sm font-medium">{kpi.label}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{kpi.detail}</p>
      </div>
    </div>
  );
}

export function Performance() {
  const t = useT();
  const { lang } = useLanguage();
  const locale = lang === 'fr' ? 'fr-CH' : 'en-CH';
  const { performance } = useProfileData();
  const kpis = performance.kpis.filter((k) => k.published || SHOW_UNPUBLISHED);

  return (
    <Section id={t('slug.performance')} className="border-t border-border">
      <SectionHeader
        index="01"
        kicker={t('performance.kicker')}
        title={t('performance.title')}
        lead={t('performance.lead')}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((kpi, i) => (
          <Reveal key={kpi.id} delay={i * 0.05}>
            <KpiCard kpi={kpi} locale={locale} />
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {/* Sales cycle stepper */}
        <Reveal className="lg:col-span-3">
          <div className="surface rounded-2xl p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t('performance.cycle')}
            </p>
            <ol className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
              {performance.cycle.map((step, i) => (
                <li key={step} className="relative pr-4">
                  <div className="flex items-center">
                    <span
                      className={cn(
                        'relative z-10 grid size-7 shrink-0 place-items-center rounded-full border font-mono text-[11px]',
                        i === performance.cycle.length - 1
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground'
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {i < performance.cycle.length - 1 && (
                      <span aria-hidden="true" className="ml-2 h-px flex-1 bg-gradient-to-r from-border to-primary/30" />
                    )}
                  </div>
                  <p className="mt-3 text-sm">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-2">
          <div className="surface h-full rounded-2xl p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t('performance.markets')}
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
              {performance.markets.map((m) => (
                <li key={m} className="bg-card px-4 py-4 text-sm">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface h-full rounded-2xl p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t('performance.buyers')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {performance.buyers.map((b) => (
                <Tag key={b} className="px-2.5 py-1 text-xs">
                  {b}
                </Tag>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
