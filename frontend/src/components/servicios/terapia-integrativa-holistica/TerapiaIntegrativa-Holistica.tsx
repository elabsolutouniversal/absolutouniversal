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
import TherapyPricing from '@/components/therapy/TherapyPricing';
import PenduloResumen from '@/components/servicios/pendulo/PenduloResumen';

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
            El metodo {sathyaWord}{' '}
            integra y combina  técnicas de{' '}
            <span className="font-semibold text-ink">Psicología Cientifica</span>{' '}
            <span className="font-semibold text-ink">Terapia de Radiestecia con Pendulo Hebreo</span> y{' '}
            <span className="font-semibold text-ink"> lectura de tarot terapeutico y akashico</span>.
            Este tratamiento está diseñado para abrir tu camino hacia el máximo bienestar,
            abordando tanto tus necesidades emocionales, fisicas y energèticas, iniciando
            un profundo proceso de autoconocimiento y armonía para vivir en verdad y coherencia.
          </p>
        }
      />

      <SanacionEnergetica />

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

      <TherapyPricing category="holistica" />

      {/* FAQ */}
      <FAQSection faqs={faqs} />

      {/* Resumen: el contenido completo está en /servicios/pendulo-hebreo */}
      <PenduloResumen />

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
