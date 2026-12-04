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
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  className?: string;
};

export function ServiceCard({ icon, title, description, href, ctaLabel = 'Conocer más', className }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={clsx(
        'group card-ivory relative flex h-full flex-col items-center overflow-hidden px-6 pb-10 pt-7 text-center lg:px-8',
        'transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[inset_0_0_0_4px_rgba(250,244,234,0.85),inset_0_0_0_5px_rgba(201,150,63,0.45),0_0_28px_-2px_rgba(243,214,138,0.7),0_22px_40px_-18px_rgba(110,70,30,0.5)]',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
        className
      )}
    >
      {/* Lotos lavanda en las esquinas inferiores */}
      <Lotus variant="soft" className="pointer-events-none absolute -bottom-1 -left-5 w-32 opacity-70" />
      <Lotus variant="soft" className="pointer-events-none absolute -bottom-1 -right-5 w-32 opacity-70" />

      <IconBadge size="xl" ring="thick">
        {icon}
      </IconBadge>
      <h3 className="mt-4 font-accent text-[2.1rem] font-semibold leading-[1.05] text-[#3B1650] lg:text-[2.4rem]">{title}</h3>
      <Divider tone="light" size="sm" className="my-3" />
      <p className="relative text-[1.15rem] font-medium leading-snug text-[#4A2A5E] lg:text-[1.3rem]">{description}</p>
      <span className="relative mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold tracking-wide text-gold-deep transition-[gap] group-hover:gap-2.5">
        {ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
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
