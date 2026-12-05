// src/components/TherapyPricing.tsx
"use client"
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import clsx from 'clsx';
import { Check, ShieldCheck } from 'lucide-react';
import { therapiesData } from '@/data/pricingTerapies/therapies';
import { MOSTRAR_SOLES } from '@/constants/precios';
import { Button, Divider, IconBadge, Reveal, Section, SathyaCard } from '@/components/sathya';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import type {
  TherapyPricingProps,
  SelectedPackage,
  TherapyCategory,
  PackageCardProps,
  ConfirmationModalProps,
  TherapyPackage
} from '@/types/therapy.types';

const formatPrice = (price: number, currency: string = "$ "): string => `${currency}${price}`;
const calculateSavings = (originalPrice?: number, currentPrice?: number): number => (!originalPrice || !currentPrice || originalPrice <= currentPrice) ? 0 : originalPrice - currentPrice;
const isValidTherapyCategory = (category: string): category is TherapyCategory => ['holistica', 'tarot', 'psico', 'pendulo'].includes(category);

// Botones de las tarjetas de precio: tamaño sm a todo el ancho, con menos espaciado de letras para que
// "Reservar Paquete Premium · $385" quepa en una línea (en móvil puede ir en dos, centrado)
const PACKAGE_BUTTON_CLASS = 'mt-auto w-full !gap-1.5 !px-3 !tracking-[0.02em] sm:!text-[0.8rem]';

const PACKAGE_ICON_PATHS: Record<string, string> = {
  'tarot-esencial': 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  'tarot-profunda': 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  'tarot-anual': 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
  'tarot-pregunta': 'M13 10V3L4 14h7v7l9-11h-7z',
  'tarot-express': 'M13 10V3L4 14h7v7l9-11h-7z',
  'pendulo-profundizacion': 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z',
};

