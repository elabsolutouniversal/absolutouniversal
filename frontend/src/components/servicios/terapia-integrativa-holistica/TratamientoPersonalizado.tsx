import { Compass, Heart, Sprout } from 'lucide-react';
import { tratamientoPersonalizado as data } from '@/data/servicios/terapia-holistica-integrativa/tratamientoPersonalizado';
import { Button, Divider, GoldParticles, IconBadge, LotusIcon, Reveal, SathyaCard, Section, SectionTitle } from '@/components/sathya';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const AREA_ICONS = {
  corazon: <Heart strokeWidth={1.6} />,
  brujula: <Compass strokeWidth={1.6} />,
  brote: <Sprout strokeWidth={1.6} />,
  loto: <LotusIcon />,
};

/**
 * "Tratamiento Personalizado con Péndulo Hebreo": va justo después del bloque "Tratamiento Personalizado"
 * (#tratamiento-personalizado) y antes de Beneficios. Continúa el mismo fondo marfil, sin corte visual.
 */
export default function TratamientoPersonalizado() {
  const { proceso } = data;

  return (
    <Section tone="ivory" width="lg" lotus={false} className="!pt-2 sm:!pt-4">
      {/* Bloque 1: encabezado */}
      <Reveal className="text-center">
        <SectionTitle as="h3" eyebrow={data.eyebrow} title={data.title} titleClassName="!text-[1.75rem] sm:!text-4xl" />
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft sm:text-justify">
          {data.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>

      {/* Bloque 2: puede orientarse a trabajar */}
      <div className="mt-12">
        <h4 className="text-center font-display text-2xl text-ink">{data.areasTitle}</h4>
        <Divider tone="light" size="sm" className="mt-3" />
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {data.areas.map((area, i) => (
            <li key={area.title}>
              <Reveal delay={i * 0.06} y={16} className="h-full">
                <SathyaCard lotus="sm" className="flex h-full items-start gap-4 p-5 sm:p-6">
                  <IconBadge size="md">{AREA_ICONS[area.icon]}</IconBadge>
                  <div>
                    <h5 className="font-display text-lg leading-snug text-ink sm:text-xl">{area.title}</h5>
                    <p className="mt-1.5 leading-relaxed text-ink-soft">{area.text}</p>
                  </div>
                </SathyaCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {/* Bloque 3: qué incluye (pasos numerados) */}
      <Reveal className="mt-12">
        <SathyaCard className="p-6 sm:p-8">
          <h4 className="text-center font-display text-2xl text-ink">{data.incluyeTitle}</h4>
          <Divider tone="light" size="sm" className="mt-3" />
          <ol className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-10">
            {data.incluye.map((step, i) => (
              <li key={step.title} className="flex items-start gap-4">
                <span
                  className="icon-orb h-11 w-11 shrink-0 font-display text-lg text-gold-light"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <p className="leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">{step.title}:</span> {step.text}
                </p>
              </li>
            ))}
          </ol>
        </SathyaCard>
      </Reveal>

      {/* Bloque 4: un proceso diseñado para ti (tarjeta destacada oscura, como la cinta del obsequio) */}
      <Reveal className="mt-12">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border-2 border-gold-light/90 bg-gradient-to-br from-plum-800 via-amethyst to-plum-800 px-6 py-10 text-center outline outline-1 outline-offset-[4px] outline-gold/60 shadow-[0_0_30px_-4px_rgba(243,214,138,0.5)] sm:px-12">
          <GoldParticles />
          <div className="relative">
            <h4 className="text-gold-gradient font-display text-2xl sm:text-3xl">{proceso.title}</h4>
            <Divider className="mt-3" />
            <div className="mx-auto mt-6 max-w-2xl space-y-3 text-lg leading-relaxed text-[#F4EAF7]">
              {proceso.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-2xl text-balance font-accent text-2xl font-medium italic leading-snug text-gold-light sm:text-3xl">
              {proceso.highlight}
            </p>
            <Button
              href={proceso.whatsappUrl}
              external
              size="lg"
              className="mt-8"
              icon={<WhatsAppIcon className="h-5 w-5" />}
              aria-label={`${proceso.buttonLabel} por WhatsApp (se abre en una pestaña nueva)`}
            >
              {proceso.buttonLabel}
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
