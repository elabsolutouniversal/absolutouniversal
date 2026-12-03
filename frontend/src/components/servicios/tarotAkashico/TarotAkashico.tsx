'use client';

import React, { useCallback, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { ImageData } from '@/types/servicios/tarot-terapeutico';
import {
  serviciosDataTarotAkashico,
  audienciaDataTarotAkashico,
  tarotAkashicoImages,
} from '@/data/servicios/tarot-akashico/tarot-akashico';
import TarotHeader from '@/components/servicios/tarotPredictivo/TarotHeader';
import TarotGallery from '@/components/servicios/tarotPredictivo/TarotGallery';
import ImageModal from '@/components/servicios/tarotPredictivo/ImageModal';
import ServicesSection from '@/components/servicios/tarotPredictivo/ServicesSection';
import AudienceSection from '@/components/servicios/tarotPredictivo/AudienceSection';
import { IconBadge, Reveal, Section } from '@/components/sathya';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const INCLUYE = [
  'Conexión y apertura de Registros Akáshicos',
  'Identificación de Patrones Destructivos Generacionales',
  'Análisis de vidas pasadas relevantes',
  'Guía sobre tu propósito de alma y misión de vida',
  'Lectura  Metodo de 7 las 7 Puertas',
  'Espacio para preguntas',
  'Palabra clave',
  'Mensaje de cierra',
  'Atencion privada y confidencial',
];

const TarotAkashico: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);

  const handleBooking = () => {
    const whatsappNumber = '51962305362';
    const priceUSD = 95;
    const message = `🌟 ¡Hola! Estoy interesado/a en reservar una sesión de Tarot Akáshico.\n\n• Servicio: Sesión Completa\n• Inversión: $${priceUSD}\n\n¿Podríamos coordinar una fecha? ✨`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openModal = (image: ImageData): void => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = useCallback((): void => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
  }, []);

  return (
    <div className="min-h-screen">
      <TarotHeader
        titleLines={['Tarot Akáshico', 'Lectura de Registros Akáshicos']}
        subtitle="Accede a la memoria universal: las cartas actúan como puertas simbólicas que facilitan el acceso a memorias profundas, aprendizajes kármicos y bloqueos transpersonales."
      />

      <TarotGallery images={tarotAkashicoImages} onImageClick={openModal} />

      <ServicesSection
        servicios={serviciosDataTarotAkashico}
        title="¿Qué puedes esperar de una sesión?"
        subtitle="Exploración profunda de tus registros akáshicos con enfoque terapéutico y espiritual"
      />

      <AudienceSection
        audiencia={audienciaDataTarotAkashico}
        title="¿Es para ti si...?"
        subtitle="Esta lectura puede ser especialmente transformadora si te identificas con lo siguiente"
      />

      {/* Precio */}
      <Section tone="cosmic" width="sm">
        <Reveal>
          <article className="card-gold mx-auto max-w-md overflow-hidden shadow-[0_0_0_2px_#F3D68A,0_0_40px_-6px_rgba(243,214,138,0.55)]">
            <div className="p-7 sm:p-8">
              <div className="text-center">
                <IconBadge size="md" className="mb-4">
                  <Sparkles />
                </IconBadge>
                <h3 className="font-display text-2xl leading-snug text-ink">
                  Lectura de Registros Akáshicos y  Tarot Akáshico
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gold-deep">1 hora y 45 minutos</p>
                <div className="my-6">
                  <span className="font-display text-5xl text-amethyst">$180</span>
                  <p className="mt-1 text-ink-soft">S/.600  soles</p>
                </div>
              </div>

              <div className="mb-7">
                <h4 className="mb-3 text-center font-display text-sm tracking-[0.2em] text-gold-deep">INCLUYE:</h4>
                <ul className="space-y-2">
                  {INCLUYE.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-amethyst" strokeWidth={2.5} aria-hidden="true" />
                      <span className="text-ink-soft">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button type="button" onClick={handleBooking} className="btn-sathya w-full">
                <WhatsAppIcon className="h-5 w-5" />
                Reservar Sesión por WhatsApp
              </button>
            </div>
          </article>
        </Reveal>
      </Section>

      <ImageModal selectedImage={selectedImage} onClose={closeModal} />
    </div>
  );
};

export default TarotAkashico;
