// components/about/AboutGallery.tsx
import React from 'react';
import { Reveal, SathyaPhoto, Section, SectionTitle } from '@/components/sathya';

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
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
          <SathyaPhoto
            src={workspace2}
            alt="Espacio de consulta terapéutica"
            position="50% 45%"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-center md:p-10">
            <p className="mx-auto max-w-4xl font-accent text-lg italic leading-relaxed text-cream drop-shadow-lg md:text-2xl">
              Un ambiente cálido y acogedor donde cada elemento ha sido cuidadosamente seleccionado para facilitar tu proceso de sanación y crecimiento personal.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default AboutGallery;
