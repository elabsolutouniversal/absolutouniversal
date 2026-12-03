import clsx from 'clsx';

const sizes = {
  sm: 'h-12 w-12 [&>svg]:h-6 [&>svg]:w-6',
  md: 'h-16 w-16 [&>svg]:h-8 [&>svg]:w-8',
  lg: 'h-20 w-20 [&>svg]:h-11 [&>svg]:w-11',
};

/** Ícono dentro de un círculo morado con borde dorado. */
export function IconBadge({
  children,
  size = 'md',
  className,
}: {
  children: React.ReactNode;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        'relative inline-flex shrink-0 items-center justify-center rounded-full text-gold-light',
        'bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)]',
        'border border-gold-light/80 shadow-[0_0_0_3px_rgba(201,150,63,0.22),0_10px_22px_-10px_rgba(42,18,64,0.7)]',
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
