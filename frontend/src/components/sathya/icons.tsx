// Íconos de línea propios del sistema SATHYA (trazo = currentColor)
type IconProps = { className?: string };

const base = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const SUN_RAYS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  return [30 + 6 * Math.cos(a), 23 + 6 * Math.sin(a), 30 + 8.5 * Math.cos(a), 23 + 8.5 * Math.sin(a)].map((n) => n.toFixed(2));
});

export function TarotCardsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="7" y="12" width="20" height="30" rx="2.5" transform="rotate(-12 17 27)" />
      <rect x="20" y="8" width="20" height="30" rx="2.5" transform="rotate(8 30 23)" />
      <circle cx="30" cy="23" r="3.6" />
      {SUN_RAYS.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
    </svg>
  );
}

export function AkashicBookIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 36c6-3 13-3 19 1 6-4 13-4 19-1V20c-6-3-13-3-19 1-6-4-13-4-19-1z" />
      <path d="M24 21v16" />
      <path d="M9 24c4-1.5 8-1.5 11 0M9 29c4-1.5 8-1.5 11 0M28 24c3-1.5 7-1.5 11 0M28 29c3-1.5 7-1.5 11 0" strokeWidth="1.1" />
      <path d="M24 2c.6 4.4 1.6 5.4 6 6-4.4.6-5.4 1.6-6 6-.6-4.4-1.6-5.4-6-6 4.4-.6 5.4-1.6 6-6Z" fill="currentColor" />
      <path d="M15 9l2 2M33 9l-2 2M12 15h2.5M36 15h-2.5" strokeWidth="1.2" />
    </svg>
  );
}

export function PendulumIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M24 2v13" />
      <circle cx="24" cy="17" r="2" />
      <path d="M16.5 22h15l-2 6L24 45l-5.5-17z" />
      <path d="M18.5 28h11M24 22v23" strokeWidth="1.1" />
    </svg>
  );
}

export function LotusIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M24 9c4.5 5 5.5 12 0 23-5.5-11-4.5-18 0-23z" />
      <path d="M24 32c-2.5-8.5-8.5-13-15.5-13 0 7.5 6.5 13 15.5 13z" />
      <path d="M24 32c2.5-8.5 8.5-13 15.5-13 0 7.5-6.5 13-15.5 13z" />
      <path d="M7 37c8.5 3.2 25.5 3.2 34 0" />
    </svg>
  );
}

export function PersonHeartIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="24" cy="14" r="6.5" />
      <path d="M10.5 41c1-8.5 6.5-13.5 13.5-13.5S36.5 32.5 37.5 41" />
      <path d="M24 38.5l-3.6-3.4a2.3 2.3 0 0 1 3.6-2.8 2.3 2.3 0 0 1 3.6 2.8z" fill="currentColor" />
    </svg>
  );
}
