
// app/layout.tsx (RAÍZ)
import localFont from 'next/font/local'
import type { Metadata } from 'next';
import './globals.css'
import { SITE_LOGO_ALT, SITE_OG_IMAGE_URL } from '@/constants/siteLogo';

// Fuentes del sistema de diseño SATHYA: títulos (Cinzel), subtítulos itálicos (Cormorant) y texto (EB Garamond).
// Locales (app/fonts/, subset latin de Google Fonts): el build no depende de descargar Google Fonts.
// Las tres son fuentes variables: un archivo por estilo cubre todo el rango de pesos que se usa.
// Fallback con métricas ajustadas sobre Times New Roman, como hacía next/font/google con fuentes serif.
const cinzel = localFont({
  src: [{ path: './fonts/Cinzel-latin.woff2', weight: '400 600', style: 'normal' }],
  variable: '--font-cinzel',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const cormorant = localFont({
  src: [
    { path: './fonts/CormorantGaramond-latin.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/CormorantGaramond-Italic-latin.woff2', weight: '400 700', style: 'italic' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
})

const ebGaramond = localFont({
  src: [
    { path: './fonts/EBGaramond-latin.woff2', weight: '400 600', style: 'normal' },
    // itálica: segunda línea de la frase del hero
    { path: './fonts/EBGaramond-Italic-latin.woff2', weight: '400 600', style: 'italic' },
  ],
  variable: '--font-eb-garamond',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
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