"use client";

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { BlogPost, BlogSearchFilters } from '@/types/blog';
import BlogSearch from './BlogSearch';
import BlogCard from './BlogCard';
import BlogModal from './BlogModal';
import Pagination from '../ui/Pagination';
import { categorias } from '@/data/servicios/blog';

interface BlogListProps {
  posts: BlogPost[];
  postsPerPage?: number;
  /** Muestra el encabezado "Blog de Psico-Educación" (la página lo lleva en su hero) */
  showHeader?: boolean;
}

const BlogList: React.FC<BlogListProps> = ({
  posts,
  postsPerPage = 4,
  showHeader = true
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchFilters, setSearchFilters] = useState<BlogSearchFilters>({
    query: '',
    categoria: '',
    tag: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  


  // Filtrar posts
  const filteredPosts = useMemo(() => {
    const q = (searchFilters.query ?? '').toLowerCase();
    const t = (searchFilters.tag ?? '').toLowerCase();

    return posts.filter(post => {
      const matchesQuery =
        !q ||
        post.titulo.toLowerCase().includes(q) ||
        post.resumen.toLowerCase().includes(q) ||
        (post.contenido && post.contenido.toLowerCase().includes(q)) ||
        (post.tags && post.tags.some(tag => tag.toLowerCase().includes(q)));

      const matchesCategory =
        !searchFilters.categoria ||
        post.categoria === searchFilters.categoria;

      const matchesTag =
        !t ||
        (post.tags && post.tags.some(tag => tag.toLowerCase().includes(t)));

      return matchesQuery && matchesCategory && matchesTag;
    });
  }, [posts, searchFilters]);

  // Paginación
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, endIndex);

  // Manejar cambios en los filtros
  useEffect(() => {
    // Reset página cuando cambien los filtros
    setCurrentPage(1);
  }, [searchFilters]);

  // Handlers - Memoizados para evitar re-renders
  const handleSearch = useCallback((filters: BlogSearchFilters) => {
    setIsLoading(true);
    setSearchFilters(filters);
    
    // Simular loading corto para UX
    setTimeout(() => {
      setIsLoading(false);
    }, 150);
  }, []);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    // Scroll suave al top del contenedor de resultados
    const element = document.getElementById('blog-container');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReadMore = useCallback((postId: number) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      setSelectedPost(post);
      setIsModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
  }, [posts]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPost(null);
    document.body.style.overflow = 'auto';
  };

  const resetSearch = useCallback(() => {
    setSearchFilters({ query: '', categoria: '', tag: '' });
  }, []);

  return (
    <>
      {/* Header */}
      {showHeader && (
        <div className="mb-8 text-center">
          <h1 className="mb-3 font-display text-3xl text-ink sm:text-4xl">Blog de Psico-Educación</h1>
          <p className="mx-auto max-w-3xl font-accent text-xl italic text-ink-soft">
            Descubre artículos sobre terapias holísticas y bienestar mental
          </p>
        </div>
      )}

      {/* Search */}
      <div className="sticky top-[4.4rem] z-10 -mx-2 rounded-b-2xl bg-ivory/90 px-2 pb-1 pt-2 backdrop-blur-sm sm:top-20">
        <BlogSearch
          onSearch={handleSearch}
          categorias={categorias}
          totalResults={filteredPosts.length}
          isLoading={isLoading}
        />
      </div>

      {/* Results */}
      <div id="blog-results" className="pt-2">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card-gold overflow-hidden animate-pulse">
                <div className="aspect-video bg-lavender-soft/60" />
                <div className="p-3 space-y-2">
                  <div className="h-4 bg-lavender-soft/60 w-3/4 rounded" />
                  <div className="h-3 bg-lavender-soft/60 w-1/2 rounded" />
                  <div className="h-3 bg-lavender-soft/60 w-full rounded" />
                  <div className="h-3 bg-lavender-soft/60 w-2/3 rounded" />
                  <div className="h-6 bg-lavender-soft/60 w-1/2 rounded mt-2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-gold/60 bg-ivory flex items-center justify-center">
              <svg className="w-8 h-8 text-amethyst" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-display text-xl text-ink mb-2">No se encontraron artículos</h3>
            <p className="text-ink-soft mb-5 max-w-md mx-auto">
              Prueba con otros términos de búsqueda o elimina los filtros
            </p>
            <button
              onClick={resetSearch}
              type="button"
              className="btn-sathya btn-sathya-sm"
            >
              Mostrar todos
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {currentPosts.map(post => (
                <BlogCard
                  key={post.id}
                  post={post}
                  onReadMore={handleReadMore}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center mt-6 sm:mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      <BlogModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default BlogList;