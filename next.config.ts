import type { NextConfig } from 'next';

const TALEN = ':taal(nl|en|es|tr|ar)';
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: __dirname },
  /* De oude praktijksite had adressen per taal. Die sturen we naar de beste nieuwe pagina. */
  redirects: async () => [
    { source: `/${TALEN}/behandelingen/acupunctuur`, destination: '/kennis/wat-is-acupunctuur', permanent: true },
    { source: `/${TALEN}/behandelingen/:rest*`, destination: '/kennis/tuina-cupping-en-massage', permanent: true },
    { source: `/${TALEN}/afspraak`, destination: '/praktijk/shu-xin-haarlem', permanent: true },
    { source: `/${TALEN}/contact`, destination: '/praktijk/shu-xin-haarlem', permanent: true },
    { source: `/${TALEN}/disclaimer`, destination: '/disclaimer', permanent: true },
    { source: `/${TALEN}`, destination: '/', permanent: true },
  ],
  headers: async () => [{
    source: '/:pad*',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ],
  }, { source: '/mijn-vermelding/:pad*', headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }],
};
export default nextConfig;
