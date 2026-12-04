'use client';

import React, { useState, useEffect } from 'react';
import { SathyaPhoto } from '@/components/sathya';
import { X, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCarrito } from '@/contexts/CarritoContext';

interface CarritoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const qtyButton =
  'flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-ivory text-amethyst transition-colors hover:bg-gold/15';

export default function CarritoModal({ isOpen, onClose }: CarritoModalProps) {
  const { state, cambiarCantidad, removerProducto, limpiarCarrito } = useCarrito();
  const [isEnviando, setIsEnviando] = useState(false);

  // Prevenir scroll del body cuando el modal está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const formatearPrecio = (precio: number) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(precio);
  };

  const generarMensajeWhatsApp = () => {
    if (state.items.length === 0) return '';

    const productos = state.items.map(item =>
      `• ${item.producto.nombre} x${item.cantidad} - ${formatearPrecio(item.producto.precio * item.cantidad)}`
    ).join('\n');

    const mensaje = `🛒 *PEDIDO - El Absoluto Universal*

*Productos solicitados:*
${productos}

*Total: ${formatearPrecio(state.total)}*

¿Podrías ayudarme con este pedido? 🙏✨`;

    return encodeURIComponent(mensaje);
  };

  const enviarWhatsApp = () => {
    if (state.items.length === 0) return;

    setIsEnviando(true);
    const mensaje = generarMensajeWhatsApp();
    const url = `https://wa.me/51962305362?text=${mensaje}`;

    window.open(url, '_blank');

    setTimeout(() => {
      limpiarCarrito();
      setIsEnviando(false);
      onClose();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="carrito-titulo">
      {/* Fondo */}
      <div className="absolute inset-0 bg-plum-950/75 backdrop-blur-md" onClick={onClose} />

      {/* Contenido del carrito centrado */}
      <div className="relative z-10 flex h-full items-center justify-center p-2 md:p-4">
        <div className="card-gold w-full max-w-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-cosmic flex items-center justify-between p-4 md:p-6">
            <div className="flex items-center gap-2 md:gap-3">
              <ShoppingBag className="h-5 w-5 text-gold-light md:h-6 md:w-6" aria-hidden="true" />
              <h2 id="carrito-titulo" className="text-gold-gradient font-display text-xl md:text-2xl">
                Carrito de Compras
              </h2>
            </div>
            <button type="button" onClick={onClose} aria-label="Cerrar carrito" className="text-gold-light transition-colors hover:text-white">
              <X className="h-5 w-5 md:h-6 md:w-6" />
            </button>
          </div>

          {/* Contenido del carrito */}
          <div className="max-h-60 overflow-y-auto p-4 md:max-h-96 md:p-6">
            {state.items.length === 0 ? (
              <div className="py-12 text-center">
                <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-lavender" aria-hidden="true" />
                <h3 className="mb-2 font-display text-lg text-ink">Tu carrito está vacío</h3>
                <p className="text-ink-soft">Agrega productos para comenzar a comprar</p>
              </div>
            ) : (
              <div className="space-y-3 md:space-y-4">
                {state.items.map((item) => (
                  <div key={item.producto.id} className="flex gap-3 rounded-xl border border-gold/25 bg-ivory p-3 md:gap-4 md:p-4">
                    {/* Imagen */}
                    <div className="relative h-16 w-16 flex-shrink-0 md:h-20 md:w-20">
                      <SathyaPhoto src={item.producto.imagen} alt={item.producto.nombre} fade="3px" radius="10px" frameGap="2px" lotus="none" sizes="80px" />
                    </div>

                    {/* Detalles */}
                    <div className="min-w-0 flex-1">
                      <h4 className="mb-1 line-clamp-2 font-semibold text-ink md:text-lg">{item.producto.nombre}</h4>
                      <p className="mb-2 text-sm text-ink-soft md:mb-3">{formatearPrecio(item.producto.precio)} c/u</p>

                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => cambiarCantidad(item.producto.id, item.cantidad - 1)}
                          aria-label={`Quitar una unidad de ${item.producto.nombre}`}
                          className={qtyButton}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>

                        <span className="w-8 text-center font-semibold text-ink md:w-12">{item.cantidad}</span>

                        <button
                          type="button"
                          onClick={() => cambiarCantidad(item.producto.id, item.cantidad + 1)}
                          aria-label={`Agregar una unidad de ${item.producto.nombre}`}
                          className={qtyButton}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Precio total y botón eliminar */}
                    <div className="flex flex-col items-end justify-between text-right">
                      <p className="mb-1 font-display text-sm text-amethyst md:text-lg">
                        {formatearPrecio(item.producto.precio * item.cantidad)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removerProducto(item.producto.id)}
                        aria-label={`Eliminar ${item.producto.nombre}`}
                        className="text-[#8B2E3B] transition-colors hover:text-[#5E1A25]"
                      >
                        <X className="h-4 w-4 md:h-5 md:w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer con total y botones */}
          {state.items.length > 0 && (
            <div className="border-t border-gold/30 p-4 md:p-6">
              {/* Total */}
              <div className="mb-4 flex items-center justify-between md:mb-6">
                <span className="text-lg font-semibold text-ink md:text-xl">Total:</span>
                <span className="font-display text-2xl text-amethyst md:text-3xl">{formatearPrecio(state.total)}</span>
              </div>

              {/* Botones */}
              <div className="space-y-3">
                <button type="button" onClick={enviarWhatsApp} disabled={isEnviando} className="btn-sathya btn-sathya-lg w-full disabled:opacity-60">
                  <MessageCircle className="h-5 w-5 md:h-6 md:w-6" aria-hidden="true" />
                  {isEnviando ? 'Enviando...' : 'Comprar por WhatsApp'}
                </button>

                <button
                  type="button"
                  onClick={limpiarCarrito}
                  className="w-full rounded-full border border-gold/70 px-4 py-2.5 font-semibold text-ink transition-colors hover:bg-gold/10 md:py-3"
                >
                  Limpiar Carrito
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
