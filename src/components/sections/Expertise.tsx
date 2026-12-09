import { useProfileData, type Pillar } from '@/data/profile';
import { useT } from '@/i18n/LanguageContext';
import { Reveal, Section, SectionHeader } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

/*
 * Each pillar gets its own motif, drawn in the same thin-line language:
 * business → pipeline funnel, engineering → connected nodes,
 * AI → terminal prompt, product → build/measure loop.
 */
function Motif({ id }: { id: Pillar['id'] }) {
  const stroke = 'currentColor';
  switch (id) {
    case 'business':
      return (
        <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
          {[100, 78, 56, 36, 20].map((w, i) => (
            <rect
              key={i}
              x={120 - w}
              y={8 + i * 22}
              width={w * 2}
              height={14}
              rx={3}
              fill={stroke}
              opacity={0.1 + i * 0.16}
            />
          ))}
        </svg>
      );
    case 'engineering':
      return (
        <svg viewBox="0 0 240 120" className="h-full w-full" fill="none" stroke={stroke} aria-hidden="true">
          <path d="M30 60 H90 M150 60 H210 M120 30 V45 M120 75 V90" strokeOpacity={0.4} strokeDasharray="3 4" />
          <rect x="90" y="45" width="60" height="30" rx="6" strokeOpacity={0.9} />
          {[
            [30, 60],
            [210, 60],
            [120, 22],
            [120, 98],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" strokeOpacity={0.7} />
          ))}
        </svg>
      );
    case 'ai':
      return (
        <div aria-hidden="true" className="flex h-full flex-col justify-center gap-1.5 font-mono text-[11px] leading-none">
          <span className="opacity-90">&gt; qualify --account</span>
          <span className="opacity-50">  enrich · score · rank</span>
          <span className="opacity-30">  ✓ next best action</span>
        </div>
      );
    case 'product':
      return (
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" stroke={stroke} aria-hidden="true">
          <circle cx="60" cy="60" r="38" strokeOpacity={0.25} />
          <path d="M60 22 A38 38 0 0 1 98 60" strokeOpacity={0.9} strokeWidth="2" />
          {[
            [60, 22],
            [98, 60],
            [60, 98],
            [22, 60],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4" fill={stroke} fillOpacity={i < 2 ? 0.9 : 0.25} stroke="none" />
          ))}
        </svg>
      );
  }
}

// Tints stay inside a cool, restrained range so the grid reads as one system.
const STYLE: Record<Pillar['id'], { span: string; tint: string; motif: string }> = {
  business: { span: 'lg:col-span-7 lg:row-span-2', tint: 'text-primary', motif: 'h-32 lg:h-52 lg:mt-6' },
  engineering: { span: 'lg:col-span-5', tint: 'text-sky-300', motif: 'h-24' },
  ai: { span: 'lg:col-span-5', tint: 'text-violet-300', motif: 'h-20' },
  product: { span: 'lg:col-span-12', tint: 'text-amber-200', motif: 'h-24 w-24' },
};

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  const s = STYLE[pillar.id];
  const wide = pillar.id === 'product';
  return (
    <div
      className={cn(
        'surface group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-colors hover:border-foreground/20 md:p-8',
        wide && 'md:flex-row md:items-center md:gap-10'
      )}
    >
      <div className={cn(s.tint, s.motif, 'shrink-0 transition-transform duration-500 group-hover:scale-[1.03]', !wide && 'mb-8')}>
        <Motif id={pillar.id} />
      </div>
      <div className={cn('flex flex-col', wide ? 'flex-1' : 'mt-auto')}>
        <p className={cn('font-mono text-[11px] uppercase tracking-[0.18em]', s.tint)}>
          {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className={cn('mt-2 font-semibold tracking-tight', pillar.id === 'business' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl')}>
          {pillar.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{pillar.lead}</p>
        <ul className={cn('mt-6 grid gap-x-6 gap-y-2 text-sm', pillar.id === 'business' ? 'sm:grid-cols-2' : wide ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          {pillar.items.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-foreground/85">
              <span aria-hidden="true" className={cn('h-px w-3 bg-current', s.tint)} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Expertise() {
  const t = useT();
  const { pillars } = useProfileData();
  return (
    <Section id={t('slug.expertise')} className="border-t border-border">
      <SectionHeader index="04" kicker={t('expertise.kicker')} title={t('expertise.title')} />
      <div className="grid gap-4 lg:grid-cols-12">
        {pillars.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className={STYLE[p.id].span}>
            <PillarCard pillar={p} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
