import type { Metadata } from 'next';
import Link from '@/components/Link';
import { Kruim } from '@/components/Delen';
import { Rijk } from '@/components/Rijk';
import { wisselDatum } from '@/components/Rubrieken';
import { BASIS } from '@/data/praktijken';
import { koopPrime } from '@/lib/acties';
import { heeftDb, sql } from '@/lib/db';
import { allePraktijken } from '@/lib/praktijken';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, pad, vul } from '@/lib/talen';
import { KOOPTEKST } from '@/teksten/koop';
import { PRIMETEKST } from '@/teksten/prime';
import { PRIJSTEKST } from '@/teksten/prijzen';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  return meta(taal, '/prime', KOOPTEKST[taal].titel, KOOPTEKST[taal].seo);
}
export default async function Prime({ params, searchParams }: MetTaal & { searchParams: Promise<{ zaak?: string }> }) {
  const taal = await taalUit(params);
  const { zaak } = await searchParams;
  const t = KOOPTEKST[taal];
  const k = PRIMETEKST[taal];
  const alle = await allePraktijken();
  const vast = new Set(BASIS.filter((b) => b.prime).map((b) => b.slug));
  const p = zaak ? alle.find((x) => x.slug === zaak) : undefined;
  const [al] = p && heeftDb() ? await sql<{ tot: Date }>('select tot from primes where slug = $1 and tot > now()', [p.slug]) : [];
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[t.titel, pad(taal, '/prime')]]} />
      <h1>{t.titel}</h1>
      <p className="lead">{t.lead}</p>
      <ul>{PRIJSTEKST[taal].primePunten.map((x) => <li key={x}>{x}</li>)}</ul>
      {p ? (
        <section className="let-op">
          <p>{t.zaak} <strong>{p.naam}, {p.plaats}</strong>.</p>
          {vast.has(p.slug) ? <p>{t.vast}</p> : (
            <>
              {al ? <p>{vul(t.loopt, { datum: al.tot.toLocaleDateString(HTMLTAAL[taal], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' }) })}</p> : p.beurt && <p>{vul(t.na, { datum: wisselDatum(taal) })}</p>}
              <p>{t.uitleg}</p>
              <form action={koopPrime.bind(null, p.slug, taal)}><button className="knop">{t.knop}</button></form>
            </>
          )}
          <p style={{ marginTop: '1rem' }}><Link href={pad(taal, '/prime')}>{t.anders}</Link></p>
        </section>
      ) : (
        <>
          {zaak && <p className="let-op">{t.onbekend}</p>}
          <form className="form" method="get" action={pad(taal, '/prime')}>
            <div><label className="l" htmlFor="zaak">{k.kiesLeeg}</label>
              <select id="zaak" name="zaak" required defaultValue=""><option value="" disabled>{k.kiesLeeg}</option>
                {alle.filter((x) => !vast.has(x.slug)).sort((x, y) => x.naam.localeCompare(y.naam, 'nl')).map((x) => <option key={x.slug} value={x.slug}>{x.naam}, {x.plaats}</option>)}
              </select></div>
            <button className="knop">{k.kiesKnop}</button>
          </form>
          <p>{t.uitleg}</p>
          <p><Rijk t={t.nieuw} taal={taal} /></p>
        </>
      )}
    </div>
  );
}
