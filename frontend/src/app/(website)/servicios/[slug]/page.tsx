// app/(website)/servicios/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { PenduloHebreoPage } from '@/components/servicios/pendulo/PenduloHebreo';
import PsicoEducacion from '@/components/servicios/psicoEducacion/PsicoEducacion';
import TarotPredictivo from '@/components/servicios/tarotPredictivo/TarotPredictivo';
import TerapiaIntegrativaHolistica from '@/components/servicios/terapia-integrativa-holistica/TerapiaIntegrativa-Holistica';
import TarotAkashico from '@/components/servicios/tarotAkashico/TarotAkashico';
import MetodoSathya from '@/components/servicios/metodoSathya/MetodoSathya';
// import LecturaRegistrosAkashicos from '@/components/servicios/lecturaRegistrosAkashicos/LecturaRegistrosAkashicos';

const componentBySlug: Record<string, React.ComponentType> = {
  'sanacion-integrativa-holistica': TerapiaIntegrativaHolistica,
  'tarot-predictivo': TarotPredictivo,
  'psicoeducacion-consciente': PsicoEducacion,
  'metodoSathya': MetodoSathya,
  'pendulo-hebreo': PenduloHebreoPage,
  'tarot-akashico': TarotAkashico,
  // 'lectura-registros-akashicos': LecturaRegistrosAkashicos,
};

// Si quieres SSG para estos slugs
export function generateStaticParams() {
  return Object.keys(componentBySlug).map((slug) => ({ slug }));
}

// Opcional: evita params dinámicos fuera de la lista
export const dynamicParams = false; // o true si quieres permitir otros slugs

type Params = { slug: string };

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
