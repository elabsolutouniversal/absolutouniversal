// data/servicios/pendulo.ts

export interface AccordionSection {
  id: string;
  title: string;
  content: string;
  iconType?: 'healing' | 'distance' | 'time' | 'space';
}

export interface BenefitItem {
  text: string;
}

export interface PenduloData {
  title: string;
  description: string;
  benefitsSection: {
    title: string;
    iconType?: 'healing' | 'distance' | 'time' | 'space';
    benefits: BenefitItem[];
  };
  accordionSections: AccordionSection[];
  ctaButton: {
    text: string;
    link: string;
  };
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  title: string;
  description?: string;
  /** Punto focal (dónde está la cara), "x% y%" de la foto original: va a object-position */
  focalPoint?: string;
  /** Zoom (≥ 1) con origen en la cara, para acercarla al centro del recuadro */
  zoom?: number;
  /** Loto en la base: centrado, o en una esquina si la persona está abajo */
  lotus?: 'center' | 'left' | 'right';
}

export interface GalleryData {
  title: string;
  subtitle?: string;
  images: GalleryImage[];
}

export const penduloData: PenduloData = {
  title: "Terapia con Péndulo Hebreo",
  description: "La terapia de péndulo hebreo es una técnica avanzada de radiestesia, permitiendo limpiar y equilibrar todos los niveles del ser humano: físico, mental, emocional y espiritual.",
  benefitsSection: {
    title: "¿Para qué sirve el péndulo hebreo?",
    iconType: "healing",
    benefits: [
      { text: "Detecta y limpia el campo electromagnético (aura) de miasmas, larvas y parásitos energéticos." },
      { text: "Reprograma el organismo a nivel celular, genético, metabólico y químico." },
      { text: "Limpia y combate magia negra, mal de ojo, maldiciones, amarres y malas vibraciones." },
      { text: "Desbloquea, limpia, activa y re-equilibra los chakras del cuerpo." },
      { text: "Elimina creencias limitantes, reafirmando autoestima y confianza." },
      { text: "Cancela contratos, votos y promesas de vidas pasadas y bloqueos ancestrales." },
      { text: "Detecta y repara grietas en el aura, equilibrando y restaurando este campo." },
      { text: "Corrige alteraciones físicas, mentales y emocionales." },
      { text: "Ayuda a la desintoxicación y eliminación de adicciones." },
      { text: "Desbloquea la conexión con la fuente divina, estimulando capacidades y dones." },
      { text: "Alivia situaciones de alto estrés emocional (accidentes, depresión, duelos, ansiedad, etc.)." },
      { text: "Reestablece tu Coherencia Cuantica y Energetica para lograr tu maximo bienestar en la vida." }
    ]
  },
  accordionSections: [
    {
      id: "como-se-cura",
      title: "¿Cómo se cura con el péndulo hebreo?",
      content: "Se testea cada centro energético para detectar desequilibrios en sus primeras fases, antes de que se manifiesten en el cuerpo físico. Funciona gracias a la alta vibración que transmiten las letras hebreas, escritas en la plaquita que se coloca alrededor del péndulo, permitiendo la sanación física, mental, emocional y espiritual.",
      iconType: "time"
    },
    {
      id: "tratamiento-distancia",
      title: "¿Qué es el tratamiento a distancia con el Péndulo Hebreo?",
      content: "La energía se dirige con intención y fuerza, sin las limitaciones de tiempo y espacio, como ha demostrado la física cuántica. El tratamiento a distancia se realiza siempre con el permiso de la persona que desea la liberación. Cuando el tratamiento es presencial, el receptor se encuentra cómodamente sobre una camilla de masaje.",
      iconType: "distance"
    },
    {
      id: "duracion-tratamiento",
      title: "¿Cuánto dura un tratamiento con el Péndulo Hebreo?",
      content: "Un tratamiento dura en promedio entre 1 hora 30 y 2 horas. Se recomienda recibir 3 sesiones para potenciar los efectos, aunque desde la primera ya se sienten beneficios. Nota: Esta terapia es complementaria y no reemplaza el seguimiento médico o terapéutico tradicional.",
      iconType: "time"
    },
    {
      id: "limpieza-lugares",
      title: "Limpieza, Purificación y Armonización de los Lugares",
      content: "Purificar tu hogar o lugar de trabajo elimina energías negativas y renueva el ambiente. La limpieza energética permite vivir mejor, liberarse de dolencias físicas y trastornos emocionales. Se recomienda hacerlo regularmente o cuando la intuición lo sugiera.",
      iconType: "space"
    },
    {
      id: "tratamiento-animales",
      title: "Tratamiento para animales y mascotas",
      content: "El péndulo hebreo también puede aplicarse en animales, proporcionando equilibrio energético y sanación a distancia para mejorar su bienestar físico y emocional.",
      iconType: "healing"
    }
  ],
  ctaButton: {
    text: "Conversa Conmigo",
    link: "https://wa.me/51962305362?text=Hola%20.%C2%BFQuisiera%20agendar%20una%20sesion%3F"
  }
};

