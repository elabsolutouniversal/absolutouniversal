import React from 'react'
import { Servicio } from '@/types/servicios/tarot-terapeutico'
import { CardLotus, Divider } from '@/components/sathya'

interface ServiceCardProps {
  servicio: Servicio;
  index: number;
}

// Tarjeta perlada con el mismo estilo que las tarjetas de servicios del home
const ServiceCard: React.FC<ServiceCardProps> = ({ servicio }) => {
  return (
    <article className="card-pearl group relative flex h-full flex-col items-center overflow-hidden px-4 pb-5 pt-3.5 text-center">
      <CardLotus side="left" />
      <CardLotus side="right" />
      <span
        className="icon-orb relative h-24 w-24 shrink-0 text-gold-light [&_svg]:h-11 [&_svg]:w-11 [&_svg]:text-gold-light [&_svg]:drop-shadow-[0_0_5px_rgba(243,214,138,0.85)]"
        aria-hidden="true"
      >
        {servicio.icon}
      </span>
      <h3 className="relative mt-2.5 font-body text-[1.7rem] font-semibold leading-[1.0] text-[#5A2A6B] lg:text-[1.85rem]">
        {servicio.titulo}
      </h3>
      <Divider tone="light" size="md" className="relative my-1.5" />
      <p className="relative max-w-[17.5rem] text-[0.95rem] font-medium leading-[1.38] text-[#6B4A70] lg:text-[1.02rem]">{servicio.descripcion}</p>
    </article>
  )
}

export default ServiceCard
