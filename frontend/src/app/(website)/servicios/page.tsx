import React from 'react'
import type { Metadata } from 'next';
import Servicios from '@/components/servicios/Servicios';
import { BookingButton, PageHero } from '@/components/sathya';

const TITLE = 'Servicios Especiales | El Absoluto Universal';
const DESCRIPTION =
  'Servicios Especiales de Absoluto Universal: Tarot Arquetipal - Predictivo Terapéutico, Tarot Akáshico y lectura de Registros Akáshicos, Péndulo Hebreo y el Método SATHYA.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/servicios' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: 'https://www.absolutouniversal.com/servicios', siteName: 'El Absoluto Universal' },
};

export default function Serviciospage() {
  return (
    <div className="sathya min-h-screen">
      <PageHero eyebrow="Absoluto Universal" title="Servicios Especiales">
        <BookingButton size="lg" />
      </PageHero>
      <Servicios
        showTitle={true}
        showDescription={true}
        showViewAllButton={false}
        showLogoAtEnd={true}
      />
    </div>
  )
}
