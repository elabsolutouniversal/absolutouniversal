"use client";

import React, { useEffect } from 'react';
import { X, Calendar, Tag, Clock, Share2, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { BlogModalProps } from '@/types/blog';

const BlogModal: React.FC<BlogModalProps> = ({ post, isOpen, onClose }) => {
  // Efectos para manejar el scroll y el escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen || !post) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: post.titulo,
          text: post.resumen,
          url: window.location.href
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        // Aquí podrías mostrar un toast de "Enlace copiado"
      }
    } catch (err) {
      console.error('Error al compartir:', err);
    }
  };

  return (
    <div className="sathya fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="blog-modal-titulo">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-plum-950/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex items-start justify-center min-h-screen p-0 sm:p-4">
        <div className="relative flex h-screen w-full flex-col overflow-hidden bg-ivory shadow-xl sm:h-auto sm:max-h-[90vh] sm:max-w-4xl sm:rounded-[1.25rem] sm:shadow-[0_0_0_1px_#C9963F,0_30px_60px_-20px_rgba(18,7,31,0.8)]">
          {/* Header móvil */}
          <div className="sticky top-0 z-10 border-b border-gold/30 bg-ivory p-3 sm:hidden">
            <button
              type="button"
              onClick={onClose}
              aria-label="Volver"
              className="rounded-full p-1 text-amethyst"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          </div>

          {/* Header desktop */}
          <div className="sticky top-0 z-10 hidden items-center justify-between border-b border-gold/30 bg-ivory px-6 py-4 sm:flex">
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center rounded-full border border-gold/60 bg-ivory px-3 py-1 text-xs font-semibold text-amethyst">
                {post.categoria}
              </span>
              <div className="flex items-center text-sm text-ink-soft">
                <Calendar className="w-4 h-4 mr-1" />
                <time dateTime={post.fecha}>{formatDate(post.fecha)}</time>
              </div>
              <div className="flex items-center text-sm text-ink-soft">
                <Clock className="w-4 h-4 mr-1" />
                <span>{getReadingTime(post.contenido)} min de lectura</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleShare}
                className="rounded-full p-2 text-amethyst transition-colors hover:bg-gold/15"
                title="Compartir"
                aria-label="Compartir"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-amethyst transition-colors hover:bg-gold/15"
                title="Cerrar"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Contenido */}
          <div className="overflow-y-auto flex-1">
            {/* Imagen */}
            {post.imagen && (
              <div className="w-full aspect-video sm:aspect-[21/9] relative bg-cosmic">
                <Image
                  src={post.imagen}
                  alt={post.titulo}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                />
              </div>
            )}

            {/* Contenido principal */}
            <div className="p-4 sm:p-6">
              {/* Título */}
              <h2 id="blog-modal-titulo" className="mb-5 font-display text-2xl leading-snug text-ink sm:mb-6 sm:text-3xl">
                {post.titulo}
              </h2>

              {/* Resumen */}
              <div className="mb-6 rounded-r-xl border-l-4 border-gold bg-cream p-4 sm:p-5">
                <p className="font-accent text-lg italic text-ink sm:text-xl">
                  {post.resumen}
                </p>
              </div>

              {/* Contenido */}
              <div className="max-w-none text-[1.08rem] leading-relaxed text-ink-soft">
                {post.contenido.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tags */}
              {post.tags?.length > 0 && (
                <div className="mt-6 border-t border-gold/30 pt-5 sm:mt-8 sm:pt-6">
                  <h3 className="mb-3 text-sm font-semibold text-ink">Etiquetas:</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center rounded-full bg-lavender-soft/60 px-2.5 py-1 text-xs text-ink"
                      >
                        <Tag className="w-3 h-3 mr-1.5" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer móvil */}
          <div className="sticky bottom-0 flex items-center justify-between border-t border-gold/30 bg-ivory p-3 sm:hidden">
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center text-sm font-semibold text-amethyst"
            >
              <Share2 className="w-4 h-4 mr-1.5" />
              Compartir
            </button>
            <div className="flex items-center text-xs text-ink-soft">
              <Clock className="w-3 h-3 mr-1" />
              <span>{getReadingTime(post.contenido)} min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogModal;