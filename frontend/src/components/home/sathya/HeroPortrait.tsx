import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import { FlowerOfLife, FlowerSparkles, Lotus } from '@/components/sathya';
import { heroContent } from '@/data/home/homeSathya';

// Se comprueba al generar la página: si existe el PNG recortado en public/, se usa ese
const hasCutout = fs.existsSync(path.join(process.cwd(), 'public', heroContent.cutoutImage));

// Máscara para la foto provisional (con fondo): bordes difuminados para que no se vea el cuarto
const FADE_MASK = 'radial-gradient(ellipse 46% 52% at 50% 46%, #000 48%, transparent 100%)';
// Para el PNG recortado basta con fundir la base contra el fondo
const CUTOUT_MASK = 'linear-gradient(to bottom, #000 82%, transparent 100%)';

/**
 * Retrato del hero: la persona fundida con el fondo, con un resplandor lila detrás,
 * la flor de la vida dorada detrás de la cabeza y un loto abajo a la izquierda.
 */
export default function HeroPortrait() {
  const mask = hasCutout ? CUTOUT_MASK : FADE_MASK;

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[24rem] sm:max-w-[30rem] lg:mx-0 lg:h-[42rem] lg:w-full lg:max-w-none lg:aspect-auto lg:self-end">
      {/* Resplandor lila intenso pero suave detrás de la persona */}
      <div
        className="absolute left-1/2 top-[40%] h-[80%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(201,179,230,0.55)_0%,rgba(123,75,183,0.45)_32%,rgba(91,42,134,0.18)_55%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Flor de la vida detrás de la cabeza, con halo de luz en el centro */}
      <div className="absolute left-1/2 top-[3%] aspect-square w-[80%] max-w-[30rem] -translate-x-1/2" aria-hidden="true">
        <div className="animate-sathya-glow absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(255,248,225,0.9)_0%,rgba(243,214,138,0.55)_30%,rgba(201,150,63,0.15)_60%,transparent_75%)] blur-xl" />
        <FlowerOfLife className="animate-sathya-spin absolute inset-0 h-full w-full drop-shadow-[0_0_8px_rgba(243,214,138,0.85)]" />
        <FlowerSparkles className="absolute -inset-[8%] h-[116%] w-[116%]" />
      </div>

      {/* Persona */}
      <div
        className="absolute inset-0"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      >
        <Image
          src={hasCutout ? heroContent.cutoutImage : heroContent.image}
          alt={heroContent.imageAlt}
          fill
          preload
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) 640px, (min-width: 640px) 480px, 92vw"
          className={hasCutout ? 'object-contain object-bottom' : 'origin-[50%_48%] scale-[1.3] object-cover object-[52%_44%]'}
        />
        {/* Solo con la foto provisional: velo ciruela→negro en los bordes para fundir el cuarto con el fondo */}
        {!hasCutout && (
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_48%_54%_at_50%_48%,transparent_30%,rgba(91,42,134,0.45)_58%,rgba(7,4,11,0.92)_82%)]"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Loto abajo a la izquierda de la persona (sin taparle la cara ni las manos) */}
      <Lotus className="animate-sathya-float absolute -left-[6%] bottom-[0%] w-[44%] drop-shadow-[0_0_26px_rgba(201,179,230,0.75)] lg:-left-[10%]" />
    </div>
  );
}
