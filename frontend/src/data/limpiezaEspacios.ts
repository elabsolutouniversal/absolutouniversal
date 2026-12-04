// Limpieza Energética de Lugares, Negocios y Hogar: UN solo dato para la tarjeta de precios,
// el botón de reserva y el mensaje de WhatsApp (se muestra en el Método SATHYA y en Péndulo Hebreo).
import { WHATSAPP_NUMBER } from '@/constants/booking';

export const LIMPIEZA_ESPACIOS_PRICE_USD = 427;
// TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 1000, a la espera del correcto)
export const LIMPIEZA_ESPACIOS_PRICE_PEN = 1000;

const NAME = 'Limpieza Energética de Lugares, Negocios y Hogar';
const priceLabel = `$${LIMPIEZA_ESPACIOS_PRICE_USD}`;

export const limpiezaEspacios = {
  name: NAME,
  priceUSD: LIMPIEZA_ESPACIOS_PRICE_USD,
  pricePEN: LIMPIEZA_ESPACIOS_PRICE_PEN,
  buttonLabel: `Reservar Limpieza de Espacios · ${priceLabel}`,
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hola, quiero reservar la ${NAME} (${priceLabel})`)}`,
};
