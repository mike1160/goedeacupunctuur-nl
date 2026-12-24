import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RubriekOverzicht from '@/components/RubriekOverzicht';
import { rubriekPad } from '@/lib/paden';
import { meta } from '@/lib/seo';
import { rubriekUitPad } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { rubriek } from '@/teksten/rubrieken';

/* Bewaard op het netwerk van Vercel; bij een wijziging in de gids meteen ververst. Dat scheelt rekenwerk en databasegebruik. */
export const revalidate = 43200;
export const generateStaticParams = () => [];
type P = MetTaal<{ rubriek: string }>;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const taal = await taalUit(params);
  const r = rubriekUitPad((await params).rubriek);
  if (!r) return {};
  const x = rubriek(r, taal);
  return meta(taal, rubriekPad(r), x.titel, x.seo);
}
export default async function Pagina({ params }: P) {
  const taal = await taalUit(params);
  const r = rubriekUitPad((await params).rubriek);
  if (!r) notFound();
  return <RubriekOverzicht taal={taal} r={r} />;
}
