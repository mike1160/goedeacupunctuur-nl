import type { Metadata } from 'next';
import { TekstPagina } from '@/components/Delen';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { TEKST } from '@/teksten';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  const p = TEKST[taal].over;
  return meta(taal, '/over', p.titel, p.seo);
}
export default async function Over({ params }: MetTaal) {
  const taal = await taalUit(params);
  return <TekstPagina taal={taal} p={TEKST[taal].over} vast="/over" />;
}
