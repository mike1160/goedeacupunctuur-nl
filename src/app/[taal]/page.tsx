import type { Metadata } from 'next';
import Link from '@/components/Link';
import { JsonLd, LandKaart, lijstLd, NietMedisch, Silhouet } from '@/components/Delen';
import { kader, omtrek } from '@/components/Kaartvorm';
import { BeurtBlok, PrimeBlok, Schakel } from '@/components/Rubrieken';
import { Rijk } from '@/components/Rijk';
import { WebsiteBlok } from '@/components/WebsiteBlok';
import ZoekPlaats from '@/components/ZoekPlaats';
import { ARTIKELEN } from '@/data/kennis';
import { KAARTEN } from '@/lib/kaarten';
import { artikelPad, landPad, regioPad } from '@/lib/paden';
import { allePraktijken, alsPunten, inRubriek } from '@/lib/praktijken';
import { meta } from '@/lib/seo';
import { inLand, landNaam, regioNaam, regiosVan } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { LANDEN, pad, THUIS, vul } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { rubriek } from '@/teksten/rubrieken';

/* Bewaard op het netwerk van Vercel; bij een wijziging in de gids meteen ververst. Dat scheelt rekenwerk en databasegebruik. */
export const revalidate = 43200;
export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  const m = TEKST[taal].meta;
  return { ...meta(taal, '/', m.titel, m.omschrijving), title: { absolute: `${m.titel} | Goede Acupunctuur` } };
}

export default async function Home({ params }: MetTaal) {
  const taal = await taalUit(params);
  const { home: t, vragen } = TEKST[taal];
  const thuis = THUIS[taal];
  const alles = await allePraktijken();
  const alle = inRubriek(alles, 'acupunctuur');
  const x = rubriek('acupunctuur', taal);
  return (
    <>
      <div className="held">
        <div className="held__tekst wrap"><div>
          <Schakel taal={taal} actief="acupunctuur" />
          <h1>{t.h1}</h1>
          <p className="lead">{t.lead}</p>
          <ZoekPlaats taal={taal} rubriek="acupunctuur" />
          <p className="held__extra">{t.extra} <Link href={pad(taal, '/aanmelden')}>{t.extraLink}</Link></p>
        </div></div>
        <LandKaart taal={taal} begin={thuis} punten={alsPunten(alle)} rubriek="acupunctuur" />
      </div>

      <div id="provlijst" className="wrap provlijst" aria-live="polite" />
      <PrimeBlok taal={taal} lijst={alles} />

      <section className="blok" style={{ paddingTop: 0 }} aria-labelledby="prov"><div className="wrap">
        <h2 id="prov">{vul(t.regios, { inLand: inLand(thuis, taal) })}</h2>
        <p className="intro">{t.regiosIntro}</p>
        <div className="tegels">
          {regiosVan(thuis).map((r) => {
            const hier = alle.filter((p) => p.provincie === r.slug);
            return (
              <article className="tegel" key={r.slug}>
                <Silhouet r={r} taal={taal} punten={hier} />
                <h3><Link href={regioPad(r)(taal)}>{regioNaam(r, taal)}</Link></h3>
                <ul>
                  {hier.slice(0, 3).map((p) => <li key={p.slug}><Link href={pad(taal, `/praktijk/${p.slug}`)}>{p.naam}<span>{p.plaats}</span></Link></li>)}
                  {hier.length > 3 && <li><Link href={regioPad(r)(taal)}>{vul(t.alle, { n: hier.length })}</Link></li>}
                </ul>
              </article>
            );
          })}
        </div>
        <div className="grens">
          <div><h2>{t.ookIn}</h2><p>{t.ookInTekst}</p></div>
          {LANDEN.filter((l) => l !== thuis).map((l) => {
            const k = kader(KAARTEN[l]);
            return (
              <Link key={l} href={landPad(l)(taal)}>
                <svg viewBox={`${k.x} ${k.y} ${k.b} ${k.h}`} aria-hidden="true"><g fillRule="evenodd">{KAARTEN[l].map((v) => <path key={v.slug} d={omtrek(v)} />)}</g></svg>
                <strong>{landNaam(l, taal)}</strong><span>{vul(t.praktijken, { n: alle.filter((p) => p.land === l).length })}</span>
              </Link>
            );
          })}
        </div>
      </div></section>

      <BeurtBlok taal={taal} lijst={alles} />

      <section className="band blok" aria-labelledby="mee"><div className="wrap">
        <h2 id="mee">{t.meeKop}</h2>
        <p>{t.mee}</p>
        <p className="knoppen"><Link className="knop knop--licht" href={pad(taal, '/aanmelden')}>{t.meeKnop}</Link> <Link href={pad(taal, '/prijzen')}>{TEKST[taal].menu.prijzen}</Link></p>
        <svg className="band__naald" viewBox="0 0 220 600" aria-hidden="true">
          <g transform="rotate(16 110 560)"><path d="M110 560V250" stroke="#dfe6ef" strokeWidth="4" /><rect x="102" y="40" width="16" height="212" rx="6" fill="#d98a55" />
            {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M101 ${50 + i * 7.6}l18 -5`} stroke="#8f4f27" strokeWidth="1.6" />)}
            <circle cx="110" cy="26" r="13" fill="none" stroke="#d98a55" strokeWidth="6" /></g>
          <g fill="none" stroke="#e8604f"><ellipse cx="110" cy="560" rx="26" ry="8" strokeWidth="3" /><ellipse cx="110" cy="560" rx="58" ry="18" strokeWidth="2" opacity=".6" /><ellipse cx="110" cy="560" rx="96" ry="30" strokeWidth="1.5" opacity=".35" /></g>
        </svg>
      </div></section>

      <WebsiteBlok taal={taal} />

      <section className="blok" style={{ paddingTop: 0 }} aria-labelledby="weten"><div className="wrap twee">
        <div>
          <h2 id="weten">{t.wetenKop}</h2>
          <p className="intro" style={{ marginBottom: 0 }}>{t.weten}</p>
          <NietMedisch taal={taal} />
        </div>
        <ul className="artikelen">
          {ARTIKELEN[taal].filter((a) => !a.id.startsWith('vergoeding-') || a.id === 'vergoeding-acupunctuur').map((a) => <li key={a.id}><Link href={artikelPad(a.id)(taal)}><h3>{a.titel}</h3><p>{a.kort}</p></Link></li>)}
        </ul>
      </div></section>

      <section className="blok" style={{ paddingTop: 0 }} aria-labelledby="vragen"><div className="wrap">
        <h2 id="vragen" style={{ marginBottom: '1.6rem' }}>{t.vragen}</h2>
        {vragen.slice(0, 5).map((v) => <details className="vraag" key={v.v}><summary>{v.v}</summary><p><Rijk t={v.a} taal={taal} /></p></details>)}
        <p style={{ marginTop: '1.4rem' }}><Link href={pad(taal, '/veelgestelde-vragen')}>{t.alleVragen}</Link></p>
      </div></section>

      <JsonLd data={lijstLd(x.Meerv, alle, taal)} />
    </>
  );
}
