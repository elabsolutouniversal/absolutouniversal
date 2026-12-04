import clsx from 'clsx';
import { Star4 } from './ornaments';

type DividerProps = {
  /** `dark`: sobre fondo oscuro (estrella con brillo) · `light`: sobre crema */
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const lineWidth = { sm: 'w-10', md: 'w-16 sm:w-24', lg: 'w-24 sm:w-40' };
const starSize = { sm: 'h-3 w-3', md: 'h-4 w-4', lg: 'h-5 w-5' };

/** Línea dorada fina con una estrella de 4 puntas al centro. */
export function Divider({ tone = 'dark', size = 'md', className }: DividerProps) {
  return (
    <div className={clsx('flex items-center justify-center gap-2.5', className)} aria-hidden="true">
      <span className={clsx('h-px bg-gradient-to-r from-transparent to-gold', lineWidth[size])} />
      <Star4
        className={clsx(
          starSize[size],
          tone === 'dark' ? 'text-gold-light drop-shadow-[0_0_6px_rgba(243,214,138,0.9)]' : 'text-gold'
        )}
      />
      <span className={clsx('h-px bg-gradient-to-l from-transparent to-gold', lineWidth[size])} />
    </div>
  );
}
