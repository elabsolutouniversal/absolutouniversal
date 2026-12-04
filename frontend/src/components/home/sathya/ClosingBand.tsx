import { Divider, GoldParticles, Lotus, Reveal, SmokeWisps } from '@/components/sathya';
import { closingMessage } from '@/data/home/homeSathya';

export default function ClosingBand() {
  return (
    <section className="bg-cosmic relative overflow-hidden py-14 sm:py-16" aria-label="Mensaje de cierre">
      <GoldParticles />
      <SmokeWisps className="!h-full" />
      <Lotus className="pointer-events-none absolute -bottom-3 -left-8 w-28 opacity-70 drop-shadow-[0_0_18px_rgba(201,179,230,0.5)] sm:w-48 sm:opacity-100 lg:left-4 lg:w-56" />
      <Lotus className="pointer-events-none absolute -bottom-3 -right-8 w-28 opacity-70 drop-shadow-[0_0_18px_rgba(201,179,230,0.5)] sm:w-48 sm:opacity-100 lg:right-4 lg:w-56" />

      <Reveal className="relative mx-auto max-w-4xl px-8 text-center sm:px-40 lg:px-16">
        <p className="font-accent text-2xl italic leading-snug text-lavender-soft sm:text-3xl lg:text-[2.3rem]">{closingMessage}</p>
        <Divider className="mt-6" />
      </Reveal>
    </section>
  );
}
