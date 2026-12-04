'use client';

import { useRef, useState } from 'react';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight, MapPin, MessageSquare, Quote, Star } from 'lucide-react';
import { Button } from '../Button';
import { Lotus } from '../ornaments';
import { SectionTitle } from '../SectionTitle';
import { usePagination } from '@/hooks/usePagination';
import { ITestimonio } from '@/types/testimonios/testimonio';
import { SathyaCard } from '@/components/sathya';

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={clsx('inline-flex gap-0.5', className)} role="img" aria-label={`${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={clsx('h-4 w-4', i < rating ? 'fill-gold text-gold' : 'text-gold/40')}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

const MAX_LENGTH = 280;

function TestimonialCard({ testimonio }: { testimonio: ITestimonio }) {
  const [expanded, setExpanded] = useState(false);
  const needsTruncation = testimonio.contenido.length > MAX_LENGTH;
  const text =
    needsTruncation && !expanded ? `${testimonio.contenido.substring(0, MAX_LENGTH).trim()}…` : testimonio.contenido;
  const initials = testimonio.nombre
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <SathyaCard as="article" className="flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between">
        <Quote className="h-8 w-8 text-lavender" aria-hidden="true" />
        <Stars rating={testimonio.rating ?? 5} />
      </div>

      <blockquote className="mt-4 whitespace-pre-line text-[1.05rem] leading-relaxed text-ink-soft">“{text}”</blockquote>

      {needsTruncation && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-3 self-start text-sm font-semibold tracking-wide text-gold-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold-deep"
        >
          {expanded ? 'Ver menos' : 'Ver más'}
        </button>
      )}

      <footer className="mt-auto flex items-center gap-3 border-t border-gold/25 pt-5">
        <span
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0,#2A1240)] font-display text-sm text-gold-light"
          aria-hidden="true"
        >
          {initials}
        </span>
        <div className="leading-tight">
          <p className="font-semibold text-ink">{testimonio.nombre}</p>
          {(testimonio.rol || testimonio.fecha) && (
            <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-soft">
              {testimonio.rol && <MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
              {[testimonio.rol, testimonio.fecha].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </footer>
    </SathyaCard>
  );
}

type TestimonialsSectionProps = {
  testimonios: ITestimonio[];
  itemsPerPage?: number;
  title?: string;
  subtitle?: string;
  /** Muestra el botón "Ver todos los testimonios" (→ /testimonios) */
  showAllLink?: boolean;
  /** false cuando la página ya muestra el título en su hero */
  showHeader?: boolean;
  /** false: muestra solo los primeros `itemsPerPage`, sin paginación (p. ej. en el home) */
  paginate?: boolean;
};

// Testimonios con paginación (antes TestimoniosSection), mismos datos con el estilo SATHYA.
// Se usa en home, sobre-mi y testimonios.
export default function TestimonialsSection({
  testimonios,
  itemsPerPage = 6,
  title = 'Testimonios de nuestros clientes',
  subtitle = 'Experiencias reales de personas que han encontrado claridad y transformación',
  showAllLink = false,
  showHeader = true,
  paginate = true,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { currentItems, currentPage, totalPages, goToPage } = usePagination({ items: testimonios, itemsPerPage });

  const rated = testimonios.filter((t) => t.rating !== undefined);
  const average = rated.length ? Math.round(rated.reduce((acc, t) => acc + (t.rating ?? 0), 0) / rated.length) : 5;

  const changePage = (page: number) => {
    goToPage(page);
    sectionRef.current?.scrollIntoView({ block: 'start' });
  };

  const pageButton =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-[0.95rem] transition-colors disabled:cursor-not-allowed disabled:opacity-40';

  if (testimonios.length === 0) {
    return (
      <section className="bg-cream-paper py-16 text-center">
        <MessageSquare className="mx-auto mb-4 h-14 w-14 text-lavender" aria-hidden="true" />
        <h2 className="font-display text-2xl text-ink">No hay testimonios disponibles</h2>
        <p className="mt-2 text-ink-soft">Sé el primero en compartir tu experiencia con nosotros.</p>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="bg-cream-paper relative scroll-mt-20 overflow-hidden py-16 sm:py-24" id="testimonios">
      <Lotus variant="line" className="pointer-events-none absolute -left-12 top-6 hidden w-60 -rotate-12 text-lavender/60 sm:block" />
      <Lotus variant="line" className="pointer-events-none absolute -right-12 top-6 hidden w-60 rotate-12 text-lavender/60 sm:block" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {showHeader && <SectionTitle eyebrow="Testimonios" title={title} subtitle={subtitle} />}

        <div className={clsx(showHeader && 'mt-10', 'flex items-center justify-center gap-8 sm:gap-12')}>
          <div className="text-center">
            <p className="font-display text-4xl text-ink">{testimonios.length}+</p>
            <p className="mt-1 text-ink-soft">Testimonios</p>
          </div>
          <span className="h-14 w-px bg-gradient-to-b from-transparent via-gold to-transparent" aria-hidden="true" />
          <div className="text-center">
            <Stars rating={average} className="[&>svg]:h-6 [&>svg]:w-6" />
            <p className="mt-1 text-ink-soft">Calificación promedio</p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {currentItems.map((t) => (
            <TestimonialCard key={`${t.nombre}-${t.contenido.slice(0, 24)}`} testimonio={t} />
          ))}
        </div>

        {paginate && totalPages > 1 && (
          <nav aria-label="Páginas de testimonios" className="mt-12 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              className={clsx(pageButton, 'border-gold/60 text-ink hover:bg-gold/15')}
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => changePage(page)}
                aria-current={page === currentPage ? 'page' : undefined}
                aria-label={`Página ${page}`}
                className={clsx(
                  pageButton,
                  page === currentPage
                    ? 'border-gold bg-gradient-to-b from-[#FAE8B0] to-gold font-semibold text-ink'
                    : 'border-gold/60 text-ink hover:bg-gold/15'
                )}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className={clsx(pageButton, 'border-gold/60 text-ink hover:bg-gold/15')}
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {paginate && (
          <p className="mt-4 text-center text-sm text-ink-soft">
            Mostrando {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, testimonios.length)} de{' '}
            {testimonios.length} testimonios
          </p>
        )}

        {showAllLink && (
          <div className="mt-8 text-center">
            <Button href="/testimonios" arrow>
              Ver todos los testimonios
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
