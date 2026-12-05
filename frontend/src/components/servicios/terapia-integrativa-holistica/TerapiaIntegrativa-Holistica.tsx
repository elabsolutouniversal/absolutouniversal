'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import HeroSection from '@/components/servicios/terapia-integrativa-holistica/HeroSection';
import BloqueTexto from '@/components/servicios/terapia-integrativa-holistica/BloqueTexto';
import CardBeneficio from '@/components/servicios/terapia-integrativa-holistica/Beneficios/CardBeneficio';
import Lightbox from '@/components/servicios/terapia-integrativa-holistica/Galeria/Lightbox';
import FAQSection from '@/components/FAQ';
import { Reveal, Section, SectionTitle } from '@/components/sathya';

import {
  tarjetas,
  beneficios,
  faqs
} from '@/data/servicios/terapia-holistica-integrativa/terapia-integrativa-holistica';
import SanacionEnergetica from './5PasosSanacionEnergetica/PasosSanacionEnergetica';
import TratamientoPersonalizado from './TratamientoPersonalizado';
import TherapyPricing from '@/components/therapy/TherapyPricing';
import PenduloResumen from '@/components/servicios/pendulo/PenduloResumen';
import CierreReserva from './CierreReserva';

const sathyaWord = <span className="text-gold-deep font-display">SATHYA</span>;

export default function TerapiaIntegrativaHolistica() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  }, [close]);

  useEffect(() => {
    if (openIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, onKey]);

  return (
    <div className="min-h-screen">
      <HeroSection />

      <BloqueTexto
        id="que-consiste"
        titulo={<>¿En qué consiste el método {sathyaWord}?</>}
        texto={
          <p className="sm:text-justify">
            El método {sathyaWord}{' '}
            integra y combina  técnicas de{' '}
            <span className="font-semibold text-ink">Psicología Científica</span>{' '}
            <span className="font-semibold text-ink">Terapia de Radiestecia con Péndulo Hebreo</span> y{' '}
            <span className="font-semibold text-ink"> lectura de tarot terapéutico y akáshico</span>.
            Este tratamiento está diseñado para abrir tu camino hacia el máximo bienestar,
            abordando tanto tus necesidades emocionales, físicas y energéticas, iniciando
            un profundo proceso de autoconocimiento y armonía para vivir en verdad y coherencia.
          </p>
        }
      />

      <SanacionEnergetica />

      {/* Tratamiento Personalizado con Péndulo Hebreo: continúa la sección anterior, antes de Beneficios */}
      <TratamientoPersonalizado />

      {/* Beneficios */}
      <Section tone="cream">
        <SectionTitle
          title="Beneficios que transformarán tu vida"
          subtitle="Experimenta cambios profundos en todas las áreas de tu ser"
          className="mb-12"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {beneficios.map((b, i) => (
            <Reveal key={i} delay={b.delay} className="h-full">
              <CardBeneficio {...b} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <FAQSection faqs={faqs} />

      {/* Resumen: el contenido completo está en /servicios/pendulo-hebreo */}
      <PenduloResumen />

      {/* Precios al final, justo antes del bloque final de reserva */}
      {/* En esta página: Paquete Integral Premium y Paquete de Profundización Personalizado
          (los otros precios se ven en Péndulo Hebreo) */}
      <TherapyPricing
        category="holistica"
        show={['premium', 'profundizacion']}
        title="Elige tu tratamiento"
        subtitle="Método SATHYA · Sanación Transpersonal, Holística y Akasha"
      />

      <CierreReserva />

      {/* Lightbox */}
      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            src={tarjetas[openIndex].src}
            titulo={tarjetas[openIndex].titulo}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
