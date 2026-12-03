"use client";

import React, { useState } from 'react';
import { Sparkles, Cross, EyeOff, HeartPulse, Brain, Shield, RefreshCw, Zap, Sun, Moon, ChevronDown } from 'lucide-react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import AccordionItem from './AccordionItem';
import { penduloData, galleryData } from '@/data/servicios/pendulo';
import SimpleGallery from './SimpleGalery';
import { Divider, GoldParticles, IconBadge, PageHero, Reveal, Section } from '@/components/sathya';

const BENEFIT_ICONS = [Sparkles, RefreshCw, Shield, Zap, HeartPulse, Cross, Sun, Brain, EyeOff, Moon, HeartPulse];

const BenefitIcon = ({ index }: { index: number }) => {
  const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
  return <Icon className="h-5 w-5 text-amethyst" aria-hidden="true" />;
};

interface PenduloHebreoProps {
  /** true en /servicios/pendulo-hebreo: el título va en un hero con <h1>. Dentro de otra página va como <h2>. */
  standalone?: boolean;
}

export default function PenduloHebreo({ standalone = false }: PenduloHebreoProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [benefitsOpen, setBenefitsOpen] = useState(false);

  const toggleSection = (id: string) => {
    setActiveSection((curr) => (curr === id ? null : id));
  };

  return (
    <>
      {standalone && <PageHero eyebrow="Terapia Energética" title={penduloData.title} subtitle={penduloData.description} />}

      <Section tone="ivory" width="lg">
        <div className="space-y-14">
          {/* Encabezado (cuando va dentro de otra página) */}
          {!standalone && (
            <Reveal className="text-center">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-cream px-5 py-1.5 text-sm font-semibold text-amethyst">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Terapia Energética
              </span>
              <h2 className="font-display text-3xl text-ink sm:text-4xl md:text-5xl">{penduloData.title}</h2>
              <Divider tone="light" className="mt-4" />
              <p className="mx-auto mt-5 max-w-2xl font-accent text-xl italic leading-relaxed text-ink-soft sm:text-2xl">
                {penduloData.description}
              </p>
            </Reveal>
          )}

          {/* Galería */}
          <SimpleGallery data={galleryData} />

          {/* Beneficios */}
          <div className="card-gold overflow-hidden">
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
          </div>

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

          {/* CTA */}
          <Reveal>
            <div className="card-gold-dark relative mx-auto max-w-2xl overflow-hidden px-6 py-10 text-center sm:px-10">
              <GoldParticles />
              <div className="relative">
                <p className="mb-6 font-accent text-xl italic leading-relaxed text-cream sm:text-2xl">
                  Agenda una sesión y comienza tu camino hacia el equilibrio y sanación integral.
                </p>
                <button
                  type="button"
                  onClick={() => window.open(penduloData.ctaButton.link, '_blank', 'noopener,noreferrer')}
                  className="btn-sathya btn-sathya-lg"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {penduloData.ctaButton.text}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

/** Página /servicios/pendulo-hebreo */
export function PenduloHebreoPage() {
  return <PenduloHebreo standalone />;
}
