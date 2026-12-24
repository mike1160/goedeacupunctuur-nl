import Link from '@/components/Link';
import { Rijk } from './Rijk';
import { begin, periode } from '@/lib/beurt';
import { regioPad, rubriekPad } from '@/lib/paden';
import { omschrijving, type Praktijk } from '@/lib/praktijken';
import { regioNaam, regiosVan, RUBRIEKEN, type Rubriek } from '@/lib/site';
import { HTMLTAAL, pad, THUIS, vul, type Taal } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { PRIMETEKST } from '@/teksten/prime';
import { adressen, rubriek } from '@/teksten/rubrieken';

/** Lijntekening per rubriek, in dezelfde stijl als het merk. */
const ICOON: Record<Rubriek, React.ReactNode> = {
  acupunctuur: <><path d="M4 20 13 11" /><path d="m13 11 6.5-6.5" strokeWidth="3.4" /></>,
  massage: <><path d="M3 18.5h18" /><path d="M5.5 18.5c0-3 2.6-4.3 6.5-4.3s6.5 1.3 6.5 4.3M8 14.5c0-2.3 1.6-3.3 4-3.3s4 1 4 3.3M10 11.3c0-3 4-3 4 0" /></>,
  schoonheid: <path d="M9 12V7l5.5-3.5V12M7.5 12h8.5v8.5H7.5zM7.5 15.5H16" />,
  kappers: <><circle cx="6.5" cy="6.5" r="2.7" /><circle cx="6.5" cy="17.5" r="2.7" /><path d="M8.8 8 20.5 17M8.8 16 20.5 7" /></>,
  barbiers: <path d="M8 6h8v12H8zM7 6h10M7 18h10M10 3.5h4M10 20.5h4M8 11l8-4.5M8 16l8-4.5M11 18l5-2.8" />,
};

/** De schakelaar tussen de rubrieken. Gewone links, zodat elke rubriek een eigen adres heeft. */
export function Schakel({ taal, actief, naar }: { taal: Taal; actief: Rubriek; naar?: (r: Rubriek) => string }) {
  return (
    <nav className="schakel" aria-label={rubriek(actief, taal).schakel}>
      {RUBRIEKEN.map((r) => (
        <Link key={r} href={naar ? naar(r) : pad(taal, r === 'acupunctuur' ? '/' : rubriekPad(r))} aria-current={r === actief ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICOON[r]}</svg>
          {rubriek(r, taal).naam}
        </Link>
      ))}
    </nav>
  );
}

/** Uitgelichte zaken. Een merk met meer adressen krijgt een blok met al zijn vestigingen. */
export function PrimeBlok({ taal, lijst }: { taal: Taal; lijst: Praktijk[] }) {
  const t = TEKST[taal].home;
  const groepen = [...Map.groupBy(lijst.filter((p) => p.prime && !p.beurt), (p) => p.merk ?? p.naam)].sort(([, a], [, b]) => a.length - b.length);
  if (!groepen.length) return null;
  return (
    <section className="blok" aria-labelledby="prime"><div className="wrap">
      <h2 id="prime">{t.prime}</h2>
      <div className={`primes${groepen.length === 1 ? ' primes--een' : ''}`}>
        {groepen.map(([naam, ps]) => {
          const p = ps[0];
          const meer = ps.length > 1;
          const site = p.website && new URL(meer ? '/' : p.website, p.website);
          return (
            <article className="prime" key={naam}>
              <div className={`schaal${(p.teken?.length ?? 0) > 2 ? ' schaal--drie' : ''}${p.teken ? '' : ' schaal--icoon'}`} lang={p.teken ? 'zh' : undefined} aria-hidden="true">
                <span>{p.teken ?? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">{ICOON[p.rubrieken[0]]}</svg>}</span>
              </div>
              <div>
                <h3>{meer ? naam : <Link href={pad(taal, `/praktijk/${p.slug}`)}>{naam}</Link>}</h3>
                <p className="plek">{p.rubrieken.map((r) => rubriek(r, taal).naam).join(', ')}<br />{meer ? adressen(ps.length, taal) : [p.straat, p.plaats].filter(Boolean).join(', ')}</p>
                <p>{omschrijving(p, taal)}</p>
                {meer && <ul className="filters">{ps.map((x) => <li key={x.slug}><Link href={pad(taal, `/praktijk/${x.slug}`)}>{x.plaats}</Link></li>)}</ul>}
                {site && <a className="knop" href={site.href}>{vul(t.naar, { site: site.hostname.replace('www.', '') })}</a>}
              </div>
            </article>
          );
        })}
      </div>
    </div></section>
  );
}

/** Tot wanneer de gratis prime van nu loopt. */
export const wisselDatum = (taal: Taal) => begin(periode() + 1).toLocaleDateString(HTMLTAAL[taal], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** De gratis prime plekken van dit half jaar in het land van de bezoeker, per regio. */
export function BeurtBlok({ taal, lijst }: { taal: Taal; lijst: Praktijk[] }) {
  const t = PRIMETEKST[taal];
  const nu = lijst.filter((p) => p.beurt);
  const regios = regiosVan(THUIS[taal]).map((r) => ({ r, hier: nu.filter((p) => p.provincie === r.slug) })).filter((x) => x.hier.length);
  if (!regios.length) return null;
  return (
    <section className="blok" style={{ paddingTop: 0 }} aria-labelledby="beurt"><div className="wrap">
      <h2 id="beurt">{t.kop}</h2>
      <p className="intro"><Rijk t={vul(t.tekst, { datum: wisselDatum(taal) })} taal={taal} /></p>
      <ul className="beurten">
        {regios.map(({ r, hier }) => (
          <li key={r.slug}>
            <h3><Link href={regioPad(r, hier[0].rubrieken[0])(taal)}>{regioNaam(r, taal)}</Link></h3>
            {hier.map((p) => <p key={p.slug}><Link href={pad(taal, `/praktijk/${p.slug}`)}>{p.naam}</Link><span>{p.plaats}, {rubriek(p.rubrieken[0], taal).naam}</span></p>)}
          </li>
        ))}
      </ul>
    </div></section>
  );
}
