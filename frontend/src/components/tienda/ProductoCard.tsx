'use client';

import React from 'react';
import { SathyaPhoto } from '@/components/sathya';
import clsx from 'clsx';
import { ShoppingCart, Star, Tag } from 'lucide-react';
import { Producto } from '@/data/tienda/productos';
import { useCarrito } from '@/contexts/CarritoContext';

interface ProductoCardProps {
  producto: Producto;
  onProductoAgregado?: (producto: Producto) => void;
}

export default function ProductoCard({ producto, onProductoAgregado }: ProductoCardProps) {
  const { agregarProducto, obtenerCantidadProducto } = useCarrito();
  const cantidadEnCarrito = obtenerCantidadProducto(producto.id);

  const handleAgregarProducto = () => {
    agregarProducto(producto);
    if (onProductoAgregado) {
      onProductoAgregado(producto);
    }
  };

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(precio);
  };

  const calcularDescuento = () => {
    if (!producto.precioOriginal) return 0;
    return Math.round(((producto.precioOriginal - producto.precio) / producto.precioOriginal) * 100);
  };

  return (
    <article className="card-gold group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      {/* Imagen del producto */}
      <div className="relative mx-3 mt-3 h-52">
        <SathyaPhoto
          src={producto.imagen}
          alt={producto.nombre}
          focalPoint="50% 50%"
          smallLotus
          imageClassName="transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {producto.destacado && (
            <span className="flex items-center gap-1 rounded-full border border-gold-light bg-gradient-to-b from-[#FAE8B0] to-gold px-2 py-0.5 text-xs font-semibold text-ink">
              <Star className="h-3 w-3" aria-hidden="true" />
              Destacado
            </span>
          )}
          {producto.precioOriginal && (
            <span className="rounded-full bg-amethyst px-2 py-0.5 text-xs font-semibold text-cream">-{calcularDescuento()}%</span>
          )}
        </div>

        {/* Stock */}
        <div className="absolute right-3 top-3">
          <span
            className={clsx(
              'rounded-full px-2 py-0.5 text-xs font-semibold',
              producto.stock > 5
                ? 'bg-[#2F6B4F] text-white'
                : producto.stock > 0
                  ? 'bg-[#8A6420] text-white'
                  : 'bg-[#8B2E3B] text-white'
            )}
          >
            {producto.stock > 5 ? 'En Stock' : producto.stock > 0 ? `Solo ${producto.stock}` : 'Agotado'}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col p-5">
        {/* Categoría */}
        <div className="mb-2 flex items-center gap-2">
          <Tag className="h-4 w-4 text-amethyst" aria-hidden="true" />
          <span className="text-sm font-semibold capitalize text-amethyst">{producto.categoria}</span>
        </div>

        {/* Nombre del producto */}
        <h3 className="mb-2 line-clamp-2 font-display text-lg leading-snug text-ink">{producto.nombre}</h3>

        {/* Descripción */}
        <p className="mb-3 line-clamp-2 text-ink-soft">{producto.descripcion}</p>

        {/* Tags */}
        <div className="mb-4 flex flex-wrap gap-1">
          {producto.tags.slice(0, 3).map((tag, index) => (
            <span key={index} className="rounded-full bg-lavender-soft/60 px-2 py-0.5 text-xs text-ink">
              {tag}
            </span>
          ))}
        </div>

        {/* Precio */}
        <div className="mb-4 mt-auto flex items-baseline gap-2">
          <span className="font-display text-2xl text-amethyst">{formatearPrecio(producto.precio)}</span>
          {producto.precioOriginal && (
            <span className="text-lg text-ink-soft/70 line-through">{formatearPrecio(producto.precioOriginal)}</span>
          )}
        </div>

        {/* Botón de agregar al carrito */}
        <button
          type="button"
          onClick={handleAgregarProducto}
          disabled={producto.stock === 0}
          className="btn-sathya w-full disabled:cursor-not-allowed disabled:opacity-55"
        >
          <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          {producto.stock === 0 ? 'Agotado' : cantidadEnCarrito > 0 ? `Agregado (${cantidadEnCarrito})` : 'Agregar al Carrito'}
        </button>

        {/* Indicador de cantidad en carrito */}
        {cantidadEnCarrito > 0 && (
          <p className="mt-2 text-center text-sm font-semibold text-amethyst">{cantidadEnCarrito} en tu carrito</p>
        )}
      </div>
    </article>
  );
}
