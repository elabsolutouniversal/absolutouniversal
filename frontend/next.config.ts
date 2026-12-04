// next.config.js (o .ts si lo tienes así)
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Rutas antiguas sin contenido propio → páginas equivalentes (301 explícito;
  // `permanent: true` en Next produce 308)
  async redirects() {
    return [
      {
        source: '/servicios/metodoSathya',
        destination: '/servicios/sanacion-integrativa-holistica',
        statusCode: 301,
      },
      {
        source: '/servicios/psicoeducacion-consciente',
        destination: '/psicoeducacion',
        statusCode: 301,
      },
    ];
  },
  images: {
    // 75 = valor por defecto; 80 para las imágenes de Tarot Akáshico (foto de la terapeuta y banner con texto)
    qualities: [75, 80],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',               // explícito
        pathname: '/dhhjcvwll/**',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        port: '',
        pathname: '/api/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/photos/**',
      },
    ],
    dangerouslyAllowSVG: true,
    // contentSecurityPolicy puedes quitarlo si no lo necesitas:
    // contentSecurityPolicy: "default-src 'self'; img-src * data: blob:;",
  },
};

module.exports = nextConfig;
