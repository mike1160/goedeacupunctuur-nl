import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { PraktijkFormulier } from '@/components/Formulier';
import { Rijk } from '@/components/Rijk';
import { heeftDb } from '@/lib/db';
import { meta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { namen } from '@/teksten/rubrieken';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  const a = TEKST[taal].aanmelden;
  return meta(taal, '/aanmelden', a.titel, a.seo);
}
export default async function Aanmelden({ params, searchParams }: MetTaal & { searchParams: Promise<{ verwijderd?: string }> }) {
  const taal = await taalUit(params);
  const { verwijderd } = await searchParams;
  const { aanmelden: a, form } = TEKST[taal];
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[a.kop, pad(taal, '/aanmelden')]]} />
      {verwijderd && <p role="status" className="let-op"><Rijk t={a.verwijderd} taal={taal} /></p>}
      <h1>{a.kop}</h1>
      <p className="lead">{a.lead} {heeftDb() && a.direct}</p>
      <p><Rijk t={a.uitleg} taal={taal} /></p>
      {heeftDb() ? <PraktijkFormulier taal={taal} x={form} soorten={namen(taal)} basisUrl={SITE.url} /> : <div className="let-op"><p><Rijk t={a.binnenkort} taal={taal} /></p></div>}
    </div>
  );
}
