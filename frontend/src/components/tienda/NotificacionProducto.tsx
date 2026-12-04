'use client';

import React, { useEffect, useState } from 'react';
import { SathyaPhoto } from '@/components/sathya';
import { CheckCircle, ShoppingCart, X } from 'lucide-react';

interface NotificacionProductoProps {
  producto: {
    nombre: string;
    imagen: string;
    precio: number;
  } | null;
  onClose: () => void;
  onVerCarrito?: () => void;
}

export default function NotificacionProducto({ producto, onClose, onVerCarrito }: NotificacionProductoProps) {
  // Producto para el que ya se ocultó la notificación (cada producto agregado es un objeto nuevo)
  const [hiddenFor, setHiddenFor] = useState<NotificacionProductoProps['producto']>(null);
  const isVisible = producto !== null && hiddenFor !== producto;
  const setIsVisible = (visible: boolean) => setHiddenFor(visible ? null : producto);

  useEffect(() => {
    if (producto) {
      const timer = setTimeout(() => {
        setHiddenFor(producto);
        setTimeout(onClose, 300); // Esperar animación de salida
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [producto, onClose]);

  if (!producto) return null;

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(precio);
  };

  return (
    <div
      role="status"
      className={`card-gold fixed right-4 top-36 z-50 max-w-sm overflow-hidden transform transition-all duration-300 ${
        isVisible ? 'translate-x-0 scale-100 opacity-100' : 'translate-x-full scale-95 opacity-0'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 shrink-0 text-amethyst" aria-hidden="true" />

          <div className="flex-1">
            <p className="mb-1 font-semibold text-ink">¡Producto agregado al carrito!</p>

            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 flex-shrink-0">
                <SathyaPhoto src={producto.imagen} alt={producto.nombre} fade="3px" radius="10px" frameGap="2px" lotus="none" sizes="40px" />
              </div>
              <div className="flex-1">
                <p className="line-clamp-1 text-sm text-ink-soft">{producto.nombre}</p>
                <p className="text-sm font-semibold text-amethyst">{formatearPrecio(producto.precio)}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (onVerCarrito) onVerCarrito();
                  setIsVisible(false);
                  setTimeout(onClose, 300);
                }}
                className="btn-sathya btn-sathya-sm"
              >
                <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                Vista Rápida
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsVisible(false);
              setTimeout(onClose, 300);
            }}
            aria-label="Cerrar notificación"
            className="shrink-0 text-ink-soft transition-colors hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="h-1 bg-lavender-soft">
        <div className={`h-full bg-gold transition-all duration-3000 ease-linear ${isVisible ? 'w-0' : 'w-full'}`} />
      </div>
    </div>
  );
}
