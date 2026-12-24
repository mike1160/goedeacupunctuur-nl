import Link from '@/components/Link';
import { allePraktijken, type Praktijk } from '@/lib/praktijken';
import { KAARTEN } from '@/lib/kaarten';
import { artikelPad, landPad, linkIn, regioPad, rubriekPad } from '@/lib/paden';
import { behandeling, inRegio, landNaam, regioNaam, regioVan, regiosVan, SITE, type Regio, type Rubriek } from '@/lib/site';
import { HTMLTAAL, LANDEN, landTaal, pad, vul, type Land, type Taal } from '@/lib/talen';
import type { Punt } from '@/lib/kaart3d';
import { TEKST } from '@/teksten';
import { rubriek } from '@/teksten/rubrieken';
import type { Deel, Tekstpagina } from '@/teksten/nl';
import { VERGOEDING } from '@/data/kennis';
import Kaart from './Kaart';
import { kader, omtrek, VlakkeKaart } from './Kaartvorm';
import { Rijk } from './Rijk';

export function Silhouet({ r, taal, punten = [] }: { r: Regio; taal: Taal; punten?: { x: number; y: number; slug: string }[] }) {
  const v = KAARTEN[r.land].find((k) => k.slug === r.slug)!;
  const k = kader([v], 0.05);
  const maat = Math.max(k.b, k.h) / 34;
  return (
    <svg viewBox={`${k.x} ${k.y} ${k.b} ${k.h}`} role="img" aria-label={regioNaam(r, taal)}>
      <path d={omtrek(v)} fillRule="evenodd" />
      {[...new Map(punten.map((q) => [`${q.x}${q.y}`, q])).values()].map((q) => <circle key={q.slug} cx={q.x} cy={-q.y} r={maat} fill="#fff" stroke="#c93323" strokeWidth={maat * 0.7} />)}
    </svg>
  );
}

const LIJST_NL = { ook: 'Ook {inRegio}', meer: 'Meer over deze zaken {inRegio}', leeg: 'In deze rubriek staat hier nog geen zaak in de gids.' };
const LIJSTTEKST: Record<Taal, typeof LIJST_NL> = {
  nl: LIJST_NL, vl: LIJST_NL,
  de: { ook: 'Außerdem {inRegio}', meer: 'Mehr zu diesen Betrieben {inRegio}', leeg: 'In dieser Rubrik gibt es hier noch keinen Eintrag.' },
  fr: { ook: 'Aussi {inRegio}', meer: 'En savoir plus sur ces établissements {inRegio}', leeg: "Aucun établissement de cette rubrique n'est encore inscrit ici." },
};

/** De grote kaart. Een ander land kiezen opent dezelfde pagina in de taal van dat land. */
export async function LandKaart({ taal, begin, punten, vast, rubriek: r }: { taal: Taal; begin: Land; punten: Punt[]; vast?: boolean; rubriek: Rubriek }) {
  const x = rubriek(r, taal);
  const t = { ...TEKST[taal].kaart, gooi: x.gooi };
  const l = LIJSTTEKST[taal];
  const zaken = (await allePraktijken()).filter((p) => p.land === begin).map((p) => ({
    slug: p.slug, naam: p.naam, plek: [p.straat, p.plaats].filter(Boolean).join(', '), provincie: p.provincie, prime: p.prime, wat: aanbod(p, taal), hier: p.rubrieken.includes(r),
  }));
  const provincies = Object.fromEntries(regiosVan(begin).map((s) => {
    const w = { inRegio: inRegio(s, taal) };
    return [s.slug, { kop: `${x.Meerv} ${w.inRegio}`, ook: vul(l.ook, w), pad: regioPad(s, r)(taal), meer: vul(l.meer, w), leeg: l.leeg }];
  }));
  return (
    <Kaart pijl={r} land={begin} punten={punten.filter((p) => p.land === begin)} t={t} prik={Object.fromEntries(regiosVan(begin).map((s) => [s.slug, vul(t.prik, { regio: regioNaam(s, taal) })]))} zaken={zaken} provincies={provincies} praktijkPad={pad(taal, '/praktijk')}
      landen={(vast ? LANDEN : [begin, ...LANDEN.filter((l) => l !== begin)]).map((l) => { const n = landTaal(l, taal); return { land: l, naam: landNaam(l, taal), taal: HTMLTAAL[n], pad: vast ? landPad(l, r)(n) : pad(n, r === 'acupunctuur' ? '/' : rubriekPad(r)) }; })}>
      <VlakkeKaart vormen={KAARTEN[begin]} punten={punten.filter((p) => p.land === begin)} label={x.kaart({ land: landNaam(begin, taal) })} />
    </Kaart>
  );
}

export const Merk = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <circle cx="13" cy="20" r="10.5" fill="none" stroke="#1f3fa8" strokeWidth="2.4" />
    <circle cx="13" cy="20" r="5" fill="none" stroke="#1f3fa8" strokeWidth="1.6" />
    <path d="M13 20 22 10" stroke="#0f1d4a" strokeWidth="1.8" strokeLinecap="round" />
    <path d="m21 11 7.5-8.5" stroke="#c93323" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

