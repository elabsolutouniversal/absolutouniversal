import Image from 'next/image';
import Link from 'next/link';
import { Mail, MessageCircle } from 'lucide-react';
import { SITE_LOGO_MARK_URL } from '@/constants/siteLogo';
import { WHATSAPP_BOOKING_URL, WHATSAPP_DISPLAY } from '@/constants/booking';
import { socialMediaData } from '@/data/RedesSocialesData';
import { correoContacto, mailtoContacto } from '@/data/contacto';
import { BookingButton } from '../Button';
import { Divider } from '../Divider';
import { GoldParticles, SmokeWisps } from '../ornaments';

const FOOTER_COLUMNS = [
  {
    title: 'Navegación',
    links: [
      { href: '/home', label: 'Inicio' },
      { href: '/sobre-mi', label: 'Sobre mí' },
      { href: '/fotos', label: 'Fotos' },
      { href: '/psicoeducacion', label: 'Psicoeducación' },
      { href: '/testimonios', label: 'Testimonios' },
      { href: '/tienda', label: 'Tienda' },
      { href: '/contacto', label: 'Contacto' },
    ],
  },
  {
    title: 'Servicios Especiales',
    links: [
      { href: '/servicios', label: 'Servicios Especiales' },
      { href: '/servicios/sanacion-integrativa-holistica', label: 'Método SATHYA' },
      { href: '/servicios/tarot-predictivo', label: 'Tarot con Enfoque Terapéutico' },
      { href: '/servicios/tarot-akashico', label: 'Registros Akáshicos' },
    ],
  },
];

const headingClass = 'font-display text-sm uppercase tracking-[0.25em] text-gold-light';
const linkClass = 'text-cream/80 transition-colors hover:text-gold-light';

export default function SiteFooter() {
  return (
    <footer className="sathya bg-cosmic relative overflow-hidden text-cream/85">
      <GoldParticles className="opacity-50" />
      <SmokeWisps />
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:gap-12">
        {/* Marca */}
        <div>
          <Link href="/home" className="inline-flex items-center gap-3">
            <Image
              src={SITE_LOGO_MARK_URL}
              alt="Logo de Absoluto Universal"
              width={64}
              height={64}
              className="h-14 w-14 rounded-lg shadow-[0_0_0_1px_rgba(243,214,138,0.6)]"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-gold-gradient font-display text-lg">ABSOLUTO UNIVERSAL</span>
              <span className="font-display text-[0.65rem] uppercase tracking-[0.24em] text-lavender-soft">
                Psico Educación Consciente
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs font-accent text-lg italic leading-relaxed text-lavender-soft">
            Psicoterapia holística y servicios espirituales para acompañarte a sanar, comprender y reconectar con tu esencia.
          </p>
        </div>

        {/* Enlaces */}
        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className={headingClass}>{col.title}</h2>
            <ul className="mt-5 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Datos de contacto (la página completa está en /contacto) */}
        <section id="contacto" className="scroll-mt-28" aria-labelledby="contacto-titulo">
          <h2 id="contacto-titulo" className={headingClass}>
            Contacto
          </h2>
          <a
            href={WHATSAPP_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-5 inline-flex items-center gap-2 ${linkClass}`}
          >
            <MessageCircle className="h-5 w-5 text-gold-light" aria-hidden="true" />
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href={mailtoContacto} className={`mt-3 flex items-center gap-2 break-all ${linkClass}`}>
            <Mail className="h-5 w-5 shrink-0 text-gold-light" aria-hidden="true" />
            {correoContacto}
          </a>
          <div className="mt-5">
            <BookingButton size="sm" />
          </div>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Redes sociales">
            {socialMediaData.map((media) => {
              const Icon = media.icon;
              return (
                <li key={media.id}>
                  <a
                    href={media.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${media.name} (se abre en una pestaña nueva)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-gold-light transition-all hover:-translate-y-0.5 hover:bg-gold/15 hover:shadow-[0_0_16px_-2px_rgba(243,214,138,0.5)]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="relative border-t border-gold/20">
        <Divider size="sm" className="-mt-1.5" />
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-cream/65 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} El Absoluto Universal · Todos los derechos reservados.</p>
          <Link href="/intranet" className="transition-colors hover:text-gold-light">
            Intranet
          </Link>
        </div>
      </div>
    </footer>
  );
}
