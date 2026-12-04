import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  Button,
  Divider,
  GoldHebrewPendulumIcon,
  GoldLightTrails,
  GoldLotusIcon,
  GoldParticles,
  GoldTarotIcon,
  Reveal,
  Ribbon,
  StageCard,
} from '@/components/sathya';
import { sathyaGiftMessage, sathyaStages } from '@/data/home/homeSathya';

const ICONS = {
  tarot: <GoldTarotIcon />,
  lotus: <GoldLotusIcon />,
  pendulum: <GoldHebrewPendulumIcon />,
};

export default function ExperienceSection() {
  return (
    <section
      id="paquete-integral-premium"
      // El desplazamiento compensa el header fijo con scroll-padding-top en <html> (sathya.css)
      className="bg-premium relative overflow-hidden py-16 sm:py-20"
      aria-labelledby="metodo-sathya-titulo"
    >
      {/* Partículas doradas y lilas, y trazos de luz dorada curvos a los lados */}
      <GoldParticles />
      <GoldLightTrails className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-90 sm:h-72" />
      <GoldLightTrails className="pointer-events-none absolute inset-x-0 top-0 hidden h-60 w-full -scale-y-100 opacity-60 lg:block" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <header className="text-center">
          {/* Elemento principal del encabezado: pill dorado que lleva a la página del Método SATHYA */}
          <Button href="/servicios/sanacion-integrativa-holistica" size="xl">
            Paquete Integral Premium
          </Button>
          <h2
            id="metodo-sathya-titulo"
            className="text-gold-gradient mt-6 font-display text-[1.6rem] leading-tight tracking-[0.12em] drop-shadow-[0_0_18px_rgba(243,214,138,0.25)] sm:text-3xl"
          >
            MÉTODO SATHYA
          </h2>
          {/* Destello de luz bajo el título */}
          <div className="relative mt-3">
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(243,214,138,0.4)_0%,rgba(201,150,63,0.12)_45%,transparent_72%)] blur-md"
              aria-hidden="true"
            />
            <Divider tone="dark" className="relative" />
          </div>
        </header>

        <ol className="mx-auto mt-14 grid max-w-xl gap-14 lg:max-w-none lg:grid-cols-3 lg:gap-12">
          {sathyaStages.map((stage, i) => (
            <li key={stage.title} className="relative">
              <Reveal delay={i * 0.15} className="h-full">
                <StageCard
                  stage={i + 1}
                  title={stage.title}
                  description={stage.description}
                  icon={ICONS[stage.icon]}
                  href={stage.href}
                />
              </Reveal>
              {i < sathyaStages.length - 1 && (
                <>
                  <ChevronRight
                    className="absolute -right-11 top-1/2 hidden h-10 w-10 -translate-y-1/2 text-gold-light drop-shadow-[0_0_8px_rgba(243,214,138,0.95)] lg:block"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                  <ChevronDown
                    className="absolute -bottom-12 left-1/2 h-10 w-10 -translate-x-1/2 text-gold-light drop-shadow-[0_0_8px_rgba(243,214,138,0.95)] lg:hidden"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </>
              )}
            </li>
          ))}
        </ol>

        <Reveal className="mt-12">
          <Ribbon>{sathyaGiftMessage}</Ribbon>
        </Reveal>

        <div className="mt-10 text-center">
          <Button href="/servicios/sanacion-integrativa-holistica" arrow>
            Ver el Método SATHYA completo
          </Button>
        </div>
      </div>
    </section>
  );
}
