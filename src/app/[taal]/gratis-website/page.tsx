import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { Rijk } from '@/components/Rijk';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { ALLESIS_WEBSITE, WEBSITETEKST } from '@/teksten/website';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  return meta(taal, '/gratis-website', WEBSITETEKST[taal].titel, WEBSITETEKST[taal].seo);
}
export default async function GratisWebsite({ params }: MetTaal) {
  const taal = await taalUit(params);
  const t = WEBSITETEKST[taal];
  return (
    <div className="wrap pagina">
      <Kruim taal={taal} pad={[[t.menu, pad(taal, '/gratis-website')]]} />
      <h1>{t.titel}</h1>
      <p className="lead">{t.lead}</p>
      <p className="knoppen"><a className="knop" href={ALLESIS_WEBSITE}>{t.knop}</a></p>
      <div className="prijzen">
        <section aria-labelledby="wat">
          <h2 id="wat">{t.watKop}</h2>
          <dl className="website">{t.wat.map(([kop, tekst]) => <div key={kop}><dt>{kop}</dt><dd>{tekst}</dd></div>)}</dl>
        </section>
        <section aria-labelledby="hoe">
          <p className="prijzen__groot" style={{ marginTop: 0 }}>{t.prijs}</p><p>{t.prijsUitleg}</p>
          <h2 id="hoe" style={{ marginTop: '1.8rem' }}>{t.stapKop}</h2>
          <ol>{t.stappen.map((s) => <li key={s}>{s}</li>)}</ol>
          <a className="knop" href={ALLESIS_WEBSITE}>{t.knop}</a>
        </section>
      </div>
      <div className="tekst"><h2>{t.letKop}</h2><ul>{t.let.map((s) => <li key={s}>{s}</li>)}</ul><p>{t.wie} <Rijk t={t.vraag} taal={taal} /></p></div>
    </div>
  );
}
