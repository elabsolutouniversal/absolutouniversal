// components/about/AboutGallery.tsx
import React from 'react';
import Image from 'next/image';
import { Reveal, Section, SectionTitle } from '@/components/sathya';

interface AboutGalleryProps {
  workspace2?: string;
}

const AboutGallery: React.FC<AboutGalleryProps> = ({ workspace2 }) => {
  if (!workspace2) return null;

  return (
    <Section tone="cosmic">
      <SectionTitle
        tone="dark"
        title="Un Espacio Sagrado para Tu Transformación"
        subtitle="Cada sesión es un viaje único donde la ciencia y la espiritualidad se encuentran para guiarte hacia tu sanación integral"
        className="mb-12"
      />

      <Reveal>
        <div className="frame-gold relative aspect-[16/9] w-full">
          <Image
            src={workspace2}
            alt="Espacio de consulta terapéutica"
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            quality={95}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <p className="max-w-4xl font-accent text-lg italic leading-relaxed text-cream drop-shadow-lg md:text-2xl">
              Un ambiente cálido y acogedor donde cada elemento ha sido cuidadosamente seleccionado para facilitar tu proceso de sanación y crecimiento personal.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default AboutGallery;
