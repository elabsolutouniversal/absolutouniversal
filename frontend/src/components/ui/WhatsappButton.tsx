import React from 'react';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';
import { WHATSAPP_BOOKING_URL } from '@/constants/booking';

// Botón flotante de WhatsApp con el estilo SATHYA (ciruela + anillo dorado)
export default function WhatsappButton() {
  return (
    <a
      href={WHATSAPP_BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="sathya group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-gold-light bg-[radial-gradient(circle_at_35%_28%,#7A3FB0_0%,#3D1A5C_55%,#2A1240_100%)] text-gold-light shadow-[0_0_0_3px_rgba(201,150,63,0.3),0_10px_24px_-6px_rgba(18,7,31,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_3px_rgba(243,214,138,0.5),0_0_24px_-2px_rgba(243,214,138,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      aria-label="Agenda tu sesión por WhatsApp (se abre en una pestaña nueva)"
    >
      <WhatsAppIcon className="h-7 w-7 transition-transform group-hover:scale-110 sm:h-8 sm:w-8" />

      {/* Tooltip */}
      <span
        className="pointer-events-none absolute right-full mr-4 whitespace-nowrap rounded-lg border border-gold/50 bg-plum-900 px-3 py-2 text-sm text-gold-light opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      >
        ¡Agenda tu sesión!
      </span>
    </a>
  );
}
