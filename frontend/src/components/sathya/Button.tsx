import Link from 'next/link';
import clsx from 'clsx';
import { CalendarDays, ChevronRight } from 'lucide-react';
import { WHATSAPP_BOOKING_URL } from '@/constants/booking';

type CommonProps = {
  children: React.ReactNode;
  /**
   * Se mantiene por compatibilidad: todos los botones usan el mismo pill dorado brillante
   * (formato de "PAQUETE INTEGRAL PREMIUM"), también los que antes eran de contorno.
   */
  variant?: 'gold' | 'outline';
  /** `xl`: el botón grande de encabezado ("PAQUETE INTEGRAL PREMIUM") */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Muestra el ícono de calendario a la izquierda */
  calendar?: boolean;
  /** Ícono propio a la izquierda (en lugar del calendario) */
  icon?: React.ReactNode;
  /** Ícono propio a la derecha (en lugar de la flecha) */
  iconEnd?: React.ReactNode;
  /** Muestra la flecha a la derecha */
  arrow?: boolean;
  className?: string;
  'aria-label'?: string;
};

type LinkButtonProps = CommonProps & {
  /** Con href es un enlace (<Link> para rutas internas, <a> para externas o anclas) */
  href: string;
  /** Abre en una pestaña nueva (enlaces externos) */
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
};

type ActionButtonProps = CommonProps & {
  /** Sin href es un <button> (formularios y acciones) */
  href?: undefined;
  external?: never;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
};

type ButtonProps = LinkButtonProps | ActionButtonProps;

const SIZE_CLASS = {
  sm: 'btn-sathya-sm',
  md: undefined,
  lg: 'btn-sathya-lg',
  xl: 'btn-premium',
};

/** Botón del sistema SATHYA: pill dorado brillante, texto Cinzel en mayúsculas, ciruela oscuro. Uno solo para todo el sitio. */
export function Button(props: ButtonProps) {
  const { children, size = 'md', calendar = false, icon, iconEnd, arrow = false, className, onClick } = props;
  const classes = clsx('btn-sathya', SIZE_CLASS[size], className);
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  const content = (
    <>
      {calendar && <CalendarDays className={iconSize} aria-hidden="true" />}
      {icon}
      <span>{children}</span>
      {arrow && <ChevronRight className={iconSize} aria-hidden="true" />}
      {iconEnd}
    </>
  );

  if (props.href === undefined) {
    return (
      <button
        type={props.type ?? 'button'}
        disabled={props.disabled}
        className={classes}
        onClick={onClick}
        aria-label={props['aria-label']}
      >
        {content}
      </button>
    );
  }

  const { href, external = false } = props;
  if (external || !href.startsWith('/')) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={props['aria-label']}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} aria-label={props['aria-label']}>
      {content}
    </Link>
  );
}

/** "Reservar Sesión" → WhatsApp con el mensaje prellenado. */
export function BookingButton({
  children = 'Reservar Sesión',
  ...props
}: Omit<CommonProps, 'children'> & { children?: React.ReactNode; onClick?: () => void }) {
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
