// Paquete Integral Premium del Método SATHYA: UN solo dato para la tarjeta de precios, los botones
// "Reservar Paquete Premium" y el mensaje de WhatsApp, para que siempre coincidan.
import { WHATSAPP_NUMBER } from '@/constants/booking';

export const PREMIUM_PACKAGE_PRICE_USD = 385;
// TODO: confirmar el precio en soles con la clienta (sigue el valor anterior, S/. 1400, a la espera del correcto)
export const PREMIUM_PACKAGE_PRICE_PEN = 1400;

const NAME = 'Paquete Integral Premium';
const SUBTITLE = 'Limpieza y Liberación Energética';
const priceLabel = `$${PREMIUM_PACKAGE_PRICE_USD}`;

export const premiumPackage = {
  name: NAME,
  subtitle: SUBTITLE,
  priceUSD: PREMIUM_PACKAGE_PRICE_USD,
  pricePEN: PREMIUM_PACKAGE_PRICE_PEN,
  buttonLabel: `Reservar Paquete Premium · ${priceLabel}`,
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola, quiero reservar el ${NAME} – ${SUBTITLE} (${priceLabel})`
  )}`,
};
