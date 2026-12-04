// Íconos dorados RELLENOS (degradado #F3D68A → #C9963F con brillo), para los círculos de las tarjetas de servicios.
// Los ids de los degradados son fijos por ícono: si un ícono se repite, las definiciones son idénticas.
type IconProps = { className?: string };

const GLOW =
  'drop-shadow(0 0 4px rgba(243,214,138,0.85)) drop-shadow(0 0 1.5px rgba(255,240,200,0.95)) brightness(1.08)';

function GoldDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-oro`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FCEBB8" />
        <stop offset="0.35" stopColor="#F3D68A" />
        <stop offset="1" stopColor="#C9963F" />
      </linearGradient>
      <linearGradient id={`${id}-oro-lado`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFF3CF" />
        <stop offset="0.5" stopColor="#E9C878" />
        <stop offset="1" stopColor="#A87A2E" />
      </linearGradient>
      <radialGradient id={`${id}-cara`} cx="0.5" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#5A2A6E" />
        <stop offset="1" stopColor="#2A0F35" />
      </radialGradient>
    </defs>
  );
}

/** Dos cartas de tarot superpuestas, la del frente con un sol. */
export function GoldTarotIcon({ className }: IconProps) {
  const id = 'au-oro-tarot';
  // viewBox recortado: las cartas ocupan más del círculo, como en la referencia
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const r1 = 4.2, r2 = i % 2 ? 7.2 : 9;
    return `M${(36 + r1 * Math.cos(a - 0.12)).toFixed(2)} ${(33 + r1 * Math.sin(a - 0.12)).toFixed(2)}L${(36 + r2 * Math.cos(a)).toFixed(2)} ${(33 + r2 * Math.sin(a)).toFixed(2)}L${(36 + r1 * Math.cos(a + 0.12)).toFixed(2)} ${(33 + r1 * Math.sin(a + 0.12)).toFixed(2)}Z`;
  }).join('');
  return (
    <svg viewBox="5 7 54 52" className={className} style={{ filter: GLOW }} aria-hidden="true">
      <GoldDefs id={id} />
      {/* Carta de atrás */}
      <g transform="rotate(-14 22 34)">
        <rect x="10" y="16" width="24" height="36" rx="3" fill={`url(#${id}-oro)`} />
        <rect x="12.4" y="18.4" width="19.2" height="31.2" rx="1.8" fill={`url(#${id}-cara)`} />
        <rect x="14.2" y="20.2" width="15.6" height="27.6" rx="1.2" fill="none" stroke={`url(#${id}-oro)`} strokeWidth="0.8" />
      </g>
      {/* Carta del frente con sol */}
      <g transform="rotate(8 36 33)">
        <rect x="23" y="14" width="26" height="38" rx="3" fill={`url(#${id}-oro)`} />
        <rect x="25.5" y="16.5" width="21" height="33" rx="1.8" fill={`url(#${id}-cara)`} />
        <rect x="27.3" y="18.3" width="17.4" height="29.4" rx="1.2" fill="none" stroke={`url(#${id}-oro)`} strokeWidth="0.8" />
        <path d={rays} fill={`url(#${id}-oro)`} />
        <circle cx="36" cy="33" r="3.6" fill={`url(#${id}-oro)`} />
        <circle cx="36" cy="33" r="1.6" fill="#FFF6D8" />
        <circle cx="29.2" cy="20.4" r="0.9" fill="#F3D68A" />
        <circle cx="42.8" cy="45.6" r="0.9" fill="#F3D68A" />
      </g>
    </svg>
  );
}

