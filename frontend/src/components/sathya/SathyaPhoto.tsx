import Image from 'next/image';
import clsx from 'clsx';
import { FlowerOfLife, FlowerSparkles, Lotus, Star4 } from './ornaments';

/**
 * Foto con la temática SATHYA, igual en todo el sitio:
 * - forma reconocible (rectángulo redondeado, círculo o arco) con un difuminado SUTIL solo en una franja
 *   fina del borde (ver .photo-fade en sathya.css), sin halos que se desborden,
 * - overlay lila muy suave (12 %) que solo armoniza colores,
 * - punto focal (cara) en la zona 100 % visible, con zoom opcional para centrarla,
 * - adornos en SVG/CSS (resplandor, flor de la vida, destellos, loto) POR FUERA de la foto,
 * - loto lila con brillo y destellos en la base de cada foto (PhotoLotus).
 *
 * Variantes:
 * - `hero`: retrato grande del home (flor de la vida detrás de la cabeza, loto abajo a un lado).
 * - `circle`: perfil circular con flor de la vida alrededor y loto abajo.
 * - `arch`: arco con marco dorado separado, destellos y loto en la base.
 * - `soft`: rectángulo redondeado con borde difuminado, marco dorado por fuera y loto (galerías, tarjetas,
 *   productos). Rellena a su contenedor.
 * - `banner`: imagen con texto o logo, completa y sin efectos; solo el marco dorado.
 * Todas las variantes menos `hero` llevan marco dorado (.photo-frame) separado unos píxeles de la foto.
 *
 * En los visores/lightbox se usa <Image> directo, sin este componente (sin loto ni efectos).
 */
export type LotusPlacement = 'center' | 'left' | 'right' | 'none';

type SathyaPhotoProps = {
  src: string;
  alt: string;
  variant?: 'hero' | 'circle' | 'arch' | 'soft' | 'banner';
  className?: string;
  imageClassName?: string;
  /** Punto focal (donde está la cara), "x% y%" de la foto original. Va a object-position. */
  focalPoint?: string;
  /** Zoom (≥ 1) con origen en el punto focal: además acerca la cara al centro sin dejar bordes vacíos */
  zoom?: number;
  /** Dónde va el loto: centrado en la base o en una esquina inferior si la persona está abajo */
  lotus?: LotusPlacement;
  /** Loto más pequeño (galerías y fotos pequeñas) */
  smallLotus?: boolean;
  /** Ancho de la franja difuminada del borde (p. ej. "4px" en miniaturas). Por defecto 12 px / 20 px. */
  fade?: string;
  /** Radio de las esquinas en `soft` (por defecto 18 px) */
  radius?: string;
  /** Separación entre la foto y el marco dorado (por defecto 7 px; "2px" en miniaturas, que usan marco compacto) */
  frameGap?: string;
  /** Calidad de next/image (75 por defecto; los valores permitidos están en next.config.ts) */
  quality?: number;
  /** Overlay lila (por defecto sí); `false` en fotos que ya tienen tonos morados */
  tint?: boolean;
  sizes?: string;
  /** Solo para la foto principal visible al cargar (hero): carga prioritaria. El resto va en lazy. */
  priority?: boolean;
  /** `hero` con PNG recortado (sin fondo): solo se funde la base, sin máscara radial */
  cutout?: boolean;
  /** Contenido encima de la foto (p. ej. ícono de "ampliar"), fuera de la máscara */
  children?: React.ReactNode;
};

const DEFAULT_SIZES = {
  hero: '(min-width: 1024px) 640px, (min-width: 640px) 480px, 92vw',
  circle: '(min-width: 1024px) 300px, 60vw',
  arch: '(min-width: 640px) 288px, 240px',
  soft: '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  banner: '(min-width: 1024px) 1024px, 100vw',
};

const DEFAULT_FOCAL = '50% 40%';

/**
 * Con object-position = punto focal, la cara cae en esa misma proporción del recuadro.
 * El zoom (origen en la cara) da margen para desplazarla hacia el centro; el desplazamiento
 * se limita para que la foto siga cubriendo todo el recuadro.
 */
function focalTransform(focalPoint: string, zoom: number) {
  const [fx, fy] = focalPoint.split(/\s+/).map((v) => parseFloat(v));
  if (zoom <= 1 || Number.isNaN(fx) || Number.isNaN(fy)) return undefined;
  const shift = (f: number) => Math.max(-(zoom - 1) * (100 - f), Math.min(50 - f, f * (zoom - 1)));
  return {
    transformOrigin: `${fx}% ${fy}%`,
    transform: `translate(${shift(fx).toFixed(2)}%, ${shift(fy).toFixed(2)}%) scale(${zoom})`,
  };
}

