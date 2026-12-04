'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { galleryData } from '@/data/servicios/pendulo';
import { Reveal, SathyaPhoto, SectionTitle } from '@/components/sathya';
import Lightbox from './Lightbox';

interface Props {
  data?: typeof galleryData;
  /** Nivel del título de la galería (h2 en /fotos, donde cada categoría es una sección) */
  headingAs?: 'h2' | 'h3';
}

export default function SimpleGallery({ data = galleryData, headingAs = 'h3' }: Props) {
  const [currentImageIndex, setCurrentImageIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const isLightboxOpen = currentImageIndex !== null;

  // Bloquea el scroll de la página mientras el visor está abierto
  useEffect(() => {
    if (!isLightboxOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLightboxOpen]);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setCurrentImageIndex(null);
  };

  const goToPrev = () => {
    if (currentImageIndex === null) return;
    setDirection(-1);
    setCurrentImageIndex((prev) => ((prev as number) === 0 ? data.images.length - 1 : (prev as number) - 1));
  };

  const goToNext = () => {
    if (currentImageIndex === null) return;
    setDirection(1);
    setCurrentImageIndex((prev) => ((prev as number) === data.images.length - 1 ? 0 : (prev as number) + 1));
  };

  return (
    <div className="space-y-8">
      <SectionTitle as={headingAs} title={data.title} subtitle={data.subtitle} titleClassName="!text-2xl sm:!text-3xl" />

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.images.map((img, index) => (
          <li key={img.id}>
            <Reveal delay={index * 0.05} y={16}>
              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`Ampliar imagen: ${img.title}`}
                className="group block w-full rounded-[1.25rem] text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {/* Foto difuminada; en el visor se ve sin efectos */}
                <span className="relative block aspect-[4/3]">
                  <SathyaPhoto
                    src={img.url}
                    alt={img.alt}
                    focalPoint={img.focalPoint}
                    zoom={img.zoom}
                    lotus={img.lotus}
                    smallLotus
                    imageClassName="transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </span>
                <span className="block px-2">
                  <span className="block font-display text-base text-ink">{img.title}</span>
                  {img.description && <span className="line-clamp-2 block text-sm text-ink-soft">{img.description}</span>}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {currentImageIndex !== null && (
          <Lightbox
            images={data.images}
            currentIndex={currentImageIndex}
            onClose={closeLightbox}
            onNext={goToNext}
            onPrev={goToPrev}
            direction={direction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
