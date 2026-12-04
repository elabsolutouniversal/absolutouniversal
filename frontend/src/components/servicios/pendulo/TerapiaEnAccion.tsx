'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { terapiaEnAccion } from '@/data/servicios/pendulo';
import { Reveal, SathyaCard, SathyaPhoto, Section, SectionTitle } from '@/components/sathya';
import Lightbox from './Lightbox';

/** "La Terapia en Acción": 3 fotos de sesión en tarjetas, con visor al hacer clic (Péndulo Hebreo). */
export default function TerapiaEnAccion() {
  const { title, subtitle, images } = terapiaEnAccion;
  const [current, setCurrent] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  // Bloquea el scroll de la página mientras el visor está abierto
  useEffect(() => {
    if (current === null) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [current]);

  const go = (step: 1 | -1) => {
    setDirection(step);
    setCurrent((prev) => (prev === null ? prev : (prev + step + images.length) % images.length));
  };

  return (
    <Section tone="cream" width="lg">
      <SectionTitle title={title} subtitle={subtitle} className="mb-12" />

      <ul className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.id}>
            <Reveal delay={i * 0.1} className="h-full">
              <SathyaCard as="article" className="flex h-full flex-col">
                {/* Las 3 fotos con la misma proporción 4:5; sin overlay lila (ya tienen tonos morados) */}
                <button
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`Ampliar imagen: ${img.title}`}
                  className="group relative mx-3 mt-3 block aspect-[4/5] rounded-[1.25rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <SathyaPhoto
                    src={img.url}
                    alt={img.alt}
                    focalPoint={img.focalPoint}
                    lotus={img.lotus}
                    smallLotus
                    tint={false}
                    imageClassName="transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 340px, (min-width: 768px) 30vw, 100vw"
                  />
                </button>
                <div className="px-6 pt-5 text-center">
                  <h3 className="font-display text-xl leading-snug text-ink">{img.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{img.description}</p>
                </div>
              </SathyaCard>
            </Reveal>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current !== null && (
          <Lightbox
            images={images}
            currentIndex={current}
            onClose={() => setCurrent(null)}
            onNext={() => go(1)}
            onPrev={() => go(-1)}
            direction={direction}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
