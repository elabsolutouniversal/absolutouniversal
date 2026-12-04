import { Sparkles } from 'lucide-react';
import { penduloData } from '@/data/servicios/pendulo';
import { Button, Divider, PendulumIcon, Reveal, Section, SathyaCard } from '@/components/sathya';

/** Resumen de Péndulo Hebreo para la página del Método SATHYA; el contenido completo está en /servicios/pendulo-hebreo. */
export default function PenduloResumen() {
  return (
    <Section tone="ivory" width="md">
      <Reveal>
        <SathyaCard as="article" className="flex flex-col items-center gap-6 p-7 text-center sm:p-10 md:flex-row md:text-left">
          <div
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)] text-gold-light shadow-[0_0_0_4px_rgba(201,150,63,0.2)] [&>svg]:h-12 [&>svg]:w-12"
            aria-hidden="true"
          >
            <PendulumIcon />
          </div>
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
