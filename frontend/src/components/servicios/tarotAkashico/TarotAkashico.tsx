'use client';

import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  serviciosDataTarotAkashico,
  audienciaDataTarotAkashico,
  tarotAkashicoMedia,
  tarotAkashicoPrecio,
} from '@/data/servicios/tarot-akashico/tarot-akashico';
import { MOSTRAR_SOLES } from '@/constants/precios';
import TarotHeader from '@/components/servicios/tarotPredictivo/TarotHeader';
import ServicesSection from '@/components/servicios/tarotPredictivo/ServicesSection';
import AudienceSection from '@/components/servicios/tarotPredictivo/AudienceSection';
import { Button, IconBadge, Reveal, SathyaCard, SathyaPhoto, Section } from '@/components/sathya';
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
  const handleBooking = () => {
    const whatsappNumber = '51962305362';
    const { priceUSD } = tarotAkashicoPrecio;
    const message = `🌟 ¡Hola! Estoy interesado/a en reservar una sesión de Tarot Akáshico.\n\n• Servicio: Sesión Completa\n• Inversión: $${priceUSD}\n\n¿Podríamos coordinar una fecha? ✨`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      <TarotHeader
        titleLines={['Tarot Akáshico', 'Lectura de Registros Akáshicos']}
        subtitle="Accede a la memoria universal: las cartas actúan como puertas simbólicas que facilitan el acceso a memorias profundas, aprendizajes kármicos y bloqueos transpersonales."
      />

      {/* Banner destacado a todo el ancho del contenido: se ve completo (16:9), solo con marco dorado */}
      <Section tone="cream" width="lg">
        <Reveal>
          <SathyaPhoto
            variant="banner"
            src={tarotAkashicoMedia.banner.src}
            alt={tarotAkashicoMedia.banner.alt}
            quality={80}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="mx-auto aspect-[1672/941] w-full max-w-5xl"
          />
        </Reveal>
      </Section>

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

      {/* Precio, junto a la foto vertical de la terapeuta (en móvil, la foto va arriba) */}
      <Section tone="cosmic" width="lg">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[583/811] w-full max-w-[22rem] lg:max-w-[28rem]">
              <SathyaPhoto
                src={tarotAkashicoMedia.foto.src}
                alt={tarotAkashicoMedia.foto.alt}
                focalPoint={tarotAkashicoMedia.foto.focalPoint}
                quality={80}
                sizes="(min-width: 1024px) 448px, (min-width: 768px) 45vw, 352px"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SathyaCard as="article" className="mx-auto max-w-md overflow-hidden shadow-[0_0_0_2px_#F3D68A,0_0_40px_-6px_rgba(243,214,138,0.55)]">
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
                    <span className="font-display text-5xl text-amethyst">${tarotAkashicoPrecio.priceUSD}</span>
                    <p className="mt-1 text-ink-soft">
                      {MOSTRAR_SOLES ? `dólares (S/. ${tarotAkashicoPrecio.pricePEN} soles)` : 'dólares'}
                    </p>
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

                <Button onClick={handleBooking} className="w-full" icon={<WhatsAppIcon className="h-5 w-5" />}>
                  Reservar Sesión por WhatsApp
                </Button>
              </div>
            </SathyaCard>
          </Reveal>
        </div>
      </Section>
    </div>
  );
};

export default TarotAkashico;
