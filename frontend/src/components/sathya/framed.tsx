import Image from 'next/image';
import clsx from 'clsx';
import { FlowerOfLife, Lotus, Star4 } from './ornaments';

type FramedImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
};

/** Foto circular con flor de la vida dorada, halo y loto (heros de páginas internas). */
export function HaloImage({ src, alt, className, imageClassName, sizes = '(min-width: 1024px) 360px, 70vw', priority }: FramedImageProps) {
  return (
    <div className={clsx('relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[26rem]', className)}>
      {/* Halo lila detrás de la foto */}
      <div
        className="absolute -inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(201,179,230,0.36)_0%,rgba(123,75,183,0.3)_38%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="animate-sathya-glow absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(243,214,138,0.45)_0%,rgba(201,150,63,0.15)_42%,transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <FlowerOfLife className="animate-sathya-spin absolute inset-0 h-full w-full opacity-75 drop-shadow-[0_0_6px_rgba(243,214,138,0.7)]" />
      <div className="absolute inset-[16%] overflow-hidden rounded-full shadow-[0_0_0_1px_#F3D68A,0_0_0_6px_rgba(201,150,63,0.18),0_0_40px_-4px_rgba(243,214,138,0.45)]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={clsx('object-cover', imageClassName)} />
      </div>
      <Lotus className="animate-sathya-float absolute -bottom-[3%] left-1/2 w-[46%] -translate-x-1/2 drop-shadow-[0_0_18px_rgba(201,179,230,0.6)]" />
    </div>
  );
}

/** Foto en arco con doble marco dorado. */
export function ArchImage({ src, alt, className, imageClassName, sizes = '320px', priority }: FramedImageProps) {
  return (
    <div className={clsx('relative mx-auto w-60 sm:w-72', className)}>
      <div className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border border-gold/60" aria-hidden="true" />
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl shadow-[0_0_0_1px_#C9963F,0_18px_36px_-18px_rgba(42,18,64,0.6)]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={clsx('object-cover', imageClassName)} />
      </div>
      <Star4 className="absolute -right-5 top-8 h-5 w-5 text-gold" />
      <Star4 className="absolute -left-4 bottom-10 h-3.5 w-3.5 text-gold" />
    </div>
  );
}

/** Marco rectangular con filo dorado para fotos y galerías. */
export function FramedImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority,
}: FramedImageProps) {
  return (
    <div className={clsx('frame-gold relative', className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={clsx('object-cover', imageClassName)} />
    </div>
  );
}
