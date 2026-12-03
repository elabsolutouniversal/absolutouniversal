import React from 'react'
import { PageHero } from '@/components/sathya'

interface TarotHeaderProps {
  titleLines?: string[];
  subtitle?: string;
}

const TarotHeader: React.FC<TarotHeaderProps> = ({
  titleLines = ['Tarot Predictivo', 'con Enfoque', 'Terapéutico'],
  subtitle = 'El Tarot no dicta tu destino, te muestra cómo estás creándolo, para que puedas transformarlo',
}) => {
  return <PageHero title={titleLines.join(' ')} subtitle={subtitle} />
}

export default TarotHeader
