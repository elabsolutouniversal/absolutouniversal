"use client";

import React, { useState } from 'react';
import { Sparkles, Cross, EyeOff, HeartPulse, Brain, Shield, RefreshCw, Zap, Sun, Moon, ChevronDown, ArrowRight } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import AccordionItem from './AccordionItem';
import Link from 'next/link';
import { penduloData } from '@/data/servicios/pendulo';
import TherapyPricing from '@/components/therapy/TherapyPricing';
import { Button, GoldHebrewPendulumIcon, GoldParticles, IconBadge, PageHero, Reveal, Section, SathyaCard } from '@/components/sathya';

const BENEFIT_ICONS = [Sparkles, RefreshCw, Shield, Zap, HeartPulse, Cross, Sun, Brain, EyeOff, Moon, HeartPulse];

const BenefitIcon = ({ index }: { index: number }) => {
  const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
  return <Icon className="h-5 w-5 text-amethyst" aria-hidden="true" />;
};

/** Página /servicios/pendulo-hebreo (en el Método SATHYA se muestra solo PenduloResumen) */
export default function PenduloHebreo() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [benefitsOpen, setBenefitsOpen] = useState(false);

  const toggleSection = (id: string) => {
    setActiveSection((curr) => (curr === id ? null : id));
  };

  return (
    <>
      <PageHero
        eyebrow="Terapia Energética"
        title={penduloData.title}
        subtitle={penduloData.description}
        // Párrafo largo: EB Garamond itálica de peso medio en marfil claro, más legible que la Cormorant fina
        subtitleClassName="font-body text-[1.2rem] font-medium italic leading-[1.65] text-[#F4EAF7] sm:text-[1.3rem]"
        aside={
          <span className="icon-orb mx-auto h-40 w-40 sm:h-48 sm:w-48 [&>svg]:h-28 [&>svg]:w-28 sm:[&>svg]:h-32 sm:[&>svg]:w-32" aria-hidden="true">
            <GoldHebrewPendulumIcon />
          </span>
        }
      />

      <Section tone="ivory" width="lg">
        <div className="space-y-14">
          {/* La galería de fotos ahora está en /fotos */}
          <p className="text-center">
            <Link
              href="/fotos"
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold-deep underline-offset-4 transition-colors hover:text-amethyst hover:underline"
            >
              Ver galería de fotos <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>

          {/* Beneficios */}
          <SathyaCard className="overflow-hidden">
            <button
              type="button"
              aria-expanded={benefitsOpen}
              aria-controls="pendulo-beneficios"
              onClick={() => setBenefitsOpen(!benefitsOpen)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-gold/5 sm:p-6"
            >
              <span className="flex items-center gap-4">
                <IconBadge size="sm">
                  <HeartPulse />
                </IconBadge>
                <span className="font-display text-xl text-ink sm:text-2xl">{penduloData.benefitsSection.title}</span>
              </span>
              <ChevronDown
                className={`h-6 w-6 shrink-0 text-gold-deep transition-transform ${benefitsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <div id="pendulo-beneficios" hidden={!benefitsOpen} className="border-t border-gold/30 p-5 sm:p-6">
              <ul className="grid gap-3 md:grid-cols-2">
                {penduloData.benefitsSection.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3 rounded-xl border border-gold/25 bg-ivory p-3">
                    <span className="mt-0.5">
                      <BenefitIcon index={index} />
                    </span>
                    <p className="text-ink-soft">{benefit.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </SathyaCard>

          {/* Acordeón */}
          <div className="space-y-3">
            {penduloData.accordionSections.map((sec) => (
              <AccordionItem
                key={sec.id}
                id={sec.id}
                title={sec.title}
                content={<div className="max-w-none text-ink-soft">{sec.content}</div>}
                iconType={sec.iconType}
                isOpen={activeSection === sec.id}
                onClick={() => toggleSection(sec.id)}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Precios: mismo componente y mismos datos que en el Método SATHYA */}
      <TherapyPricing category="holistica" title="Elige tu tratamiento" subtitle="Tratamientos con Péndulo Hebreo" />

      <Section tone="ivory" width="lg" lotus={false}>
        <div>
          {/* CTA */}
          <Reveal>
            <div className="card-gold-dark relative mx-auto max-w-2xl overflow-hidden px-6 py-10 text-center sm:px-10">
              <GoldParticles />
              <div className="relative">
                <p className="mb-6 font-accent text-xl italic leading-relaxed text-cream sm:text-2xl">
                  Agenda una sesión y comienza tu camino hacia el equilibrio y sanación integral.
                </p>
                <Button href={penduloData.ctaButton.link} external size="lg" icon={<WhatsAppIcon className="h-5 w-5" />}>
                  {penduloData.ctaButton.text}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

