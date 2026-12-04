import Link from 'next/link';
import clsx from 'clsx';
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

/** Tarjeta de servicio: toda la tarjeta enlaza a su página (sin "Conocer más"). */
export function ServiceCard({ icon, title, description, href, className }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={clsx(
        'group card-pearl relative flex h-full flex-col items-center overflow-hidden px-4 pb-5 pt-3.5 text-center',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
        className
      )}
    >
      {/* Lotos rosado-lila en las esquinas inferiores, cortados por el borde */}
      <Lotus variant="rose" className="pointer-events-none absolute -bottom-5 -left-10 w-36 opacity-75" />
      <Lotus variant="rose" className="pointer-events-none absolute -bottom-5 -right-10 w-36 opacity-75" />

      <span className="icon-orb relative h-[76px] w-[76px] shrink-0 [&>svg]:h-[56px] [&>svg]:w-[56px]" aria-hidden="true">
        {icon}
      </span>
      <h3 className="relative mt-2 whitespace-pre-line font-body text-[1.7rem] font-semibold leading-[1.0] text-[#3A1640] lg:text-[1.85rem]">
        {title}
      </h3>
      <Divider tone="light" size="md" className="relative my-1.5" />
      <p className="relative max-w-[17.5rem] text-[0.95rem] font-medium leading-[1.38] lg:text-[1.02rem] text-[#4A3346]">{description}</p>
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
  className?: string;
};

export function StageCard({ stage, title, description, icon, className }: StageCardProps) {
  return (
    <article className={clsx('card-gold-dark relative h-full px-5 pb-7 pt-10 sm:px-6', className)}>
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
    </article>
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
