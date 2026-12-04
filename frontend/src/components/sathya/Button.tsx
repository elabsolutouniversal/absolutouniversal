import Link from 'next/link';
import clsx from 'clsx';
import { CalendarDays, ChevronRight } from 'lucide-react';
import { WHATSAPP_BOOKING_URL } from '@/constants/booking';

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  /** `gold`: pill dorado principal · `outline`: contorno dorado para fondos oscuros */
  variant?: 'gold' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  /** Muestra el ícono de calendario a la izquierda */
  calendar?: boolean;
  /** Ícono propio a la izquierda (en lugar del calendario) */
  icon?: React.ReactNode;
  /** Ícono propio a la derecha (en lugar de la flecha) */
  iconEnd?: React.ReactNode;
  /** Muestra la flecha a la derecha */
  arrow?: boolean;
  /** Abre en una pestaña nueva (enlaces externos) */
  external?: boolean;
  className?: string;
  'aria-label'?: string;
  onClick?: () => void;
};

/** Botón "pill" del sistema SATHYA. Usa <Link> para rutas internas y <a> para externas o anclas. */
export function Button({
  href,
  children,
  variant = 'gold',
  size = 'md',
  calendar = false,
  icon,
  iconEnd,
  arrow = false,
  external = false,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = clsx(
    variant === 'gold' ? 'btn-sathya' : 'btn-sathya-outline',
    variant === 'gold' && size === 'sm' && 'btn-sathya-sm',
    variant === 'gold' && size === 'lg' && 'btn-sathya-lg',
    className
  );

  const content = (
    <>
      {calendar && <CalendarDays className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />}
      {icon}
      <span>{children}</span>
      {arrow && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
      {iconEnd}
    </>
  );

  if (external || !href.startsWith('/')) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={rest['aria-label']}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} aria-label={rest['aria-label']}>
      {content}
    </Link>
  );
}

/** "Reservar Sesión" → WhatsApp con el mensaje prellenado. */
export function BookingButton({
  children = 'Reservar Sesión',
  ...props
}: Omit<ButtonProps, 'href' | 'external' | 'children'> & { children?: React.ReactNode }) {
  return (
    <Button
      href={WHATSAPP_BOOKING_URL}
      external
      calendar
      arrow
      aria-label="Reservar sesión por WhatsApp (se abre en una pestaña nueva)"
      {...props}
    >
      {children}
    </Button>
  );
}
