// components/tarot/TarotGallery.tsx
import React from 'react';
import { Eye } from 'lucide-react';
import { ImageData } from '@/types/servicios/tarot-terapeutico';
import { Reveal, SathyaPhoto, Section } from '@/components/sathya';

interface TarotGalleryProps {
  images: ImageData[];
  onImageClick: (image: ImageData) => void;
}

const TarotGallery: React.FC<TarotGalleryProps> = ({ images, onImageClick }) => {
  // Mostrar solo las primeras 2 imágenes
  const displayedImages = images.slice(0, 2);

  return (
    <Section tone="cream" width="lg">
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {displayedImages.map((image, idx) => (
          <li key={idx}>
            <Reveal delay={idx * 0.12}>
              <button
                type="button"
                onClick={() => onImageClick(image)}
                aria-label={`Ampliar imagen: ${image.title || image.alt}`}
                className="group relative block w-full rounded-[1.25rem] text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {/* Foto difuminada; en el visor se ve sin efectos */}
                <span className="relative block h-96">
                  <SathyaPhoto
                    src={image.src}
                    alt={image.alt}
                    focalPoint={image.focalPoint}
                    zoom={image.zoom}
                    lotus={image.lotus}
                    imageClassName="transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </span>
                {(image.title || image.subtitle) && (
                  <span className="mt-2 block">
                    <span className="block font-display text-xl text-ink">{image.title}</span>
                    <span className="block text-sm text-ink-soft">{image.subtitle}</span>
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full border border-gold-light bg-plum-900/80 p-2 text-gold-light opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default TarotGallery;
