import { useProfileData } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Reveal, Section } from '@/components/site/primitives';

export function SwissMarket() {
  const t = useT();
  const { swissMarket } = useProfileData();

  return (
    <Section id={t('slug.swiss')} className="border-t border-border">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-primary">05</span>
            <span className="h-px w-10 bg-border" aria-hidden="true" />
            <span>{t('swiss.kicker')}</span>
          </div>
          <h2 className="mt-6 text-balance text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
            {swissMarket.title}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">{swissMarket.lead}</p>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border font-mono text-xs">
            <div className="bg-card p-4">
              <dt className="text-muted-foreground">Lausanne</dt>
              <dd className="mt-1">46.52° N · 6.63° E</dd>
            </div>
            <div className="bg-card p-4">
              <dt className="text-muted-foreground">{t('swiss.timezone')}</dt>
              <dd className="mt-1">CET · UTC+1</dd>
            </div>
          </dl>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {swissMarket.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="surface h-full rounded-2xl p-6 transition-colors hover:border-foreground/20">
                <p className="font-mono text-[11px] text-primary">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-lg font-medium tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal className="sm:col-span-2">
            <p className="border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
              {swissMarket.note}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
