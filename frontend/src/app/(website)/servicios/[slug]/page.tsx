// app/(website)/servicios/[slug]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PenduloHebreo from '@/components/servicios/pendulo/PenduloHebreo';
import { galleryData, penduloData } from '@/data/servicios/pendulo';
import { servicios } from '@/data/servicios/servicios';
import TarotPredictivo from '@/components/servicios/tarotPredictivo/TarotPredictivo';
import TerapiaIntegrativaHolistica from '@/components/servicios/terapia-integrativa-holistica/TerapiaIntegrativa-Holistica';
import TarotAkashico from '@/components/servicios/tarotAkashico/TarotAkashico';

const componentBySlug: Record<string, React.ComponentType> = {
  'sanacion-integrativa-holistica': TerapiaIntegrativaHolistica,
  'tarot-predictivo': TarotPredictivo,
  'pendulo-hebreo': PenduloHebreo,
  'tarot-akashico': TarotAkashico,
};

// Si quieres SSG para estos slugs
export function generateStaticParams() {
  return Object.keys(componentBySlug).map((slug) => ({ slug }));
}

// Opcional: evita params dinámicos fuera de la lista
export const dynamicParams = false; // o true si quieres permitir otros slugs

type Params = { slug: string };

// Metadata propia por subpágina (las que no figuran heredan la metadata general del sitio)
const PENDULO_TITLE = 'Terapia con Péndulo Hebreo | El Absoluto Universal';
const TAROT_TITLE = 'Tarot Arquetipal - Predictivo Terapéutico | El Absoluto Universal';
const TAROT_DESCRIPTION =
  'Tarot Arquetipal - Predictivo Terapéutico: el Tarot no dicta tu destino, te muestra cómo estás creándolo, para que puedas transformarlo. Sesiones para orientación, toma de decisiones y guía espiritual.';
const tarotService = servicios.find((s) => s.slug === 'tarot-predictivo');

const metadataBySlug: Partial<Record<string, Metadata>> = {
  'tarot-predictivo': {
    title: TAROT_TITLE,
    description: TAROT_DESCRIPTION,
    alternates: { canonical: '/servicios/tarot-predictivo' },
    openGraph: {
      title: TAROT_TITLE,
      description: TAROT_DESCRIPTION,
      url: 'https://www.absolutouniversal.com/servicios/tarot-predictivo',
      siteName: 'El Absoluto Universal',
      ...(tarotService && { images: [{ url: tarotService.image, alt: tarotService.title }] }),
    },
  },
  'pendulo-hebreo': {
    title: PENDULO_TITLE,
    description: penduloData.description,
    alternates: { canonical: '/servicios/pendulo-hebreo' },
    openGraph: {
      title: PENDULO_TITLE,
      description: penduloData.description,
      url: 'https://www.absolutouniversal.com/servicios/pendulo-hebreo',
      siteName: 'El Absoluto Universal',
      images: [{ url: galleryData.images[0].url, alt: galleryData.images[0].alt }],
    },
  },
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  return metadataBySlug[slug] ?? {};
}

export default async function ServicioIndividualPage({
  params,
}: {
  params: Promise<Params>; // 👈 Nota: Promise
}) {
  const { slug } = await params; // 👈 await obligatorio
  const Componente = componentBySlug[slug];

  if (!Componente) notFound();

  // Cada subpágina ocupa todo el ancho con sus propias secciones del sistema SATHYA
  return (
    <div className="sathya">
      <Componente />
    </div>
  );
}
