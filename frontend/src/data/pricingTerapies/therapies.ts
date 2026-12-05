// src/data/therapies.ts
import type { TherapiesData } from '../../types/therapy.types';
import { preciosTratamientos } from '@/data/preciosTratamientos';
import { WHATSAPP_NUMBER } from '@/constants/booking';

const { premium, espacios, danos, profundizacion } = preciosTratamientos;

/**
 * Tarot: reserva directa por WhatsApp. El mensaje sale del nombre, subtítulo, duración y precio del plan,
 * p. ej. "Hola, quiero reservar la Lectura Express de 15 minutos ($35)". Nada escrito a mano.
 */
function withTarotBooking<T extends { name: string; subtitle?: string; duration: string; price: number }>(pkg: T) {
  const article = pkg.name.startsWith('Lectura') ? 'la ' : '';
  const minutes = pkg.duration.match(/\d+ minutos/)?.[0];
  const plan = [article + pkg.name, pkg.subtitle].filter(Boolean).join(' ') + (minutes ? ` de ${minutes}` : '');
  const message = `Hola, quiero reservar ${plan} ($${pkg.price})`;
  return {
    ...pkg,
    booking: { label: 'Reservar ahora', whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` },
  };
}

export const therapiesData: TherapiesData = {
  holistica: {
    id: 'holistica',
    name: "Método SATHYA",
    subtitle: "Sanación Transpersonal, Holística y Akasha",
    description: "",
    image: "/images/sanacion-holistica.jpg",
    slug: "sanacion-integrativa-holistica",
   packages: [
      {
        // Nombre, subtítulo, precios y botón salen de data/preciosTratamientos.ts
        id: 'pendulo-sanacion',
        priceKey: 'premium',
        eyebrow: 'MÉTODO SATHYA',
        name: premium.name,
        description: premium.subtitle ?? '',
        price: premium.priceUSD,
        pricePEN: premium.pricePEN,
        booking: { label: premium.buttonLabel, whatsappUrl: premium.whatsappUrl },
        duration: "5 sesiones",
        includes: [
          "Entrevista Inicial",
          "Lectura de Tarot Terapéutico",
          "Diagnóstico energético completo",
          "Limpieza de las Energías Densas y de Baja Vibración",
          "Desbloqueo y Potenciamiento de los Principales Centros Energéticos - Chakras",
          "Reparación de Grietas del Aura y Sellado Áurico",
          "Protecciones Energéticas",
          // **…** se destaca en dorado en la tarjeta
          "Una Sesión de Péndulo Personalizada **de Obsequio**"
        ],
        popular: true
      },
      {
        // Sin monto fijo ("Precio personalizado"): nombre y botón salen de data/preciosTratamientos.ts.
        // Destino del botón "Consultar mi Tratamiento Personalizado" (#paquete-profundizacion)
        id: 'pendulo-profundizacion',
        priceKey: 'profundizacion',
        anchorId: 'paquete-profundizacion',
        eyebrow: 'MÉTODO SATHYA',
        name: profundizacion.name,
        description: '',
        price: 0,
        priceLabel: profundizacion.priceLabel,
        booking: { label: profundizacion.buttonLabel, whatsappUrl: profundizacion.whatsappUrl },
        duration: "Sesiones según tu programa",
        includes: [
          `Incluye el Paquete Integral Premium ($${premium.priceUSD})`,
          "Testeo y evaluación individual: exploración de los aspectos emocionales y energéticos relacionados con el tema o desafío de vida que deseas abordar.",
          "Elaboración del programa de tratamiento personalizado.",
          "Determinación de la cantidad y frecuencia de sesiones según los objetivos a lograr.",
          "Acompañamiento terapéutico entre sesiones: seguimiento y orientación durante el desarrollo de tu tratamiento."
        ],
        note: "El costo total de este tratamiento depende de la cantidad de sesiones según el objetivo a lograr.",
        popular: false
      },
      {
        // Nombre, precios y botón salen de data/preciosTratamientos.ts (precio fijo, sin "Desde")
        id: 'pendulo-hogar',
        priceKey: 'espacios',
        name: espacios.name,
        description: "Tratamiento y limpieza energética de hogares y negocios",
        price: espacios.priceUSD,
        currency: "$",
        currencyPEN: "S/ ",
        pricePEN: espacios.pricePEN,
        booking: { label: espacios.buttonLabel, whatsappUrl: espacios.whatsappUrl },
        duration: "2 horas",
        popular: false,
        iconBgColor: 'bg-yellow-400',
        includes: [
          "Diagnóstico energético del espacio",
          "Limpieza Energética Completa del espacio",
          "Protección Energética de todos los Ambientes",
          "Ritual de consagración del hogar",
          "Códigos para el Mantemiento Energético Óptimo del Espacio",
        ]
      },
             {
         // Nombre, precios y botón salen de data/preciosTratamientos.ts
         id: 'retiro-danos-amarres',
         priceKey: 'danos',
         name: danos.name,
         description: "Combinación poderosa: se eliminan influencias negativas externas (daños, brujería y amarres) y se integra una sanación energética profunda para restaurar, proteger y alinear tu campo energético en su totalidad.",
         price: danos.priceUSD,
         pricePEN: danos.pricePEN,
         booking: { label: danos.buttonLabel, whatsappUrl: danos.whatsappUrl },
         duration: "7 sesiones de  tratamiento",
         popular: false,
         iconBgColor: 'bg-fuchsia-500',
                  includes: [
           "Incluye el Paquete Integral Premium",
           "Retiro de daños energéticos, liberación de trabajos de brujería, magias y amarres",
           "Limpieza profunda de bloqueos y ataduras",
           "Protecciones Energéticas Avanzadas",
           "Códigos de Protección y Seguimiento Post Sesión"
         ]
      }
    ]
  },
  
  tarot: {
    id: 'tarot',
    name: "Tarot Arquetipal - Predictivo Terapéutico",
    description: "Sesiones de Tarot para orientación, toma de decisiones y guía espiritual. El Tarot no dicta tu destino, te muestra cómo estás creándolo, para que puedas transformarlo.",
    image: "/images/tarot-terapeutico.jpg",
    slug: "tarot-predictivo-terapeutico",
    // Ordenados de menor a mayor precio. Cada botón "Reservar ahora" abre WhatsApp con un mensaje
    // armado desde estos mismos datos (nombre, subtítulo, duración y precio): ver withTarotBooking.
    packages: [
      {
        id: 'tarot-pregunta',
        name: "1 Pregunta",
        description: "Respuesta clara y directa a una pregunta específica",
        price: 20,
        pricePEN: 67,
        duration: "1 pregunta",
        includes: [
          "Respuesta inmediata",
          "Orientación puntual",
          "Mensaje de cierre",
          "Atención privada y confidencial"
        ]
      },
      {
        id: 'tarot-express',
        name: "Lectura Express",
        description: "Respuesta clara y directa a varias preguntas concretas",
        price: 35,
        pricePEN: 117,
        duration: "15 minutos",
        includes: [
          "Varias preguntas concretas",
          "Respuesta inmediata",
          "Orientación puntual",
          "Palabra clave",
          "Mensaje de cierre",
          "Atención privada y confidencial"
        ]
      },
      {
        id: 'tarot-esencial',
        name: "Lectura Esencial",
        description: "Tirada de visión general con espacio para preguntas y seguimiento",
        price: 65,
        // TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 185)
        pricePEN: 185,
        duration: "30 minutos",
        includes: [
          "Tirada de visión general personalizada",
          "Espacio para preguntas",
          "1 Lectura esencial de Seguimiento con 10% descuento en el año",
          "Mensaje del oráculo de Ángeles",
          "Palabra clave",
          "Recomendaciones específicas",
          "Atención privada y confidencial"
        ]
      },
      {
        id: 'tarot-profunda',
        name: "Lectura Profunda",
        description: "Sesión privada y personalizada para identificar patrones inconscientes y tomar mejores decisiones frente a cualquier desafío de vida",
        price: 110,
        // TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 335)
        pricePEN: 335,
        duration: "60 minutos (recomendable)",
        includes: [
          "2 Tiradas principales personalizadas",
          "Tiradas complementarias para profundizar",
          "Análisis de relaciones, trabajo, decisiones o proyectos según lo que surja",
          "Espacio para preguntas durante la sesión",
          "Palabra clave",
          "Mensaje de cierre",
          "Fotografía de la sesión",
          "Atención privada y confidencial"
        ],
        popular: true
      },
      {
        id: 'tarot-anual',
        name: "Lectura Especial",
        subtitle: "Anual y de Cumpleaños",
        description: "Tirada anual mes por mes, con seguimiento y terapia floral personalizada",
        price: 197,
        // TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 600)
        pricePEN: 600,
        duration: "120 minutos",
        includes: [
          "Tirada anual mes por mes",
          "Tiradas complementarias cuando sea necesario",
          "1 Lectura profunda de Seguimiento con 10% de descuento al año",
          "Espacio para preguntas",
          "Palabra clave",
          "Mensaje de cierre",
          "Tratamiento incluido de Flores de Bach y California personalizado",
          "Atención privada y confidencial"
        ]
      }
    ].map(withTarotBooking)
  },
  
  pendulo: {
    id: 'pendulo',
    name: "Método SATHYA",
    subtitle: "Sanacion Ancestral, Transpersonal, Holistica y Akasha",
    description: "",
    image: "/images/sanacion-holistica.jpg",
    slug: "sanacion-integrativa-holistica",
   packages: [
      {
        id: 'pendulo-sanacion',
        name: "Tratamiento de Limpieza Energética Basico",
        description: "Limpieza y Curación Energética Integrativa (Tratamiento Base)",
        price: 245 ,
        pricePEN: 860, // Assuming 1 USD = 3.75 PEN
        duration: "5 sesiones tratamiento base",
        includes: [
          "Diagnóstico energético completo",
          "Limpieza de la Energías Densas y de Baja Vibración",
          "Desbloqueo y Potenciamiento de los Principales Centros Energéticos - Chakras",
          "Protecciones Energéticas Avanzadas",
          "Instrucciones de mantenimiento"
        ],
        popular: true
      },
      {
        id: 'pendulo-hogar',
        name: "Limpieza Energética de Lugares, Negocios y Hogar",
        description: "Servicio a domicilio para limpieza espacial",
        price: 200,
        pricePEN: 700.00, // Assuming 1 USD = 3.75 PEN
        isStartingPrice: true,
        duration: "2 horas",
        popular: false,
        iconBgColor: 'bg-yellow-400',
        includes: [
          "Diagnóstico energético del espacio",
          "Limpieza Energética Completa del espacio",
          "Protección Energética de todos los Ambientes",
          "Ritual de consagración del hogar",
          "Códigos para el Mantemiento Energetico Optimo del Espacio"
        ]
      },
             {
         id: 'retiro-danos-amarres',
         name: "Limpieza y curación energética completa contra daños energéticos profundos , brujería, amarres , y magias.",
         description: "Combinación poderosa: se eliminan influencias negativas externas (daños, brujería y amarres) y se integra una sanación energética profunda para restaurar, proteger y alinear tu campo energético en su totalidad.",
         price: 500,
         pricePEN: 1875.00, // Assuming 1 USD = 3.75 PEN
         duration: "7 sesiones de  tratamiento",
                  includes: [
           "Incluye el Paquete Integral Premium",
           "Retiro de daños energéticos, liberación de trabajos de brujería, magias y amarres",
           "Limpieza profunda de bloqueos y ataduras",
           "Protecciones Energéticas Avanzadas",
           "Códigos de Protección y Seguimiento Post Sesión"
         ]
      }
    ]
  }
};