import clsx from 'clsx';

const sizes = {
  sm: 'h-12 w-12 [&>svg]:h-6 [&>svg]:w-6',
  md: 'h-16 w-16 [&>svg]:h-8 [&>svg]:w-8',
  lg: 'h-20 w-20 [&>svg]:h-11 [&>svg]:w-11',
  xl: 'h-28 w-28 [&>svg]:h-14 [&>svg]:w-14 lg:h-32 lg:w-32 lg:[&>svg]:h-16 lg:[&>svg]:w-16',
};

const rings = {
  /** Filo dorado fino (uso general) */
  thin: clsx(
    'bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)]',
    'border border-gold-light/80 shadow-[0_0_0_3px_rgba(201,150,63,0.22),0_10px_22px_-10px_rgba(42,18,64,0.7)]'
  ),
  /** Aro dorado grueso con glow (tarjetas de servicios, como en la referencia) */
  thick: clsx(
    'bg-[radial-gradient(circle_at_35%_28%,#5B2A86_0%,#3B1650_70%)]',
    'border-[3.5px] border-gold shadow-[0_0_0_1px_rgba(243,214,138,0.7),0_0_20px_-2px_rgba(243,214,138,0.6),0_10px_20px_-10px_rgba(42,18,64,0.7)]'
  ),
};

/** Ícono dorado dentro de un círculo morado con borde dorado. */
export function IconBadge({
  children,
  size = 'md',
  ring = 'thin',
  className,
}: {
  children: React.ReactNode;
  size?: keyof typeof sizes;
  ring?: keyof typeof rings;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        'relative inline-flex shrink-0 items-center justify-center rounded-full text-gold-light',
        rings[ring],
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
