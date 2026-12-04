import { Metadata } from 'next';
import BlogWithSidebar from '@/components/blog/BlogWithSidebar';
import CoursesGrid from '@/components/servicios/psicoEducacion/cursos/CourseGrid';
import { courses } from '@/data/servicios/cursos';
import { PageHero } from '@/components/sathya';

export const metadata: Metadata = {
  title: 'Blog de Psico-Educación | Terapias Holísticas',
  description: 'Descubre artículos sobre terapias holísticas y bienestar mental',
};

export default function PsicoEducacionPage() {
  return (
    <div className="sathya min-h-screen">
      <PageHero
        eyebrow="Psicoeducación"
        title="Blog de Psico-Educación"
        subtitle="Descubre artículos sobre terapias holísticas y bienestar mental"
      />
      <CoursesGrid courses={courses} />
      <BlogWithSidebar showHeader={false} />
    </div>
  );
}
