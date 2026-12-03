// components/cursos/CourseCard.tsx
import React from 'react';
import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { Course } from '@/types/servicios/cursos';
import { Button } from '@/components/sathya';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => (
  <article className="card-gold group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
    <div className="relative h-52 w-full overflow-hidden rounded-t-[1.2rem]">
      <Image
        src={course.image}
        alt={course.title}
        width={400}
        height={240}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/20 to-transparent" />
      {course.icon === 'BookOpen' && (
        <span className="absolute left-3 top-3 rounded-full border border-gold-light bg-plum-900/80 p-1.5 text-gold-light shadow-sm">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
      )}
      <div className="absolute inset-x-4 bottom-3">
        <h3 className="font-display text-lg leading-snug text-gold-light">{course.title}</h3>
        <span className="mt-1.5 inline-block rounded-full border border-gold/60 bg-plum-900/80 px-2.5 py-0.5 text-xs text-cream">
          {course.duracion}
        </span>
      </div>
    </div>
    <div className="flex flex-1 flex-col gap-4 p-5">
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
  </article>
);

export default CourseCard;
