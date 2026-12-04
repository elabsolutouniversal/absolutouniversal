import { ChevronDown, Sparkles } from 'lucide-react';
import { Button, Divider, GoldLightTrails, GoldParticles, SmokeWisps } from '@/components/sathya';
import { heroContent } from '@/data/home/homeSathya';
import HeroPortrait from './HeroPortrait';

export default function SathyaHero() {
  return (
    <section className="bg-cosmic pt-header relative overflow-hidden" aria-labelledby="hero-titulo">
      <GoldParticles />
      {/* Humo lila en los bordes izquierdo y derecho: destellos concentrados a media altura + volutas abajo */}
      <div className="pointer-events-none absolute -left-[12%] top-[28%] h-[60%] w-[30%] rounded-full bg-[radial-gradient(ellipse,rgba(123,75,183,0.32)_0%,rgba(91,42,134,0.16)_45%,transparent_70%)] blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-[12%] top-[22%] h-[64%] w-[30%] rounded-full bg-[radial-gradient(ellipse,rgba(123,75,183,0.3)_0%,rgba(91,42,134,0.15)_45%,transparent_70%)] blur-3xl" aria-hidden="true" />
      <SmokeWisps className="opacity-90 sm:!h-[80%]" />
      {/* Trazos de luz dorada finos y curvos, abajo a los lados */}
      <GoldLightTrails className="absolute inset-x-0 bottom-0 h-40 w-full sm:h-56" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-4 lg:pt-0">
        {/* Texto, sin animación de entrada: se pinta desde el primer render */}
        <div className="relative z-10 text-center lg:pb-12">
          <h1 id="hero-titulo" className="font-display leading-[0.95] drop-shadow-[0_0_22px_rgba(243,214,138,0.3)]">
            <span className="text-gold-gradient block text-[2.3rem] sm:text-[2.9rem] lg:text-[3.4rem]">{heroContent.titleTop}</span>
            <span className="text-gold-gradient block text-[3.2rem] font-medium sm:text-[4.2rem] lg:text-[5.4rem]">
              {heroContent.titleBottom}
            </span>
          </h1>
          <Divider size="lg" className="mt-2" />
          <p className="mt-3 font-accent text-[1.55rem] font-medium italic leading-tight text-cream sm:text-[2.05rem]">
            {heroContent.subtitle[0]}
            <br />
            {heroContent.subtitle[1]}
          </p>
          <Divider className="mt-3" />
          {/* La frase es lo más destacado después del título: marfil y, debajo, itálica dorada */}
          <p className="mx-auto mt-4 max-w-2xl text-[1.7rem] font-medium leading-[1.15] text-cream sm:text-[2.2rem] lg:text-[2.6rem]">
            <span className="block">{heroContent.description[0]}</span>
            <span className="block italic text-gold-light/90">{heroContent.description[1]}</span>
          </p>
          {/* Baja con desplazamiento suave al paquete; el "Reservar Sesión" del header sigue yendo a WhatsApp */}
          <Button
            href="#paquete-integral-premium"
            size="lg"
            className="mt-6"
            icon={<Sparkles className="h-5 w-5" aria-hidden="true" />}
            iconEnd={<ChevronDown className="h-5 w-5" aria-hidden="true" />}
          >
            Descubre el Método SATHYA
          </Button>
        </div>

        {/* Persona fundida con el fondo, mitad derecha */}
        <HeroPortrait />
      </div>
    </section>
  );
}
