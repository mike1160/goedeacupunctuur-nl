import type { NextConfig } from 'next';
import { SEGMENT, TALEN } from './src/lib/talen';

const OUD = ':taal(nl|en|es|tr|ar)';
const vertaald = Object.entries(SEGMENT).flatMap(([vast, per]) => TALEN.flatMap((t) => (per[t] ? [{ t, vast, eigen: per[t] }] : [])));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: __dirname },
  redirects: async () => [
    /* De oude praktijksite had adressen per taal. Die sturen we naar de beste nieuwe pagina. */
    { source: `/${OUD}/behandelingen/acupunctuur`, destination: '/kennis/wat-is-acupunctuur', permanent: true },
    { source: `/${OUD}/behandelingen/:rest*`, destination: '/kennis/tuina-cupping-en-massage', permanent: true },
    { source: `/${OUD}/afspraak`, destination: '/praktijk/shu-xin-haarlem', permanent: true },
    { source: `/${OUD}/contact`, destination: '/praktijk/shu-xin-haarlem', permanent: true },
    { source: `/${OUD}/disclaimer`, destination: '/disclaimer', permanent: true },
    { source: `/${OUD}`, destination: '/', permanent: true },
    /* Nederlands staat zonder taalcode; vaste mapnamen horen niet in Duitse en Franse adressen. */
    { source: '/nl/:rest((?!opengraph-image).*)', destination: '/:rest', permanent: true },
    ...vertaald.map(({ t, vast, eigen }) => ({ source: `/${t}/${vast}/:rest*`, destination: `/${t}/${eigen}/:rest*`, permanent: true })),
  ],
  rewrites: async () => ({
    beforeFiles: [
      ...vertaald.map(({ t, vast, eigen }) => ({ source: `/${t}/${eigen}/:rest*`, destination: `/${t}/${vast}/:rest*` })),
      { source: '/', destination: '/nl' },
      { source: '/:rest((?!(?:nl|vl|de|fr|beheer|plaatsen|api|_next|_vercel)(?:/|$))[^.]*)', destination: '/nl/:rest' },
      { source: '/:t(nl|vl|de|fr)/:rubriek', has: [{ type: 'query' as const, key: 'plaats' }], destination: '/:t/zoek/:rubriek' },
    ],
    afterFiles: [],
    fallback: [],
  }),
  headers: async () => [{
    source: '/:pad*',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ],
  }, ...['', '/vl', '/de', '/fr'].map((t) => ({ source: `${t}/mijn-vermelding/:pad*`, headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }))],
};
export default nextConfig;
