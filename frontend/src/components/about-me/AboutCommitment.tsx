// components/about/AboutCommitment.tsx
import React from 'react';
import { Check } from 'lucide-react';
import { Divider, Reveal, Section, SectionTitle, SathyaCard } from '@/components/sathya';

interface CommitmentData {
  title: string;
  points: string[];
  modalities: {
    title: string;
    options: string[];
  };
}

interface AboutCommitmentProps {
  commitment: CommitmentData;
}

const AboutCommitment: React.FC<AboutCommitmentProps> = ({ commitment }) => {
  return (
    <Section tone="ivory" width="md">
      <SectionTitle title={commitment.title} subtitle="Como profesional, me comprometo a:" className="mb-10" />

      <ul className="mb-12 grid gap-3">
        {commitment.points.map((point, index) => (
          <li key={index}>
            <Reveal delay={index * 0.05} y={12}>
              <SathyaCard lotus="sm" lotusPadding={false} className="flex items-center gap-4 px-5 py-4">
                <span
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0,#2A1240)] text-gold-light"
                  aria-hidden="true"
                >
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <p className="text-[1.08rem] text-ink-soft">{point}</p>
              </SathyaCard>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* Modalidades de Trabajo */}
      <Reveal>
        <div className="card-gold-dark p-7 sm:p-9">
          <h3 className="text-center font-display text-2xl text-gold-light">{commitment.modalities.title}</h3>
          <Divider className="mb-6 mt-3" />
          <ul className="grid gap-4 md:grid-cols-3">
            {commitment.modalities.options.map((option, index) => (
              <li
                key={index}
                className="rounded-xl border border-gold/60 bg-white/5 px-4 py-4 text-center font-semibold text-cream transition-colors hover:bg-gold/10"
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
};

export default AboutCommitment;
