import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { PraktijkFormulier } from '@/components/Formulier';
import { Rijk } from '@/components/Rijk';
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
export default async function Aanmelden({ params }: MetTaal) {
  const taal = await taalUit(params);
  const { aanmelden: a, form } = TEKST[taal];
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[a.kop, pad(taal, '/aanmelden')]]} />
      <h1>{a.kop}</h1>
      <p className="lead">{a.lead} {a.direct}</p>
      <p><Rijk t={a.uitleg} taal={taal} /></p>
      <PraktijkFormulier taal={taal} x={form} soorten={namen(taal)} basisUrl={SITE.url} />
    </div>
  );
}
