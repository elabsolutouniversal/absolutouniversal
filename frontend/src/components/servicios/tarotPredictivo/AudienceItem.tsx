import React from 'react'
import { AudienciaItem } from '@/types/servicios/tarot-terapeutico'

interface AudienceItemProps {
  item: AudienciaItem;
  index: number;
}

const AudienceItemComponent: React.FC<AudienceItemProps> = ({ item }) => {
  return (
    <div className="group flex h-full items-start gap-4 rounded-2xl border border-gold/25 bg-ivory p-4 transition-colors duration-300 hover:border-gold/60 sm:p-5">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-light/80 bg-[radial-gradient(circle_at_35%_28%,#7A3FB0,#2A1240)] text-gold-light transition-transform duration-300 group-hover:scale-110 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:text-gold-light"
        aria-hidden="true"
      >
        {item.icon}
      </span>
      <p className="font-medium leading-relaxed text-ink-soft">{item.texto}</p>
    </div>
  )
}

export default AudienceItemComponent
