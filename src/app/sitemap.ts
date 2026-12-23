import type { MetadataRoute } from 'next';
import { ARTIKELEN, BIJGEWERKT } from '@/data/kennis';
import { allePraktijken } from '@/lib/praktijken';
import { PROVINCIES, SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paden = [
    '', '/acupuncturisten', ...PROVINCIES.map((p) => `/acupuncturisten/${p.slug}`), ...(await allePraktijken()).map((p) => `/praktijk/${p.slug}`),
    '/aanmelden', '/veelgestelde-vragen', '/over', '/contact', '/disclaimer', '/privacy',
  ];
  return [
    ...paden.map((p) => ({ url: SITE.url + (p || '/') })),
    { url: `${SITE.url}/kennis`, lastModified: BIJGEWERKT },
    ...ARTIKELEN.map((a) => ({ url: `${SITE.url}/kennis/${a.slug}`, lastModified: BIJGEWERKT })),
  ];
}
