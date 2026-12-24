import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd, Kruim, LandKaart, lijstLd, NietMedisch, PraktijkRij } from '@/components/Delen';
import { PrimeBlok, Schakel } from '@/components/Rubrieken';
import ZoekPlaats from '@/components/ZoekPlaats';
import { landPad, regioPad, rubriekPad } from '@/lib/paden';
import { leesPlaats, plaatsnaam, volLabel } from '@/lib/plaatsen';
import { allePraktijken, alsPunten, dichtstbij, inRubriek } from '@/lib/praktijken';
import { meta } from '@/lib/seo';
import { isZorg, landNaam, regioNaam, regiosVan, rubriekUitPad } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { isLand, LANDEN, pad, THUIS, vul } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { rubriek } from '@/teksten/rubrieken';

export const dynamic = 'force-dynamic';
type P = MetTaal<{ rubriek: string }> & { searchParams: Promise<{ plaats?: string; land?: string }> };

export async function generateMetadata({ params, searchParams }: P): Promise<Metadata> {
  const taal = await taalUit(params);
  const r = rubriekUitPad((await params).rubriek);
  if (!r) return {};
  const x = rubriek(r, taal);
  return meta(taal, rubriekPad(r), x.titel, x.seo, (await searchParams).plaats ? { robots: { index: false, follow: true } } : {});
}

export default async function Rubriekpagina({ params, searchParams }: P) {
  const taal = await taalUit(params);
  const r = rubriekUitPad((await params).rubriek);
  if (!r) notFound();
  const { plaats, land: l } = await searchParams;
  const { gids: g, home } = TEKST[taal];
  const x = rubriek(r, taal);
  const vast = rubriekPad(r);
  const thuis = isLand(l) ? l : THUIS[taal];
  const alle = inRubriek(await allePraktijken(), r);
  const vraag = typeof plaats === 'string' ? plaats.trim().slice(0, 80) : '';
  const uit = vraag ? leesPlaats(vraag, thuis) : undefined;
  const plek = Array.isArray(uit) ? undefined : uit;
  const naam = plek && plaatsnaam(plek.naam);
  const kruim = <Kruim taal={taal} pad={[[x.Meerv, pad(taal, vast)]]} />;
  /* acupunctuur heeft de kaart op de homepage, de andere rubrieken hier */
  const held = r !== 'acupunctuur' && !vraag;

  if (plek) {
    const zoek = `?plaats=${encodeURIComponent(vraag)}${thuis === THUIS[taal] ? '' : `&land=${thuis}`}`;
    return (
      <div className="wrap pagina">
        {kruim}
        <Schakel taal={taal} actief={r} naar={(y) => pad(taal, rubriekPad(y)) + zoek} />
        <h1>{x.bij({ plaats: naam! })}</h1>
        <ZoekPlaats taal={taal} land={thuis} waarde={vraag} rubriek={r} />
        <p className="intro">{vul(g.afstand, { plaats: naam! })}</p>
        <ul className="lijst">{dichtstbij(alle, plek).slice(0, 8).map(({ p, km }) => <PraktijkRij key={p.slug} taal={taal} p={p} afstand={km} />)}</ul>
      </div>
    );
  }
  return (
    <>
      {held ? (
        <><div className="held">
          <div className="held__tekst wrap"><div>
            <Schakel taal={taal} actief={r} />
            <h1>{x.h1}</h1>
            <p className="lead">{x.lead}</p>
            <ZoekPlaats taal={taal} rubriek={r} />
            <p className="held__extra">{home.extra} <Link href={pad(taal, '/aanmelden')}>{home.extraLink}</Link></p>
          </div></div>
          <LandKaart taal={taal} begin={thuis} punten={alsPunten(alle)} rubriek={r} />
        </div>
        <PrimeBlok taal={taal} lijst={alle} /></>
      ) : null}
      <div className="wrap pagina">
        {kruim}
        {held ? <h2>{x.alle}</h2> : (
          <><Schakel taal={taal} actief={r} naar={(y) => pad(taal, rubriekPad(y))} />
            <h1>{x.alle}</h1>
            <ZoekPlaats taal={taal} land={thuis} waarde={vraag} rubriek={r} /></>
        )}
        {Array.isArray(uit) && (
          <><p className="fout">{vul(g.dubbel, { plaats: vraag })}</p>
            <ul className="filters">{uit.slice(0, 24).map((p) => <li key={p.provincie + p.naam}><Link href={`${pad(taal, vast)}?plaats=${encodeURIComponent(volLabel(p, taal))}`}>{volLabel(p, taal)}</Link></li>)}</ul></>
        )}
        {vraag && !uit && <p className="fout">{vul(g.onbekend, { plaats: vraag })}</p>}
        <p className="intro">{g.volgorde}</p>
        {[thuis, ...LANDEN.filter((y) => y !== thuis)].map((y) => {
          const hier = alle.filter((p) => p.land === y);
          return (
            <section key={y} className="landblok" aria-labelledby={`land-${y}`}>
              <h2 id={`land-${y}`}><Link href={landPad(y, r)(taal)}>{landNaam(y, taal)}</Link></h2>
              <nav aria-label={`${g.regios}: ${landNaam(y, taal)}`}><ul className="filters">{regiosVan(y).filter((s) => hier.some((p) => p.provincie === s.slug)).map((s) => <li key={s.slug}><Link href={regioPad(s, r)(taal)}>{regioNaam(s, taal)}</Link></li>)}</ul></nav>
              <ul className="lijst">{hier.map((p) => <PraktijkRij key={p.slug} taal={taal} p={p} />)}</ul>
            </section>
          );
        })}
        {held && <><h2>{x.kiesKop}</h2><p className="intro">{x.kies}</p></>}
        {isZorg(r) && <NietMedisch taal={taal} />}
        <JsonLd data={lijstLd(x.alle, alle, taal)} />
      </div>
    </>
  );
}
