import { SathyaCard } from '@/components/sathya';
import { Target, Zap } from 'lucide-react'
import React from 'react'
import { AudienciaItem } from '@/types/servicios/tarot-terapeutico'
import { Button, IconBadge, Reveal, Section, SectionTitle } from '@/components/sathya'
import AudienceItemComponent from './AudienceItem'

interface AudienceSectionProps {
  audiencia: AudienciaItem[];
  title?: string;
  subtitle?: string;
}

const AudienceSection: React.FC<AudienceSectionProps> = ({
  audiencia,
  title = '¿Para quién es esta lectura?',
  subtitle = 'Ideal si te encuentras en alguna de estas situaciones',
}) => {
  return (
    <Section tone="cream" width="lg">
      <Reveal>
        <SathyaCard className="p-6 sm:p-10 md:p-12">
          <div className="mb-10 text-center">
            <IconBadge size="lg" className="mb-5">
              <Target />
            </IconBadge>
            <SectionTitle title={title} subtitle={subtitle} />
          </div>

          <ul className="mb-10 grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
            {audiencia.map((item, index) => (
              <li key={item.id}>
                <AudienceItemComponent item={item} index={index} />
              </li>
            ))}
          </ul>

          <div className="text-center">
            <Button
              href="https://wa.me/51962305362?text=Hola%20.%C2%BFQuisiera%20agendar%20una%20sesion%3F"
              external
              arrow
              size="lg"
              className="w-full max-w-sm whitespace-normal sm:w-auto sm:max-w-none"
            >
              <span className="inline-flex items-center gap-2">
                <Zap className="h-5 w-5 shrink-0" aria-hidden="true" />
                Quiero una Sesión Psico Tarot
              </span>
            </Button>
          </div>
        </SathyaCard>
      </Reveal>
    </Section>
  )
}

export default AudienceSection
