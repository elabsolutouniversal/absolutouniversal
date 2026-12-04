// Contenido del home (diseño SATHYA)

export const heroContent = {
  titleTop: 'MÉTODO',
  titleBottom: 'SATHYA',
  subtitle: ['Sanación Transpersonal', 'Holística y Akasha'],
  // Frase en dos líneas: la segunda va en itálica dorada
  description: ['Todo volverá a estar bien', '¿Te acompaño en el proceso?'],
  // Foto recortada sin fondo (PNG con transparencia). Si el archivo existe en public/, el hero la usa;
  // si no, usa `image` con una máscara radial difuminada.
  cutoutImage: '/images/hero-dahiana.png',
  // Foto provisional de la terapeuta (se reemplazará por la definitiva)
  image: 'https://res.cloudinary.com/dhhjcvwll/image/upload/v1753442587/IMG_3608_ug76nv.jpg',
  imageAlt: 'Lic. Nunash Dahiana Velásquez durante una sesión con péndulo hebreo',
};

export type HomeServiceIcon = 'tarot' | 'akasha' | 'pendulum';

export const homeServices: { icon: HomeServiceIcon; title: string; description: string; href: string }[] = [
  {
    icon: 'tarot',
    // "\n": en la tarjeta va en dos líneas exactas (escritorio y móvil)
    title: 'Tarot Arquetipal -\nPredictivo Terapéutico',
    description: 'Comprende tus patrones, reconoce aprendizajes y abre nuevas posibilidades para tu vida.',
    href: '/servicios/tarot-predictivo',
  },
  {
    icon: 'akasha',
    title: 'Registros Akáshicos',
    description:
      'Conecta con la sabiduría interior de tu alma, accede a memorias significativas y recibe guía para tu presente.',
    href: '/servicios/tarot-akashico',
  },
  {
    icon: 'pendulum',
    title: 'Péndulo Hebreo',
    description:
      'Equilibra la energía, libera bloqueos y restablece tu armonía en los niveles físico, emocional, mental y espiritual.',
    href: '/servicios/pendulo-hebreo',
  },
];

// Cada etapa enlaza a su sección (los id están en la página del Método SATHYA)
export const sathyaStages: { icon: 'tarot' | 'lotus' | 'pendulum'; title: string; description: string; href: string }[] = [
  {
    icon: 'tarot',
    title: 'Comprender',
    description: '1 lectura de Tarot con enfoque terapéutico.',
    href: '/servicios/tarot-predictivo',
  },
  {
    icon: 'lotus',
    title: 'Preparar',
    description: 'Entrevista inicial + 3 sesiones de limpieza con Péndulo Hebreo.',
    href: '/servicios/sanacion-integrativa-holistica#limpieza-energetica',
  },
  {
    icon: 'pendulum',
    title: 'Profundizar',
    description: '1 sesión de Péndulo Hebreo personalizada: el inicio de tu tratamiento específico.',
    href: '/servicios/sanacion-integrativa-holistica#tratamiento-personalizado',
  },
];

export const sathyaGiftMessage =
  'Tu primera sesión de profundización es un obsequio y marca el inicio para tu tratamiento personalizado';

export const trustItems: { icon: 'lotus' | 'person' | 'infinity' | 'shield'; title: string; detail?: string }[] = [
  { icon: 'lotus', title: 'Enfoque integral', detail: '(Mente · Energía · Espíritu)' },
  { icon: 'person', title: 'Acompañamiento personalizado' },
  { icon: 'infinity', title: 'Respeto a tu proceso y libre albedrío' },
  { icon: 'shield', title: 'Espacio seguro y confidencial' },
];

export const closingMessage = 'El bienestar es un viaje a tu interior… y en Absoluto Universal te acompañamos en el camino.';