function PhotoImage({
  src,
  alt,
  focalPoint,
  zoom,
  sizes,
  priority,
  quality,
  className,
}: {
  src: string;
  alt: string;
  focalPoint: string;
  zoom: number;
  sizes: string;
  priority?: boolean;
  quality?: number;
  className?: string;
}) {
  return (
    // El encuadre (zoom/desplazamiento) va en un contenedor: así la imagen conserva su propio hover
    <span className="absolute inset-0 block" style={focalTransform(focalPoint, zoom)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        {...(priority ? { preload: true, loading: 'eager' as const, fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
        className={clsx('object-cover', className)}
        style={{ objectPosition: focalPoint }}
      />
    </span>
  );
}

/** Capa enmascarada: foto + overlay lila. `isolate` hace que el soft-light se mezcle solo con la foto. */
function MaskedPhoto({
  mask,
  className,
  style,
  tint = true,
  children,
}: {
  mask: string;
  className?: string;
  style?: React.CSSProperties;
  tint?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={clsx('isolate overflow-hidden', mask, className)} style={style}>
      {children}
      {tint && <span className="photo-tint" aria-hidden="true" />}
    </div>
  );
}

/* Destellos lila alrededor del loto: [left %, bottom %, tamaño (em), estrella, retardo s] */
const LOTUS_SPARKS: [number, number, number, boolean, number][] = [
  [4, 46, 0.55, true, 0],
  [90, 58, 0.45, true, 1.3],
  [24, 92, 0.22, false, 0.7],
  [74, 98, 0.26, false, 2.1],
  [100, 22, 0.2, false, 1.6],
];

/** Loto lila con brillo, resplandor y destellos: el mismo en todas las fotos. */
export function PhotoLotus({ className }: { className?: string }) {
  return (
    <span className={clsx('pointer-events-none absolute block', className)} aria-hidden="true">
      <span className="lotus-glow absolute -inset-x-[10%] -top-[30%] bottom-0" />
      <Lotus className="animate-sathya-float relative block w-full drop-shadow-[0_0_14px_rgba(201,179,230,0.8)]" />
      {LOTUS_SPARKS.map(([x, y, s, star, delay]) => (
        <span
          key={`${x}-${y}`}
          className="lotus-spark absolute"
          style={{ left: `${x}%`, bottom: `${y}%`, width: `${s}em`, height: `${s}em`, animationDelay: `${delay}s` }}
        >
          {star ? (
            <Star4 className="h-full w-full" />
          ) : (
            <span className="block h-full w-full rounded-full bg-[#D9BDEB]" />
          )}
        </span>
      ))}
    </span>
  );
}

/** Posición y tamaño del loto en las variantes rectangulares (proporcional al ancho de la foto) */
function lotusClasses(placement: LotusPlacement, small?: boolean) {
  return clsx(
    'bottom-[1%] text-[clamp(14px,4cqw,26px)]',
    small ? 'w-[17%]' : 'w-[22%]',
    placement === 'center' && 'left-1/2 -translate-x-1/2',
    placement === 'left' && 'left-[5%]',
    placement === 'right' && 'right-[5%]'
  );
}

export function SathyaPhoto({
  src,
  alt,
  variant = 'soft',
  className,
  imageClassName,
  focalPoint = DEFAULT_FOCAL,
  zoom = 1,
  lotus = 'center',
  smallLotus,
  fade,
  radius = '18px',
  frameGap = '7px',
  quality,
  tint = true,
  sizes,
  priority,
  cutout,
  children,
}: SathyaPhotoProps) {
  const imgProps = { src, alt, focalPoint, zoom, sizes: sizes ?? DEFAULT_SIZES[variant], priority, quality, className: imageClassName };
  const fadeStyle = fade ? ({ '--photo-fade': fade } as React.CSSProperties) : undefined;

  if (variant === 'soft') {
    return (
      <div className={clsx('absolute inset-0 [container-type:inline-size]', className)} style={fadeStyle}>
        {/* Marco dorado por fuera de la foto, separado frameGap, con el mismo radio de esquinas */}
        <span
          className={clsx('photo-frame inset-0', parseFloat(frameGap) <= 3 && 'photo-frame-compact')}
          style={{ borderRadius: `calc(${radius} + ${frameGap})` }}
          aria-hidden="true"
        />
        <MaskedPhoto mask="photo-fade" className="absolute" style={{ inset: frameGap, borderRadius: radius }} tint={tint}>
          <PhotoImage {...imgProps} />
        </MaskedPhoto>
        {lotus !== 'none' && <PhotoLotus className={lotusClasses(lotus, smallLotus)} />}
        {children}
      </div>
    );
  }

  if (variant === 'banner') {
    // Imagen con texto o logo (banner): se ve COMPLETA (object-contain), sin difuminado, sin overlay y sin loto.
    // Solo lleva el marco dorado con glow. El contenedor debe tener la proporción de la imagen (className).
    return (
      <div className={clsx('relative', className)}>
        <span className="photo-frame inset-0" style={{ borderRadius: `calc(${radius} + ${frameGap})` }} aria-hidden="true" />
        <div className="absolute overflow-hidden" style={{ inset: frameGap, borderRadius: radius }}>
          <PhotoImage {...imgProps} className={clsx('!object-contain', imageClassName)} />
        </div>
        {children}
      </div>
    );
  }

  if (variant === 'circle') {
    return (
      <div
        className={clsx('relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem] [container-type:inline-size]', className)}
        style={fadeStyle}
      >
        {/* Resplandor lila y halo dorado detrás */}
        <div
          className="absolute -inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(201,179,230,0.38)_0%,rgba(123,75,183,0.3)_38%,transparent_70%)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="animate-sathya-glow absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(243,214,138,0.4)_0%,rgba(201,150,63,0.14)_42%,transparent_70%)] blur-2xl"
          aria-hidden="true"
        />
        {/* Flor de la vida y destellos, por fuera de la foto */}
        <FlowerOfLife className="animate-sathya-spin absolute inset-0 h-full w-full opacity-75 drop-shadow-[0_0_6px_rgba(243,214,138,0.7)]" />
        <FlowerSparkles className="absolute -inset-[6%] h-[112%] w-[112%]" />
        {/* Aro dorado (marco), separado 8 px del borde difuminado de la foto */}
        <span className="photo-frame inset-[14%] rounded-full" aria-hidden="true" />
        <MaskedPhoto mask="photo-fade-circle" className="absolute inset-[calc(14%+8px)] rounded-full">
          <PhotoImage {...imgProps} />
        </MaskedPhoto>
        {/* Loto abajo, sobre el borde difuminado (no tapa la cara) — el modelo de todas las fotos */}
        <PhotoLotus className="-bottom-[4%] left-1/2 w-[38%] -translate-x-1/2 text-[clamp(14px,6cqw,28px)]" />
        {children}
      </div>
    );
  }

  if (variant === 'arch') {
    return (
      <div className={clsx('relative mx-auto w-60 sm:w-72 [container-type:inline-size]', className)} style={fadeStyle}>
        {/* Marco en arco: dorado, POR FUERA de la foto y separado 8 px */}
        <span className="photo-frame -inset-2 rounded-t-full rounded-b-[2rem]" aria-hidden="true" />
        <MaskedPhoto mask="photo-fade-arch" className="relative aspect-[3/4] rounded-t-full rounded-b-3xl">
          <PhotoImage {...imgProps} />
        </MaskedPhoto>
        <Star4 className="animate-sathya-twinkle absolute -right-6 top-8 h-5 w-5 text-gold drop-shadow-[0_0_6px_rgba(243,214,138,0.9)]" />
        <Star4 className="animate-sathya-twinkle absolute -left-5 top-1/3 h-3 w-3 text-gold-light [animation-delay:1.2s]" />
        <Star4 className="animate-sathya-twinkle absolute -left-4 bottom-12 h-3.5 w-3.5 text-gold [animation-delay:0.6s]" />
        {/* Loto en la base del arco */}
        <PhotoLotus className="-bottom-6 left-1/2 w-[30%] -translate-x-1/2 text-[clamp(14px,6cqw,24px)]" />
        {children}
      </div>
    );
  }

  // hero: variante propia, EXCLUIDA del difuminado sutil y del marco dorado. Su "marco" es el círculo
  // de la flor de la vida; la máscara radial oculta el cuarto en los bordes sin borrar la cara ni las manos.
  return (
    <div className={clsx('relative', className)}>
      {/* Resplandor lila intenso pero suave detrás de la persona */}
      <div
        className="absolute left-1/2 top-[40%] h-[80%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,179,230,0.55)_0%,rgba(123,75,183,0.45)_32%,rgba(91,42,134,0.18)_55%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />
      {/* Flor de la vida detrás de la cabeza, con halo de luz y destellos */}
      <div className="absolute left-1/2 top-[3%] aspect-square w-[80%] max-w-[30rem] -translate-x-1/2" aria-hidden="true">
        <div className="animate-sathya-glow absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(255,248,225,0.9)_0%,rgba(243,214,138,0.55)_30%,rgba(201,150,63,0.15)_60%,transparent_75%)] blur-xl" />
        <FlowerOfLife className="animate-sathya-spin absolute inset-0 h-full w-full drop-shadow-[0_0_8px_rgba(243,214,138,0.85)]" />
        <FlowerSparkles className="absolute -inset-[8%] h-[116%] w-[116%]" />
      </div>
      {/* Persona */}
      <MaskedPhoto mask={cutout ? 'photo-fade-base' : 'photo-fade-hero'} className="absolute inset-0">
        <PhotoImage {...imgProps} className={clsx(cutout && '!object-contain', imageClassName)} />
        {/* Foto con fondo: velo ciruela→negro en los bordes para fundir el cuarto con el fondo */}
        {!cutout && (
          <span
            className="absolute inset-0 bg-[radial-gradient(ellipse_48%_54%_at_50%_48%,transparent_30%,rgba(91,42,134,0.45)_58%,rgba(7,4,11,0.92)_82%)]"
            aria-hidden="true"
          />
        )}
      </MaskedPhoto>
      {/* Loto abajo a la izquierda de la persona (sin taparle la cara ni las manos) */}
      <PhotoLotus className="-left-[6%] bottom-0 w-[44%] text-[28px] lg:-left-[10%]" />
      {children}
    </div>
  );
}
