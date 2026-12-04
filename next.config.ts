import type { NextConfig } from "next";

const CANONICAL_ORIGIN = 'https://internistamedellin.com';
const WWW_HOST = 'www.internistamedellin.com';

const legacyRedirects = [
  { source: '/servicios', destination: '/servicios/consulta-medicina-interna' },
  { source: '/cardiologia', destination: '/#servicios' },
  { source: '/holter-24-horas', destination: '/cardiologia/holter-24-horas' },
  { source: '/mapa-24-horas', destination: '/cardiologia/mapa-24-horas' },
  { source: '/infiltraciones-rodilla', destination: '/servicios/viscosuplementacion-para-rodilla' },
  { source: '/Dr.-Willmer-Obreg', destination: '/sobre-mi' },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Legacy paths on www -> 1-hop directly to canonical non-www destination
      ...legacyRedirects.map(({ source, destination }) => ({
        source,
        has: [{ type: 'host' as const, value: WWW_HOST }],
        destination: `${CANONICAL_ORIGIN}${destination}`,
        permanent: true,
      })),
      // All other www URLs -> canonical non-www
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: WWW_HOST }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true,
      },
      // Legacy paths on canonical host and local dev
      ...legacyRedirects.map(({ source, destination }) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
};

export default nextConfig;
