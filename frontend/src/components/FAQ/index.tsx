'use client';

import { Disclosure, Section, SectionTitle } from '@/components/sathya';

export interface FAQItem {
  pregunta: string;
  respuesta: string;
}

interface Props {
  faqs: FAQItem[];
  titulo?: string;
  subtitulo?: string;
}

export default function FAQSection({
  faqs,
  titulo = 'Preguntas frecuentes',
  subtitulo = 'Resolvemos tus dudas más comunes',
}: Props) {
  return (
    <Section tone="cream" width="sm">
      <SectionTitle title={titulo} subtitle={subtitulo || undefined} className="mb-10" />
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <Disclosure key={i} title={f.pregunta}>
            {f.respuesta}
          </Disclosure>
        ))}
      </div>
    </Section>
  );
}
