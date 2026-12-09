import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useT } from '@/i18n/LanguageContext';

/** Fade-up on first entry into the viewport. Reduced motion is handled by <MotionConfig>. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} data-section className={cn('relative px-6 py-24 md:py-32', className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

/** Swiss-style header: numbered kicker on a hairline, large title, optional lead. */
export function SectionHeader({
  index,
  kicker,
  title,
  lead,
}: {
  index: string;
  kicker: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="text-primary">{index}</span>
        <span className="h-px w-10 bg-border" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
        <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-tight md:col-span-7 md:text-5xl">
          {title}
        </h2>
        {lead && (
          <p className="text-base leading-relaxed text-muted-foreground md:col-span-5 md:text-lg">{lead}</p>
        )}
      </div>
    </Reveal>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground',
        className
      )}
    >
      {children}
    </span>
  );
}

/** Animated number, formatted for the current locale. Final value immediately under reduced motion. */
export function CountUp({
  value,
  locale,
  prefix = '',
  suffix = '',
  group = true,
}: {
  value: number;
  locale: string;
  prefix?: string;
  suffix?: string;
  group?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, value]);

  const formatted = group ? display.toLocaleString(locale) : String(display);
  return (
    <span ref={ref} className="tabular-nums">
      {/* Screen readers get the final value, not the animation */}
      <span aria-hidden="true">
        {prefix}
        {formatted}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {group ? value.toLocaleString(locale) : value}
        {suffix}
      </span>
    </span>
  );
}

export function Lightbox({
  image,
  onClose,
}: {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}) {
  const t = useT();

  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            autoFocus
            className="absolute right-6 top-6 rounded-md p-2 text-white/70 transition-colors hover:text-white"
            onClick={onClose}
            aria-label={t('lightbox.close')}
          >
            <X className="size-6" />
          </button>
          <motion.img
            src={image.src}
            alt={image.alt}
            className="max-h-[90vh] max-w-full rounded-xl border border-border"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
