'use client';

import React from 'react';
import { SITE_LOGO_ALT, SITE_LOGO_URL } from '@/constants/siteLogo';
import Image from 'next/image';
import { Facebook, Instagram } from 'lucide-react';
import { Divider, IconBadge } from '@/components/sathya';

// Iconos TikTok y YouTube
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/tarotdeoshodahiana/?locale=es_LA', Icon: Facebook },
  { name: 'Instagram', href: 'https://www.instagram.com/absoluto_universal?igsh=ZGM5Nnp5cmU0NHg4', Icon: Instagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@absoluto_universal?is_from_webapp=1&sender_device=pc', Icon: TikTokIcon },
  { name: 'YouTube', href: 'https://www.youtube.com/@absolutouniversal', Icon: YoutubeIcon },
];

export default function SocialAside() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lógica de la newsletter aquí
  };

  return (
    <aside className="card-gold space-y-6 p-6">
      {/* Perfil del autor */}
      <div className="flex flex-col items-center space-y-3">
        <Image
          src="https://res.cloudinary.com/dhhjcvwll/image/upload/v1753150894/about-profile_kuacih.jpg"
          alt="Dahiana Velasquez"
          width={120}
          height={120}
          className="rounded-full shadow-[0_0_0_2px_#C9963F,0_0_0_6px_rgba(201,150,63,0.15)]"
        />
        <p className="text-center text-ink-soft">
          Psicóloga, Psicoterapeuta Holística<br />
          y Especialista en Sanación Energética
        </p>
        <p className="text-center font-semibold text-ink">Dahiana Velasquez — Lima, Perú</p>
      </div>

      <div>
        <h2 className="text-center font-display text-lg text-ink">Siguenos en nuestras redes</h2>
        <Divider tone="light" size="sm" className="mt-2" />
      </div>

      {/* Enlaces sociales */}
      <ul className="space-y-3">
        {SOCIAL_LINKS.map(({ name, href, Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-gold-dark flex items-center gap-3 px-4 py-2.5 font-semibold text-gold-light transition-transform hover:-translate-y-0.5"
            >
              <IconBadge size="sm" className="!h-9 !w-9 [&>svg]:!h-4 [&>svg]:!w-4">
                <Icon className="h-4 w-4" />
              </IconBadge>
              {name}
            </a>
          </li>
        ))}
      </ul>

      {/* Logo de la página */}
      <div className="flex justify-center">
        <Image
          src={SITE_LOGO_URL}
          alt={SITE_LOGO_ALT}
          width={300}
          height={300}
          className="h-auto w-60 max-w-full rounded-2xl object-contain shadow-[0_0_0_1px_#C9963F] sm:w-[300px] lg:w-60 xl:w-[300px]"
        />
      </div>

      {/* CTA Comunidad */}
      <div className="rounded-xl border border-gold/40 bg-cream p-4 text-center">
        <span className="font-semibold text-ink">✨ Únete a mi comunidad</span>
        <p className="mt-1 text-sm text-ink-soft">Tips diarios de sanación y bienestar</p>
      </div>

      {/* Newsletter semanal */}
      <div>
        <h4 className="mb-2 font-semibold text-ink">Newsletter semanal</h4>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="email" placeholder="Tu email" aria-label="Tu email" className="input-sathya" />
          <button className="btn-sathya w-full">Suscribirme</button>
        </form>
      </div>
    </aside>
  );
}
