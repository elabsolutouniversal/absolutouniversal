import React from 'react'
import { Servicio } from '@/types/servicios/tarot-terapeutico'
import { Divider, Lotus } from '@/components/sathya'

interface ServiceCardProps {
  servicio: Servicio;
  index: number;
}

// Tarjeta perlada con el mismo estilo que las tarjetas de servicios del home
const ServiceCard: React.FC<ServiceCardProps> = ({ servicio }) => {
  return (
    <article className="card-pearl group relative flex h-full flex-col items-center overflow-hidden px-4 pb-5 pt-3.5 text-center">
      <Lotus variant="rose" className="pointer-events-none absolute -bottom-5 -left-10 w-36 opacity-75" />
      <Lotus variant="rose" className="pointer-events-none absolute -bottom-5 -right-10 w-36 opacity-75" />
      <span
        className="icon-orb relative h-[76px] w-[76px] shrink-0 text-gold-light [&_svg]:h-9 [&_svg]:w-9 [&_svg]:text-gold-light [&_svg]:drop-shadow-[0_0_4px_rgba(243,214,138,0.75)]"
        aria-hidden="true"
      >
        {servicio.icon}
      </span>
      <h3 className="relative mt-2 font-body text-[1.7rem] font-semibold leading-[1.0] text-[#3A1640] lg:text-[1.85rem]">
        {servicio.titulo}
      </h3>
      <Divider tone="light" size="md" className="relative my-1.5" />
      <p className="relative max-w-[17.5rem] text-[0.95rem] font-medium leading-[1.38] lg:text-[1.02rem] text-[#4A3346]">{servicio.descripcion}</p>
    </article>
  )
}

export default ServiceCard
