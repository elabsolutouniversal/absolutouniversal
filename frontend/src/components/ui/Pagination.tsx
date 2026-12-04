"use client";

import React from 'react';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PaginationProps } from '@/types/testimonios/testimonio';

const baseButton =
  'inline-flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-[0.95rem] transition-colors disabled:cursor-not-allowed disabled:opacity-40';
const idleButton = 'border-gold/60 bg-ivory text-ink hover:bg-gold/15';
const activeButton = 'border-gold bg-gradient-to-b from-[#FAE8B0] to-gold font-semibold text-ink';

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();

  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Paginación" className={clsx('flex flex-wrap items-center justify-center gap-2', className)}>
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={clsx(baseButton, idleButton, 'gap-1 sm:px-4')}
        aria-label="Página anterior"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Anterior</span>
      </button>

      {visiblePages.map((page, index) => (
        <React.Fragment key={index}>
          {page === '...' ? (
            <span className="px-1 text-ink-soft" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onPageChange(page as number)}
              className={clsx(baseButton, currentPage === page ? activeButton : idleButton)}
              aria-label={`Página ${page}`}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </button>
          )}
        </React.Fragment>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={clsx(baseButton, idleButton, 'gap-1 sm:px-4')}
        aria-label="Página siguiente"
      >
        <span className="hidden sm:inline">Siguiente</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
};

export default Pagination;
