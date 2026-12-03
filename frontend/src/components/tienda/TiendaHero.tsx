import React from 'react';
import { ShoppingBag, Sparkles, Heart, Star } from 'lucide-react';
import { IconBadge, PageHero } from '@/components/sathya';

export default function TiendaHero() {
  return (
    <PageHero
      title={
        <>
          {/* El emoji conserva sus colores (el título usa texto con degradado) */}
          <span style={{ WebkitTextFillColor: '#000', color: '#000' }}>🛍️</span> Tienda Holística
        </>
      }
      subtitle="Descubre Lindos Productos Esotericos y Misticos"
    >
      <div className="mb-6 flex justify-center">
        <IconBadge size="lg">
          <ShoppingBag />
        </IconBadge>
      </div>
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-cream/90">
        <li className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-gold-light" aria-hidden="true" />
          Productos Certificados
        </li>
        <li className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-gold-light" aria-hidden="true" />
          Energía Positiva
        </li>
        <li className="flex items-center gap-2">
          <Star className="h-5 w-5 text-gold-light" aria-hidden="true" />
          Calidad Premium
        </li>
      </ul>
    </PageHero>
  );
}
