import SathyaHero from "@/components/home/sathya/SathyaHero";
import ServicesSection from "@/components/home/sathya/ServicesSection";
import ExperienceSection from "@/components/home/sathya/ExperienceSection";
import TrustBar from "@/components/home/sathya/TrustBar";
import ProfileSection from "@/components/home/sathya/ProfileSection";
import SocialSection from "@/components/home/sathya/SocialSection";
import HomeTestimonials from "@/components/home/sathya/HomeTestimonials";
import ClosingBand from "@/components/home/sathya/ClosingBand";
import { testimonios } from "@/data/testimonios/testimonios";

// src/app/(website)/home/page.tsx — diseño SATHYA
export default function HomePage() {
  return (
    <div className="sathya">
      <SathyaHero />
      <ServicesSection />
      <ExperienceSection />
      <TrustBar />
      <ProfileSection />
      <SocialSection />
      <HomeTestimonials
        testimonios={testimonios}
        itemsPerPage={6}
        title="Experiencias que transforman vidas"
        subtitle="Testimonios reales de personas que han encontrado claridad, sanación y transformación a través de nuestros servicios especializados"
      />
      <ClosingBand />
    </div>
  );
}
