import { useState } from 'react';
import { ArrowUpRight, Github, Lock, ZoomIn } from 'lucide-react';
import { useProfileData, type ProjectItem } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Lightbox, Reveal, Section, SectionHeader, Tag } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

type OpenImage = (img: { src: string; alt: string }) => void;

function Screenshot({ project, onZoom, className }: { project: ProjectItem; onZoom: OpenImage; className?: string }) {
  const t = useT();
  if (!project.image) return null;
  const img = (
    <img
      src={project.image}
      alt={project.title}
      loading="lazy"
      decoding="async"
      width={1600}
      height={1000}
      className="h-full w-full object-cover object-left-top transition-transform duration-700 group-hover/shot:scale-[1.03]"
    />
  );
  const overlay = (Icon: typeof ZoomIn) => (
    <span className="absolute inset-0 flex items-center justify-center bg-background/0 transition-colors group-hover/shot:bg-background/30">
      <Icon className="size-5 opacity-0 transition-opacity group-hover/shot:opacity-100" />
    </span>
  );
  const base = cn('group/shot relative block overflow-hidden border-b border-border bg-muted', className);

  // Public site → open it; otherwise → zoom on the screenshot.
  return project.url ? (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={base} aria-label={`${project.title} — ${t('projects.visit')}`}>
      {img}
      {overlay(ArrowUpRight)}
    </a>
  ) : (
    <button
      type="button"
      className={cn(base, 'w-full cursor-zoom-in')}
      onClick={() => onZoom({ src: project.image!, alt: project.title })}
      aria-label={`${project.title} — ${t('projects.zoom')}`}
    >
      {img}
      {overlay(ZoomIn)}
    </button>
  );
}

function FeaturedCard({ project, onZoom, large }: { project: ProjectItem; onZoom: OpenImage; large?: boolean }) {
  const t = useT();
  return (
    <article className={cn('surface flex h-full flex-col overflow-hidden rounded-2xl', large && 'lg:grid lg:grid-cols-12')}>
      <Screenshot
        project={project}
        onZoom={onZoom}
        className={cn('aspect-[16/10]', large && 'lg:col-span-7 lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r')}
      />
      <div className={cn('flex flex-1 flex-col p-6 md:p-8', large && 'lg:col-span-5')}>
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{project.subtitle}</p>
          {project.confidential && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
              <Lock className="size-3" aria-hidden="true" />
              {t('projects.confidential')}
            </span>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        {project.value && (
          <p className="mt-5 border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-foreground/90">
            <span className="sr-only">{t('projects.value')}: </span>
            {project.value}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        {(project.cta || project.url) && (
          <div className="mt-auto flex flex-wrap gap-4 pt-8 text-sm">
            {project.cta && (
              <a
                href={project.cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
              >
                {project.cta.label}
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
              >
                {t('projects.visit')}
                <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function LabRow({ project, onZoom }: { project: ProjectItem; onZoom: OpenImage }) {
  const t = useT();
  const href = project.url ?? project.cta?.url;
  const content = (
    <>
      <div className="flex min-w-0 items-center gap-4">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
            width={96}
            height={60}
            className="hidden h-12 w-20 shrink-0 rounded-md border border-border object-cover object-left-top sm:block"
          />
        ) : (
          <span className="hidden h-12 w-20 shrink-0 place-items-center rounded-md border border-dashed border-border sm:grid">
            <Lock className="size-3.5 text-muted-foreground" aria-hidden="true" />
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-medium">{project.title}</p>
          <p className="truncate text-sm text-muted-foreground">
            {project.subtitle} — {project.description}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <div className="hidden gap-2 md:flex">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        {href ? (
          <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        ) : (
          <span className="font-mono text-[10px] text-muted-foreground">{t('projects.confidential')}</span>
        )}
      </div>
    </>
  );
  const cls = 'group flex items-center justify-between gap-6 px-4 py-4 transition-colors hover:bg-card md:px-6';
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  if (project.image) {
    return (
      <button type="button" className={cn(cls, 'w-full text-left')} onClick={() => onZoom({ src: project.image!, alt: project.title })}>
        {content}
      </button>
    );
  }
  return <div className={cls}>{content}</div>;
}

export function Projects() {
  const t = useT();
  const { featuredProjects, labProjects, profile } = useProfileData();
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);
  const githubUser = profile.github.split('/').filter(Boolean).pop() ?? 'BenBro4Web3';
  const heatmap = `https://gh-heat.anishroy.com/api/${githubUser}/svg?theme=green&darkMode=true&transparent=true&showLegend=true&showDayLabels=true&showMonthLabels=true`;

  const [first, ...rest] = featuredProjects;

  return (
    <Section id={t('slug.projects')} className="border-t border-border">
      <SectionHeader index="06" kicker={t('projects.kicker')} title={t('projects.title')} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {first && (
          <Reveal className="md:col-span-2 lg:col-span-3">
            <FeaturedCard project={first} onZoom={setImage} large />
          </Reveal>
        )}
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06}>
            <FeaturedCard project={p} onZoom={setImage} />
          </Reveal>
        ))}
      </div>

      {/* The Lab — secondary work, deliberately compact */}
      <Reveal className="mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{t('lab.title')}</h3>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">{t('lab.lead')}</p>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            <Github className="size-4" aria-hidden="true" />
            github.com/{githubUser}
          </a>
        </div>
        <div className="divide-y divide-border border-b border-border">
          {labProjects.map((p) => (
            <LabRow key={p.id} project={p} onZoom={setImage} />
          ))}
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="surface mt-6 block overflow-x-auto rounded-2xl p-6 transition-colors hover:border-foreground/20"
        >
          <p className="mb-4 text-sm text-muted-foreground">{t('lab.github')}</p>
          <img
            src={heatmap}
            alt={t('lab.githubAlt')}
            loading="lazy"
            decoding="async"
            className="block h-auto min-w-[680px] max-w-none opacity-80"
          />
        </a>
      </Reveal>

      <Lightbox image={image} onClose={() => setImage(null)} />
    </Section>
  );
}
