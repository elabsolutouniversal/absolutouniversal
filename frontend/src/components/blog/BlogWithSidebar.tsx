'use client';

import React from 'react';
import BlogList from './BlogList';
import SocialAside from './SocialAside';
import { blogPosts } from '@/data/servicios/blog';
import { Section } from '@/components/sathya';

interface BlogWithSidebarProps {
  /** false cuando la página ya muestra el encabezado del blog en su hero */
  showHeader?: boolean;
}

export default function BlogWithSidebar({ showHeader = true }: BlogWithSidebarProps) {
  return (
    <Section tone="ivory" id="blog">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Lista de posts (incluye buscador y paginación internamente) */}
        <div className="lg:col-span-2">
          <BlogList posts={blogPosts} showHeader={showHeader} />
        </div>

        {/* Redes sociales */}
        <div className="mt-4 lg:mt-0">
          <div className="sticky top-24">
            <SocialAside />
          </div>
        </div>
      </div>
    </Section>
  );
}
