// @/data/servicios/tarot-akashico.ts
import { Heart, Eye, Users, Star, Triangle, Sparkles, Target, Compass, RotateCcw, Scale } from 'lucide-react'
import { Servicio, AudienciaItem } from '@/types/servicios/tarot-terapeutico'

// Datos de servicios del Tarot Akáshico
export const serviciosDataTarotAkashico: Servicio[] = [
  {
    id: 1,
    icon: <Sparkles className="w-6 h-6" />,
    titulo: "Conexión con los Registros Akáshicos",
    descripcion: "Accede a la sabiduría de tus vidas pasadas y tu propósito actual a través del tarot como llave a los registros."
  },
  {
    id: 2,
    icon: <Scale className="w-6 h-6" />,
    titulo: "Sanación de patrones kármicos",
    descripcion: "Identifica y libera patrones y deudas kármicas que afectan tu presente para avanzar con mayor libertad."
  },
  {
    id: 3,
    icon: <Heart className="w-6 h-6" />,
    titulo: "Guía para tu misión de vida",
    descripcion: "Recibe orientación clara sobre tu propósito de alma y los pasos a seguir para alinearte con él."
  },
  {
    id: 4,
    icon: <Eye className="w-6 h-6" />,
    titulo: "Claridad en relaciones y vínculos del alma",
    descripcion: "Comprende la naturaleza de tus conexiones álmicas y sana las relaciones importantes en tu vida."
  },
  {
    id: 5,
    icon: <Users className="w-6 h-6" />,
    titulo: "Integración de dones y talentos",
    descripcion: "Descubre y activa los dones y talentos de vidas pasadas para enriquecer tu experiencia actual."
  }
]

// Datos de audiencia objetivo del Tarot Akáshico
export const audienciaDataTarotAkashico: AudienciaItem[] = [
  {
    id: 1,
    icon: <Scale className="w-5 h-5" />,
    texto: "Sientes un llamado a comprender tu propósito de vida a un nivel más profundo."
  },
  {
    id: 2,
    icon: <Target className="w-5 h-5" />,
    texto: "Buscas sanar patrones repetitivos que no logras resolver por otros medios."
  },
  {
    id: 3,
    icon: <RotateCcw className="w-5 h-5" />,
    texto: "Deseas conectar con la sabiduría de tu alma y tus guías espirituales."
  },
  {
    id: 4,
    icon: <Triangle className="w-5 h-5" />,
    texto: "Necesitas claridad sobre tus relaciones y los contratos álmicos que las rigen."
  },
  {
    id: 5,
    icon: <Heart className="w-5 h-5" />,
    texto: "Estás listo para liberar bloqueos energéticos y kármicos que limitan tu potencial."
  },
  {
    id: 6,
    icon: <Star className="w-5 h-5" />,
    texto: "Quieres integrar tus dones espirituales y talentos de una manera práctica y consciente."
  },
  {
    id: 7,
    icon: <Sparkles className="w-5 h-5" />,
    texto: "Buscas una herramienta de autoconocimiento que combine la estructura del tarot con la profundidad de los Registros Akáshicos."
  },
  {
    id: 8,
    icon: <Compass className="w-5 h-5" />,
    texto: "Deseas recibir mensajes y guía de tus ancestros y maestros espirituales."
  }
]


/** Imágenes de la página (en /public/images): banner con texto y logo, y foto vertical de la terapeuta */
export const tarotAkashicoMedia = {
  banner: {
    src: '/images/biblioteca-registros-akashicos.png',
    alt: 'Biblioteca de Registros Akáshicos – Absoluto Universal',
  },
  foto: {
    src: '/images/dahiana-tarot-akashico.jpeg',
    alt: 'Lic. Nunash Dahiana Velásquez con el Tarot Akáshico',
    // la cara está arriba al centro; las manos, a media altura
    focalPoint: '50% 25%',
  },
};

/** Precio de la sesión de Tarot Akáshico: lo usan la tarjeta y el mensaje de WhatsApp */
export const tarotAkashicoPrecio = {
  priceUSD: 180,
  pricePEN: 600,
};
