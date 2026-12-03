'use client';

import React from 'react';
import { Calendar, Tag, ArrowRight, Clock } from 'lucide-react';
import Image from 'next/image';
import { BlogCardProps } from '@/types/blog';

const BlogCard: React.FC<BlogCardProps> = ({ post, onReadMore }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  return (
    <article className="card-gold group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-video overflow-hidden rounded-t-[1.2rem] bg-cosmic">
        {post.imagen ? (
          <Image
            src={post.imagen}
            alt={post.titulo}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="p-4 text-center text-gold-light">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-gold-light/70">
                <Tag className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium">{post.categoria}</p>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-plum-950/40 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-gold/60 bg-ivory px-2.5 py-0.5 text-xs font-semibold text-amethyst">
            {post.categoria}
          </span>
          <span className="flex items-center text-sm text-ink-soft">
            <Calendar className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={post.fecha}>{formatDate(post.fecha)}</time>
          </span>
        </div>

        <h3 className="mb-2 line-clamp-2 font-display text-lg leading-snug text-ink">{post.titulo}</h3>

        <p className="mb-3 line-clamp-3 leading-snug text-ink-soft">{post.resumen}</p>

        {post.tags?.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {post.tags.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="rounded bg-lavender-soft/60 px-2 py-0.5 text-xs text-ink">
                #{tag}
              </span>
            ))}
            {post.tags.length > 2 && (
              <span className="rounded bg-lavender-soft/60 px-2 py-0.5 text-xs text-ink-soft">+{post.tags.length - 2}</span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-gold/25 pt-4">
          <span className="flex items-center text-sm text-ink-soft">
            <Clock className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
            {getReadingTime(post.contenido)} min
          </span>

          <button type="button" onClick={() => onReadMore(post.id)} className="btn-sathya btn-sathya-sm">
            Leer
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
