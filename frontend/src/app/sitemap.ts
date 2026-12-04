import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/constants/site';
import { courses } from '@/data/servicios/cursos';

// Páginas públicas reales (/ redirige a /home; /intranet es privada y no se indexa).
// Si se agrega una subpágina en servicios/[slug] o una página nueva, súmala aquí.
const PAGES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/home', priority: 1, changeFrequency: 'weekly' },
  { path: '/servicios/sanacion-integrativa-holistica', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/servicios', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/servicios/tarot-predictivo', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/servicios/tarot-akashico', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/servicios/pendulo-hebreo', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/sobre-mi', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/fotos', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contacto', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/psicoeducacion', priority: 0.6, changeFrequency: 'weekly' },
  { path: '/testimonios', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/tienda', priority: 0.5, changeFrequency: 'weekly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...PAGES.map(({ path, priority, changeFrequency }) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority })),
    ...courses.map((course) => ({
      url: `${SITE_URL}/cursos/${course.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
  ];
}
