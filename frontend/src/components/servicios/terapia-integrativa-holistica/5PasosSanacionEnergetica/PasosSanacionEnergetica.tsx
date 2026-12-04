'use client';

import React from 'react';
import { CalendarDays, ChevronRight, Clock, Sparkles } from 'lucide-react';
import { premiumPackage } from '@/data/paquetePremium';
import { sesiones5Pasos as sesiones } from '@/data/servicios/terapia-holistica-integrativa/terapia-integrativa-holistica';
import { Button, CheckList, Divider, GoldParticles, IconBadge, Reveal, Section, SectionTitle } from '@/components/sathya';

const SanacionEnergetica = () => {
  return (
    // id: destino de "Preparar" (etapa 2 del home). El header fijo se compensa con scroll-padding-top en <html>
    <Section id="limpieza-energetica" tone="ivory" width="lg">
      {/* HEADER */}
      <Reveal className="mb-12 text-center">
        <IconBadge size="lg" className="mb-6">
          <Sparkles />
        </IconBadge>
        <SectionTitle
          title="Tratamiento de Limpieza Energética Completo"
          subtitle="Tratamiento de limpieza energética basado en 5 sesiones orientadas a restablecer tu bienestar y coherencia cuántica."
        />
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft sm:text-justify">
          <p>
            Transforma tu vida con nuestro programa integral diseñado para restablecer tu equilibrio
            emocional, físico y energético.
          </p>
          <p>
            Cada sesión ha sido cuidadosamente estructurada para
            guiarte hacia un estado de bienestar y armonía interior.
          </p>
        </div>
      </Reveal>

      {/* ¿Qué Incluye tu Tratamiento? */}
      <div className="mb-8 text-center">
        <h3 className="font-display text-2xl text-ink sm:text-3xl">¿Qué Incluye tu Tratamiento?</h3>
        <Divider tone="light" size="sm" className="mt-3" />
      </div>

      {/* Sesiones */}
      <ol className="grid gap-5 md:gap-6">
        {sesiones.map((sesion, i) => {
          const Icon = sesion.icon;
          return (
            <li key={sesion.numero}>
              <Reveal delay={i * 0.06} y={16}>
                <article className="card-gold p-5 sm:p-7">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
                    <div className="flex items-center gap-3 md:flex-col md:gap-2">
                      <IconBadge size="md">
                        <Icon />
                      </IconBadge>
                      <span className="text-gold-deep font-display text-2xl">{sesion.numero}</span>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <h4 className="font-display text-lg leading-snug text-ink sm:text-xl">
                          Sesión {sesion.numero}: {sesion.titulo}
                        </h4>
                        <div className="flex items-center gap-3">
                          {sesion.badge && (
                            <span className="rounded-full border border-gold-light bg-gradient-to-b from-[#FAE8B0] to-gold px-3 py-0.5 text-sm font-semibold text-ink">
                              {sesion.badge}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-amethyst">
                            <Clock className="h-4 w-4" aria-hidden="true" />
                            {sesion.duracion}
                          </span>
                        </div>
                      </div>
                      <CheckList items={sesion.puntos} />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>

      {/* Reserva del Paquete Integral Premium: precio y mensaje salen de data/paquetePremium.ts */}
      <div className="mt-12 flex justify-center">
        <a
          href={premiumPackage.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-premium gap-3 !normal-case sm:!text-[1.35rem] lg:!text-[1.5rem]"
          aria-label={`${premiumPackage.buttonLabel} por WhatsApp (se abre en una pestaña nueva)`}
        >
          <CalendarDays className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{premiumPackage.buttonLabel}</span>
          <ChevronRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Tratamiento Personalizado: destino de "Profundizar" (etapa 3 del home).
          El id va en un contenedor sin animación para que el punto de llegada no se mueva. */}
      <div id="tratamiento-personalizado" className="mt-14 scroll-mt-6">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Tratamiento Personalizado</h2>
          <Divider tone="light" className="mt-4" />
          <p className="mx-auto mt-6 max-w-4xl text-xl leading-relaxed text-ink-soft sm:text-justify">
            En el tratamiento personalizado se identifica y se trata un tema específico o situación de vida de manera individual para cada tipo de persona sea un desafio de salud, física o emocional o algún desafio de vida específico a nivel personal, económico y/o espiritual.
          </p>
        </Reveal>
      </div>

      {/* CALL TO ACTION */}
      <Reveal className="mt-12">
        <div className="card-gold-dark relative overflow-hidden px-6 py-10 text-center sm:px-10">
          <GoldParticles />
          <div className="relative">
            <h3 className="text-gold-gradient font-display text-2xl sm:text-3xl">
              ¿Listo para Iniciar el camino hacia tu máximo bienestar?
            </h3>
            <p className="mx-auto mt-3 max-w-2xl font-accent text-xl italic leading-relaxed text-lavender-soft">
              Inicia tu camino hacia el bienestar integral y descubre el poder de la sanación energética
            </p>
            <Button
              href="https://wa.me/51962305362?text=Hola%20Dahiana,%20quisiera%20agendar%20una%20sesión"
              calendar
              arrow
              size="lg"
              className="mt-7 w-full sm:w-auto"
            >
              Reservar mi Tratamiento
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default SanacionEnergetica;
