'use client'
import React, { useCallback, useState } from 'react'
import { ImageData } from '@/types/servicios/tarot-terapeutico'

// Componentes
import TarotHeader from '@/components/servicios/tarotPredictivo/TarotHeader'
import TarotGallery from '@/components/servicios/tarotPredictivo/TarotGallery'
import ImageModal from '@/components/servicios/tarotPredictivo/ImageModal'
import ServicesSection from '@/components/servicios/tarotPredictivo/ServicesSection'
import AudienceSection from '@/components/servicios/tarotPredictivo/AudienceSection'
import { serviciosDataTarotTerapeutico, audienciaDataTarotTerapeutico, tarotPredictivoImages } from '@/data/servicios/tarot-terapeutico/tarot-terapeutico';
import TherapyPricing from '@/components/therapy/TherapyPricing'

const TarotPredictivo: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null)
  const images: ImageData[] = tarotPredictivoImages

  const openModal = (image: ImageData): void => {
    setSelectedImage(image)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = useCallback((): void => {
    setSelectedImage(null)
    document.body.style.overflow = 'unset'
  }, [])

  return (
    <div className="min-h-screen">
      <TarotHeader stacked />
      <TarotGallery images={images} onImageClick={openModal} />
      <ServicesSection servicios={serviciosDataTarotTerapeutico} />
      <AudienceSection audiencia={audienciaDataTarotTerapeutico} />
      <TherapyPricing category="tarot" />

      <ImageModal selectedImage={selectedImage} onClose={closeModal} />
    </div>
  )
}

export default TarotPredictivo
