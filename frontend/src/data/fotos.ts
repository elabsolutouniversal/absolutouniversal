// Página /fotos: galerías agrupadas por categoría. Para sumar una categoría, agrega un elemento aquí.
import { galleryData, terapiaEnAccion } from '@/data/servicios/pendulo';
import type { GalleryImage } from '@/data/servicios/pendulo';

export type PhotoCategory = {
  /** Ancla de la sección en /fotos */
  id: string;
  title: string;
  images: GalleryImage[];
};

export const photoCategories: PhotoCategory[] = [
  { id: 'pendulo-hebreo', title: 'Péndulo Hebreo', images: [...galleryData.images, ...terapiaEnAccion.images] },
];
