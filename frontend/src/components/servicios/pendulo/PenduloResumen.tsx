import { Sparkles } from 'lucide-react';
import { penduloData } from '@/data/servicios/pendulo';
import { Button, Divider, GoldHebrewPendulumIcon, Reveal, Section, SathyaCard } from '@/components/sathya';

/** Resumen de Péndulo Hebreo para la página del Método SATHYA; el contenido completo está en /servicios/pendulo-hebreo. */
export default function PenduloResumen() {
  return (
    <Section tone="ivory" width="md">
      <Reveal>
        <SathyaCard as="article" className="flex flex-col items-center gap-6 p-7 text-center sm:p-10 md:flex-row md:text-left">
          <span className="icon-orb h-24 w-24 shrink-0 [&>svg]:h-[72px] [&>svg]:w-[72px]" aria-hidden="true">
            <GoldHebrewPendulumIcon />
          </span>
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-cream px-4 py-1 text-sm font-semibold text-amethyst">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Terapia Energética
            </span>
            <h2 className="font-display text-2xl text-ink sm:text-3xl">{penduloData.title}</h2>
            <Divider tone="light" size="sm" className="my-3 md:justify-start" />
            <p className="font-accent text-xl italic leading-relaxed text-ink-soft">{penduloData.description}</p>
            <Button href="/servicios/pendulo-hebreo" arrow className="mt-6">
              Conocer más
            </Button>
          </div>
        </SathyaCard>
      </Reveal>
    </Section>
  );
}
