import fs from 'node:fs';
import path from 'node:path';
import { SathyaPhoto } from '@/components/sathya';
import { heroContent } from '@/data/home/homeSathya';

// Se comprueba al generar la página: si existe el PNG recortado en public/, se usa ese
const hasCutout = fs.existsSync(path.join(process.cwd(), 'public', heroContent.cutoutImage));

/**
 * Retrato del hero: la persona fundida con el fondo, con un resplandor lila detrás,
 * la flor de la vida dorada detrás de la cabeza y un loto abajo a la izquierda (SathyaPhoto `hero`).
 */
export default function HeroPortrait() {
  return (
    <SathyaPhoto
      variant="hero"
      src={hasCutout ? heroContent.cutoutImage : heroContent.image}
      alt={heroContent.imageAlt}
      cutout={hasCutout}
      priority
      focalPoint={hasCutout ? '50% 100%' : '52% 44%'}
      imageClassName={hasCutout ? undefined : 'origin-[50%_48%] scale-[1.3]'}
      className="mx-auto aspect-[4/5] w-full max-w-[24rem] sm:max-w-[30rem] lg:mx-0 lg:aspect-auto lg:h-[42rem] lg:w-full lg:max-w-none lg:self-end"
    />
  );
}
