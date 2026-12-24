import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { AfmeldFormulier } from '@/components/Formulier';
import { heeftDb } from '@/lib/db';
import { allePraktijken } from '@/lib/praktijken';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { AFMELDTEKST } from '@/teksten/afmelden';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  return meta(taal, '/afmelden', AFMELDTEKST[taal].kop, AFMELDTEKST[taal].seo, { robots: { index: false, follow: false } });
}
export default async function Afmelden({ params, searchParams }: MetTaal & { searchParams: Promise<{ zaak?: string }> }) {
  const taal = await taalUit(params);
  const a = AFMELDTEKST[taal];
  const { zaak } = await searchParams;
  const p = zaak ? (await allePraktijken()).find((x) => x.slug === zaak) : undefined;
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[a.kop, pad(taal, '/afmelden')]]} />
      <h1>{a.kop}</h1>
      <p className="lead">{a.lead}</p>
      <p>{a.uitleg}</p>
      {p && heeftDb() ? <><p><strong>{a.zaak}: {p.naam}, {p.plaats}</strong></p><AfmeldFormulier taal={taal} slug={p.slug} a={a} /></> : <p className="let-op">{zaak ? a.onbekend : a.welke}</p>}
    </div>
  );
}
