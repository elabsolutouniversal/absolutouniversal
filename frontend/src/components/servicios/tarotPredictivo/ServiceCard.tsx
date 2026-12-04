import React from 'react'
import { Servicio } from '@/types/servicios/tarot-terapeutico'
import { Lotus } from '@/components/sathya'

interface ServiceCardProps {
  servicio: Servicio;
  index: number;
}

// Tarjeta marfil con el mismo estilo que las tarjetas de servicios del home
const ServiceCard: React.FC<ServiceCardProps> = ({ servicio }) => {
  return (
    <article className="card-ivory group relative h-full overflow-hidden px-7 pb-10 pt-8 text-center transition-transform duration-300 hover:-translate-y-1 sm:px-8">
      <Lotus variant="soft" className="pointer-events-none absolute -bottom-1 -left-5 w-28 opacity-60" />
      <Lotus variant="soft" className="pointer-events-none absolute -bottom-1 -right-5 w-28 opacity-60" />
      <div
        className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[3.5px] border-gold bg-[radial-gradient(circle_at_35%_28%,#5B2A86_0%,#3B1650_70%)] text-gold-light shadow-[0_0_0_1px_rgba(243,214,138,0.7),0_0_20px_-2px_rgba(243,214,138,0.6),0_10px_20px_-10px_rgba(42,18,64,0.7)] transition-transform duration-300 group-hover:scale-105 [&_svg]:h-9 [&_svg]:w-9 [&_svg]:text-gold-light"
        aria-hidden="true"
      >
        {servicio.icon}
      </div>
      <h3 className="relative mb-4 font-accent text-[1.75rem] font-semibold leading-[1.1] text-[#3B1650]">{servicio.titulo}</h3>
      <p className="relative text-[1.1rem] font-medium leading-relaxed text-[#4A2A5E]">{servicio.descripcion}</p>
    </article>
  )
}

export default ServiceCard
