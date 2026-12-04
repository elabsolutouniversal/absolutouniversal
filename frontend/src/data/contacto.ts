// Datos de la página /contacto
// Los valores marcados con TODO son provisionales: confirmar con la terapeuta antes de publicar.

export const contactoHero = {
  title: 'Conversemos',
  subtitle:
    'Cada proceso de sanación empieza con una conversación. Cuéntame qué estás viviendo y encontraremos el acompañamiento que tu alma necesita.',
};

/** Correo de contacto y enlace mailto: con el asunto prellenado */
export const correoContacto = 'elabsolutouniversal@gmail.com';
export const asuntoCorreo = 'Consulta desde la web - Absoluto Universal';
export const mailtoContacto = `mailto:${correoContacto}?subject=${encodeURIComponent(asuntoCorreo)}`;

/** Servicios reales del sitio, para el selector del formulario */
export const serviciosContacto = [
  'Método SATHYA (Sanación Transpersonal, Holística y Akasha)',
  'Tarot Predictivo con Enfoque Terapéutico',
  'Tarot Akáshico y Lectura de Registros Akáshicos',
  'Péndulo Hebreo',
  'Cursos y talleres de Psicoeducación',
  'Productos de la tienda',
  'Otro / aún no lo sé',
];

export type DatoAtencion = {
  icon: 'online' | 'horario' | 'internacional' | 'correo' | 'pago' | 'presencial';
  titulo: string;
  detalle: string;
  /** Enlace opcional (p. ej. mailto:) */
  href?: string;
  /** Dato aún sin confirmar: no se muestra mientras MOSTRAR_DATOS_PENDIENTES sea false */
  pendiente?: boolean;
};

/** Flags para reactivar fácil los datos provisionales de /contacto cuando estén confirmados */
export const MOSTRAR_DATOS_PENDIENTES = false;
export const MOSTRAR_FAQ_CONTACTO = false;

export const datosAtencion: DatoAtencion[] = [
  {
    icon: 'online',
    titulo: 'Modalidad online',
    detalle: 'Sesiones por videollamada desde cualquier lugar del mundo.',
  },
  {
    icon: 'horario',
    titulo: 'Horario de atención',
    // TODO: confirmar el horario real de atención
    detalle: 'Lunes a sábado, de 9:00 a 19:00 (hora de Perú, GMT-5).',
    pendiente: true,
  },
  {
    icon: 'internacional',
    titulo: 'Atención internacional',
    detalle: 'Acompaño a personas de Perú, Estados Unidos, Canadá y otros países.',
  },
  {
    icon: 'correo',
    titulo: 'Correo electrónico',
    detalle: correoContacto,
    href: mailtoContacto,
  },
  {
    icon: 'pago',
    titulo: 'Medios de pago',
    // TODO: confirmar los medios de pago aceptados
    detalle: 'Transferencia bancaria, Yape/Plin (Perú) y pagos internacionales. Te los detallo por WhatsApp.',
    pendiente: true,
  },
  {
    icon: 'presencial',
    titulo: 'Atención presencial',
    // TODO: confirmar la dirección del consultorio (o quitar esta tarjeta si solo hay atención online)
    detalle: 'Consultorio en Lima, Perú. Dirección exacta al confirmar la cita.',
    pendiente: true,
  },
];

// TODO: confirmar las respuestas de las preguntas frecuentes
export const faqsContacto = [
  {
    pregunta: '¿Cómo reservo una sesión?',
    respuesta:
      'Escríbeme por WhatsApp o completa el formulario de esta página. Te responderé para coordinar el servicio, la fecha y la hora que mejor te acomoden.',
  },
  {
    pregunta: '¿Cómo puedo pagar?',
    respuesta:
      'Al confirmar la cita te envío los datos de pago. Aceptamos transferencia bancaria, Yape/Plin en Perú y opciones para pagos desde el extranjero.',
  },
  {
    pregunta: '¿Las sesiones online son igual de efectivas?',
    respuesta:
      'Sí. Las sesiones por videollamada mantienen la misma profundidad y confidencialidad que las presenciales, y puedes tomarlas desde la comodidad de tu hogar.',
  },
];
