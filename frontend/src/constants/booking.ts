// Reserva de sesiones por WhatsApp (mismo número y mensaje prellenado de siempre)
export const WHATSAPP_NUMBER = '51962305362';
export const WHATSAPP_DISPLAY = '+51 962 305 362';
export const WHATSAPP_BOOKING_URL =
  'https://wa.me/51962305362?text=Hola%20.%C2%BFQuisiera%20agendar%20una%20sesion%3F';

// Botón "Paquete Integral Premium" del home → WhatsApp con su propio mensaje
export const WHATSAPP_PREMIUM_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hola, me interesa el Paquete Integral Premium del Método SATHYA'
)}`;
