import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RubriekOverzicht from '@/components/RubriekOverzicht';
import { rubriekPad } from '@/lib/paden';
import { meta } from '@/lib/seo';
import { rubriekUitPad } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { rubriek } from '@/teksten/rubrieken';

/* Zoeken op plaats: next.config stuurt /rubriek?plaats=… hierheen, zodat de rubriekpagina zelf bewaard kan blijven. */
type P = MetTaal<{ rubriek: string }> & { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const taal = await taalUit(params);
  const r = rubriekUitPad((await params).rubriek);
  if (!r) return {};
  const x = rubriek(r, taal);
  return meta(taal, rubriekPad(r), x.titel, x.seo, { robots: { index: false, follow: true } });
}
export default async function Pagina({ params, searchParams }: P) {
  const taal = await taalUit(params);
  const r = rubriekUitPad((await params).rubriek);
  if (!r) notFound();
  const { plaats, land } = await searchParams;
  return <RubriekOverzicht taal={taal} r={r} plaats={typeof plaats === 'string' ? plaats : undefined} land={typeof land === 'string' ? land : undefined} />;
}
