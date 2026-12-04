import type { BeneficioTerapiaIntegrativa } from '@/types/servicios/terapia-integrativa-holistica';
import { SathyaCard } from '@/components/sathya';

export default function CardBeneficio({ icon, titulo, descripcion }: BeneficioTerapiaIntegrativa) {
  return (
    <SathyaCard className="group h-full p-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:p-8">
      <div
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold-light/80 bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)] shadow-[0_0_0_3px_rgba(201,150,63,0.22)] transition-transform duration-300 group-hover:scale-110 [&>svg]:m-0 [&>svg]:h-7 [&>svg]:w-7 [&>svg]:text-gold-light"
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="mb-3 font-display text-xl text-ink">{titulo}</h3>
      <p className="leading-relaxed text-ink-soft">{descripcion}</p>
    </SathyaCard>
  );
}
