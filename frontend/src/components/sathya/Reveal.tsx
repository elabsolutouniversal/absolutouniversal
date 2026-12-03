'use client';

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

type RevealProps = {
  children: React.ReactNode;
  /** Retraso de la animación, en segundos */
  delay?: number;
  /** Desplazamiento vertical inicial en px */
  y?: number;
  className?: string;
};

/**
 * Animación suave de entrada al hacer scroll, con CSS + IntersectionObserver (ver .reveal en sathya.css).
 * Con `prefers-reduced-motion` no hay desplazamiento: solo un fundido.
 */
export function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Navegadores sin IntersectionObserver: se muestra directamente
    if (typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx('reveal', visible && 'is-visible', className)}
      style={{ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
