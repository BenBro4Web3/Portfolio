import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { useProfileData } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Reveal, Section } from '@/components/site/primitives';

export function Contact() {
  const t = useT();
  const { contact, profile } = useProfileData();

  return (
    <Section id={t('slug.contact')} className="overflow-hidden border-t border-border">
      <div aria-hidden="true" className="top-light pointer-events-none absolute inset-0" />
      <Reveal className="relative">
        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary">08</span>
          <span className="h-px w-10 bg-border" aria-hidden="true" />
          <span>{t('contact.kicker')}</span>
        </div>
        <h2 className="mt-8 max-w-4xl text-balance text-4xl font-semibold leading-[1] tracking-[-0.03em] md:text-6xl lg:text-7xl">
          {contact.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{contact.lead}</p>
      </Reveal>

      <div className="relative mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {contact.intents.map((intent, i) => (
          <Reveal key={intent.label} delay={i * 0.05} className="bg-background">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(intent.subject)}`}
              className="group flex h-full min-h-[132px] flex-col justify-between bg-card/40 p-6 transition-colors hover:bg-card"
            >
              <span className="font-mono text-[11px] text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex items-end justify-between gap-4">
                <span className="text-base font-medium">{intent.label}</span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="relative mt-10 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Mail className="size-4" aria-hidden="true" />
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-card"
        >
          <Linkedin className="size-4" aria-hidden="true" />
          LinkedIn
        </a>
        {profile.cvUrl && (
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30 hover:bg-card"
          >
            <Download className="size-4" aria-hidden="true" />
            {t('contact.cv')}
          </a>
        )}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Github className="size-4" aria-hidden="true" />
          GitHub
        </a>
      </Reveal>
    </Section>
  );
}
