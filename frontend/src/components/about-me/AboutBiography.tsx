"use client";

import React, { useState } from 'react';
import clsx from 'clsx';
import { AboutData, aboutImageFocus } from '@/data/aboutme/aboutData';
import { Disclosure, Reveal, SathyaPhoto, Section, SathyaCard } from '@/components/sathya';

interface AboutBiographyProps {
  biography: AboutData['biography'];
  images: {
    terapiaHolistica: string;
    workspace1: string;
    tarot: string;
    workspace2?: string;
    especializaciones: string;
  };
}

const SectionNumber: React.FC<{ number: string | number }> = ({ number }) => (
  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0,#2A1240)] font-display text-lg text-gold-light shadow-[0_0_0_3px_rgba(201,150,63,0.2)]">
    {number}
  </span>
);

const TextCard: React.FC<{ number: number; title: string; children: React.ReactNode; className?: string }> = ({
  number,
  title,
  children,
  className,
}) => (
  <SathyaCard className={clsx('p-7 sm:p-9', className)}>
    <SectionNumber number={number} />
    <h3 className="mb-4 font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">{title}</h3>
    <div className="space-y-4 text-[1.08rem] leading-relaxed text-ink-soft">{children}</div>
  </SathyaCard>
);

/** Foto de la biografía: difuminada (SathyaPhoto `soft`), sin marco duro */
const BioPhoto: React.FC<{
  src: string;
  alt: string;
  focus: (typeof aboutImageFocus)[keyof typeof aboutImageFocus];
  className?: string;
}> = ({ src, alt, focus, className }) => (
  <div className={clsx('relative h-72 lg:h-96', className)}>
    <SathyaPhoto src={src} alt={alt} {...focus} sizes="(min-width: 1024px) 50vw, 100vw" />
  </div>
);

const AboutBiography: React.FC<AboutBiographyProps> = ({ biography, images }) => {
  const [expandedStudy, setExpandedStudy] = useState<string | null>(null);

  const toggleExpand = (title: string) => {
    setExpandedStudy(expandedStudy === title ? null : title);
  };

  return (
    <Section tone="ivory" className="space-y-0">
      <div className="space-y-16">
        {/* Sección 1: El Despertar de un Don */}
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <BioPhoto src={images.terapiaHolistica} alt="Terapia Holística" focus={aboutImageFocus.terapiaHolistica} className="lg:order-2" />
          <TextCard number={1} title={biography.awakening.title} className="lg:order-1">
            {biography.awakening.content.map((p, idx) => (
              <p key={idx} className="sm:text-justify">{p}</p>
            ))}
          </TextCard>
        </Reveal>

        {/* Sección 2: La Formación Profesional */}
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <BioPhoto src={images.workspace1} alt="Formación Profesional" focus={aboutImageFocus.workspace1} />
          <TextCard number={2} title={biography.professionalFormation.title}>
            {biography.professionalFormation.content.map((p, idx) => (
              <p key={idx} className="sm:text-justify">{p}</p>
            ))}
          </TextCard>
        </Reveal>

        {/* Sección 3: La Fusión */}
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <BioPhoto
            src={images.workspace2 || images.tarot}
            alt="Fusión de disciplinas"
            focus={images.workspace2 ? aboutImageFocus.workspace2 : aboutImageFocus.tarot}
            className="lg:order-2"
          />
          <TextCard number={3} title={biography.fusion.title} className="lg:order-1">
            {biography.fusion.content.map((p, idx) => (
              <p key={idx} className="sm:text-justify">
                {typeof p === 'string'
                  ? p.split(/\*\*(.*?)\*\*/).map((part, i) =>
                      i % 2 === 1 ? (
                        <span key={i} className="text-gold-deep font-display text-2xl uppercase">
                          {part}
                        </span>
                      ) : (
                        part
                      )
                    )
                  : p}
              </p>
            ))}
          </TextCard>
        </Reveal>

        {/* Sección 4: La Integración de Enfoques */}
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* La persona está en la mitad inferior de la foto: zoom para subirla y loto a un lado */}
          <BioPhoto
            src={images.especializaciones}
            alt="Especializaciones profesionales"
            focus={aboutImageFocus.especializaciones}
            className="!h-auto aspect-[4/5] w-full max-w-[34rem] justify-self-center"
          />
          <TextCard number={4} title={biography.integration.title}>
            {biography.integration.content.map((p, idx) => (
              <p key={idx} className="sm:text-justify">{p}</p>
            ))}
            <div className="grid gap-3 pt-2">
              {biography.integration.studies.map((study) => (
                <Disclosure
                  key={study.title}
                  icon={<span className="text-3xl" aria-hidden="true">{study.icon}</span>}
                  title={study.title}
                  subtitle={study.description}
                  open={expandedStudy === study.title}
                  onToggle={() => toggleExpand(study.title)}
                >
                  <p className="text-[0.98rem]">{study.longDescription}</p>
                </Disclosure>
              ))}
            </div>
          </TextCard>
        </Reveal>
      </div>
    </Section>
  );
};

export default AboutBiography;
