'use client';

import { useId } from 'react';
import clsx from 'clsx';

type SvgProps = { className?: string };

/** Estrella de 4 puntas (separadores y destellos). */
export function Star4({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z" />
    </svg>
  );
}

// Flor de la vida: 19 círculos en red hexagonal dentro de un doble círculo exterior
const R = 20;
const FLOWER_POINTS: [number, number][] = [[0, 0]];
for (let k = 0; k < 6; k++) {
  const a = (k * Math.PI) / 3;
  const b = a + Math.PI / 6;
  FLOWER_POINTS.push([R * Math.cos(a), R * Math.sin(a)]);
  FLOWER_POINTS.push([2 * R * Math.cos(a), 2 * R * Math.sin(a)]);
  FLOWER_POINTS.push([Math.sqrt(3) * R * Math.cos(b), Math.sqrt(3) * R * Math.sin(b)]);
}

/** Flor de la vida dorada en trazo fino. */
export function FlowerOfLife({ className }: SvgProps) {
  const id = useId();
  return (
    <svg viewBox="-66 -66 132 132" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="-60" x2="0" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FCEBB8" />
          <stop offset="0.5" stopColor="#F3D68A" />
          <stop offset="1" stopColor="#C9963F" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id}-g)`} strokeWidth="0.45">
        {FLOWER_POINTS.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(3)} cy={y.toFixed(3)} r={R} />
        ))}
        <circle r={3 * R} strokeWidth="0.7" />
        <circle r={3 * R + 3} strokeWidth="0.35" />
      </g>
    </svg>
  );
}

// Pétalo con la base en (100, 105)
const petal = (h: number, w: number) =>
  `M100 105C${100 - w} ${105 - h * 0.45} ${100 - w * 0.6} ${105 - h * 0.85} 100 ${105 - h}` +
  `C${100 + w * 0.6} ${105 - h * 0.85} ${100 + w} ${105 - h * 0.45} 100 105Z`;

const LOTUS_PETALS: { angle: number; h: number; w: number; layer: number }[] = [
  { angle: -82, h: 58, w: 16, layer: 0 },
  { angle: 82, h: 58, w: 16, layer: 0 },
  { angle: -54, h: 72, w: 20, layer: 1 },
  { angle: 54, h: 72, w: 20, layer: 1 },
  { angle: -27, h: 86, w: 22, layer: 2 },
  { angle: 27, h: 86, w: 22, layer: 2 },
  { angle: 0, h: 96, w: 24, layer: 3 },
];

/**
 * Flor de loto.
 * - `filled`: pétalos lavanda con degradado y filo dorado (hero, banda de cierre).
 * - `line`: solo contorno, para esquinas de tarjetas y fondos crema (usa currentColor).
 * - `rose`: lila-rosado con contorno definido, para las esquinas de las tarjetas claras (CardLotus).
 * - `section`: grande y translúcido con contorno dorado y líneas internas (SectionLotus).
 */
export function Lotus({ className, variant = 'filled' }: SvgProps & { variant?: 'filled' | 'line' | 'soft' | 'rose' | 'section' }) {
  const id = useId();
  if (variant === 'section') {
    // Pétalos lila-rosado translúcidos con contorno dorado fino y líneas internas de pétalo
    return (
      <svg viewBox="0 0 200 112" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-p`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EBD3F0" />
            <stop offset="1" stopColor="#C39AD6" />
          </linearGradient>
          <linearGradient id={`${id}-oro`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F3D68A" />
            <stop offset="0.5" stopColor="#C9963F" />
            <stop offset="1" stopColor="#F3D68A" />
          </linearGradient>
        </defs>
        {LOTUS_PETALS.map((p, i) => (
          <g key={i} transform={`rotate(${p.angle} 100 105)`}>
            <path
              d={petal(p.h, p.w)}
              fill={`url(#${id}-p)`}
              fillOpacity={p.layer < 2 ? 0.45 : 0.58}
              stroke={`url(#${id}-oro)`}
              strokeWidth="0.9"
            />
            {/* Líneas internas del pétalo */}
            <path
              d={`M100 103L100 ${105 - p.h * 0.82}M100 103C${100 - p.w * 0.35} ${105 - p.h * 0.35} ${100 - p.w * 0.3} ${105 - p.h * 0.6} ${100 - p.w * 0.12} ${105 - p.h * 0.78}M100 103C${100 + p.w * 0.35} ${105 - p.h * 0.35} ${100 + p.w * 0.3} ${105 - p.h * 0.6} ${100 + p.w * 0.12} ${105 - p.h * 0.78}`}
              fill="none"
              stroke={`url(#${id}-oro)`}
              strokeOpacity={0.55}
              strokeWidth="0.45"
            />
          </g>
        ))}
      </svg>
    );
  }
  if (variant === 'rose') {
    // Lila-rosado (#E3C6EC → #B88DD0) con volumen y contorno de pétalos definido (#9C6DB8)
    return (
      <svg viewBox="0 0 200 112" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-atras`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#DDBCE8" />
            <stop offset="1" stopColor="#AD80C8" />
          </linearGradient>
          <linearGradient id={`${id}-frente`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E3C6EC" />
            <stop offset="1" stopColor="#B88DD0" />
          </linearGradient>
        </defs>
        {LOTUS_PETALS.map((p, i) => (
          <g key={i} transform={`rotate(${p.angle} 100 105)`}>
            <path
              d={petal(p.h, p.w)}
              fill={`url(#${id}-${p.layer < 2 ? 'atras' : 'frente'})`}
              stroke="#9C6DB8"
              strokeWidth="1.1"
            />
            {/* Nervio de luz para dar volumen */}
            <path d={`M100 104C${100 - p.w * 0.12} ${105 - p.h * 0.45} ${100 - p.w * 0.08} ${105 - p.h * 0.75} 100 ${105 - p.h * 0.9}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth="1.2" />
          </g>
        ))}
      </svg>
    );
  }
  if (variant === 'soft') {
    // Relleno lavanda translúcido con filo un poco más intenso (la opacidad final se ajusta con className)
    return (
      <svg viewBox="0 0 200 112" className={className} aria-hidden="true">
        {LOTUS_PETALS.map((p, i) => (
          <path
            key={i}
            d={petal(p.h, p.w)}
            transform={`rotate(${p.angle} 100 105)`}
            fill="#C9B3E6"
            fillOpacity={p.layer < 2 ? 0.45 : 0.6}
            stroke="#B79BDB"
            strokeOpacity={0.8}
            strokeWidth="0.8"
          />
        ))}
      </svg>
    );
  }
  if (variant === 'line') {
    return (
      <svg viewBox="0 0 200 112" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        {LOTUS_PETALS.map((p, i) => (
          <path key={i} d={petal(p.h, p.w)} transform={`rotate(${p.angle} 100 105)`} />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 112" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-front`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF6FF" />
          <stop offset="0.45" stopColor="#D9C6F0" />
          <stop offset="1" stopColor="#8E63C2" />
        </linearGradient>
        <linearGradient id={`${id}-back`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9DDF7" />
          <stop offset="1" stopColor="#6E3FA3" />
        </linearGradient>
      </defs>
      {LOTUS_PETALS.map((p, i) => (
        <path
          key={i}
          d={petal(p.h, p.w)}
          transform={`rotate(${p.angle} 100 105)`}
          fill={`url(#${id}-${p.layer < 2 ? 'back' : 'front'})`}
          stroke="#F3D68A"
          strokeOpacity={0.55}
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}

/** Voluta dorada para los extremos de la cinta. Apunta hacia la izquierda; usar `-scale-x-100` para el lado derecho. */
export function Flourish({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 64 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
      <path d="M62 20C48 20 40 8 26 9 14 10 10 22 18 26c6 3 11-3 7-7-3-2-6 0-5 2" />
      <path d="M62 20C50 24 42 34 30 33" />
      <path d="M40 15c-3-6-9-8-14-6 4 1 8 4 14 6Z" fill="currentColor" fillOpacity="0.35" />
      <path d="M44 27c-2 6-8 9-13 8 4-2 8-5 13-8Z" fill="currentColor" fillOpacity="0.35" />
    </svg>
  );
}

/** Una voluta de humo para la esquina inferior izquierda (se refleja para la derecha). */
function SmokeSide({ className }: SvgProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 640 320" preserveAspectRatio="none" className={className}>
      <defs>
        <radialGradient id={`${id}-nube`} cx="0.1" cy="0.95" r="0.75">
          <stop offset="0" stopColor="#7B4BB7" stopOpacity="0.45" />
          <stop offset="0.55" stopColor="#5B2A86" stopOpacity="0.18" />
          <stop offset="1" stopColor="#5B2A86" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-cinta`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9B6FD0" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="#7B4BB7" stopOpacity="0.2" />
          <stop offset="1" stopColor="#7B4BB7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-filo`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C9B3E6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#C9B3E6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-oro`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F3D68A" stopOpacity="0.4" />
          <stop offset="1" stopColor="#F3D68A" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-difuso`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-suave`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {/* Nube difusa en la esquina */}
      <ellipse cx="70" cy="300" rx="300" ry="150" fill={`url(#${id}-nube)`} filter={`url(#${id}-difuso)`} />
      {/* Cintas de humo */}
      <g filter={`url(#${id}-suave)`} fill={`url(#${id}-cinta)`}>
        <path d="M0 320C60 250 140 300 220 250C300 200 360 240 450 190C520 150 580 170 640 120L640 150C580 195 520 180 455 220C370 270 300 230 225 280C150 320 70 300 0 320Z" />
        <path d="M0 320C20 260 0 200 40 150C80 100 70 60 110 20L125 30C95 70 105 115 65 165C30 210 50 260 25 320Z" />
        <path d="M0 320C120 300 220 320 330 290C420 265 500 285 600 250L600 262C500 300 420 282 330 305C220 330 110 318 0 320Z" />
      </g>
      {/* Filos de luz: lila y un hilo dorado */}
      <path d="M0 310C70 270 150 290 225 262C305 222 370 250 452 205C520 168 585 180 640 135" fill="none" stroke={`url(#${id}-filo)`} strokeWidth="1.2" />
      <path d="M0 318C110 305 210 318 330 297C420 276 500 292 600 256" fill="none" stroke={`url(#${id}-oro)`} strokeWidth="1" />
    </svg>
  );
}

/** Volutas de humo morado en los bordes inferiores izquierdo y derecho de las secciones oscuras. */
export function SmokeWisps({ className }: SvgProps) {
  return (
    <div className={clsx('pointer-events-none absolute inset-x-0 bottom-0 h-48 sm:h-64', className)} aria-hidden="true">
      <SmokeSide className="absolute bottom-0 left-0 h-full w-[75%] sm:w-[48%]" />
      <SmokeSide className="absolute bottom-0 right-0 h-full w-[75%] -scale-x-100 sm:w-[48%]" />
    </div>
  );
}

/** Trazos de luz dorada finos y curvos que cruzan la parte inferior, a los lados (hero). */
export function GoldLightTrails({ className }: SvgProps) {
  const id = useId();
  // Curvas que nacen abajo hacia el centro y suben por el borde (como velos de seda)
  const izquierda = [
    'M430 200C300 188 170 160 90 110C50 85 20 50 -10 10',
    'M360 200C250 192 150 170 80 135C40 115 15 90 -10 60',
    'M260 200C180 194 100 178 40 150C20 140 5 128 -10 115',
  ];
  return (
    <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className={clsx('pointer-events-none', className)} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F3D68A" stopOpacity="0.15" />
          <stop offset="0.25" stopColor="#FCEBB8" stopOpacity="0.9" />
          <stop offset="0.65" stopColor="#C9963F" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C9963F" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-5%" y="-50%" width="110%" height="200%">
          <feGaussianBlur stdDeviation="2.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="none" stroke={`url(#${id}-l)`} filter={`url(#${id}-glow)`} strokeLinecap="round">
        {izquierda.map((d, i) => (
          <path key={`i${i}`} d={d} strokeWidth={i === 0 ? 1.6 : 1} />
        ))}
        {/* Lado derecho: los mismos trazos reflejados */}
        <g transform="translate(1440 0) scale(-1 1)">
          {izquierda.map((d, i) => (
            <path key={`d${i}`} d={d} strokeWidth={i === 0 ? 1.6 : 1} />
          ))}
        </g>
      </g>
    </svg>
  );
}

// Destellos alrededor de la flor de la vida (posiciones fijas, sin aleatoriedad en el render)
const SPARKLES: [number, number, number][] = [
  [-52, -30, 1.4], [-40, -50, 0.9], [-18, -58, 1.2], [10, -60, 0.8], [34, -50, 1.5], [52, -32, 1],
  [60, -6, 1.3], [56, 22, 0.9], [44, 44, 1.2], [20, 58, 0.8], [-8, 60, 1.1], [-34, 50, 1.4],
  [-54, 28, 0.9], [-62, 2, 1.2], [-28, -22, 0.7], [26, -24, 0.8], [30, 20, 0.7], [-24, 26, 0.9],
  [70, -40, 1], [-70, -44, 0.9], [74, 30, 1.1], [-72, 36, 0.8], [0, -72, 1], [4, 74, 0.9],
];

/** Partículas y pequeñas estrellas doradas alrededor de la flor de la vida. */
export function FlowerSparkles({ className }: SvgProps) {
  return (
    <svg viewBox="-80 -80 160 160" className={clsx('pointer-events-none', className)} aria-hidden="true">
      <g fill="#FCEBB8">
        {SPARKLES.map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            className={i % 3 === 0 ? 'animate-sathya-twinkle' : undefined}
            style={i % 3 === 0 ? { animationDelay: `${(i % 5) * 0.4}s` } : undefined}
          />
        ))}
      </g>
      {[[-46, -42, 5], [48, 36, 4], [58, -46, 3.5], [-56, 44, 3.5]].map(([x, y, s], i) => (
        <path
          key={`e${i}`}
          d={`M${x} ${y - s}C${x + s * 0.12} ${y - s * 0.12} ${x + s * 0.12} ${y - s * 0.12} ${x + s} ${y}C${x + s * 0.12} ${y + s * 0.12} ${x + s * 0.12} ${y + s * 0.12} ${x} ${y + s}C${x - s * 0.12} ${y + s * 0.12} ${x - s * 0.12} ${y + s * 0.12} ${x - s} ${y}C${x - s * 0.12} ${y - s * 0.12} ${x - s * 0.12} ${y - s * 0.12} ${x} ${y - s}Z`}
          fill="#F3D68A"
          className="animate-sathya-twinkle"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
    </svg>
  );
}

/** Capa de partículas doradas (CSS puro, ver .gold-particles). */
export function GoldParticles({ className }: SvgProps) {
  return <div className={clsx('gold-particles', className)} aria-hidden="true" />;
}
