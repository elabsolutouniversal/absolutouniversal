// Paquete Integral Premium del Método SATHYA: un solo dato de precio para el botón y el mensaje de WhatsApp
import { WHATSAPP_NUMBER } from '@/constants/booking';

export const PREMIUM_PACKAGE_PRICE_USD = 385;

const priceLabel = `$${PREMIUM_PACKAGE_PRICE_USD}`;

export const premiumPackage = {
  buttonLabel: `Reservar Paquete Premium · ${priceLabel}`,
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola, quiero reservar el Paquete Integral Premium del Método SATHYA (${priceLabel})`
  )}`,
};
