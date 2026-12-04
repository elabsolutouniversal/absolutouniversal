import {
  GoldBookIcon,
  GoldPendulumIcon,
  GoldTarotIcon,
  Lotus,
  Reveal,
  SectionTitle,
  ServiceCard,
} from '@/components/sathya';
import { homeServices, type HomeServiceIcon } from '@/data/home/homeSathya';

const ICONS: Record<HomeServiceIcon, React.ReactNode> = {
  tarot: <GoldTarotIcon />,
  akasha: <GoldBookIcon />,
  pendulum: <GoldPendulumIcon />,
};

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F3EA] py-14 sm:py-16" id="servicios">
      {/* Lotos grandes y tenues en las esquinas superiores */}
      <Lotus variant="soft" className="pointer-events-none absolute -left-16 -top-2 hidden w-80 -rotate-12 opacity-45 sm:block" />
      <Lotus variant="soft" className="pointer-events-none absolute -right-16 -top-2 hidden w-80 rotate-12 opacity-45 sm:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionTitle title="Nuestros Servicios" titleFont="serif" sideLines />
        <div className="mx-auto mt-10 grid max-w-[1050px] gap-6 md:grid-cols-3 md:gap-4">
          {homeServices.map((service, i) => (
            <Reveal key={service.href} delay={i * 0.12} className="h-full">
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
