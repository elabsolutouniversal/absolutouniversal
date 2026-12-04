import { Button, SathyaPhoto } from '@/components/sathya';

interface ServicioCardProps {
  title: string;
  slug: string;
  image: string;
  description: string;
}

export default function ServicioCard({ title, slug, image, description }: ServicioCardProps) {
  return (
    <article className="card-gold group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(91,42,134,0.55)]">
      {/* Imagen */}
      <div className="relative mx-3 mt-3 h-60">
        <SathyaPhoto
          src={image}
          alt={title}
          imageClassName="transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
    </article>
  );
}