// Modal de confirmación
const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  selectedPackage,
  onClose,
  onConfirm
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !selectedPackage) return null;

  const rows: [string, React.ReactNode][] = [
    ['Terapia:', selectedPackage.therapyName],
    ['Paquete:', selectedPackage.name],
    ['Duración:', selectedPackage.duration],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirmar-reserva-titulo"
    >
      <div className="card-gold w-full max-w-md overflow-hidden">
        <div className="bg-cosmic relative px-6 pb-6 pt-7 text-center">
          <IconBadge size="md" className="mb-3">
            <Check strokeWidth={2.5} />
          </IconBadge>
          <h3 id="confirmar-reserva-titulo" className="text-gold-gradient font-display text-2xl">
            Confirmar Reserva
          </h3>
        </div>

        <div className="p-6">
          <dl className="mb-6 space-y-3">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="text-right font-semibold text-ink">{value}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-gold/30 pt-4">
              <dt className="text-ink-soft">Total:</dt>
              <dd className="font-display text-2xl text-amethyst">{formatPrice(selectedPackage.price)}</dd>
            </div>
          </dl>

          <div className="space-y-3">
            <Button onClick={() => onConfirm(selectedPackage)} className="w-full" icon={<WhatsAppIcon className="h-5 w-5" />}>
              Confirmar por WhatsApp
            </Button>
            <Button onClick={onClose} className="w-full">
              Volver atrás
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Tarjeta de paquete
const PackageCard: React.FC<PackageCardProps> = ({
  package: pkg,
  therapyName,
  therapyId,
  onSelect
}) => {
  const hasDiscount = Boolean(pkg.originalPrice && pkg.originalPrice > pkg.price);
  const savings = calculateSavings(pkg.originalPrice, pkg.price);

  return (
    <SathyaCard
      as="article"
      className={clsx(
        'flex h-full flex-col transition-transform duration-300 hover:-translate-y-1',
        pkg.popular && 'shadow-[0_0_0_2px_#F3D68A,0_0_36px_-6px_rgba(243,214,138,0.6)]'
      )}
    >
      {pkg.popular && (
        <div className="absolute right-0 top-0 rounded-bl-xl bg-gradient-to-b from-[#FAE8B0] to-gold px-3 py-1 font-display text-xs font-semibold tracking-[0.15em] text-ink">
          RECOMENDADO
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="mb-4 text-center">
          <IconBadge size="md" className="mb-4">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d={PACKAGE_ICON_PATHS[pkg.id] ?? 'M5 13l4 4L19 7'} />
            </svg>
          </IconBadge>
          {pkg.eyebrow && (
            <p className="mb-1 font-display text-xs font-semibold tracking-[0.25em] text-gold-deep">{pkg.eyebrow}</p>
          )}
          <h3 className="font-display text-xl leading-snug text-ink">{pkg.name}</h3>
          {pkg.subtitle && <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gold-deep">{pkg.subtitle}</p>}
          <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gold-deep">{pkg.duration}</p>
          {pkg.description && <p className="mt-3 leading-relaxed text-ink-soft">{pkg.description}</p>}
        </div>

        <div className="my-5 text-center">
          {pkg.priceLabel ? (
            // Sin monto fijo (Paquete de Profundización): mismo estilo y tamaño que los precios
            <span className="font-display text-4xl text-amethyst">{pkg.priceLabel}</span>
          ) : (
            <div className="flex flex-wrap items-baseline justify-center gap-2">
              {pkg.isStartingPrice && <span className="mr-1 text-xl font-semibold text-ink-soft">Desde</span>}
              <span className="font-display text-4xl text-amethyst">{formatPrice(pkg.price)}</span>
              {MOSTRAR_SOLES && pkg.pricePEN != null ? (
                <span className="text-base text-ink-soft">dólares (S/. {pkg.pricePEN} soles)</span>
              ) : (
                <span className="text-base text-ink-soft">dólares</span>
              )}
              {hasDiscount && (
                <span className="text-lg text-ink-soft/70 line-through">{formatPrice(pkg.originalPrice!)}</span>
              )}
            </div>
          )}
          {hasDiscount && (
            <span className="mt-2 inline-block rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-sm font-semibold text-gold-deep">
              Ahorras {formatPrice(savings)}
            </span>
          )}
        </div>

        <div className="mb-6">
          <h4 className="mb-3 text-center font-display text-sm tracking-[0.2em] text-gold-deep">INCLUYE:</h4>
          <ul className="space-y-2">
            {pkg.includes.map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <Check className="mt-1 h-4 w-4 shrink-0 text-amethyst" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-ink-soft">
                  {/* Las partes entre **…** se destacan en dorado (p. ej. "de Obsequio") */}
                  {item.split(/\*\*(.+?)\*\*/).map((part, i) =>
                    i % 2 === 1 ? (
                      <strong key={i} className="font-semibold text-gold-deep">
                        {part}
                      </strong>
                    ) : (
                      part
                    )
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Nota + botón abajo: con mt-auto los botones quedan alineados entre tarjetas */}
        <div className="mt-auto">
          {pkg.note && (
            <p className="mb-6 border-t border-gold/50 pt-4 text-center font-medium italic leading-relaxed text-amethyst">
              {pkg.note}
            </p>
          )}
          {pkg.booking ? (
            // Botón propio (p. ej. Paquete Integral Premium): abre WhatsApp con su mensaje
            <Button
              href={pkg.booking.whatsappUrl}
              external
              size="sm"
              calendar
              className={PACKAGE_BUTTON_CLASS}
              aria-label={`${pkg.booking.label} por WhatsApp (se abre en una pestaña nueva)`}
            >
              {pkg.booking.label}
            </Button>
          ) : (
            <Button size="sm" onClick={() => onSelect(pkg, therapyName, therapyId)} className={PACKAGE_BUTTON_CLASS}>
              Reservar ahora
            </Button>
          )}
        </div>
      </div>
    </SathyaCard>
  );
};

const TherapyPricing: React.FC<TherapyPricingProps> = ({
  category = null,
  onPackageSelect,
  whatsappNumber = "51962305362",
  title,
  subtitle,
  show,
}) => {
  const [selectedPackage, setSelectedPackage] = useState<SelectedPackage | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  const therapiesToShow = useMemo(() => {
    if (category && isValidTherapyCategory(category)) {
      const therapy = therapiesData[category];
      return therapy ? { [category]: therapy } : {};
    }
    return therapiesData;
  }, [category]);

  const handleSelectPackage = useCallback((pkg: TherapyPackage, therapyName: string, therapyId: string) => {
    setSelectedPackage({ ...pkg, therapyName, therapyId });
    setShowModal(true);
    onPackageSelect?.({ ...pkg, therapyName, therapyId });
  }, [onPackageSelect]);

  const handleWhatsAppContact = useCallback((selectedPkg: SelectedPackage) => {
    const message = `🌟 ¡Hola! Estoy interesado/a en reservar una sesión:\n\n📋 *Detalles de la sesión:*\n• Terapia: ${selectedPkg.therapyName}\n• Paquete: ${selectedPkg.name}\n• Duración: ${selectedPkg.duration}\n• Inversión: ${formatPrice(selectedPkg.price)}\n\n¿Cuándo podríamos coordinar la cita? ✨`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  }, [whatsappNumber]);

  const closeModal = useCallback(() => setShowModal(false), []);

  if (Object.keys(therapiesToShow).length === 0) {
    return (
      <Section tone="cream" width="sm" className="text-center">
        <SathyaCard className="p-8">
          <h2 className="mb-4 font-display text-2xl text-ink">🔍 Terapia no encontrada</h2>
          <p className="text-ink-soft">La categoría solicitada no existe o no está disponible.</p>
        </SathyaCard>
      </Section>
    );
  }

  return (
    <Section tone="cosmic">
      <header className="mb-14 text-center">
        {category && therapiesData[category] ? (
          <>
            <h2 className="text-gold-gradient font-display text-4xl md:text-5xl">{title ?? therapiesData[category].name}</h2>
            <Divider className="mt-4" />
            {(subtitle ?? therapiesData[category].subtitle) && (
              <p className="mt-4 font-display text-xl text-lavender-soft sm:text-2xl">{subtitle ?? therapiesData[category].subtitle}</p>
            )}
            <p className="mx-auto mt-4 max-w-3xl font-accent text-xl italic text-cream/90 sm:text-2xl">
              {therapiesData[category].description}
            </p>
          </>
        ) : (
          <>
            <h2 className="text-gold-gradient font-display text-4xl">Nuestras Terapias</h2>
            <Divider className="mt-4" />
            <p className="mx-auto mt-4 max-w-3xl font-accent text-xl italic text-cream/90">
              Descubre las diferentes modalidades terapéuticas que ofrecemos
            </p>
          </>
        )}
      </header>

      {Object.values(therapiesToShow).map((therapy) => (
        <div key={therapy.id} className="mb-16 last:mb-0">
          {!category && (
            <div className="mb-12 text-center">
              <h3 className="text-gold-gradient font-display text-3xl">{therapy.name}</h3>
              {therapy.subtitle && <p className="mt-2 font-display text-xl text-lavender-soft">{therapy.subtitle}</p>}
              <p className="mx-auto mt-3 max-w-3xl text-lg text-cream/85">{therapy.description}</p>
            </div>
          )}

          {(() => {
            // `show` elige qué tarjetas mostrar; con una sola, va centrada y más ancha
            const packages = show ? therapy.packages.filter((pkg) => pkg.priceKey && show.includes(pkg.priceKey)) : therapy.packages;
            return (
              // Filas centradas: con 5 tarjetas quedan 3 arriba y 2 centradas abajo; con 2, lado a lado
              <div
                className={clsx(
                  'flex flex-wrap justify-center gap-8',
                  packages.length === 1 && 'mx-auto max-w-[500px]',
                  packages.length === 2 && 'mx-auto max-w-[1000px]'
                )}
              >
                {packages.map((pkg, i) => (
                  // El id va en el contenedor sin animación (el ancla no se mueve). Sin h-full aquí: en flex,
                  // el estiramiento iguala la altura de las tarjetas de cada fila
                  <div
                    key={pkg.id}
                    id={pkg.anchorId}
                    className={clsx(
                      'w-full scroll-mt-6',
                      packages.length > 1 && 'md:w-[calc(50%-1rem)]',
                      packages.length > 2 && 'lg:w-[calc((100%-4rem)/3)]'
                    )}
                  >
                    <Reveal delay={i * 0.08} className="h-full">
                      <PackageCard package={pkg} therapyName={therapy.name} therapyId={therapy.id} onSelect={handleSelectPackage} />
                    </Reveal>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      ))}

      <div className="card-gold-dark mx-auto mt-16 max-w-2xl p-8 text-center md:p-10">
        <IconBadge size="md" className="mb-4">
          <ShieldCheck strokeWidth={1.6} />
        </IconBadge>
        <h3 className="mb-2 font-display text-xl text-gold-light">Sesiones Confidenciales</h3>
        <p className="text-cream/85">
          Todas las sesiones se realizan en un espacio seguro y de confianza con absoluta reserva.
        </p>
      </div>

      <ConfirmationModal
        isOpen={showModal}
        selectedPackage={selectedPackage}
        onClose={closeModal}
        onConfirm={handleWhatsAppContact}
      />
    </Section>
  );
};

export default TherapyPricing;
