'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { BlogSearchProps, BlogSearchFilters } from '@/types/blog';

const BlogSearchComponent: React.FC<BlogSearchProps> = ({
  onSearch,
  categorias,
  totalResults,
  isLoading = false
}) => {
  const [filters, setFilters] = useState<BlogSearchFilters>({
    query: '',
    categoria: '',
    tag: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  
  // Ref para trackear si es el primer render
  const isFirstRender = useRef(true);

  const handleInputChange = (field: keyof BlogSearchFilters, value: string) => {
    const newFilters = {
      ...filters,
      [field]: value
    };
    setFilters(newFilters);
    
    // Llamar inmediatamente para categoría y tag
    if (field === 'categoria' || field === 'tag') {
      onSearch(newFilters);
    }
  };

  const clearFilters = () => {
    const reset: BlogSearchFilters = { query: '', categoria: '', tag: '' };
    setFilters(reset);
    onSearch(reset);
  };

  const hasActiveFilters = !!(filters.query || filters.categoria || filters.tag);

  // Debounce solo para query
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      onSearch(filters);
    }, 400);

    return () => clearTimeout(timer);
  }, [filters, onSearch]); // Incluir todas las dependencias

  return (
    <div className="card-gold mb-8 p-5 sm:p-6">
      {/* Barra principal */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-amethyst" aria-hidden="true" />
        <input
          type="text"
          placeholder="Buscar en artículos, títulos, contenido..."
          value={filters.query}
          onChange={e => handleInputChange('query', e.target.value)}
          aria-label="Buscar artículos"
          className="input-sathya !py-3.5 !pl-12 !pr-16"
        />
        <button
          type="button"
          onClick={() => setShowFilters(x => !x)}
          aria-expanded={showFilters}
          aria-label="Mostrar filtros"
          className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-full border p-2 transition-colors duration-200 ${
            showFilters || hasActiveFilters
              ? 'border-gold bg-gradient-to-b from-[#FAE8B0] to-gold text-ink'
              : 'border-gold/50 bg-ivory text-amethyst hover:bg-gold/10'
          }`}
        >
          <Filter className="w-4 h-4" />
        </button>
      </div>

      {/* Filtros avanzados */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gold/30">
          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Categoría
            </label>
            <select
              value={filters.categoria}
              onChange={e => handleInputChange('categoria', e.target.value)}
              className="input-sathya"
            >
              <option value="">Todas las categorías</option>
              {categorias.map(cat => (
                <option key={cat.id} value={cat.nombre}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Etiqueta
            </label>
            <input
              type="text"
              placeholder="ej: meditación, chakras..."
              value={filters.tag}
              onChange={e => handleInputChange('tag', e.target.value)}
              className="input-sathya"
            />
          </div>
        </div>
      )}

      {/* Resultados y limpiar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gold/30 pt-4">
        <div className="text-sm">
          {typeof totalResults === 'number' && (
            <span className={`${isLoading ? 'text-ink-soft' : 'text-ink-soft'} ${isLoading ? 'animate-pulse' : ''}`}>
              {isLoading ? (
                <span className="flex items-center">
                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-amethyst border-t-transparent"></span>
                  Buscando...
                </span>
              ) : (
                <>
                  <span className="font-semibold text-ink-soft">{totalResults}</span>
                  <span className="text-ink-soft"> artículo{totalResults !== 1 ? 's' : ''} encontrado{totalResults !== 1 ? 's' : ''}</span>
                </>
              )}
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="btn-sathya btn-sathya-sm"
          >
            <X className="w-4 h-4" />
            <span>Limpiar filtros</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default React.memo(BlogSearchComponent);