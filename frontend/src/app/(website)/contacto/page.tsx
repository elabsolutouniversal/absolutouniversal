import type { Metadata } from 'next';
import { Clock, CreditCard, Globe2, Mail, MapPin, Video } from 'lucide-react';
import ContactForm from '@/components/contacto/ContactForm';
import FAQSection from '@/components/FAQ';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { Button, IconBadge, PageHero, Reveal, Section, SocialSection, SathyaCard } from '@/components/sathya';
import { WHATSAPP_BOOKING_URL, WHATSAPP_DISPLAY } from '@/constants/booking';
import { SITE_LOGO_ALT, SITE_OG_IMAGE_URL } from '@/constants/siteLogo';
import {
  contactoHero,
  correoContacto,
  datosAtencion,
  faqsContacto,
  mailtoContacto,
  MOSTRAR_DATOS_PENDIENTES,
  MOSTRAR_FAQ_CONTACTO,
  type DatoAtencion,
} from '@/data/contacto';

// Los datos sin confirmar (horario, medios de pago, atención presencial) quedan ocultos hasta activar el flag
const datosVisibles = datosAtencion.filter((dato) => MOSTRAR_DATOS_PENDIENTES || !dato.pendiente);

const DESCRIPTION =
  'Escríbeme por WhatsApp o desde el formulario para reservar tu sesión de Método SATHYA, Tarot terapéutico, Registros Akáshicos o Péndulo Hebreo. Atención online e internacional.';

export const metadata: Metadata = {
  title: 'Contacto | El Absoluto Universal',
  description: DESCRIPTION,
  alternates: { canonical: '/contacto' },
  openGraph: {
    title: 'Contacto | El Absoluto Universal',
    description: DESCRIPTION,
    url: 'https://www.absolutouniversal.com/contacto',
    siteName: 'El Absoluto Universal',
    images: [{ url: SITE_OG_IMAGE_URL, width: 1200, height: 630, alt: SITE_LOGO_ALT }],
  },
};

const ICONOS: Record<DatoAtencion['icon'], React.ReactNode> = {
  online: <Video strokeWidth={1.6} />,
  horario: <Clock strokeWidth={1.6} />,
  internacional: <Globe2 strokeWidth={1.6} />,
  correo: <Mail strokeWidth={1.6} />,
  pago: <CreditCard strokeWidth={1.6} />,
  presencial: <MapPin strokeWidth={1.6} />,
};

export default function ContactoPage() {
  return (
    <div className="sathya">
      <PageHero eyebrow="Contacto" title={contactoHero.title} subtitle={contactoHero.subtitle}>
        <div className="flex flex-col items-center gap-3">
          <Button
            href={WHATSAPP_BOOKING_URL}
            external
            arrow
            size="lg"
            aria-label={`Escríbeme por WhatsApp al ${WHATSAPP_DISPLAY} (se abre en una pestaña nueva)`}
          >
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="h-6 w-6" />
              Escríbeme por WhatsApp
            </span>
          </Button>
          <p className="text-cream/80">{WHATSAPP_DISPLAY}</p>
        </div>
      </PageHero>

      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          {/* Formulario */}
          <Reveal>
            <SathyaCard className="p-6 sm:p-9">
              <h2 className="font-display text-2xl text-ink sm:text-3xl">Envíame tu mensaje</h2>
              <div className="mb-6 mt-3 h-px w-24 bg-gradient-to-r from-gold to-transparent" aria-hidden="true" />
              <ContactForm />

              {/* Opción secundaria: correo */}
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-gold/30 pt-6">
                <Mail className="h-5 w-5 shrink-0 text-amethyst" aria-hidden="true" />
                <p className="text-ink-soft">¿Prefieres escribir por correo?</p>
                <a
                  href={mailtoContacto}
                  className="font-semibold text-amethyst underline decoration-gold/60 underline-offset-4 transition-colors hover:text-ink"
                >
                  {correoContacto}
                </a>
              </div>
            </SathyaCard>
          </Reveal>

          {/* Datos de atención: sin estirarse a la altura del formulario; en escritorio queda fijo al bajar */}
          <Reveal delay={0.1} className="lg:sticky lg:top-28 lg:self-start">
            <section aria-labelledby="atencion-titulo" className="card-gold-dark p-6 sm:p-8">
              <h2 id="atencion-titulo" className="text-gold-gradient font-display text-2xl">
                Atención
              </h2>
              <ul className="mt-6 space-y-5">
                {datosVisibles.map((dato) => (
                  <li key={dato.titulo} className="flex items-start gap-4">
                    <IconBadge size="sm">{ICONOS[dato.icon]}</IconBadge>
                    <div>
                      <p className="font-semibold text-gold-light">{dato.titulo}</p>
                      {dato.href ? (
                        <a href={dato.href} className="text-cream/90 underline decoration-gold/50 underline-offset-4 hover:text-gold-light">
                          {dato.detalle}
                        </a>
                      ) : (
                        <p className="text-cream/85">{dato.detalle}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Acceso directo a WhatsApp */}
              <div className="mt-7 border-t border-gold/30 pt-6 text-center">
                <p className="font-accent text-lg italic text-cream/90">¿Prefieres escribirme directamente?</p>
                <Button
                  href={WHATSAPP_BOOKING_URL}
                  external
                  className="mt-4 w-full"
                  icon={<WhatsAppIcon className="h-5 w-5" />}
                  aria-label={`Escríbeme por WhatsApp al ${WHATSAPP_DISPLAY} (se abre en una pestaña nueva)`}
                >
                  WhatsApp
                </Button>
                <p className="mt-2 text-sm text-cream/75">{WHATSAPP_DISPLAY}</p>
              </div>
            </section>
          </Reveal>
        </div>
      </Section>

      <SocialSection />

      {MOSTRAR_FAQ_CONTACTO && <FAQSection faqs={faqsContacto} subtitulo="Lo que más me preguntan antes de reservar" />}
    </div>
  );
}
