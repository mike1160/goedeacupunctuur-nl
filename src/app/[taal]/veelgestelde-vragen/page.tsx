import type { Metadata } from 'next';
import { JsonLd, Kruim, NietMedisch } from '@/components/Delen';
import { Rijk } from '@/components/Rijk';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, kaal, pad } from '@/lib/talen';
import { TEKST } from '@/teksten';

const VAST = '/veelgestelde-vragen';
export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  const p = TEKST[taal].vragenPagina;
  return meta(taal, VAST, p.titel, p.seo);
}
export default async function Vragen({ params }: MetTaal) {
  const taal = await taalUit(params);
  const { vragen, vragenPagina: p } = TEKST[taal];
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[p.kop, pad(taal, VAST)]]} />
      <h1>{p.kop}</h1>
      <div className="tekst">{vragen.map((v) => <section key={v.v}><h2 style={{ fontSize: '1.4rem' }}>{v.v}</h2><p><Rijk t={v.a} taal={taal} /></p></section>)}</div>
      <NietMedisch taal={taal} />
      <JsonLd data={{ '@type': 'FAQPage', inLanguage: HTMLTAAL[taal], mainEntity: vragen.map((v) => ({ '@type': 'Question', name: v.v, acceptedAnswer: { '@type': 'Answer', text: kaal(v.a) } })) }} />
    </div>
  );
}
