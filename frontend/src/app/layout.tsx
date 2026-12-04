
// app/layout.tsx (RAÍZ)
import { Cinzel, Cormorant_Garamond, EB_Garamond } from 'next/font/google'
import type { Metadata } from 'next';
import './globals.css'
import { SITE_LOGO_ALT, SITE_OG_IMAGE_URL } from '@/constants/siteLogo';

// Fuentes del sistema de diseño SATHYA: títulos (Cinzel), subtítulos itálicos (Cormorant) y texto (EB Garamond).
// Solo los pesos y estilos que se usan: las tres son fuentes variables, así que cada estilo es un archivo;
// quitar estilos sin uso ahorra descargas, quitar pesos no.
const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cinzel',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  // itálica: segunda línea de la frase del hero
  style: ['normal', 'italic'],
  variable: '--font-eb-garamond',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.absolutouniversal.com'),
   title: 'El Absoluto Universal',
  openGraph: {
    title: 'El Absoluto Universal',
    description: 'Psicoterapia Holística y Servicios Espirituales.',
    url: 'https://www.absolutouniversal.com',
    siteName: 'El Absoluto Universal',
    images: [
      {
        url: SITE_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: SITE_LOGO_ALT,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${cinzel.variable} ${cormorant.variable} ${ebGaramond.variable}`}>
        {/* Sin JavaScript, los bloques con animación de entrada (Reveal) se muestran directamente */}
        <noscript dangerouslySetInnerHTML={{ __html: '<style>.reveal{opacity:1!important;transform:none!important}</style>' }} />
        {children}
      </body>
    </html>
  )
}