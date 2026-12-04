// components/cursos/CourseCard.tsx
import React from 'react';
import { BookOpen } from 'lucide-react';
import { Course } from '@/types/servicios/cursos';
import { Button, SathyaPhoto, SathyaCard } from '@/components/sathya';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => (
  <SathyaCard as="article" className="group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
    <div className="relative mx-3 mt-3 h-52">
      <SathyaPhoto
        src={course.image}
        alt={course.title}
        focalPoint={course.focalPoint}
        imageClassName="transition-transform duration-500 group-hover:scale-105"
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      {course.icon === 'BookOpen' && (
        <span className="absolute left-3 top-3 rounded-full border border-gold-light bg-plum-900/80 p-1.5 text-gold-light shadow-sm">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
    </div>
    <div className="flex flex-1 flex-col gap-4 p-5 pt-1">
      <div>
        <h3 className="font-display text-lg leading-snug text-ink">{course.title}</h3>
        <span className="mt-1.5 inline-block rounded-full border border-gold/60 bg-ivory px-2.5 py-0.5 text-xs text-ink-soft">
          {course.duracion}
        </span>
      </div>
      <p className="line-clamp-2 text-ink-soft">{course.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3">
        <div>
          {course.precioOriginal && (
            <span className="mr-2 text-sm text-ink-soft/70 line-through">{course.precioOriginal}</span>
          )}
          <span className="font-display text-lg text-amethyst">{course.price} USD</span>
        </div>
        <Button href={`/cursos/${course.slug}`} size="sm" arrow>
          Ver más
        </Button>
      </div>
    </div>
  </SathyaCard>
);

export default CourseCard;
