import { Button, SathyaPhoto, SathyaCard } from '@/components/sathya';
import type { Servicio } from '@/data/servicios/servicios';

type ServicioCardProps = Servicio;

export default function ServicioCard({ title, slug, image, focalPoint, zoom, lotus, description }: ServicioCardProps) {
  return (
    <SathyaCard as="article" className="group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(91,42,134,0.55)]">
      {/* Imagen */}
      <div className="relative mx-3 mt-3 aspect-[4/3]">
        <SathyaPhoto
          src={image}
          alt={title}
          focalPoint={focalPoint}
          zoom={zoom}
          lotus={lotus}
          imageClassName="transition-transform duration-700 group-hover:scale-105"
          // con zoom se pide una imagen más grande para que la cara siga nítida
          sizes="(max-width: 640px) 150vw, (max-width: 1200px) 75vw, 50vw"
        />
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="mb-3 font-display text-xl leading-snug text-ink sm:text-2xl">{title}</h3>
        <p className="mb-6 line-clamp-3 text-[1.05rem] leading-relaxed text-ink-soft">{description}</p>
        <Button href={`/servicios/${slug}`} arrow className="mt-auto w-full">
          Conocer más
        </Button>
      </div>
    </SathyaCard>
  );
}
