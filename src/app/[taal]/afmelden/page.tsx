import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { AfmeldFormulier } from '@/components/Formulier';
import { heeftDb } from '@/lib/db';
import { allePraktijken } from '@/lib/praktijken';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { AFMELDTEKST } from '@/teksten/afmelden';
import { PRIMETEKST } from '@/teksten/prime';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  return meta(taal, '/afmelden', AFMELDTEKST[taal].kop, AFMELDTEKST[taal].seo, { robots: { index: false, follow: false } });
}
export default async function Afmelden({ params, searchParams }: MetTaal & { searchParams: Promise<{ zaak?: string }> }) {
  const taal = await taalUit(params);
  const a = AFMELDTEKST[taal];
  const { zaak } = await searchParams;
  const k = PRIMETEKST[taal];
  const alle = await allePraktijken();
  const p = zaak ? alle.find((x) => x.slug === zaak) : undefined;
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[a.kop, pad(taal, '/afmelden')]]} />
      <h1>{a.kop}</h1>
      <p className="lead">{a.lead}</p>
      <p>{a.uitleg}</p>
      {p && heeftDb() ? <><p><strong>{a.zaak}: {p.naam}, {p.plaats}</strong></p><AfmeldFormulier taal={taal} slug={p.slug} a={a} /></> : (
        <>
          {zaak && <p className="let-op">{a.onbekend}</p>}
          <form className="form" method="get" action={pad(taal, '/afmelden')}>
            <div><label className="l" htmlFor="zaak">{k.kies}</label>
              <select id="zaak" name="zaak" required defaultValue=""><option value="" disabled>{k.kiesLeeg}</option>
                {alle.toSorted((x, y) => x.naam.localeCompare(y.naam, 'nl')).map((x) => <option key={x.slug} value={x.slug}>{x.naam}, {x.plaats}</option>)}
              </select></div>
            <button className="knop">{k.kiesKnop}</button>
          </form>
        </>
      )}
    </div>
  );
}
