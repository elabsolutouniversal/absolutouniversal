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

/**
 * Péndulo hebreo REAL: cilindro de madera (proporción ≈ 1:1.4) colgando de un cordón, con la tapa en elipse,
 * una etiqueta marfil alrededor del centro con trazos que sugieren letras hebreas (sin texto legible),
 * la liga fina encima y la base dentada (almenada) con 3 muescas. Un solo componente para todo el sitio.
 */
export function GoldHebrewPendulumIcon({ className }: IconProps) {
  const id = 'au-oro-pendulo-hebreo';
  return (
    <svg viewBox="12 0 40 52" className={className} style={{ filter: GLOW }} aria-hidden="true">
      <GoldDefs id={id} />
      <defs>
        {/* Sombreado de cilindro: luz a la izquierda, sombra a la derecha */}
        <linearGradient id={`${id}-cilindro`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C9963F" />
          <stop offset="0.22" stopColor="#FCEBB8" />
          <stop offset="0.5" stopColor="#F3D68A" />
          <stop offset="1" stopColor="#A87A2E" />
        </linearGradient>
        <linearGradient id={`${id}-etiqueta`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#EFDDB0" />
          <stop offset="0.3" stopColor="#FFF8E6" />
          <stop offset="1" stopColor="#E2C88E" />
        </linearGradient>
      </defs>
      {/* Cordón: sale del centro de la tapa y sube recto (color sólido: un degradado no se pinta en una línea de ancho cero) */}
      <path d="M32 1.5V15" stroke="#E9C878" strokeWidth="1.4" strokeLinecap="round" />
      {/* Cuerpo cilíndrico (22 × 31) con la base dentada: 4 dientes y 3 muescas rectangulares */}
      <path
        d="M21 16H43V50H40V46H37V50H34.2V46H29.8V50H27V46H24V50H21Z"
        fill={`url(#${id}-cilindro)`}
      />
      {/* Brillo vertical del cilindro */}
      <rect x="24" y="17.5" width="1.8" height="27" rx="0.9" fill="#FFFFFF" opacity="0.4" />
      {/* Liga fina encima de la etiqueta */}
      <path d="M21 23.4C28 25 36 25 43 23.4" fill="none" stroke="#8A6420" strokeWidth="0.9" />
      {/* Etiqueta alrededor del centro (bordes curvos para dar volumen) */}
      <path d="M21 26C28 27.6 36 27.6 43 26V35.2C36 36.8 28 36.8 21 35.2Z" fill={`url(#${id}-etiqueta)`} stroke="#B8893A" strokeWidth="0.5" />
      {/* Trazos que sugieren letras hebreas */}
      <path
        d="M24.8 29.4V32.2Q24.8 33.5 26.3 33.5H27.3Q28.8 33.5 28.8 32.2V29.4M26.8 29.6V32.6M31 28.6V30.1H33.4V33.5M35.4 29.5L38.6 33.5M38.6 29.5Q38.6 31.2 37.4 31.6M35.4 33.5Q35.4 31.9 36.4 31.4"
        fill="none"
        stroke="#6E4A14"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tapa superior en elipse: volumen 3D */}
      <ellipse cx="32" cy="16" rx="11" ry="3.2" fill={`url(#${id}-oro)`} />
      <ellipse cx="32" cy="16" rx="11" ry="3.2" fill="none" stroke="#A87A2E" strokeWidth="0.6" />
      <ellipse cx="29.5" cy="15.3" rx="5" ry="1.1" fill="#FFF6D8" opacity="0.7" />
      <circle cx="32" cy="16" r="1.1" fill="#8A6420" />
    </svg>
  );
}

// Pétalo con base en (32, 46): alto h, ancho w (mismo trazo que el loto del sistema, a escala de ícono)
const iconPetal = (h: number, w: number) =>
  `M32 46C${32 - w} ${46 - h * 0.45} ${32 - w * 0.6} ${46 - h * 0.85} 32 ${46 - h}` +
  `C${32 + w * 0.6} ${46 - h * 0.85} ${32 + w} ${46 - h * 0.45} 32 46Z`;

const ICON_PETALS: [number, number, number][] = [
  [-80, 18, 5.5],
  [80, 18, 5.5],
  [-50, 23, 6.5],
  [50, 23, 6.5],
  [-24, 28, 7],
  [24, 28, 7],
  [0, 31, 7.5],
];

/** Loto lila luminoso con luz dorada en el centro (ETAPA 2 – Preparar). */
export function GoldLotusIcon({ className }: IconProps) {
  const id = 'au-oro-loto';
  return (
    <svg viewBox="10 10 44 42" className={className} style={{ filter: GLOW }} aria-hidden="true">
      <GoldDefs id={id} />
      <defs>
        <linearGradient id={`${id}-lila`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0DCF6" />
          <stop offset="0.5" stopColor="#C99BE0" />
          <stop offset="1" stopColor="#8A5AAE" />
        </linearGradient>
        <radialGradient id={`${id}-luz`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FCEBB8" />
          <stop offset="1" stopColor="#F3D68A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Luz dorada que sale del centro */}
      <circle cx="32" cy="30" r="17" fill={`url(#${id}-luz)`} />
      {ICON_PETALS.map(([a, h, w]) => (
        <path
          key={a}
          d={iconPetal(h, w)}
          transform={`rotate(${a} 32 46)`}
          fill={`url(#${id}-lila)`}
          stroke={`url(#${id}-oro)`}
          strokeWidth="0.8"
        />
      ))}
      {/* Destello central y base dorada */}
      <path d="M32 18C32.6 23 33.6 24 38 24.6C33.6 25.2 32.6 26.2 32 31C31.4 26.2 30.4 25.2 26 24.6C30.4 24 31.4 23 32 18Z" fill="#FFF6D8" />
      <path d="M17 47.5C22 45.5 27 45 32 46.5C37 45 42 45.5 47 47.5C42 50 37 50.4 32 49.2C27 50.4 22 50 17 47.5Z" fill={`url(#${id}-oro)`} />
    </svg>
  );
}

/** Loto dorado con brillo, para adornar los extremos de la cinta del obsequio. */
export function GoldLotusOrnament({ className }: IconProps) {
  const id = 'au-oro-loto-adorno';
  return (
    <svg viewBox="0 8 64 46" className={className} style={{ filter: GLOW }} aria-hidden="true">
      <GoldDefs id={id} />
      {ICON_PETALS.map(([a, h, w]) => (
        <path key={a} d={iconPetal(h, w)} transform={`rotate(${a} 32 46)`} fill={`url(#${id}-oro)`} stroke="#FFF3CF" strokeWidth="0.6" />
      ))}
      <path d="M14 47.5C21 45 27 45 32 46.6C37 45 43 45 50 47.5" fill="none" stroke={`url(#${id}-oro-lado)`} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
