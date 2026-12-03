import React from 'react'
import { Servicio } from '@/types/servicios/tarot-terapeutico'

interface ServiceCardProps {
  servicio: Servicio;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ servicio }) => {
  return (
    <article className="card-gold group h-full p-7 text-center transition-transform duration-300 hover:-translate-y-1 sm:p-8">
      <div
        className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold-light/80 bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)] text-gold-light shadow-[0_0_0_3px_rgba(201,150,63,0.22)] transition-transform duration-300 group-hover:scale-110 [&_svg]:h-7 [&_svg]:w-7 [&_svg]:text-gold-light"
        aria-hidden="true"
      >
        {servicio.icon}
      </div>
      <h3 className="mb-4 font-display text-xl text-ink">{servicio.titulo}</h3>
      <p className="leading-relaxed text-ink-soft">{servicio.descripcion}</p>
    </article>
  )
}

export default ServiceCard
