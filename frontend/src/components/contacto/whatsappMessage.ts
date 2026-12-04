import { WHATSAPP_NUMBER } from '@/constants/booking';

export type ContactoDatos = {
  nombre: string;
  pais: string;
  servicio: string;
  mensaje: string;
};

/** Texto ordenado que se envía por WhatsApp desde el formulario de contacto. */
export function buildContactoMessage({ nombre, pais, servicio, mensaje }: ContactoDatos): string {
  const lineas = [`Hola, soy ${nombre.trim()} de ${pais.trim()}.`, `Me interesa: ${servicio}.`];
  const texto = mensaje.trim();
  if (texto) lineas.push('', texto);
  return lineas.join('\n');
}

/** Enlace wa.me con el mensaje prellenado. */
export function buildContactoWhatsAppUrl(datos: ContactoDatos): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildContactoMessage(datos))}`;
}
