import React from 'react'
import { PageHero } from '@/components/sathya'

interface TarotHeaderProps {
  titleLines?: string[];
  subtitle?: string;
  /** Cada línea del título en su propio renglón (salto forzado, igual en escritorio y móvil) */
  stacked?: boolean;
}

const TarotHeader: React.FC<TarotHeaderProps> = ({
  titleLines = ['Tarot Arquetipal -', 'Predictivo Terapéutico'],
  subtitle = 'El Tarot no dicta tu destino, te muestra cómo estás creándolo, para que puedas transformarlo',
  stacked = false,
}) => {
  const title = stacked ? (
    // En móvil el tamaño sigue al ancho de pantalla para que cada línea quepa sin partirse
    <span className="block text-[clamp(1.35rem,7vw,2.4rem)] sm:text-[2.75rem] md:text-5xl lg:text-6xl">
      {titleLines.map((line) => (
        <span key={line} className="block whitespace-nowrap">
          {line}
        </span>
      ))}
    </span>
  ) : (
    titleLines.join(' ')
  )

  return <PageHero title={title} subtitle={subtitle} />
}

export default TarotHeader
