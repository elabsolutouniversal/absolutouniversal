// components/about/AboutCTA.tsx
import React from 'react';
import { Quote } from 'lucide-react';
import { Button, Divider, GoldParticles, Reveal, Section } from '@/components/sathya';

interface CTAData {
  title: string;
  subtitle: string;
  quote: string;
  author: string;
}

interface AboutCTAProps {
  cta: CTAData;
}

const phoneNumber = '51962305362'; // +51 962 305 362
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent('Hola, me gustaría agendar una consulta contigo.')}`;

const AboutCTA: React.FC<AboutCTAProps> = ({ cta }) => {
  return (
    <Section tone="cream" width="md">
      <Reveal>
        <div className="card-gold-dark relative overflow-hidden px-6 py-12 text-center sm:px-12">
          <GoldParticles />
          <div className="relative">
            <h2 className="text-gold-gradient font-display text-4xl md:text-5xl">{cta.title}</h2>
            <Divider className="mt-4" />
            {cta.subtitle && <p className="mt-5 font-accent text-xl italic text-lavender-soft sm:text-2xl">{cta.subtitle}</p>}

            <Button
              href={whatsappUrl}
              external
              calendar
              arrow
              size="lg"
              className="mt-10"
              aria-label="Agenda tu consulta por WhatsApp (se abre en una pestaña nueva)"
            >
              Agenda tu Consulta
            </Button>

            {/* Cita */}
            <figure className="mx-auto mt-12 max-w-3xl rounded-2xl border border-gold/40 bg-white/5 p-8">
              <Quote className="mx-auto mb-4 h-9 w-9 text-gold-light" aria-hidden="true" />
              <blockquote className="font-accent text-xl italic leading-relaxed text-cream md:text-2xl">{cta.quote}</blockquote>
              <figcaption className="mt-4 font-semibold text-gold-light">— {cta.author}</figcaption>
            </figure>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default AboutCTA;
