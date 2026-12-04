import React from 'react';
import { Divider, Reveal, Section, SathyaCard } from '@/components/sathya';

interface Props {
  id?: string;
  titulo: React.ReactNode;
  texto: React.ReactNode;
}

/** Bloque de texto destacado: tarjeta con borde dorado sobre fondo crema. */
export default function BloqueTexto({ id, titulo, texto }: Props) {
  return (
    <Section id={id} tone="cream" width="lg" className="scroll-mt-20">
      <Reveal>
        <SathyaCard className="p-8 md:p-12">
          <h2 className="text-center font-display text-2xl leading-snug text-ink sm:text-3xl md:text-4xl">{titulo}</h2>
          <Divider tone="light" className="my-6" />
          <div className="mx-auto max-w-4xl text-center text-lg leading-relaxed text-ink-soft sm:text-xl">{texto}</div>
        </SathyaCard>
      </Reveal>
    </Section>
  );
}
