import Image from 'next/image';
import { BookingButton, Divider, FlowerOfLife, GoldParticles, Lotus } from '@/components/sathya';
import { heroContent } from '@/data/home/homeSathya';

export default function SathyaHero() {
  return (
    <section className="bg-cosmic relative overflow-hidden" aria-labelledby="hero-titulo">
      <GoldParticles />
      {/* Nebulosas */}
      <div className="pointer-events-none absolute -left-48 top-1/4 h-[30rem] w-[30rem] rounded-full bg-amethyst/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-24 h-[26rem] w-[26rem] rounded-full bg-[#7A3FB0]/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-4 px-4 pt-10 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pt-4">
        {/* Texto, sin animación de entrada: se pinta desde el primer render */}
        <div className="relative z-10 text-center lg:pb-10">
          <h1 id="hero-titulo" className="font-display leading-[0.95] drop-shadow-[0_0_22px_rgba(243,214,138,0.3)]">
            <span className="text-gold-gradient block text-[2.9rem] sm:text-6xl lg:text-[4.4rem]">{heroContent.titleTop}</span>
            <span className="text-gold-gradient block text-[4.1rem] font-medium sm:text-[5.5rem] lg:text-[7rem]">
              {heroContent.titleBottom}
            </span>
          </h1>
          <Divider size="lg" className="mt-2" />
          <p className="mt-4 font-accent text-[1.8rem] font-medium italic leading-tight text-cream sm:text-[2.4rem]">
            {heroContent.subtitle[0]}
            <br />
            {heroContent.subtitle[1]}
          </p>
          <Divider className="mt-4" />
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">{heroContent.description}</p>
          <BookingButton size="lg" className="mt-8" />
        </div>

        {/* Retrato con flor de la vida, halo y loto */}
        <div className="relative mx-auto aspect-square w-full max-w-[24rem] sm:max-w-[30rem] lg:max-w-[36rem]">
          <div
            className="animate-sathya-glow absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(243,214,138,0.5)_0%,rgba(201,150,63,0.18)_42%,transparent_70%)] blur-2xl"
            aria-hidden="true"
          />
          <FlowerOfLife className="animate-sathya-spin absolute inset-0 h-full w-full opacity-80 drop-shadow-[0_0_6px_rgba(243,214,138,0.7)]" />
          <div
            className="absolute inset-[15%] overflow-hidden rounded-full"
            style={{
              maskImage: 'radial-gradient(circle, #000 60%, transparent 71%)',
              WebkitMaskImage: 'radial-gradient(circle, #000 60%, transparent 71%)',
            }}
          >
            <Image
              src={heroContent.image}
              alt={heroContent.imageAlt}
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 404px, (min-width: 640px) 336px, 72vw"
              className="object-cover object-[50%_45%]"
            />
            {/* Velo ciruela para integrar la foto con el fondo */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(42,18,64,0.55)_72%)]" aria-hidden="true" />
          </div>
          <Lotus className="animate-sathya-float absolute -bottom-[2%] left-1/2 w-[58%] -translate-x-1/2 drop-shadow-[0_0_22px_rgba(201,179,230,0.65)]" />
        </div>
      </div>
    </section>
  );
}
