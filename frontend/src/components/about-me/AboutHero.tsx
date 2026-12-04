"use client";

import React, { useState } from 'react';
import { Disclosure, Divider, PageHero, SathyaPhoto, Section } from '@/components/sathya';
import { aboutImageFocus } from '@/data/aboutme/aboutData';

interface AboutHeroProps {
  name: string;
  title: string;
  license: string;
  specialties: { title: string; longDescription: string }[];
  tagline: string;
  profileImage?: string;
}

const AboutHero: React.FC<AboutHeroProps> = ({ name, title, license, specialties, tagline, profileImage }) => {
  const [expandedSpecialty, setExpandedSpecialty] = useState<string | null>(null);

  const toggleExpand = (title: string) => {
    setExpandedSpecialty(expandedSpecialty === title ? null : title);
  };

  return (
    <>
      <PageHero
        eyebrow="Sobre mí"
        title={name}
        subtitle={
          <>
            <p className="not-italic font-display text-lg tracking-wide text-gold-light sm:text-xl">{title}</p>
            <p className="mt-1 font-body text-base not-italic text-cream/80 sm:text-lg">{license}</p>
          </>
        }
        aside={
          profileImage ? (
            <SathyaPhoto
              variant="circle"
              src={profileImage}
              alt={name}
              {...aboutImageFocus.profile}
              priority
              sizes="(min-width: 1024px) 380px, 80vw"
            />
          ) : undefined
        }
      >
        <div className="mx-auto grid max-w-xl gap-3 text-left lg:mx-0">
          {specialties.map((specialty) => (
            <Disclosure
              key={specialty.title}
              tone="dark"
              title={specialty.title}
              open={expandedSpecialty === specialty.title}
              onToggle={() => toggleExpand(specialty.title)}
            >
              <p className="text-[0.98rem] sm:text-justify">{specialty.longDescription}</p>
            </Disclosure>
          ))}
        </div>
      </PageHero>

      {/* Texto introductorio */}
      <Section tone="cream" width="md" className="text-center">
        {tagline && (
          <>
            <p className="mx-auto max-w-4xl font-accent text-2xl italic leading-relaxed text-ink-soft sm:text-[1.7rem]">{tagline}</p>
            <Divider tone="light" className="my-8" />
          </>
        )}
        <p className="text-xl leading-relaxed text-ink sm:text-2xl">
          Uso en mis sesiones el pendulo hebreo, el tarot , y el tarot akashico como herramientas terapeuticas y espirituales
        </p>
        <Divider tone="light" className="my-8" />
        <p className="font-accent text-2xl italic leading-relaxed text-amethyst sm:text-3xl">
          Nada sucede por casualidad, si has llegado hasta aquí ,es porque estás listo para empezar a vivir de una forma más plena y coherente
        </p>
      </Section>
    </>
  );
};

export default AboutHero;
