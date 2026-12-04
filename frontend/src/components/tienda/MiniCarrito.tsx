'use client';

import React from 'react';
import { SathyaPhoto } from '@/components/sathya';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCarrito } from '@/contexts/CarritoContext';

interface MiniCarritoProps {
  isVisible: boolean;
  onToggle: () => void;
  onOpenCarritoCompleto: () => void;
}

const qtyButton =
  'flex h-6 w-6 items-center justify-center rounded-full border border-gold/60 bg-ivory text-amethyst transition-colors hover:bg-gold/15';

export default function MiniCarrito({ isVisible, onToggle, onOpenCarritoCompleto }: MiniCarritoProps) {
  const { state, cambiarCantidad, removerProducto } = useCarrito();

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(precio);
  };

  const totalItems = state.items.reduce((total, item) => total + item.cantidad, 0);

  if (totalItems === 0) return null;

  return (
    <div
      className={`card-gold fixed right-2 top-36 z-40 w-72 transform transition-all duration-300 md:right-4 md:w-80 ${
        isVisible ? 'translate-x-0 scale-100 opacity-100' : 'pointer-events-none translate-x-full scale-95 opacity-0'
      }`}
      aria-hidden={!isVisible}
    >
      {/* Header */}
      <div className="bg-cosmic flex items-center justify-between rounded-t-[1.2rem] p-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-gold-light" aria-hidden="true" />
          <span className="font-semibold text-gold-light">Mini Carrito ({totalItems})</span>
        </div>
        <button type="button" onClick={onToggle} aria-label="Cerrar mini carrito" className="text-gold-light transition-colors hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Items */}
      <div className="max-h-60 space-y-3 overflow-y-auto p-4">
        {state.items.slice(0, 3).map((item) => (
          <div key={item.producto.id} className="flex items-center gap-3 rounded-xl border border-gold/25 bg-ivory p-3">
            <div className="relative h-12 w-12 flex-shrink-0">
              <SathyaPhoto src={item.producto.imagen} alt={item.producto.nombre} fade="3px" radius="10px" frameGap="2px" lotus="none" sizes="48px" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-sm font-semibold text-ink">{item.producto.nombre}</p>
              <p className="text-xs text-ink-soft">{formatearPrecio(item.producto.precio)} c/u</p>

              {/* Controles de cantidad mini */}
              <div className="mt-1 flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => cambiarCantidad(item.producto.id, item.cantidad - 1)}
                  aria-label={`Quitar una unidad de ${item.producto.nombre}`}
                  className={qtyButton}
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-8 text-center text-xs font-semibold text-ink">{item.cantidad}</span>
                <button
                  type="button"
                  onClick={() => cambiarCantidad(item.producto.id, item.cantidad + 1)}
                  aria-label={`Agregar una unidad de ${item.producto.nombre}`}
                  className={qtyButton}
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold text-ink">{formatearPrecio(item.producto.precio * item.cantidad)}</p>
              <button
                type="button"
                onClick={() => removerProducto(item.producto.id)}
                aria-label={`Eliminar ${item.producto.nombre}`}
                className="mt-1 text-[#8B2E3B] transition-colors hover:text-[#5E1A25]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}

        {state.items.length > 3 && (
          <p className="py-2 text-center text-xs text-ink-soft">y {state.items.length - 3} producto(s) más...</p>
        )}
      </div>

      {/* Footer */}
      <div className="rounded-b-[1.2rem] border-t border-gold/30 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-semibold text-ink">Total:</span>
          <span className="font-display text-lg text-amethyst">{formatearPrecio(state.total)}</span>
        </div>

        <button type="button" onClick={onOpenCarritoCompleto} className="btn-sathya btn-sathya-sm w-full">
          Ver Carrito Completo
        </button>
      </div>
    </div>
  );
}
