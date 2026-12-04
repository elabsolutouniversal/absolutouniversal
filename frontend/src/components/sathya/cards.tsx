import Link from 'next/link';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import { Divider } from './Divider';
import { IconBadge } from './IconBadge';
import { Flourish, Lotus } from './ornaments';

/* ---------------------------------------------------------------
   ServiceCard: tarjeta clara con ícono en círculo y lotos en las esquinas
--------------------------------------------------------------- */
type ServiceCardProps = {
  icon: React.ReactNode;
  /** Admite "\n" para forzar el salto de línea (p. ej. "Tarot con\nEnfoque Terapéutico") */
  title: string;
  description: string;
  href: string;
  className?: string;
};

/* Destellos alrededor de cada loto: [left %, bottom %, tamaño px, estrella de 4 puntas, dorado, retardo s] */
// (la parte visible del loto va de ~30 % a 100 %: el resto queda fuera de la tarjeta)
const LOTUS_SPARKS: [number, number, number, boolean, boolean, number][] = [
  [38, 70, 11, true, false, 0],
  [70, 84, 6, false, true, 1.1],
  [94, 52, 9, true, true, 2.2],
  [56, 90, 5, false, false, 0.6],
  [100, 82, 5, false, false, 1.7],
  [22, 86, 7, true, true, 2.8],
];

/**
 * Loto lila-rosado de esquina de tarjeta, parcialmente cortado por el borde: claramente visible (85 %),
 * con contorno definido, resplandor lila detrás (sin borrar la forma) y destellos morados y dorados.
 * Va con z-index negativo: dentro de una tarjeta con isolation (.card-sathya) queda DEBAJO del texto.
 */
