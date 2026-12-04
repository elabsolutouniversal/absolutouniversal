import { ChevronDown, ChevronRight } from 'lucide-react';
import { WHATSAPP_PREMIUM_URL } from '@/constants/booking';
import {
  Button,
  Divider,
  GoldParticles,
  SmokeWisps,
  LotusIcon,
  PendulumIcon,
  Reveal,
  Ribbon,
  StageCard,
  TarotCardsIcon,
} from '@/components/sathya';
import { sathyaGiftMessage, sathyaStages } from '@/data/home/homeSathya';

const ICONS = {
  tarot: <TarotCardsIcon />,
  lotus: <LotusIcon />,
  pendulum: <PendulumIcon />,
};

export default function ExperienceSection() {
  return (
    <section
      id="paquete-integral-premium"
      // El desplazamiento compensa el header fijo con scroll-padding-top en <html> (sathya.css)
      className="bg-cosmic relative overflow-hidden py-16 sm:py-20"
      aria-labelledby="metodo-sathya-titulo"
    >
      <GoldParticles />
      <SmokeWisps />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <header className="text-center">
          {/* Elemento principal del encabezado: pill dorado que abre WhatsApp con el mensaje del paquete */}
          <a
            href={WHATSAPP_PREMIUM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium"
            aria-label="Paquete Integral Premium: consultar por WhatsApp (se abre en una pestaña nueva)"
          >
            Paquete Integral Premium
          </a>
          <h2
            id="metodo-sathya-titulo"
            className="text-gold-gradient mt-6 font-display text-[1.6rem] leading-tight tracking-[0.12em] drop-shadow-[0_0_18px_rgba(243,214,138,0.25)] sm:text-3xl"
          >
            MÉTODO SATHYA
          </h2>
          <Divider tone="dark" className="mt-3" />
        </header>

        <ol className="mx-auto mt-14 grid max-w-xl gap-14 lg:max-w-none lg:grid-cols-3 lg:gap-12">
          {sathyaStages.map((stage, i) => (
            <li key={stage.title} className="relative">
              <Reveal delay={i * 0.15} className="h-full">
                <StageCard stage={i + 1} title={stage.title} description={stage.description} icon={ICONS[stage.icon]} />
              </Reveal>
              {i < sathyaStages.length - 1 && (
                <>
                  <ChevronRight
                    className="absolute -right-9 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-gold-light drop-shadow-[0_0_6px_rgba(243,214,138,0.8)] lg:block"
                    aria-hidden="true"
                  />
                  <ChevronDown
                    className="absolute -bottom-10 left-1/2 h-6 w-6 -translate-x-1/2 text-gold-light drop-shadow-[0_0_6px_rgba(243,214,138,0.8)] lg:hidden"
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
          <Button href="/servicios/sanacion-integrativa-holistica" variant="outline" arrow>
            Ver el Método SATHYA completo
          </Button>
        </div>
      </div>
    </section>
  );
}
