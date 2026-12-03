import { courses } from '@/data/servicios/cursos';
import { notFound } from 'next/navigation';
import { Calendar, Clock, Users, Award, BookOpen } from 'lucide-react';
import { Button, CheckList, IconBadge, PageHero, Reveal, Section } from '@/components/sathya';
import Image from 'next/image';


// Función auxiliar para obtener el curso (compartida)
async function fetchCourse(slug: string) {
  // Simulamos una operación asíncrona aunque los datos sean locales
  return await new Promise<typeof courses[0] | undefined>((resolve) => {
    resolve(courses.find((c) => c.slug === slug));
  });
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await fetchCourse(slug);

  if (!course) return notFound();

  return (
    <div className="sathya min-h-screen">
      {/* Cabecera del curso */}
      <PageHero
        eyebrow="Curso"
        title={course.title}
        aside={
          <div className="frame-gold relative mx-auto aspect-[5/3] w-full max-w-xl">
            <Image src={course.image} alt={course.title} width={400} height={240} className="h-full w-full object-cover" priority />
          </div>
        }
      >
        <div className="space-y-5 text-left">
          <ul className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <li className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-4 py-1.5 text-cream">
              <Calendar className="h-5 w-5 text-gold-light" aria-hidden="true" />
              <span className="font-semibold">Inicia: {course.fechaInicio}</span>
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/5 px-4 py-1.5 text-cream">
              <Clock className="h-5 w-5 text-gold-light" aria-hidden="true" />
              <span className="font-semibold">Duración: {course.duracion}</span>
            </li>
          </ul>

          <p className="text-center lg:text-left">
            {course.precioOriginal && <span className="mr-2 text-lg text-cream/60 line-through">{course.precioOriginal}</span>}
            <span className="text-gold-gradient font-display text-4xl">{course.price}</span>
          </p>

          <p className="text-center text-lg leading-relaxed text-cream/90 lg:text-left">{course.resumen}</p>

          <div className="text-center lg:text-left">
            <Button
              href="https://wa.me/51962305362?text=Hola%20deseo%20inscribirme%20en%20el%20curso"
              external
              calendar
              arrow
              size="lg"
              className="w-full sm:w-auto"
              aria-label="Inscribirse ahora por WhatsApp (se abre en una pestaña nueva)"
            >
              Inscribirse ahora
            </Button>
          </div>
        </div>
      </PageHero>

      {/* Contenido detallado */}
      <Section tone="cream" width="lg">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Contenido del curso */}
          <Reveal className="md:col-span-2">
            <div className="card-gold h-full p-6 sm:p-8">
              <h2 className="mb-5 flex items-center gap-3 font-display text-2xl text-ink">
                <IconBadge size="sm">
                  <BookOpen />
                </IconBadge>
                Contenido del Curso
              </h2>
              <CheckList items={course.contenido} />
            </div>
          </Reveal>

          {/* Lo que incluye */}
          <Reveal delay={0.1}>
            <div className="card-gold-dark h-full p-6 sm:p-8">
              <h2 className="mb-5 flex items-center gap-3 font-display text-2xl text-gold-light">
                <IconBadge size="sm">
                  <Award />
                </IconBadge>
                ¿Qué incluye?
              </h2>
              <ul className="space-y-3">
                {course.incluye?.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-0.5 rounded-full border border-gold-light/70 p-1 text-gold-light">
                      <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-cream/90">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Beneficios adicionales */}
              <div className="mt-6 rounded-xl border border-gold/40 bg-white/5 p-4">
                <h3 className="mb-3 font-semibold text-gold-light">Beneficios adicionales:</h3>
                <CheckList tone="dark" items={['Soporte durante el curso', 'Acceso a la Comunidad de Estudiantes para asesorías']} />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

// Generación de rutas estáticas
export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

// Metadata (Server Component)
// También recibe params como Promise
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await fetchCourse(slug);

  return {
    title: `${course?.title} | Escuela Holística`,
    description: course?.resumen,
    openGraph: {
      images: [course?.image],
    },
  };
}
