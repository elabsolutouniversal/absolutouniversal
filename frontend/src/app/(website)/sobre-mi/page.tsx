import About from '@/components/about-me/About'
import { SocialSection, TestimonialsSection } from '@/components/sathya'
import { testimonios } from '@/data/testimonios/testimonios'
import React from 'react'

export default function page() {
  return (
    <div className="sathya">
      <About />
      <SocialSection />
      <TestimonialsSection
        testimonios={testimonios}
        itemsPerPage={6}
        title="Experiencias que transforman vidas"
        subtitle="Testimonios reales de personas que han encontrado claridad, sanación y transformación a través de nuestros servicios especializados"
      />
    </div>
  )
}
