// Precios de los tratamientos con Péndulo Hebreo: UN solo archivo para las tarjetas de precios,
// los botones de reserva y los mensajes de WhatsApp. Se muestran en el Método SATHYA (Paquete Integral
// Premium y Paquete de Profundización Personalizado) y en Péndulo Hebreo (premium, espacios y daños);
// un cambio aquí se ve en ambas páginas.
import { WHATSAPP_NUMBER } from '@/constants/booking';

export type PriceKey = 'premium' | 'espacios' | 'danos' | 'profundizacion';

type Treatment = {
  name: string;
  /** Subtítulo de la tarjeta (Paquete Integral Premium) */
  subtitle?: string;
  priceUSD: number;
  pricePEN: number;
  buttonLabel: string;
  whatsappUrl: string;
};

const whatsapp = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function treatment({
  name,
  subtitle,
  priceUSD,
  pricePEN,
  buttonLabel,
  message,
}: Omit<Treatment, 'buttonLabel' | 'whatsappUrl'> & { buttonLabel: string; message: (price: string) => string }): Treatment {
  // El precio del botón y del mensaje sale de priceUSD: nunca se desincronizan
  const price = `$${priceUSD}`;
  return { name, subtitle, priceUSD, pricePEN, buttonLabel: `${buttonLabel} · ${price}`, whatsappUrl: whatsapp(message(price)) };
}

/** Tratamiento sin monto fijo: la tarjeta muestra `priceLabel` en lugar del precio */
type CustomTreatment = Omit<Treatment, 'priceUSD' | 'pricePEN'> & { priceLabel: string };

export const preciosTratamientos = {
  premium: treatment({
    name: 'Paquete Integral Premium',
    subtitle: 'Limpieza y Liberación Energética',
    priceUSD: 385,
    // TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 1400)
    pricePEN: 1400,
    buttonLabel: 'Reservar Paquete Premium',
    message: (price) => `Hola, quiero reservar el Paquete Integral Premium – Limpieza y Liberación Energética (${price})`,
  }),
  espacios: treatment({
    name: 'Limpieza Energética de Lugares, Negocios y Hogar',
    priceUSD: 427,
    // TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 1000)
    pricePEN: 1000,
    buttonLabel: 'Reservar Limpieza de Espacios',
    message: (price) => `Hola, quiero reservar la Limpieza Energética de Lugares, Negocios y Hogar (${price})`,
  }),
  danos: treatment({
    name: 'Limpieza y curación energética completa contra daños energéticos profundos , brujería, amarres , y magias.',
    priceUSD: 578,
    // TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 1875)
    pricePEN: 1875,
    buttonLabel: 'Reservar Limpieza y Curación',
    message: (price) => `Hola, quiero reservar la Limpieza y Curación Energética Completa contra daños energéticos (${price})`,
  }),
  // Sin monto: el costo depende de la cantidad de sesiones. Por ahora solo en el Método SATHYA
  profundizacion: {
    name: 'Paquete de Profundización Personalizado',
    priceLabel: 'Precio personalizado',
    buttonLabel: 'Solicitar mi Programa Personalizado',
    whatsappUrl: whatsapp('Hola, quiero información sobre el Paquete de Profundización Personalizado del Método SATHYA'),
  },
} satisfies Record<PriceKey, Treatment | CustomTreatment>;

/** Atajo para el botón "Reservar Paquete Premium · $385" bajo la Sesión 5 del Método SATHYA */
export const premiumPackage = preciosTratamientos.premium;
