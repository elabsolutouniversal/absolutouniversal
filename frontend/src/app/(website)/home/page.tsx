import SathyaHero from "@/components/home/sathya/SathyaHero";
import ServicesSection from "@/components/home/sathya/ServicesSection";
import ExperienceSection from "@/components/home/sathya/ExperienceSection";
import TrustBar from "@/components/home/sathya/TrustBar";
import ProfileSection from "@/components/home/sathya/ProfileSection";
import { SocialSection, TestimonialsSection } from "@/components/sathya";
import ClosingBand from "@/components/home/sathya/ClosingBand";
import { testimonios } from "@/data/testimonios/testimonios";
import type { Metadata } from "next";

// Meta descripción del home (el título y Open Graph vienen de los layouts superiores)
export const metadata: Metadata = {
  description:
    "Método SATHYA: sanación transpersonal, holística y Akasha con tarot terapéutico, registros akáshicos y péndulo hebreo. Atención online e internacional.",
  alternates: { canonical: "/home" },
};

// src/app/(website)/home/page.tsx — diseño SATHYA
export default function HomePage() {
  return (
    <div className="sathya">
      <SathyaHero />
      <ServicesSection />
      {/* Paquete Integral Premium → barra de confianza → banda de cierre (orden de la referencia) */}
      <ExperienceSection />
      <TrustBar />
      <ClosingBand />
      <ProfileSection />
      <SocialSection />
      <TestimonialsSection
        testimonios={testimonios}
        itemsPerPage={3}
        paginate={false}
        showAllLink
        title="Experiencias que transforman vidas"
        subtitle="Testimonios reales de personas que han encontrado claridad, sanación y transformación a través de nuestros servicios especializados"
      />
    </div>
  );
}
