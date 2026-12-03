import React from 'react'
import Servicios from '@/components/servicios/Servicios';
import { BookingButton, PageHero } from '@/components/sathya';

export default function Serviciospage() {
  return (
    <div className="sathya min-h-screen">
      <PageHero eyebrow="Absoluto Universal" title="Nuestros Servicios">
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
