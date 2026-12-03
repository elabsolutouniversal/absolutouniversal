'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence } from 'framer-motion';

import { galleryData } from '@/data/servicios/pendulo';
import { Reveal, SectionTitle } from '@/components/sathya';
import Lightbox from './Lightbox';

interface Props {
  data?: typeof galleryData;
}

export default function SimpleGallery({ data = galleryData }: Props) {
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
      <SectionTitle as="h3" title={data.title} subtitle={data.subtitle} titleClassName="!text-2xl sm:!text-3xl" />

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.images.map((img, index) => (
          <li key={img.id}>
            <Reveal delay={index * 0.05} y={16}>
              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`Ampliar imagen: ${img.title}`}
                className="frame-gold group relative block aspect-[4/3] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading={index > 2 ? 'lazy' : 'eager'}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block font-display text-base text-gold-light">{img.title}</span>
                  {img.description && <span className="line-clamp-2 block text-sm text-cream/90">{img.description}</span>}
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
