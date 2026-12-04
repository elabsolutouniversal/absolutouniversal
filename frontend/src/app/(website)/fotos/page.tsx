import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/sathya';
import SimpleGallery from '@/components/servicios/pendulo/SimpleGalery';
import { photoCategories } from '@/data/fotos';

const TITLE = 'Galería de Fotos';
const SUBTITLE = 'Conoce más sobre nuestras sesiones y terapias';
const META_TITLE = 'Galería de Fotos | El Absoluto Universal';
const META_DESCRIPTION =
  'Galería de fotos de Absoluto Universal: sesiones de Péndulo Hebreo, terapias de sanación energética y el espacio de consulta.';

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: '/fotos' },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: 'https://www.absolutouniversal.com/fotos',
    siteName: 'El Absoluto Universal',
    ...(photoCategories[0]?.images[0] && {
      images: [{ url: photoCategories[0].images[0].url, alt: photoCategories[0].images[0].alt }],
    }),
  },
};

// Galería de fotos: una sección por categoría, con el mismo visor y el tratamiento de SathyaPhoto
export default function FotosPage() {
  return (
    <div className="sathya min-h-screen">
      <PageHero eyebrow="Galería" title={TITLE} subtitle={SUBTITLE} />
      {photoCategories.map((category) => (
        <Section key={category.id} id={category.id} tone="ivory" width="lg">
          <SimpleGallery data={{ title: category.title, images: category.images }} headingAs="h2" />
        </Section>
      ))}
    </div>
  );
}
