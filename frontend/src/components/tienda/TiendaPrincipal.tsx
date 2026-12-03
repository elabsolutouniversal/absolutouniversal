'use client';

import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingBag } from 'lucide-react';
import { productos, categorias, Producto } from '@/data/tienda/productos';
import ProductoCard from './ProductoCard';
import CarritoModal from './CarritoModal';
import TiendaHero from './TiendaHero';
import NotificacionProducto from './NotificacionProducto';
import MiniCarrito from './MiniCarrito';

import { useCarrito } from '@/contexts/CarritoContext';

export default function TiendaPrincipal() {
  const [productosFiltrados, setProductosFiltrados] = useState<Producto[]>(productos);
  const [categoriaActiva, setCategoriaActiva] = useState<string>('todas');
  const [busqueda, setBusqueda] = useState('');
  const [ordenarPor, setOrdenarPor] = useState<'nombre' | 'precio' | 'destacado'>('destacado');
  const [isCarritoAbierto, setIsCarritoAbierto] = useState(false);
  const [isMiniCarritoVisible, setIsMiniCarritoVisible] = useState(false);
  const [notificacionProducto, setNotificacionProducto] = useState<{
    nombre: string;
    imagen: string;
    precio: number;
  } | null>(null);
  const { state } = useCarrito();

  // Filtrar productos
  useEffect(() => {
    let filtrados = productos;

    // Filtrar por categoría
    if (categoriaActiva !== 'todas') {
      filtrados = filtrados.filter(producto => producto.categoria === categoriaActiva);
    }

    // Filtrar por búsqueda
    if (busqueda.trim()) {
      filtrados = filtrados.filter(producto =>
        producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.descripcion.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.tags.some(tag => tag.toLowerCase().includes(busqueda.toLowerCase()))
      );
    }

    // Ordenar productos
    filtrados.sort((a, b) => {
      switch (ordenarPor) {
        case 'nombre':
          return a.nombre.localeCompare(b.nombre);
        case 'precio':
          return a.precio - b.precio;
        case 'destacado':
          return (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0);
        default:
          return 0;
      }
    });

    setProductosFiltrados(filtrados);
  }, [categoriaActiva, busqueda, ordenarPor]);

  const totalItems = state.items.reduce((total, item) => total + item.cantidad, 0);



  // Mostrar mini carrito solo cuando el usuario lo quiera ver
  useEffect(() => {
    if (isCarritoAbierto) {
      setIsMiniCarritoVisible(false);
    }
  }, [isCarritoAbierto]);



  // Función para manejar cuando se agrega un producto
  const handleProductoAgregado = (producto: Producto) => {
    setNotificacionProducto({
      nombre: producto.nombre,
      imagen: producto.imagen,
      precio: producto.precio
    });
  };

  return (
    <div className="min-h-screen bg-cream-paper">
      {/* Hero Section */}
      <TiendaHero />
      
      {/* Header de la tienda con filtros */}
      <div className="sticky top-[68px] z-40 border-b border-gold/40 bg-ivory/95 shadow-[0_8px_20px_-14px_rgba(42,18,64,0.5)] backdrop-blur-sm sm:top-[76px]">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl text-ink sm:text-2xl">
              Nuestros Productos
            </h2>
            
            {/* Botón del carrito */}
            <div className="flex items-center gap-3">
              {totalItems > 0 && (
                <button
                  type="button"
                  onClick={() => setIsMiniCarritoVisible(!isMiniCarritoVisible)}
                  aria-expanded={isMiniCarritoVisible}
                  className="font-semibold text-amethyst underline decoration-gold/60 underline-offset-4 transition-colors hover:text-ink"
                >
                  {isMiniCarritoVisible ? 'Ocultar' : 'Vista Rápida'}
                </button>
              )}
              
              <button
                type="button"
                onClick={() => setIsCarritoAbierto(true)}
                aria-label={`Abrir carrito (${totalItems} productos)`}
                className="relative rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)] p-3 text-gold-light shadow-[0_0_0_3px_rgba(201,150,63,0.22)] transition-transform duration-300 hover:scale-105"
              >
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                {totalItems > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-gold-light bg-gradient-to-b from-[#FAE8B0] to-gold text-xs font-bold text-ink">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {/* Filtros y búsqueda */}
        <div className="mb-8 space-y-4 md:space-y-6">
          {/* Barra de búsqueda */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-amethyst" aria-hidden="true" />
            <input
              type="text"
              placeholder="Buscar productos, categorías o tags..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              aria-label="Buscar productos"
              className="input-sathya !pl-12"
            />
          </div>

          {/* Filtros - Optimizados para móvil */}
          <div className="space-y-4">
            {/* Categorías */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Filter className="h-4 w-4 text-amethyst md:h-5 md:w-5" aria-hidden="true" />
                <span className="font-semibold text-ink">Categorías:</span>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setCategoriaActiva('todas')}
                  aria-pressed={categoriaActiva === 'todas'}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                    categoriaActiva === 'todas'
                      ? 'border border-gold bg-gradient-to-b from-[#FAE8B0] to-gold font-semibold text-ink shadow-md'
                      : 'border border-gold/50 bg-ivory text-ink hover:bg-gold/10'
                  }`}
                >
                  Todas
                </button>
                
                {categorias.map((categoria) => (
                  <button
                    key={categoria.id}
                    onClick={() => setCategoriaActiva(categoria.id)}
                    aria-pressed={categoriaActiva === categoria.id}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                      categoriaActiva === categoria.id
                        ? 'border border-gold bg-gradient-to-b from-[#FAE8B0] to-gold font-semibold text-ink shadow-md'
                        : 'border border-gold/50 bg-ivory text-ink hover:bg-gold/10'
                    }`}
                  >
                    <span className="md:hidden">{categoria.icono}</span>
                    <span className="hidden md:inline">{categoria.icono} {categoria.nombre}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Ordenamiento */}
            <div className="flex items-center justify-between">
              <span className="text-ink-soft">
                {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? 's' : ''}
              </span>
              <select
                value={ordenarPor}
                onChange={(e) => setOrdenarPor(e.target.value as 'destacado' | 'nombre' | 'precio')}
                aria-label="Ordenar productos"
                className="input-sathya !w-auto !py-2"
              >
                <option value="destacado">Destacados</option>
                <option value="nombre">A-Z</option>
                <option value="precio">Precio ↑</option>
              </select>
            </div>
          </div>
        </div>

        {/* Resultados de búsqueda */}
        {busqueda && (
          <div className="mb-6">
            <p className="text-ink-soft">
              {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? 's' : ''} encontrado{productosFiltrados.length !== 1 ? 's' : ''} para &ldquo;{busqueda}&rdquo;
            </p>
          </div>
        )}

        {/* Grid de productos */}
        {productosFiltrados.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {productosFiltrados.map((producto) => (
                <ProductoCard 
                  key={producto.id} 
                  producto={producto} 
                  onProductoAgregado={handleProductoAgregado}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Search className="mx-auto mb-4 h-16 w-16 text-lavender" aria-hidden="true" />
            <h3 className="mb-2 font-display text-xl text-ink">
              No se encontraron productos
            </h3>
            <p className="mb-6 text-ink-soft">
              Intenta ajustar los filtros o la búsqueda
            </p>
            <button
              type="button"
              onClick={() => {
                setBusqueda('');
                setCategoriaActiva('todas');
              }}
              className="btn-sathya"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Secciones adicionales */}

      {/* Mini Carrito Flotante */}
      <MiniCarrito 
        isVisible={isMiniCarritoVisible}
        onToggle={() => setIsMiniCarritoVisible(!isMiniCarritoVisible)}
        onOpenCarritoCompleto={() => {
          setIsCarritoAbierto(true);
          setIsMiniCarritoVisible(false);
        }}
      />

      {/* Notificación de producto agregado */}
      <NotificacionProducto 
        producto={notificacionProducto}
        onClose={() => setNotificacionProducto(null)}
        onVerCarrito={() => setIsMiniCarritoVisible(true)}
      />

      {/* Carrito de compras completo */}
      <CarritoModal
        isOpen={isCarritoAbierto}
        onClose={() => {
          setIsCarritoAbierto(false);
          // No abrir automáticamente el mini carrito
        }}
      />
    </div>
  );
}

