// components/about/AboutApproach.tsx
import React from 'react';
import { CheckList, Divider, Reveal, Section } from '@/components/sathya';

interface ApproachData {
  title: string;
  subtitle: string;
  comparisons: {
    traditional: { title: string; description: string };
    spiritual: { title: string; description: string };
    coaching: { title: string; description: string };
  };
  dimensions: {
    scientific: { title: string; icon: string; points: string[] };
    transpersonal: { title: string; icon: string; points: string[] };
    integrative: { title: string; icon: string; points: string[] };
  };
}

interface AboutApproachProps {
  approach: ApproachData;
}

const AboutApproach: React.FC<AboutApproachProps> = ({ approach }) => {
  const dimensions = [approach.dimensions.scientific, approach.dimensions.transpersonal, approach.dimensions.integrative];

  return (
    <Section tone="cosmic">
      <header className="mb-12 text-center">
        <h2 className="font-display text-2xl uppercase leading-tight tracking-wide text-cream sm:text-3xl lg:text-4xl">
          {approach.title}
        </h2>
        <div className="mt-4 flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-4">
          <span className="font-accent text-2xl italic text-lavender-soft lg:text-3xl">Mi Método</span>
          <span className="text-gold-gradient font-display text-5xl lg:text-6xl">SATHYA</span>
        </div>
        <Divider className="mt-4" />
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {dimensions.map((dimension, i) => (
          <Reveal key={dimension.title} delay={i * 0.12} className="h-full">
            <article className="card-gold-dark h-full p-7 sm:p-8">
              <span
                className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold-light/80 bg-white/5 text-3xl shadow-[0_0_20px_-4px_rgba(243,214,138,0.4)]"
                aria-hidden="true"
              >
                {dimension.icon}
              </span>
              <h3 className="mb-5 font-display text-lg uppercase tracking-wide text-gold-light md:text-xl">{dimension.title}</h3>
              <CheckList items={dimension.points} tone="dark" />
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default AboutApproach;
