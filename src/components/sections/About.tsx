import { useProfileData } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Reveal, Section, SectionHeader } from '@/components/site/primitives';

export function About() {
  const t = useT();
  const { about } = useProfileData();
  return (
    <Section id={t('slug.about')} className="border-t border-border">
      <SectionHeader index="07" kicker={t('about.kicker')} title={t('about.title')} />
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="space-y-6 text-lg leading-relaxed text-foreground/85 lg:col-span-7">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="surface rounded-2xl p-6 md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {t('about.remember')}
            </p>
            <ol className="mt-6 space-y-5">
              {about.takeaways.map((item, i) => (
                <li key={item} className="flex gap-4">
                  <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
