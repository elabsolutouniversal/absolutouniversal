'use client';

import { useId, useState } from 'react';
import clsx from 'clsx';
import { SathyaCard } from './cards';
import { ChevronDown } from 'lucide-react';

type DisclosureProps = {
  title: React.ReactNode;
  children: React.ReactNode;
  /** Texto secundario bajo el título */
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  tone?: 'light' | 'dark';
  /** Modo controlado (p. ej. acordeón con un solo panel abierto) */
  open?: boolean;
  onToggle?: () => void;
  defaultOpen?: boolean;
  className?: string;
};

/** Panel desplegable accesible con el estilo SATHYA (tarjeta con borde dorado). */
function DarkCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={className}>{children}</div>;
}

function LightCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <SathyaCard lotus="sm" lotusPadding={false} className={className}>
      {children}
    </SathyaCard>
  );
}

export function Disclosure({
  title,
  children,
  subtitle,
  icon,
  tone = 'light',
  open: controlledOpen,
  onToggle,
  defaultOpen = false,
  className,
}: DisclosureProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const open = controlledOpen ?? innerOpen;
  const id = useId();
  const dark = tone === 'dark';

  const toggle = () => {
    if (onToggle) onToggle();
    if (controlledOpen === undefined) setInnerOpen((v) => !v);
  };

  // Clara: SathyaCard (marfil, marco dorado y lotos pequeños detrás del texto). Oscura: tarjeta morada.
  const Card = dark ? DarkCard : LightCard;

  return (
    <Card className={clsx(dark && 'card-gold-dark', 'overflow-hidden', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={toggle}
        className={clsx(
          'flex w-full items-center gap-4 p-4 text-left transition-colors sm:p-5',
          dark ? 'hover:bg-white/5' : 'hover:bg-gold/5',
          'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold'
        )}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        <span className="flex-1">
          <span className={clsx('block font-semibold leading-snug', dark ? 'text-gold-light' : 'text-ink')}>{title}</span>
          {subtitle && <span className={clsx('mt-0.5 block text-[0.95rem]', dark ? 'text-cream/75' : 'text-ink-soft')}>{subtitle}</span>}
        </span>
        <ChevronDown
          className={clsx('h-5 w-5 shrink-0 transition-transform duration-300', dark ? 'text-gold-light' : 'text-gold-deep', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      <div
        id={`${id}-panel`}
        hidden={!open}
        className={clsx('px-4 pb-5 leading-relaxed sm:px-5', dark ? 'text-cream/85' : 'text-ink-soft')}
      >
        <div className={clsx('border-t pt-4', dark ? 'border-gold/25' : 'border-gold/30')}>{children}</div>
      </div>
    </Card>
  );
}
