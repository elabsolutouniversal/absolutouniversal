import { Divider, GoldLightTrails, GoldParticles, PhotoLotus, Reveal } from '@/components/sathya';
import { closingMessage } from '@/data/home/homeSathya';

/** Banda de cierre: fondo oscuro con destellos morados, frase en itálica marfil y lotos lilas luminosos a los lados. */
export default function ClosingBand() {
  return (
    <section className="bg-premium relative overflow-hidden py-14 sm:py-16" aria-label="Mensaje de cierre">
      <GoldParticles />
      <GoldLightTrails className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full opacity-70" />
      {/* Lotos grandes con resplandor y destellos; en móvil más pequeños y sin tapar el texto */}
      <PhotoLotus className="-bottom-2 -left-6 w-24 text-[16px] sm:left-0 sm:w-44 sm:text-[22px] lg:bottom-0 lg:left-4 lg:w-60 lg:text-[26px]" />
      <PhotoLotus className="-bottom-2 -right-6 w-24 text-[16px] sm:right-0 sm:w-44 sm:text-[22px] lg:bottom-0 lg:right-4 lg:w-60 lg:text-[26px]" />

      <Reveal className="relative mx-auto max-w-4xl px-12 pb-10 text-center sm:px-44 sm:pb-0 lg:px-20 xl:max-w-[58rem] xl:px-0">
        {/* Frase larga: en escritorio se reparte en dos líneas equilibradas entre los lotos */}
        <p className="text-balance font-accent text-2xl italic leading-snug text-[#F4EAF7] sm:text-3xl xl:text-[2rem]">
          {closingMessage}
        </p>
        <Divider className="mt-6" />
      </Reveal>
    </section>
  );
}
