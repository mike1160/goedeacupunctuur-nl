import type { MetadataRoute } from 'next';
import { ARTIKELEN, BIJGEWERKT } from '@/data/kennis';
import { artikelPad, landPad, regioPad, rubriekPad } from '@/lib/paden';
import { allePraktijken, inRubriek } from '@/lib/praktijken';
import { adresIn, alternatieven, type Pagina } from '@/lib/seo';
import { REGIOS, RUBRIEKEN, SITE } from '@/lib/site';
import { LANDEN, TALEN } from '@/lib/talen';

export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const maak = (p: Pagina, extra = {}) => TALEN.map((t) => ({ url: SITE.url + adresIn(p, t), alternates: { languages: alternatieven(p, SITE.url) }, ...extra }));
  const alle = await allePraktijken();
  const paden: Pagina[] = ['/', ...RUBRIEKEN.flatMap((r) => { const er = inRubriek(alle, r); return [rubriekPad(r), ...LANDEN.map((l) => landPad(l, r)), ...REGIOS.filter((x) => er.some((p) => p.provincie === x.slug)).map((x) => regioPad(x, r))]; }), ...alle.map((p) => `/praktijk/${p.slug}`), '/aanmelden', '/prijzen', '/veelgestelde-vragen', '/over', '/contact', '/disclaimer', '/privacy'];
  return [...paden.flatMap((p) => maak(p)), ...['/kennis', ...ARTIKELEN.nl.map((a) => artikelPad(a.id))].flatMap((p) => maak(p, { lastModified: BIJGEWERKT }))];
}
