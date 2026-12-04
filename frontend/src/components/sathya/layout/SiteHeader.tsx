'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';
import { SITE_LOGO_MARK_URL } from '@/constants/siteLogo';
import { BookingButton } from '../Button';
import { Star4 } from '../ornaments';

const NAV_LINKS = [
  { href: '/home', label: 'Inicio' },
  { href: '/servicios', label: 'Servicios Especiales' },
  { href: '/servicios/sanacion-integrativa-holistica', label: 'Método SATHYA' },
  { href: '/sobre-mi', label: 'Sobre mí' },
  { href: '/testimonios', label: 'Testimonios' },
  { href: '/contacto', label: 'Contacto' },
];

const SATHYA_PATH = '/servicios/sanacion-integrativa-holistica';

// Scroll de la ventana como store externo: el header es transparente arriba y sólido al bajar
const subscribeScroll = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};
const getScrolled = () => window.scrollY > 8;
const getScrolledServer = () => false;

function isActive(pathname: string, href: string) {
  if (href === '/home') return pathname === '/' || pathname === '/home';
  if (href === '/servicios') return pathname === '/servicios' || (pathname.startsWith('/servicios/') && pathname !== SATHYA_PATH);
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname() ?? '';
  // Ruta en la que se abrió el menú móvil: al cambiar de página deja de coincidir y el menú se cierra solo
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getScrolledServer);
  const solid = scrolled || open;
  const setOpen = (value: boolean | ((prev: boolean) => boolean)) =>
    setOpenOn((prevPath) => {
      const next = typeof value === 'function' ? value(prevPath === pathname) : value;
      return next ? pathname : null;
    });

  // Cierra el menú móvil con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={clsx(
        // Fijo sobre el hero: transparente arriba; negro semitransparente con blur al hacer scroll o con el menú abierto
        'sathya fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        solid
          ? 'border-gold/20 bg-black/70 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md'
          : 'border-transparent bg-transparent'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Logo */}
        <Link href="/home" className="flex min-w-0 items-center gap-3">
          <Image
            src={SITE_LOGO_MARK_URL}
            alt="Logo de Absoluto Universal"
            width={64}
            height={64}
            className="h-12 w-12 shrink-0 rounded-lg shadow-[0_0_0_1px_rgba(243,214,138,0.6),0_0_16px_-2px_rgba(243,214,138,0.35)] sm:h-14 sm:w-14"
            priority
          />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="text-gold-gradient whitespace-nowrap font-display text-[1.05rem] tracking-wide sm:text-xl">
              ABSOLUTO UNIVERSAL
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 whitespace-nowrap font-display text-[0.58rem] uppercase tracking-[0.24em] text-lavender-soft sm:text-[0.66rem]">
              <Star4 className="h-2.5 w-2.5 text-gold-light" />
              Psico Educación Consciente
            </span>
          </span>
        </Link>

        {/* Navegación de escritorio */}
        <nav aria-label="Principal" className="hidden lg:flex lg:items-center lg:gap-6">
          <span className="h-9 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent" aria-hidden="true" />
          <ul className="flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={clsx(
                      'relative whitespace-nowrap py-2 text-[0.98rem] transition-colors duration-200',
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:bg-gradient-to-r after:from-transparent after:via-gold-light after:to-transparent after:transition-transform after:duration-300',
                      active
                        ? 'font-semibold text-gold-light after:scale-x-100'
                        : 'text-cream/85 after:scale-x-0 hover:text-gold-light hover:after:scale-x-100'
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <BookingButton size="sm" className="hidden xl:inline-flex" />

        {/* Hamburguesa (móvil y tablet) */}
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-light transition-colors hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-gold-light lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {/* Menú móvil */}
      <nav
        id="menu-movil"
        aria-label="Principal (móvil)"
        hidden={!open}
        className="border-t border-gold/20 bg-black/90 px-4 pb-6 pt-2 sm:px-6 lg:hidden"
      >
        <ul className="mx-auto max-w-md">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} className="border-b border-gold/15">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={clsx(
                    'flex items-center justify-between py-3.5 text-lg',
                    active ? 'font-semibold text-gold-light' : 'text-cream/90 hover:text-gold-light'
                  )}
                >
                  {link.label}
                  {active && <Star4 className="h-3 w-3 text-gold-light" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mx-auto mt-6 max-w-md">
          <BookingButton className="w-full" />
        </div>
      </nav>
    </header>
  );
}
