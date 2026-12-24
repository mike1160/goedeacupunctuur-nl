import type { Metadata } from 'next';
import Link from '@/components/Link';
import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd, Kruim, LandKaart, lijstLd, NietMedisch, PraktijkRij, vergoedingPad } from '@/components/Delen';
import { Rijk } from '@/components/Rijk';
import { Schakel } from '@/components/Rubrieken';
import ZoekPlaats from '@/components/ZoekPlaats';
import { artikelPad, landPad, regioPad, rubriekPad, stadPad } from '@/lib/paden';
import { leesPlaats } from '@/lib/plaatsen';
import { allePraktijken, alsPunten, dichtstbij, inRubriek } from '@/lib/praktijken';
import { alternatieven, kort, meta } from '@/lib/seo';
import { LANDTALEN, steden as alleSteden, vindbaar, type Stad } from '@/lib/steden';
import { inLand, inRegio, isZorg, landNaam, landUitAdres, regioNaam, regiosVan, regioUitAdres, regioVan, rubriekUitPad, type Regio, type Rubriek } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, pad, vul, type Land, type Taal } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { rubriek } from '@/teksten/rubrieken';

/* Bewaard op het netwerk van Vercel; bij een wijziging in de gids meteen ververst. Dat scheelt rekenwerk en databasegebruik. */
export const revalidate = 43200;
export const generateStaticParams = () => [];
type P = MetTaal<{ rubriek: string; provincie: string }>;
async function lees(params: P['params']) {
  const taal = await taalUit(params);
  const { rubriek: pad1, provincie: s } = await params;
  return { taal, r: rubriekUitPad(pad1), land: landUitAdres(s, taal), regio: regioUitAdres(s, taal), slug: s };
}
const steden = (r: Regio, taal: Taal, soort: 'conjunction' | 'disjunction' = 'conjunction') => new Intl.ListFormat(HTMLTAAL[taal], { type: soort }).format(r.steden);

const namen = (lijst: { naam: string }[], taal: Taal) => new Intl.ListFormat(HTMLTAAL[taal]).format(lijst.map((p) => p.naam));
const vindStad = async (slug: string, r: Rubriek) => alleSteden(await allePraktijken(), r).find((s) => s.slug === slug);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { taal, r, land, regio, slug } = await lees(params);
  if (!r) return {};
  const x = rubriek(r, taal);
  if (land) { const w = { inLand: inLand(land, taal) }; return meta(taal, landPad(land, r), x.land(w), x.landSeo(w)); }
  if (!regio) {
    const stad = await vindStad(slug, r);
    if (!stad) return {};
    const w = { plaats: stad.plaats, namen: namen(stad.hier, taal) };
    const adres = stadPad(stad.slug, r);
    return meta(taal, adres, x.regio({ inRegio: x.inStad(w) }), kort(x.stadSeo(w)), {
      alternates: { canonical: adres(taal), languages: alternatieven(adres, '', LANDTALEN[stad.land]) },
      ...(vindbaar(stad, taal) ? {} : { robots: { index: false, follow: true } }),
    });
  }
  const w = { inRegio: inRegio(regio, taal), steden: steden(regio, taal) };
  /* zonder vermeldingen heeft een regio nog niets te bieden in zoekmachines */
  const leeg = !inRubriek(await allePraktijken(), r).some((p) => p.provincie === regio.slug);
  return meta(taal, regioPad(regio, r), x.regio(w), x.regioSeo(w), leeg ? { robots: { index: false, follow: true } } : {});
}

export default async function Pagina({ params }: P) {
  const { taal, r, land, regio, slug } = await lees(params);
  if (!r) notFound();
  if (land) return <LandPagina taal={taal} land={land} r={r} />;
  if (regio) return <RegioPagina taal={taal} regio={regio} r={r} />;
  const vast = regioVan(slug);
  if (vast) permanentRedirect(regioPad(vast, r)(taal));
  const stad = await vindStad(slug, r);
  if (stad) return <StadPagina taal={taal} stad={stad} r={r} />;
  notFound();
}

async function LandPagina({ taal, land, r }: { taal: Taal; land: Land; r: Rubriek }) {
  const { land: t, gids } = TEKST[taal];
  const x = rubriek(r, taal);
  const hier = inRubriek(await allePraktijken(), r).filter((p) => p.land === land);
  const w = { inLand: inLand(land, taal) };
  return (
    <>
      <div className="held held--land">
        <div className="held__tekst wrap"><div>
          <Schakel taal={taal} actief={r} naar={(y) => landPad(land, y)(taal)} />
          <h1>{x.land(w)}</h1>
          <p className="lead">{x.landLead(w.inLand, hier.length)}</p>
          <ZoekPlaats taal={taal} land={land} rubriek={r} />
          {isZorg(r) && <p className="held__extra"><Link href={vergoedingPad(land, taal)}>{vul(t.vergoeding, w)}</Link></p>}
        </div></div>
        <LandKaart taal={taal} begin={land} punten={alsPunten(hier)} vast rubriek={r} />
      </div>
      <div id="provlijst" className="wrap provlijst" aria-live="polite" />
      <div className="wrap pagina">
        <Kruim taal={taal} pad={[[x.Meerv, pad(taal, rubriekPad(r))], [landNaam(land, taal), landPad(land, r)(taal)]]} />
        <nav aria-label={gids.regios}><ul className="filters">{regiosVan(land).filter((s) => hier.some((p) => p.provincie === s.slug)).map((s) => <li key={s.slug}><Link href={regioPad(s, r)(taal)}>{regioNaam(s, taal)}</Link></li>)}</ul></nav>
        <ul className="lijst">{hier.map((p) => <PraktijkRij key={p.slug} taal={taal} p={p} />)}</ul>
        {isZorg(r) && <NietMedisch taal={taal} />}
        <JsonLd data={lijstLd(x.land(w), hier, taal)} />
      </div>
    </>
  );
}

