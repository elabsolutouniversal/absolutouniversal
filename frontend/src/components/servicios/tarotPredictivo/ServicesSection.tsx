import React from 'react'
import { Servicio } from '@/types/servicios/tarot-terapeutico'
import { Reveal, Section, SectionTitle } from '@/components/sathya'
import ServiceCard from './ServiceCard'

interface ServicesSectionProps {
  servicios: Servicio[];
  title?: string;
  subtitle?: string;
}

const ServicesSection: React.FC<ServicesSectionProps> = ({
  servicios,
  title = '¿Qué incluye tu sesión?',
  subtitle = 'Cada consulta combina técnicas de tarot con enfoque terapéutico',
}) => {
  return (
    <Section tone="ivory">
      <SectionTitle title={title} subtitle={subtitle} className="mb-12" />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {servicios.map((servicio, index) => (
          <Reveal key={servicio.id} delay={index * 0.08} className="h-full">
            <ServiceCard servicio={servicio} index={index} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default ServicesSection
