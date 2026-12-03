// page.tsx
"use client";
import CoursesGrid from './cursos/CourseGrid';
import { courses } from '@/data/servicios/cursos';

export default function PsicoEducacion() {
  return (
    <div>
      <CoursesGrid courses={courses} />
    </div>
  );
}