export const aanbod = (p: Praktijk, taal: Taal) => (p.behandelingen.length ? p.behandelingen.map((b) => behandeling(b, taal)).join(', ') : p.rubrieken.map((r) => rubriek(r, taal).naam).join(', '));

export function PraktijkRij({ p, taal, afstand }: { p: Praktijk; taal: Taal; afstand?: number }) {
  const t = TEKST[taal];
  const adres = pad(taal, `/praktijk/${p.slug}`);
  return (
    <li>
      <div>
        <h3><Link href={adres}>{p.naam}</Link>{p.prime && <span className="zegel">Prime</span>}</h3>
        <p>{[p.straat, p.plaats].filter(Boolean).join(', ')}{afstand !== undefined && ` (${afstand < 1 ? t.gids.eigenPlaats : vul(t.gids.km, { km: Math.round(afstand) })})`}</p>
        <p>{aanbod(p, taal)}</p>
      </div>
      <Link href={adres} aria-label={vul(t.gids.bekijkNaam, { naam: p.naam, plaats: p.plaats })}>{t.kaart.bekijk}</Link>
    </li>
  );
}

/** Kruimelpad; de adressen zijn al vertaald. */
export function Kruim({ taal, pad: k }: { taal: Taal; pad: [string, string][] }) {
  const m = TEKST[taal].menu;
  const alles: [string, string][] = [[m.home, pad(taal, '/')], ...k];
  return (
    <>
      <nav className="kruim" aria-label={m.kruim}>
        {alles.map(([n, u], i) => (i === alles.length - 1 ? <span key={u} aria-current="page">{n}</span> : <span key={u}><Link href={u}>{n}</Link> / </span>))}
      </nav>
      <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: alles.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.url + u })) }} />
    </>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
);
export const lijstLd = (naam: string, lijst: Praktijk[], taal: Taal) => ({
  '@type': 'ItemList', name: naam, numberOfItems: lijst.length,
  itemListElement: lijst.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: `${p.naam}, ${p.plaats}`, url: SITE.url + pad(taal, `/praktijk/${p.slug}`) })),
});
/** schema.org-types; voor acupunctuur en massage bestaat geen beter type dan HealthAndBeautyBusiness */
const SCHEMA: Record<Rubriek, string> = { acupunctuur: 'HealthAndBeautyBusiness', massage: 'HealthAndBeautyBusiness', schoonheid: 'BeautySalon', kappers: 'HairSalon', barbiers: 'HairSalon' };
export const praktijkLd = (p: Praktijk, taal: Taal, tekst: string) => ({
  '@type': SCHEMA[p.rubrieken[0]], '@id': `${SITE.url}/praktijk/${p.slug}#praktijk`, name: p.naam, url: p.website ?? SITE.url + pad(taal, `/praktijk/${p.slug}`),
  ...(p.telefoon && { telephone: p.telefoon }), ...(tekst && { description: tekst }),
  address: { '@type': 'PostalAddress', streetAddress: p.straat ?? undefined, postalCode: p.postcode ?? undefined, addressLocality: p.plaats, addressRegion: regioNaam(regioVan(p.provincie)!, taal), addressCountry: p.land.toUpperCase() },
  makesOffer: p.behandelingen.map((b) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: behandeling(b, taal) } })),
});

export const NietMedisch = ({ taal }: { taal: Taal }) => (
  <aside className="let-op" aria-label={TEKST[taal].letOpLabel}><p><Rijk t={TEKST[taal].letOp} taal={taal} /></p></aside>
);

export function Delen({ delen, taal }: { delen: Deel[]; taal: Taal }) {
  const link = linkIn(taal);
  return delen.map((d) => (
    <section key={d.kop} id={d.id}>
      <h2>{d.kop}</h2>
      {d.lijst && d.id === 'regels' && <ul>{d.lijst.map((l) => <li key={l}>{l}</li>)}</ul>}
      {d.p?.map((t) => <p key={t}><Rijk t={t} taal={taal} link={link} /></p>)}
      {d.lijst && d.id !== 'regels' && <ul>{d.lijst.map((l) => <li key={l}><Rijk t={l} taal={taal} link={link} /></li>)}</ul>}
      {d.tabel && (
        <div className="tabel" tabIndex={0} role="region" aria-label={d.kop}><table>
          <thead><tr>{d.tabel.kop.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
          <tbody>{d.tabel.rijen.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row"><Rijk t={c} taal={taal} link={link} /></th>))}</tr>)}</tbody>
        </table></div>
      )}
    </section>
  ));
}

export function TekstPagina({ taal, p, vast }: { taal: Taal; p: Tekstpagina; vast: string }) {
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[p.titel, pad(taal, vast)]]} />
      <h1>{p.titel}</h1>
      <p className="lead">{p.lead}</p>
      <div className="tekst"><Delen delen={p.delen} taal={taal} /><p>{TEKST[taal].bijgewerkt}</p></div>
    </div>
  );
}

export const vergoedingPad = (l: Land, t: Taal) => artikelPad(VERGOEDING[l])(t);