export const galleryData: GalleryData = {
  title: "Galería de Terapias",
  subtitle: "Conoce más sobre nuestras sesiones de Péndulo Hebreo",
  images: [
    {
      id: "pendulo-hebreo-1",
      url: "https://res.cloudinary.com/dhhjcvwll/image/upload/v1753154206/pendulo-hebreo-1_n1lavx.jpg",
      alt: "Péndulo Hebreo - Sesión de Terapia",
      // sin cara: el foco es la mano con el péndulo
      focalPoint: "55% 45%",
      title: "Péndulo Hebreo",
      description: "Técnica avanzada de radiestesia para equilibrar todos los niveles del ser humano"
    },
    {
      id: "terapia-integrativa-1",
      url: "https://res.cloudinary.com/dhhjcvwll/image/upload/v1753153757/terapia-integrativa-holistica_czqzhs.jpg",
      alt: "Terapia Integrativa Holística",
      focalPoint: "77% 34%",
      zoom: 1.15,
      title: "Terapia Integrativa",
      description: "Enfoque holístico que combina múltiples técnicas de sanación"
    },
    {
      id: "terapia-integrativa-34",
      url: "https://res.cloudinary.com/dhhjcvwll/image/upload/v1753442586/IMG_3680_klmwz2.jpg",
      alt: "Sesión Holística",
      focalPoint: "50% 63%",
      zoom: 1.35,
      title: "Sesión Holística",
      description: "Ambiente tranquilo y armonioso para la sanación integral"
    },
    {
      id: "terapia-integrativa-42",
      url: "https://res.cloudinary.com/dhhjcvwll/image/upload/v1754076008/IMG_3626_xznh7g.jpg",
      alt: "Sanación Energética",
      focalPoint: "62% 37%",
      zoom: 1.1,
      title: "Sanación Energética",
      description: "Equilibrio y restauración del campo energético"
    },
    {
      id: "terapia-integrativa-52",
      url: "https://res.cloudinary.com/dhhjcvwll/image/upload/v1753442587/IMG_3724_bpugkm.jpg",
      alt: "Conexión Espiritual",
      focalPoint: "62% 56%",
      zoom: 1.35,
      lotus: "left",
      title: "Conexión Espiritual",
      description: "Armonización de cuerpo, mente y espíritu"
    }
  ]
};

/**
 * "La Terapia en Acción" (Péndulo Hebreo): 3 fotos de sesión con título y texto corto.
 * También se muestran en /fotos, en la categoría "Péndulo Hebreo".
 * Las fotos ya tienen tonos morados: van sin overlay lila (ver TerapiaEnAccion).
 */
export const terapiaEnAccion: GalleryData = {
  title: "La Terapia en Acción",
  subtitle: "Así trabajamos en cada sesión de Péndulo Hebreo",
  images: [
    {
      id: "pendulo-programacion-si-no",
      url: "/images/pendulo-programacion-si-no.jpeg",
      alt: "Programación del péndulo con tabla de sí y no",
      title: "Programación del péndulo",
      // TODO: confirmar el texto con la clienta
      description: "Antes de iniciar, se calibra el péndulo para obtener respuestas claras de sí y no.",
      focalPoint: "50% 55%",
      // centrado taparía la tabla de sí/no
      lotus: "right",
    },
    {
      id: "pendulo-hebreo-mapa-corporal",
      url: "/images/pendulo-hebreo-mapa-corporal.jpeg",
      alt: "Péndulo hebreo sobre el mapa del cuerpo humano",
      title: "Tratamiento con Péndulo Hebreo",
      // TODO: confirmar el texto con la clienta
      description: "El péndulo hebreo se trabaja sobre el mapa del cuerpo para limpiar y equilibrar cada zona.",
      // foto horizontal recortada a 4:5: el péndulo está un poco a la derecha del centro
      focalPoint: "54% 35%",
      lotus: "left",
    },
    {
      id: "pendulo-tabla-arcangeles-cristales",
      url: "/images/pendulo-tabla-arcangeles-cristales.jpeg",
      alt: "Péndulo sobre tabla de arcángeles y cristales",
      title: "Tabla de Arcángeles y Cristales",
      // TODO: confirmar el texto con la clienta
      description: "Se identifican las energías, cristales y arcángeles que acompañan tu proceso de sanación.",
      focalPoint: "55% 50%",
      lotus: "right",
    },
  ],
};
