// Método SATHYA: "Tratamiento Personalizado con Péndulo Hebreo" (va después de las 5 sesiones, antes de Beneficios)
import { WHATSAPP_NUMBER } from '@/constants/booking';

export const tratamientoPersonalizado = {
  eyebrow: 'Método SATHYA • Absoluto Universal',
  title: 'Tratamiento Personalizado con Péndulo Hebreo',
  intro: [
    'Un proceso terapéutico holístico e integrativo, diseñado de manera individual para abordar aquellos aspectos de tu vida que requieren atención y acompañamiento especializado.',
    'A diferencia de una sesión convencional, este tratamiento parte de una evaluación personalizada que permite identificar el tema central que deseas trabajar, explorar los aspectos emocionales y energéticos asociados y establecer un programa de intervención acorde con tus necesidades particulares.',
  ],

  areasTitle: 'Puede orientarse a trabajar:',
  areas: [
    { icon: 'corazon', title: 'Bienestar personal', text: 'Equilibrio emocional, estrés y patrones que afectan tu bienestar.' },
    { icon: 'brujula', title: 'Desafíos de vida', text: 'Situaciones recurrentes, bloqueos personales y procesos de transformación.' },
    {
      icon: 'brote',
      title: 'Prosperidad y economía',
      text: 'Creencias limitantes y patrones personales relacionados con tu desarrollo económico.',
    },
    { icon: 'loto', title: 'Desarrollo espiritual', text: 'Equilibrio interior, crecimiento y conexión personal.' },
  ] as const,

  incluyeTitle: '¿Qué incluye?',
  incluye: [
    {
      title: 'Tratamiento integral Premium',
      text: 'aplicación personalizada del Método SATHYA mediante el Péndulo Hebreo.',
    },
    {
      title: 'Testeo y evaluación individual',
      text: 'exploración de los aspectos emocionales y energéticos relacionados con el tema que deseas abordar.',
    },
    {
      title: 'Programa de tratamiento personalizado',
      text: 'determinación de la cantidad y frecuencia de sesiones según los objetivos del proceso.',
    },
    {
      title: 'Acompañamiento terapéutico entre sesiones',
      text: 'seguimiento y orientación durante el desarrollo de tu tratamiento.',
    },
  ],

  proceso: {
    title: 'Un proceso diseñado para ti',
    paragraphs: [
      'No todas las personas necesitan trabajar los mismos aspectos ni requieren el mismo número de sesiones.',
      'Por eso, en Absoluto Universal, cada tratamiento se estructura de acuerdo con tu situación particular, respetando tu proceso y estableciendo objetivos de trabajo individualizados.',
    ],
    highlight: 'Tu proceso no es genérico. Tu tratamiento tampoco debería serlo.',
    buttonLabel: 'Consultar mi Tratamiento Personalizado',
    whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      'Hola, quiero información sobre el Tratamiento Personalizado con Péndulo Hebreo'
    )}`,
  },
};
