import React from 'react';
import { BookingButton, PageHero, TestimonialsSection } from '@/components/sathya';
import { testimonios } from '@/data/testimonios/testimonios';

const TITLE = 'Experiencias que transforman vidas';
const SUBTITLE =
  'Testimonios reales de personas que han encontrado claridad, sanación y transformación a través de nuestros servicios especializados';

const TestimoniosPage: React.FC = () => {
  return (
    <div className="sathya min-h-screen">
      <PageHero eyebrow="Testimonios" title={TITLE} subtitle={SUBTITLE}>
        <BookingButton size="lg" />
      </PageHero>
      <TestimonialsSection testimonios={testimonios} itemsPerPage={6} title={TITLE} subtitle={SUBTITLE} showHeader={false} />
    </div>
  );
};

export default TestimoniosPage;
