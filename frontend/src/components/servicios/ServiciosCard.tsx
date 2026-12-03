import Image from 'next/image';
import { Button } from '@/components/sathya';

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
      <div className="relative h-56 w-full overflow-hidden rounded-t-[1.2rem]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum-900/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-light to-transparent" />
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
