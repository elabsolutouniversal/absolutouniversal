import clsx from 'clsx';
import { Divider } from './Divider';

type SectionTitleProps = {
  title: React.ReactNode;
  /** Antetítulo en mayúsculas espaciadas, con líneas a los lados */
  eyebrow?: string;
  /** Subtítulo en serif itálica */
  subtitle?: React.ReactNode;
  /** Texto pequeño dorado en mayúsculas espaciadas entre el título y el separador (como "5 SESIONES") */
  caption?: string;
  /** `dark`: sobre fondo oscuro (título dorado) · `light`: sobre crema (título ciruela) */
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2' | 'h3';
  /** Líneas doradas a los lados del título (solo desde md) */
  sideLines?: boolean;
  /** `display`: Cinzel (mayúsculas clásicas) · `serif`: Cormorant semibold recta, en tipo oración */
  titleFont?: 'display' | 'serif';
  className?: string;
  titleClassName?: string;
};

export function SectionTitle({
  title,
  eyebrow,
  subtitle,
  caption,
  tone = 'light',
  as: Heading = 'h2',
  sideLines = false,
  titleFont = 'display',
  className,
  titleClassName,
}: SectionTitleProps) {
  const dark = tone === 'dark';
  return (
    <header className={clsx('text-center', className)}>
      {eyebrow && (
        <p
          className={clsx(
            'mb-3 flex items-center justify-center gap-4 font-display text-xs font-semibold tracking-[0.35em] uppercase sm:text-sm',
            dark ? 'text-gold-light' : 'text-gold-deep'
          )}
        >
          <span className="hidden h-px w-24 bg-gradient-to-r from-transparent to-gold sm:block lg:w-44" aria-hidden="true" />
          {eyebrow}
          <span className="hidden h-px w-24 bg-gradient-to-l from-transparent to-gold sm:block lg:w-44" aria-hidden="true" />
        </p>
      )}

      <div className="flex items-center justify-center gap-6">
        {sideLines && <span className="hidden h-px w-28 bg-gradient-to-r from-transparent to-gold md:block lg:w-40" aria-hidden="true" />}
        <Heading
          className={clsx(
            titleFont === 'serif'
              ? 'font-accent text-[2.75rem] font-semibold leading-tight sm:text-[3.4rem] lg:text-[4rem]'
              : 'font-display text-[2rem] leading-tight sm:text-4xl lg:text-5xl',
            dark ? 'text-gold-gradient drop-shadow-[0_0_18px_rgba(243,214,138,0.25)]' : 'text-ink',
            titleClassName
          )}
        >
          {title}
        </Heading>
        {sideLines && <span className="hidden h-px w-28 bg-gradient-to-l from-transparent to-gold md:block lg:w-40" aria-hidden="true" />}
      </div>

      {caption && (
        <p className={clsx('mt-2 text-sm font-semibold uppercase tracking-wider sm:text-base', dark ? 'text-gold-light' : 'text-gold-deep')}>
          {caption}
        </p>
      )}

      <Divider tone={tone} className="mt-4" />

      {subtitle && (
        <p
          className={clsx(
            'mx-auto mt-5 max-w-3xl font-accent text-xl italic leading-relaxed sm:text-2xl',
            dark ? 'text-lavender-soft' : 'text-ink-soft'
          )}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
