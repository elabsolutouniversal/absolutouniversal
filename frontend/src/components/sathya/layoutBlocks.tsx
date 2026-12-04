import clsx from 'clsx';
import { Check } from 'lucide-react';
import { SectionLotus } from './cards';
import { Divider } from './Divider';
import { GoldParticles, SmokeWisps } from './ornaments';
import { Reveal } from './Reveal';

/* ---------------------------------------------------------------
   Section: bloque de página con fondo del sistema y contenedor centrado
--------------------------------------------------------------- */
const TONES = {
  cream: 'bg-cream-paper',
  ivory: 'bg-ivory',
  cosmic: 'bg-cosmic text-cream',
};

const WIDTHS = {
  sm: 'max-w-3xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
};

type SectionProps = {
  children: React.ReactNode;
  tone?: keyof typeof TONES;
  width?: keyof typeof WIDTHS;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Lotos grandes con tallo dorado en las esquinas superiores (por defecto, en las secciones claras) */
  lotus?: boolean;
  'aria-label'?: string;
};

export function Section({
  children,
  tone = 'cream',
  width = 'xl',
  id,
  className,
  containerClassName,
  lotus = tone !== 'cosmic',
  ...rest
}: SectionProps) {
  return (
    <section id={id} aria-label={rest['aria-label']} className={clsx('relative overflow-hidden py-16 sm:py-20', TONES[tone], className)}>
      {tone === 'cosmic' && <GoldParticles />}
      {lotus && (
        <>
          <SectionLotus side="left" />
          <SectionLotus side="right" />
        </>
      )}
      <div className={clsx('relative mx-auto px-4 sm:px-6', WIDTHS[width], containerClassName)}>{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------
   PageHero: cabecera oscura de las páginas internas
--------------------------------------------------------------- */
type PageHeroProps = {
  title: React.ReactNode;
  eyebrow?: string;
  subtitle?: React.ReactNode;
  /** Contenido extra bajo el subtítulo (botones, chips, etc.) */
  children?: React.ReactNode;
  /** Elemento visual a la derecha (p. ej. <SathyaPhoto variant="circle" />). Sin él, el hero va centrado. */
  aside?: React.ReactNode;
  className?: string;
  /** Reemplaza el estilo del subtítulo (p. ej. un párrafo largo que necesita más legibilidad) */
  subtitleClassName?: string;
};

export function PageHero({ title, eyebrow, subtitle, children, aside, className, subtitleClassName }: PageHeroProps) {
  return (
    <section className={clsx('bg-cosmic pt-header relative overflow-hidden', className)}>
      <GoldParticles />
      <SmokeWisps />

      <div
        className={clsx(
          'relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20',
          aside ? 'grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14' : 'text-center'
        )}
      >
        <Reveal y={16} className={clsx(aside ? 'text-center lg:text-left' : 'mx-auto max-w-4xl')}>
          {eyebrow && (
            <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.35em] text-gold-light sm:text-sm">{eyebrow}</p>
          )}
          <h1 className="text-gold-gradient font-display text-[2.4rem] leading-[1.08] drop-shadow-[0_0_22px_rgba(243,214,138,0.25)] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <Divider size="lg" className={clsx('mt-4', aside && 'lg:justify-start')} />
          {subtitle && (
            <div className={clsx('mt-5', subtitleClassName ?? 'font-accent text-xl italic leading-relaxed text-lavender-soft sm:text-2xl')}>
              {subtitle}
            </div>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
        {aside && <div className="relative">{aside}</div>}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   CheckList: lista con viñetas de check dorado
--------------------------------------------------------------- */
export function CheckList({
  items,
  tone = 'light',
  columns = 1,
  className,
}: {
  items: React.ReactNode[];
  tone?: 'light' | 'dark';
  columns?: 1 | 2;
  className?: string;
}) {
  return (
    <ul className={clsx('grid gap-3', columns === 2 && 'md:grid-cols-2', className)}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span
            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0,#2A1240)] text-gold-light"
            aria-hidden="true"
          >
            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          <span className={clsx('text-[1.05rem] leading-relaxed', tone === 'dark' ? 'text-cream/90' : 'text-ink-soft')}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
