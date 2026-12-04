import { X } from 'lucide-react'
import Image from 'next/image';
import React, { useEffect } from 'react'

interface ImageData {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

interface ImageModalProps {
  selectedImage: ImageData | null;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ selectedImage, onClose }) => {
  useEffect(() => {
    if (!selectedImage) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedImage, onClose])

  if (!selectedImage) return null

  const handleModalClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/95 p-4"
      onClick={handleModalClick}
      role="dialog"
      aria-modal="true"
      aria-label={selectedImage.title}
    >
      <div className="relative h-full max-h-[90vh] w-full max-w-6xl">
        <button
          onClick={onClose}
          className="absolute right-2 top-2 z-10 rounded-full border border-gold-light bg-plum-900/80 p-2 text-gold-light shadow-lg transition-colors hover:bg-plum-800"
          type="button"
          aria-label="Cerrar modal"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative h-full w-full overflow-hidden rounded-2xl">
          <Image src={selectedImage.src} alt={selectedImage.alt} fill sizes="(max-width: 768px) 90vw, 1200px" className="object-contain" />
        </div>

        <div className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-gradient-to-t from-plum-950/90 to-transparent p-6">
          <h3 className="mb-1 font-display text-2xl text-gold-light">{selectedImage.title}</h3>
          <p className="text-cream/90">{selectedImage.subtitle}</p>
        </div>
      </div>
    </div>
  )
}

export default ImageModal
