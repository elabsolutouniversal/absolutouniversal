'use client';

import { MotionConfig, motion } from 'framer-motion';

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  /** Desplazamiento vertical inicial en px */
  y?: number;
  className?: string;
};

/**
 * Animación suave de entrada al hacer scroll.
 * Con `prefers-reduced-motion` (reducedMotion="user") se omite el desplazamiento
 * y queda solo un fundido.
 */
export function Reveal({ children, delay = 0, y = 24, className }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