async function RegioPagina({ taal, regio, r }: { taal: Taal; regio: Regio; r: Rubriek }) {
  const { regio: t } = TEKST[taal];
  const x = rubriek(r, taal);
  const alle = inRubriek(await allePraktijken(), r);
  const hier = alle.filter((p) => p.provincie === regio.slug);
  const inRegioSteden = alleSteden(alle, r).filter((s) => s.provincie === regio.slug);
  const gevonden = hier.length ? undefined : leesPlaats(regio.steden[0], regio.land);
  const stad = Array.isArray(gevonden) ? gevonden.find((p) => p.provincie === regio.slug) : gevonden;
  const w = { inRegio: inRegio(regio, taal), inLand: inLand(regio.land, taal), steden: steden(regio, taal, 'disjunction'), stad: regio.steden[0], plaatsen: new Intl.ListFormat(HTMLTAAL[taal]).format([...new Set(hier.map((p) => p.plaats))]) };
  return (
    <div className="wrap pagina">
      <Kruim taal={taal} pad={[[x.Meerv, pad(taal, rubriekPad(r))], [landNaam(regio.land, taal), landPad(regio.land, r)(taal)], [regioNaam(regio, taal), regioPad(regio, r)(taal)]]} />
      <Schakel taal={taal} actief={r} naar={(y) => regioPad(regio, y)(taal)} />
      <h1>{x.regio(w)}</h1>
      <p className="intro">{x.regioLead(hier.length, w)} {isZorg(r) ? t.tip : x.tip}</p>
      <ul className="lijst">
        {hier.map((p) => <PraktijkRij key={p.slug} taal={taal} p={p} />)}
        {stad && dichtstbij(alle, stad).slice(0, 4).map(({ p, km }) => <PraktijkRij key={p.slug} taal={taal} p={p} afstand={km} />)}
      </ul>
      <p style={{ margin: '2rem 0' }}><Rijk t={vul(t.aanmelden, w)} taal={taal} /></p>
      {inRegioSteden.length > 1 && <nav aria-label={x.steden} style={{ marginBottom: '2rem' }}><ul className="filters">{inRegioSteden.map((s) => <li key={s.slug}><Link href={stadPad(s.slug, r)(taal)}>{x.regio({ inRegio: x.inStad({ plaats: s.plaats }) })}</Link></li>)}</ul></nav>}
      <h2 style={{ fontSize: '1.6rem' }}>{x.kiesKop}</h2>
      <p className="intro" style={{ marginBottom: '.6rem' }}>{x.kies}</p>
      {isZorg(r) && <><p>{r === 'acupunctuur' && <><Link href={artikelPad('acupuncturist-kiezen')(taal)}>{t.leesKiezen}</Link><br /></>}<Link href={vergoedingPad(regio.land, taal)}>{vul(t.leesVergoeding, w)}</Link></p><NietMedisch taal={taal} /></>}
      <nav aria-label={t.buren} style={{ marginTop: '1.6rem' }}><ul className="filters">{regiosVan(regio.land).filter((s) => s.slug === regio.slug || alle.some((p) => p.provincie === s.slug)).map((s) => <li key={s.slug}><Link href={regioPad(s, r)(taal)} aria-current={s.slug === regio.slug ? 'page' : undefined}>{regioNaam(s, taal)}</Link></li>)}</ul></nav>
      <JsonLd data={lijstLd(x.regio(w), hier, taal)} />
    </div>
  );
}

async function StadPagina({ taal, stad, r }: { taal: Taal; stad: Stad; r: Rubriek }) {
  const { regio: t } = TEKST[taal];
  const x = rubriek(r, taal);
  const regio = regioVan(stad.provincie)!;
  const w = { plaats: stad.plaats };
  const titel = x.regio({ inRegio: x.inStad(w) });
  return (
    <div className="wrap pagina">
      <Kruim taal={taal} pad={[[x.Meerv, pad(taal, rubriekPad(r))], [regioNaam(regio, taal), regioPad(regio, r)(taal)], [stad.plaats, stadPad(stad.slug, r)(taal)]]} />
      <h1>{titel}</h1>
      <p className="intro">{x.stadLead(stad.hier.length, stad.buurt.length, stad.plaats, namen(stad.hier, taal))} {isZorg(r) ? t.tip : x.tip}</p>
      <ul className="lijst">{stad.hier.map((p) => <PraktijkRij key={p.slug} taal={taal} p={p} />)}</ul>
      {stad.buurt.length > 0 && <><h2 style={{ fontSize: '1.6rem', marginTop: '2.4rem' }}>{x.stadKop(w)}</h2>
        <ul className="lijst">{stad.buurt.map(({ p, km }) => <PraktijkRij key={p.slug} taal={taal} p={p} afstand={km} />)}</ul></>}
      <p style={{ margin: '2rem 0' }}><Link href={regioPad(regio, r)(taal)}>{x.regio({ inRegio: inRegio(regio, taal) })}</Link></p>
      <h2 style={{ fontSize: '1.6rem' }}>{x.kiesKop}</h2>
      <p className="intro">{x.kies}</p>
      {isZorg(r) && <><p><Link href={vergoedingPad(stad.land, taal)}>{vul(t.leesVergoeding, { inLand: inLand(stad.land, taal) })}</Link></p><NietMedisch taal={taal} /></>}
      <JsonLd data={lijstLd(titel, stad.hier, taal)} />
    </div>
  );
}
