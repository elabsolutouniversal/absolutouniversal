// components/about/AboutResults.tsx
import React from 'react';
import { CheckList, IconBadge, Reveal, Section, SectionTitle, SathyaCard } from '@/components/sathya';

interface ResultsData {
  title: string;
  levels: {
    mental: { title: string; benefits: string[] };
    physical: { title: string; benefits: string[] };
    spiritual: { title: string; benefits: string[] };
  };
}

interface AboutResultsProps {
  results: ResultsData;
}

const AboutResults: React.FC<AboutResultsProps> = ({ results }) => {
  const levelIcons = {
    mental: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    physical: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    spiritual: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  };

  return (
    <Section tone="cream">
      <SectionTitle title={results.title} className="mb-12" />
      <div className="grid gap-8 md:grid-cols-3">
        {Object.entries(results.levels).map(([key, level], index) => (
          <Reveal key={key} delay={index * 0.12} className="h-full">
            <SathyaCard as="article" className="h-full p-7 sm:p-8">
              <IconBadge size="md" className="mb-5">
                {levelIcons[key as keyof typeof levelIcons]}
              </IconBadge>
              <h3 className="mb-5 font-display text-xl text-ink">{level.title}</h3>
              <CheckList items={level.benefits} />
            </SathyaCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default AboutResults;
