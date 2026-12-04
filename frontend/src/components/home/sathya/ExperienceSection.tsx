import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  Button,
  GoldParticles,
  SmokeWisps,
  LotusIcon,
  PendulumIcon,
  Reveal,
  Ribbon,
  SectionTitle,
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
    <section className="bg-cosmic relative overflow-hidden py-16 sm:py-20">
      <GoldParticles />
      <SmokeWisps />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionTitle tone="dark" eyebrow="Experiencia Integral Premium" title="MÉTODO SATHYA" />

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
            Descubre el Método SATHYA
          </Button>
        </div>
      </div>
    </section>
  );
}
