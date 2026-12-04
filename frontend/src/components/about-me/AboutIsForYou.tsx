// components/about/AboutIsForYou.tsx
import React from 'react';
import { CheckList, Reveal, Section, SectionTitle, SathyaCard } from '@/components/sathya';

interface IsForYouData {
  title: string;
  points: string[];
}

interface AboutIsForYouProps {
  isThisForYou: IsForYouData;
}

const AboutIsForYou: React.FC<AboutIsForYouProps> = ({ isThisForYou }) => {
  return (
    <Section tone="cream" width="md">
      <SectionTitle
        title={isThisForYou.title}
        subtitle="Este trabajo puede ser especialmente beneficioso si:"
        className="mb-10"
      />
      <Reveal>
        <SathyaCard className="p-7 md:p-10">
          <CheckList items={isThisForYou.points} columns={2} className="gap-x-8 gap-y-4" />
        </SathyaCard>
      </Reveal>
    </Section>
  );
};

export default AboutIsForYou;
