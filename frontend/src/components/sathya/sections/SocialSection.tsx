import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { GoldParticles } from '../ornaments';
import { IconBadge } from '../IconBadge';
import { Reveal } from '../Reveal';
import { SectionTitle } from '../SectionTitle';
import { SITE_LOGO_ALT, SITE_LOGO_URL } from '@/constants/siteLogo';
import { socialMediaData } from '@/data/RedesSocialesData';

// Redes sociales (antes SocialMediaSimple). Se usa en home y sobre-mi, mismos datos con el estilo SATHYA
export default function SocialSection() {
  return (
    <section className="bg-cosmic relative overflow-hidden py-16 sm:py-20">
      <GoldParticles />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          tone="dark"
          eyebrow="Redes Sociales"
          title="Conecta conmigo"
          subtitle="Sígueme en mis redes sociales para estar al día con contenido sobre bienestar, psicología y transformación personal."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
          <Reveal className="mx-auto text-center">
            <Image
              src={SITE_LOGO_URL}
              alt={SITE_LOGO_ALT}
              width={256}
              height={256}
              className="mx-auto h-52 w-52 rounded-2xl object-contain shadow-[0_0_0_1px_rgba(243,214,138,0.7),0_0_40px_-6px_rgba(243,214,138,0.45)] sm:h-64 sm:w-64"
            />
            <p className="mt-5 max-w-xs font-accent text-lg italic text-lavender-soft">
              ¡Conectemos y compartamos este viaje de transformación juntos!
            </p>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {socialMediaData.map((media, i) => {
              const Icon = media.icon;
              return (
                <li key={media.id}>
                  <Reveal delay={i * 0.08}>
                    <a
                      href={media.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-gold-dark group flex items-center gap-4 px-5 py-4 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                    >
                      <IconBadge size="sm">
                        <Icon className="h-6 w-6" />
                      </IconBadge>
                      <span className="flex-1">
                        <span className="block font-display text-lg text-gold-light">{media.name}</span>
                        <span className="block text-cream/75">@{media.username}</span>
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-gold-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
