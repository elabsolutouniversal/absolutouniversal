// components/tarot/TarotGallery.tsx
import React from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import { Eye } from 'lucide-react';
import { ImageData } from '@/types/servicios/tarot-terapeutico';
import { Reveal, Section } from '@/components/sathya';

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
                className={clsx(
                  'frame-gold group relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
                  image.objectFit === 'contain' ? 'h-96 !bg-ivory' : 'h-80'
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className={clsx(
                    image.objectFit === 'contain' ? 'object-contain' : 'object-cover',
                    'object-center transition-transform duration-700 group-hover:scale-105'
                  )}
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4">
                  <span className="block font-display text-xl text-gold-light drop-shadow-lg">{image.title}</span>
                  <span className="block text-sm text-cream/90 drop-shadow-lg">{image.subtitle}</span>
                </span>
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