export function CardLotus({ side, size = 'md' }: { side: 'left' | 'right'; size?: 'sm' | 'md' }) {
  return (
    <span
      className={clsx(
        'pointer-events-none absolute -z-10',
        size === 'md' ? '-bottom-5 w-36' : '-bottom-3 w-24',
        side === 'left' ? (size === 'md' ? '-left-10' : '-left-7') : clsx(size === 'md' ? '-right-10' : '-right-7', '-scale-x-100')
      )}
      aria-hidden="true"
    >
      <span className="lotus-glow absolute bottom-1 left-1/2 h-[70%] w-[70%] -translate-x-1/2" />
      <Lotus variant="rose" className="relative block w-full opacity-[0.85]" />
      {LOTUS_SPARKS.map(([x, y, s, star, gold, delay]) => (
        <span
          key={`${x}-${y}`}
          className={clsx('lotus-spark absolute', gold && 'lotus-spark-gold')}
          style={{
            left: `${x}%`,
            bottom: `${y}%`,
            width: size === 'md' ? s : s * 0.75,
            height: size === 'md' ? s : s * 0.75,
            animationDelay: `${delay}s`,
          }}
        >
          {star ? (
            <svg viewBox="0 0 10 10" className="h-full w-full" fill="currentColor">
              <path d="M5 0C5.4 3.6 6.4 4.6 10 5C6.4 5.4 5.4 6.4 5 10C4.6 6.4 3.6 5.4 0 5C3.6 4.6 4.6 3.6 5 0Z" />
            </svg>
          ) : (
            <span className="block h-full w-full rounded-full bg-current" />
          )}
        </span>
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------
   SathyaCard: la tarjeta clara del sistema (formato de "Nuestros Servicios")
--------------------------------------------------------------- */
type SathyaCardProps = React.HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'article' | 'aside' | 'section' | 'li';
  /** Lotos en las esquinas inferiores: `true` (normales), `'sm'` (tarjetas bajas) o `false` (paneles flotantes) */
  lotus?: boolean | 'sm';
  /** Padding inferior extra para los lotos (por defecto sí; `false` en acordeones e ítems compactos) */
  lotusPadding?: boolean;
};

/**
 * Tarjeta clara única para todo el sitio: marfil claro, marco dorado de 2 px con glow interior,
 * títulos #5A2A6B y textos #6B4A70, y dos lotos en las esquinas inferiores (debajo del texto).
 * Deja padding inferior para que los lotos no queden detrás de la última línea.
 */
export function SathyaCard({ as: Tag = 'div', lotus = true, lotusPadding = true, className, children, ...rest }: SathyaCardProps) {
  return (
    <Tag
      className={clsx(
        'card-sathya relative overflow-hidden',
        lotusPadding && lotus === true && 'pb-14 sm:pb-14 md:pb-14 lg:pb-14',
        lotusPadding && lotus === 'sm' && 'pb-8 sm:pb-8 md:pb-8 lg:pb-8',
        className
      )}
      {...rest}
    >
      {lotus && (
        <>
          <CardLotus side="left" size={lotus === 'sm' ? 'sm' : 'md'} />
          <CardLotus side="right" size={lotus === 'sm' ? 'sm' : 'md'} />
        </>
      )}
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------
   SectionLotus: loto grande de esquina de sección clara, con tallo dorado curvo
--------------------------------------------------------------- */
/**
 * Loto decorativo FUERA de las tarjetas, en la esquina superior de una sección clara (detrás del contenido).
 * Pétalos translúcidos con contorno dorado y un tallo dorado fino que baja por el costado.
 * En móvil solo se muestra el de la izquierda, más pequeño y sin tallo (para no cruzarse con los títulos).
 */
export function SectionLotus({ side, className }: { side: 'left' | 'right'; className?: string }) {
  return (
    <span
      className={clsx(
        'pointer-events-none absolute top-3 z-0 w-[76px] sm:top-6 sm:w-[170px] lg:w-[220px]',
        side === 'left' ? '-left-6 sm:-left-8' : 'hidden -right-6 -scale-x-100 sm:block sm:-right-8',
        className
      )}
      aria-hidden="true"
    >
      {/* Tallo dorado curvo que baja por el costado de la sección */}
      <svg
        viewBox="0 0 60 260"
        className="absolute left-[38%] top-[88%] hidden h-[230%] w-[34%] overflow-visible drop-shadow-[0_0_4px_rgba(243,214,138,0.7)] sm:block"
        fill="none"
      >
        <path d="M44 0C40 60 8 90 14 150C19 200 40 220 30 260" stroke="#C9963F" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M24 118C36 112 48 116 56 128C44 132 32 130 24 118Z" fill="#F3D68A" fillOpacity="0.55" stroke="#C9963F" strokeWidth="0.8" />
      </svg>
      <span className="lotus-glow absolute bottom-0 left-1/2 h-[80%] w-[80%] -translate-x-1/2 opacity-70" />
      <Lotus variant="section" className="relative block w-full drop-shadow-[0_0_8px_rgba(201,179,230,0.55)]" />
    </span>
  );
}

/** Tarjeta de servicio: toda la tarjeta enlaza a su página (sin "Conocer más"). */
export function ServiceCard({ icon, title, description, href, className }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={clsx(
        'group card-pearl relative flex h-full flex-col items-center overflow-hidden px-4 pb-5 pt-4 text-center',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
        className
      )}
    >
      <CardLotus side="left" />
      <CardLotus side="right" />

      <span className="icon-orb relative h-24 w-24 shrink-0 [&>svg]:h-[70px] [&>svg]:w-[70px]" aria-hidden="true">
        {icon}
      </span>
      {/* Cada línea del título es un bloque: el salto queda igual en escritorio y móvil */}
      <h3 className="relative mt-2.5 font-body text-[1.6rem] font-semibold leading-[1.02] text-[#5A2A6B] md:text-[1.3rem] lg:text-[1.7rem]">
        {title.split('\n').map((line) => (
          <span key={line} className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </h3>
      <Divider tone="light" size="md" className="relative my-1.5" />
      <p className="relative max-w-[17.5rem] text-[0.95rem] font-medium leading-[1.38] text-[#6B4A70] lg:text-[1.02rem]">{description}</p>
    </Link>
  );
}

/* ---------------------------------------------------------------
   StageCard: tarjeta oscura con etiqueta dorada "ETAPA n"
--------------------------------------------------------------- */
type StageCardProps = {
  stage: number;
  title: string;
  description: React.ReactNode;
  icon: React.ReactNode;
  /** Con href, toda la tarjeta es un enlace (hover: elevación y brillo del borde) y muestra "Ver más →" */
  href?: string;
  className?: string;
};

export function StageCard({ stage, title, description, icon, href, className }: StageCardProps) {
  const card = (
    <article
      className={clsx(
        'card-gold-dark relative h-full px-5 pt-10 sm:px-6',
        href ? 'pb-12' : 'pb-7',
        href &&
          'transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_0_0_1px_#F3D68A,0_0_28px_-4px_rgba(243,214,138,0.65),0_18px_36px_-18px_rgba(0,0,0,0.7)] group-focus-visible:-translate-y-1',
        className
      )}
    >
      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold-light bg-gradient-to-b from-[#FAE8B0] to-gold px-5 py-0.5 font-display text-sm font-semibold tracking-[0.18em] text-ink shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)]">
        ETAPA {stage}
      </span>
      <div className="flex items-center gap-4 sm:gap-5">
        <div className="h-16 w-16 shrink-0 text-gold-light drop-shadow-[0_0_10px_rgba(243,214,138,0.55)] sm:h-20 sm:w-20 [&>svg]:h-full [&>svg]:w-full">
          {icon}
        </div>
        <div>
          <h3 className="font-accent text-3xl font-medium italic text-gold-light sm:text-[2.1rem]">{title}</h3>
          <p className="mt-1 text-[1.05rem] leading-snug text-cream/90">{description}</p>
        </div>
      </div>
      {href && (
        <span className="absolute bottom-4 right-5 inline-flex items-center gap-1 text-[0.95rem] font-semibold text-gold-light transition-transform duration-300 group-hover:translate-x-0.5 sm:right-6">
          Ver más <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </article>
  );

  if (!href) return card;
  return (
    <Link
      href={href}
      className="group block h-full cursor-pointer rounded-[1.25rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
    >
      {card}
    </Link>
  );
}

/* ---------------------------------------------------------------
   Ribbon: cinta morada con doble borde dorado y volutas en los extremos
--------------------------------------------------------------- */
export function Ribbon({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx('relative mx-auto max-w-5xl sm:px-14', className)}>
      <Flourish className="absolute left-0 top-1/2 hidden w-16 -translate-y-1/2 text-gold-light sm:block" />
      <Flourish className="absolute right-0 top-1/2 hidden w-16 -translate-y-1/2 -scale-x-100 text-gold-light sm:block" />
      <div className="rounded-2xl border border-gold-light/90 bg-gradient-to-r from-plum-700 via-amethyst to-plum-700 px-5 py-3 text-center outline outline-1 outline-offset-[3px] outline-gold/45 shadow-[0_0_28px_-6px_rgba(243,214,138,0.45)] sm:rounded-full sm:px-10">
        <p className="font-accent text-lg italic leading-snug text-cream sm:text-2xl">{children}</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   TrustItem: ítem de la barra de confianza
--------------------------------------------------------------- */
export function TrustItem({
  icon,
  title,
  detail,
  className,
}: {
  icon: React.ReactNode;
  title: React.ReactNode;
  detail?: string;
  className?: string;
}) {
  return (
    <div className={clsx('flex items-center gap-4', className)}>
      <IconBadge size="md">{icon}</IconBadge>
      <div className="leading-tight">
        <p className="text-lg font-semibold text-ink">{title}</p>
        {detail && <p className="mt-0.5 text-[0.95rem] text-ink-soft">{detail}</p>}
      </div>
    </div>
  );
}