/** Libro abierto con rayos de luz y una estrella encima. */
export function GoldBookIcon({ className }: IconProps) {
  const id = 'au-oro-libro';
  const rays = [-62, -42, -22, 0, 22, 42, 62]
    .map((deg) => {
      const a = ((deg - 90) * Math.PI) / 180;
      const x1 = 32 + 9 * Math.cos(a), y1 = 30 + 9 * Math.sin(a);
      const x2 = 32 + (deg === 0 ? 20 : 17) * Math.cos(a), y2 = 30 + (deg === 0 ? 20 : 17) * Math.sin(a);
      return `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
    })
    .join('');
  return (
    <svg viewBox="0 0 64 64" className={className} style={{ filter: GLOW }} aria-hidden="true">
      <GoldDefs id={id} />
      {/* Rayos de luz */}
      <path d={rays} stroke={`url(#${id}-oro)`} strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
      {/* Estrella de 4 puntas */}
      <path d="M32 4C32.7 9.3 33.7 10.3 39 11C33.7 11.7 32.7 12.7 32 18C31.3 12.7 30.3 11.7 25 11C30.3 10.3 31.3 9.3 32 4Z" fill="#FFF3CF" />
      <circle cx="32" cy="11" r="1.6" fill="#FFFFFF" />
      {/* Páginas */}
      <path d="M32 33C25 28.5 16 28 7 30.5V50C16 47.5 25 48 32 52.5Z" fill={`url(#${id}-oro-lado)`} />
      <path d="M32 33C39 28.5 48 28 57 30.5V50C48 47.5 39 48 32 52.5Z" fill={`url(#${id}-oro)`} />
      {/* Líneas de texto */}
      <path d="M11 35.5C17 34 23 34.4 28.5 37M11 40C17 38.5 23 38.9 28.5 41.5M11 44.5C17 43 23 43.4 28.5 46M35.5 37C41 34.4 47 34 53 35.5M35.5 41.5C41 38.9 47 38.5 53 40M35.5 46C41 43.4 47 43 53 44.5" stroke="#8A6420" strokeWidth="0.7" fill="none" opacity="0.55" />
      {/* Lomo y tapa */}
      <path d="M32 33V52.5" stroke="#8A6420" strokeWidth="1" />
      <path d="M5 49.5C15 47 24 47.5 32 53C40 47.5 49 47 59 49.5V53C49 50.6 40 51.2 32 56C24 51.2 15 50.6 5 53Z" fill={`url(#${id}-oro)`} />
    </svg>
  );
}

/** Péndulo de cristal facetado colgando de una cadena. */
export function GoldPendulumIcon({ className }: IconProps) {
  const id = 'au-oro-pendulo';
  const links = [5, 9.5, 14, 18.5];
  return (
    <svg viewBox="0 0 64 64" className={className} style={{ filter: GLOW }} aria-hidden="true">
      <GoldDefs id={id} />
      {/* Cadena */}
      {links.map((y, i) => (
        <ellipse key={y} cx="32" cy={y} rx={i % 2 ? 1.4 : 2.2} ry="2.6" fill="none" stroke={`url(#${id}-oro)`} strokeWidth="1.2" />
      ))}
      <circle cx="32" cy="23.5" r="1.8" fill={`url(#${id}-oro)`} />
      {/* Casquillo */}
      <path d="M26 26H38L37 30H27Z" fill={`url(#${id}-oro)`} />
      <path d="M25 30H39V32H25Z" fill="#A87A2E" />
      {/* Cristal facetado: cara clara a la izquierda, oscura a la derecha */}
      <path d="M24 32H32V60L24.5 40Z" fill="#FFF0C4" />
      <path d="M32 32H40L39.5 40L32 60Z" fill={`url(#${id}-oro-lado)`} />
      <path d="M24 32L28 40L32 60L24.5 40Z" fill={`url(#${id}-oro)`} opacity="0.9" />
      <path d="M40 32L36 40L32 60L39.5 40Z" fill="#B8893A" />
      <path d="M28 32L32 40L36 32" fill="none" stroke="#FFF6D8" strokeWidth="0.7" />
      <path d="M24.5 40H39.5M32 40V60" stroke="#FFF6D8" strokeWidth="0.6" opacity="0.7" />
      {/* Destello */}
      <circle cx="27.5" cy="36" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}
