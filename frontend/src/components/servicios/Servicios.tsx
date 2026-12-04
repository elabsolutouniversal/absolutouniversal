import ServicioCard from "@/components/servicios/ServiciosCard";
import { servicios } from "@/data/servicios/servicios";
import { SITE_LOGO_ALT, SITE_LOGO_URL } from '@/constants/siteLogo';
import Image from 'next/image';
import clsx from 'clsx';
import { Button, Lotus, Reveal } from '@/components/sathya';

interface ServiciosProps {
  showTitle?: boolean;
  showDescription?: boolean;
  showViewAllButton?: boolean;
  showLogoAtEnd?: boolean;
  maxItems?: number;
  className?: string;
}

export default function Servicios({
  showViewAllButton = true,
  showLogoAtEnd = false,
  maxItems,
  className,
}: ServiciosProps) {
  // Si se especifica maxItems, limitar los servicios mostrados
  const serviciosToShow = maxItems ? servicios.slice(0, maxItems) : servicios;

  return (
    <section className={clsx('bg-cream-paper relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20', className)} id="servicios">
      <Lotus variant="line" className="pointer-events-none absolute -left-12 top-6 hidden w-60 -rotate-12 text-lavender/60 sm:block" />
      <Lotus variant="line" className="pointer-events-none absolute -right-12 top-6 hidden w-60 rotate-12 text-lavender/60 sm:block" />

      <div className="relative mx-auto max-w-7xl">
        {/* Grid de servicios */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
          {serviciosToShow.map((servicio, i) => (
            <Reveal key={servicio.slug} delay={i * 0.12} className="h-full">
              <ServicioCard
                title={servicio.title}
                slug={servicio.slug}
                image={servicio.image}
                focalPoint={servicio.focalPoint}
                zoom={servicio.zoom}
                lotus={servicio.lotus}
                description={servicio.description}
              />
            </Reveal>
          ))}
        </div>

        {/* Botón para ver todos los servicios - condicional */}
        {showViewAllButton && maxItems && servicios.length > maxItems && (
          <div className="mt-12 text-center">
            <Button href="/servicios" arrow>
              Ver todos los servicios
            </Button>
          </div>
        )}

        {showLogoAtEnd && (
          <Reveal className="mt-14 flex justify-center px-4">
            <Image
              src={SITE_LOGO_URL}
              alt={SITE_LOGO_ALT}
              width={432}
              height={432}
              className="h-auto w-[min(360px,85vw)] rounded-2xl object-contain shadow-[0_0_0_1px_#C9963F,0_0_0_6px_rgba(201,150,63,0.15),0_24px_44px_-24px_rgba(42,18,64,0.55)] sm:w-96"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
