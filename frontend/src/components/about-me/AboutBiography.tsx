"use client";

import React, { useState } from 'react';
import clsx from 'clsx';
import { AboutData } from '@/data/aboutme/aboutData';
import { Disclosure, FramedImage, Reveal, Section } from '@/components/sathya';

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
  <div className={clsx('card-gold p-7 sm:p-9', className)}>
    <SectionNumber number={number} />
    <h3 className="mb-4 font-display text-2xl leading-snug text-ink sm:text-[1.7rem]">{title}</h3>
    <div className="space-y-4 text-[1.08rem] leading-relaxed text-ink-soft">{children}</div>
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
          <FramedImage src={images.terapiaHolistica} alt="Terapia Holística" className="h-64 lg:order-2 lg:h-80" />
          <TextCard number={1} title={biography.awakening.title} className="lg:order-1">
            {biography.awakening.content.map((p, idx) => (
              <p key={idx} className="sm:text-justify">{p}</p>
            ))}
          </TextCard>
        </Reveal>

        {/* Sección 2: La Formación Profesional */}
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <FramedImage src={images.workspace1} alt="Formación Profesional" className="h-64 lg:h-80" />
          <TextCard number={2} title={biography.professionalFormation.title}>
            {biography.professionalFormation.content.map((p, idx) => (
              <p key={idx} className="sm:text-justify">{p}</p>
            ))}
          </TextCard>
        </Reveal>

        {/* Sección 3: La Fusión */}
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <FramedImage src={images.workspace2 || images.tarot} alt="Fusión de disciplinas" className="h-64 lg:order-2 lg:h-80" />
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
          <FramedImage
            src={images.especializaciones}
            alt="Especializaciones profesionales"
            className="aspect-[3/4] max-h-[560px] w-full !bg-ivory"
            imageClassName="!object-contain object-center"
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
