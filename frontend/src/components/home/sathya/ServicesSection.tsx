import {
  AkashicBookIcon,
  Lotus,
  PendulumIcon,
  Reveal,
  SectionTitle,
  ServiceCard,
  TarotCardsIcon,
} from '@/components/sathya';
import { homeServices, type HomeServiceIcon } from '@/data/home/homeSathya';

const ICONS: Record<HomeServiceIcon, React.ReactNode> = {
  tarot: <TarotCardsIcon />,
  akasha: <AkashicBookIcon />,
  pendulum: <PendulumIcon />,
};

export default function ServicesSection() {
  return (
    <section className="bg-cream-paper relative overflow-hidden py-16 sm:py-20" id="servicios">
      <Lotus variant="line" className="pointer-events-none absolute -left-12 top-4 hidden w-60 -rotate-12 text-lavender/70 sm:block" />
      <Lotus variant="line" className="pointer-events-none absolute -right-12 top-4 hidden w-60 rotate-12 text-lavender/70 sm:block" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title="Nuestros Servicios" sideLines />
        <div className="mt-12 grid gap-7 md:grid-cols-3 lg:gap-8">
          {homeServices.map((service, i) => (
            <Reveal key={service.href + service.title} delay={i * 0.12} className="h-full">
              <ServiceCard
                icon={ICONS[service.icon]}
                title={service.title}
                description={service.description}
                href={service.href}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
