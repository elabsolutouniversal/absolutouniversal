import React from 'react'
import clsx from 'clsx'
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
  // Las tarjetas con `oculto` no se muestran (sus datos se conservan)
  const visibles = servicios.filter((servicio) => !servicio.oculto)
  // Con 4 tarjetas: grilla 2×2 centrada; con más, 3 columnas en escritorio
  const dosColumnas = visibles.length === 4

  return (
    <Section tone="ivory">
      <SectionTitle title={title} subtitle={subtitle} className="mb-12" />
      <div
        className={clsx(
          'grid grid-cols-1 gap-8 md:grid-cols-2',
          // auto-rows-fr: las 4 tarjetas con la misma altura, también en móvil (una columna)
          dosColumnas ? 'mx-auto max-w-4xl auto-rows-fr' : 'lg:grid-cols-3'
        )}
      >
        {visibles.map((servicio, index) => (
          <Reveal key={servicio.id} delay={index * 0.08} className="h-full">
            <ServiceCard servicio={servicio} index={index} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export default ServicesSection
