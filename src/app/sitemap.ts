import type { MetadataRoute } from 'next';
import { ARTIKELEN, BIJGEWERKT, VERZEKERAARS } from '@/data/kennis';
import { artikelPad, landPad, regioPad, rubriekPad, stadPad, verzekeraarPad } from '@/lib/paden';
import { allePraktijken, inRubriek } from '@/lib/praktijken';
import { adresIn, alternatieven, type Pagina } from '@/lib/seo';
import { REGIOS, RUBRIEKEN, SITE } from '@/lib/site';
import { LANDTALEN, rijk, steden } from '@/lib/steden';
import { LANDEN, TALEN } from '@/lib/talen';

export const revalidate = 43200;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const maak = (p: Pagina, extra = {}) => TALEN.map((t) => ({ url: SITE.url + adresIn(p, t), alternates: { languages: alternatieven(p, SITE.url) }, ...extra }));
  const alle = await allePraktijken();
  const paden: Pagina[] = ['/', ...RUBRIEKEN.flatMap((r) => { const er = inRubriek(alle, r); return [rubriekPad(r), ...LANDEN.map((l) => landPad(l, r)), ...REGIOS.filter((x) => er.some((p) => p.provincie === x.slug)).map((x) => regioPad(x, r))]; }), ...alle.map((p) => `/praktijk/${p.slug}`), '/aanmelden', '/prijzen', '/prime', '/gratis-website', '/veelgestelde-vragen', '/over', '/contact', '/disclaimer', '/privacy'];
  const plaatsen = RUBRIEKEN.flatMap((r) => steden(alle, r).filter(rijk).flatMap((s) => { const p = stadPad(s.slug, r); const talen = LANDTALEN[s.land]; return talen.map((t) => ({ url: SITE.url + p(t), alternates: { languages: alternatieven(p, SITE.url, talen) } })); }));
  return [...paden.flatMap((p) => maak(p)), ...plaatsen, ...['/kennis', ...ARTIKELEN.nl.map((a) => artikelPad(a.id))].flatMap((p) => maak(p, { lastModified: BIJGEWERKT })), ...VERZEKERAARS.map((a) => ({ url: SITE.url + verzekeraarPad(a.slug)(), lastModified: BIJGEWERKT }))];
}
