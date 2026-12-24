import type { Metadata } from 'next';
import Link from '@/components/Link';
import { Rijk } from '@/components/Rijk';
import { Kruim } from '@/components/Delen';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { PRIMETEKST } from '@/teksten/prime';
import { WEBSITETEKST } from '@/teksten/website';
import { PRIJSTEKST } from '@/teksten/prijzen';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  return meta(taal, '/prijzen', PRIJSTEKST[taal].titel, PRIJSTEKST[taal].seo);
}
export default async function Prijzen({ params }: MetTaal) {
  const taal = await taalUit(params);
  const t = PRIJSTEKST[taal];
  return (
    <div className="wrap pagina">
      <Kruim taal={taal} pad={[[TEKST[taal].menu.prijzen, pad(taal, '/prijzen')]]} />
      <h1>{t.titel}</h1>
      <p className="lead">{t.lead}</p>
      <div className="prijzen">
        <section aria-labelledby="basis">
          <h2 id="basis">{t.basis}</h2>
          <p className="prijzen__groot">{t.gratis}</p><p>{t.daarna}</p>
          <ul>{t.basisPunten.map((p) => <li key={p}>{p}</li>)}</ul>
          <Link className="knop" href={pad(taal, '/aanmelden')}>{t.knop}</Link>
        </section>
        <section aria-labelledby="prime">
          <h2 id="prime">{t.prime}</h2>
          <p className="prijzen__groot">{t.vraag}</p><p>{t.primePrijs}. {PRIMETEKST[taal].prijs}</p>
          <ul>{t.primePunten.map((p) => <li key={p}>{p}</li>)}</ul>
          <Link className="knop" href={pad(taal, '/prime')}>{t.knopPrime}</Link>
        </section>
      </div>
      <div className="tekst"><h2 id="betalen">{t.hoeKop}</h2><ul>{[...t.hoe, ...PRIMETEKST[taal].betaalHulp].map((h) => <li key={h}><Rijk t={h} taal={taal} /></li>)}</ul></div>
      <div className="let-op"><h2 style={{ fontSize: '1.5rem' }}>{WEBSITETEKST[taal].titel}</h2><p>{WEBSITETEKST[taal].lead}</p><p><Link href={pad(taal, '/gratis-website')}>{WEBSITETEKST[taal].meer}</Link></p></div>
    </div>
  );
}
