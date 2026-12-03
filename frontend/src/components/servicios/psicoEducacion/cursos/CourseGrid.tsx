// components/cursos/CoursesGrid.tsx
'use client';

import { usePagination } from '@/hooks/usePagination';
import CourseCard from './CourseCard';
import { Course } from '@/types/servicios/cursos';
import Pagination from '@/components/ui/Pagination';
import { Reveal, Section, SectionTitle } from '@/components/sathya';

interface CoursesGridProps {
  courses: Course[];
  itemsPerPage?: number;
}

const CoursesGrid: React.FC<CoursesGridProps> = ({ courses, itemsPerPage = 6 }) => {
  const { currentItems, currentPage, totalPages, goToPage } = usePagination({
    items: courses,
    itemsPerPage,
  });

  const handlePageChange = (page: number) => {
    goToPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Section tone="cream">
      <SectionTitle
        title="Cursos y Talleres de Transformación"
        subtitle="Descubre herramientas para tu crecimiento espiritual y emocional"
        className="mb-10"
      />

      {/* Grid de cursos */}
      <div className="flex justify-center">
        <div className="grid w-full max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {currentItems.map((course, i) => (
            <Reveal key={course.id} delay={i * 0.08} className="h-full">
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Paginación - solo se muestra si hay más de una página */}
      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} className="mt-10" />
      )}
    </Section>
  );
};

export default CoursesGrid;
