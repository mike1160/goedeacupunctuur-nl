import type { Metadata } from 'next';
import Link from 'next/link';
import Kaart from '@/components/Kaart';
import { JsonLd, NietMedisch, Silhouet, VlakkeKaart } from '@/components/Delen';
import ZoekPlaats from '@/components/ZoekPlaats';
import provincies from '@/data/kaart.json';
import { ARTIKELEN } from '@/data/kennis';
import { VRAGEN } from '@/data/vragen';
import { allePraktijken } from '@/lib/praktijken';
import { PROVINCIES, SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default async function Home() {
  const alle = await allePraktijken();
  const primes = alle.filter((p) => p.prime);
  const punten = alle.map(({ slug, naam, plaats, provincie, x, y, prime }) => ({ slug, naam, plaats, provincie, x, y, prime }));
  return (
    <>
      <div className="held">
        <div className="held__tekst wrap"><div>
          <h1>Raak het juiste punt.</h1>
          <p className="lead">Vind een acupuncturist of massagepraktijk bij jou in de buurt, in alle twaalf provincies.</p>
          <ZoekPlaats />
          <p className="held__extra">Heb je zelf een praktijk? <Link href="/aanmelden">Meld je gratis aan</Link></p>
        </div></div>
        <Kaart punten={punten} provincies={provincies}><VlakkeKaart punten={alle} /></Kaart>
      </div>

      <section className="blok" aria-labelledby="prime"><div className="wrap">
        <h2 id="prime">Prime praktijken</h2>
        <div className="primes">
          {primes.map((p) => (
            <article className="prime" key={p.slug}>
              <div className={`schaal${(p.teken?.length ?? 0) > 2 ? ' schaal--drie' : ''}`} lang="zh" aria-hidden="true"><span>{p.teken ?? p.naam.slice(0, 1)}</span></div>
              <div>
                <h3><Link href={`/praktijk/${p.slug}`}>{p.naam}</Link></h3>
                <p className="plek">{[p.straat, p.plaats].filter(Boolean).join(', ')}</p>
                <p>{p.omschrijving}</p>
                {p.website && <a className="knop" href={p.website}>Naar {new URL(p.website).hostname.replace('www.', '')}</a>}
              </div>
            </article>
          ))}
        </div>
      </div></section>

      <section className="blok" style={{ paddingTop: 0 }} aria-labelledby="prov"><div className="wrap">
        <h2 id="prov">Acupuncturisten per provincie</h2>
        <p className="intro">Kies je provincie en bekijk welke praktijken er zitten. Nieuwe aanmeldingen verschijnen hier direct.</p>
        <div className="tegels">
          {PROVINCIES.map((pr) => {
            const hier = alle.filter((p) => p.provincie === pr.slug);
            return (
              <article className="tegel" key={pr.slug}>
                <Silhouet slug={pr.slug} punten={hier} />
                <h3><Link href={`/acupuncturisten/${pr.slug}`}>{pr.naam}</Link></h3>
                <ul>
                  {hier.slice(0, 3).map((p) => <li key={p.slug}><Link href={`/praktijk/${p.slug}`}>{p.naam}<span>{p.plaats}</span></Link></li>)}
                  {hier.length > 3 && <li><Link href={`/acupuncturisten/${pr.slug}`}>Alle {hier.length} praktijken in {pr.naam}</Link></li>}
                </ul>
              </article>
            );
          })}
        </div>
      </div></section>

      <section className="band blok" aria-labelledby="mee"><div className="wrap">
        <h2 id="mee">Zet jouw praktijk op de kaart</h2>
        <p>Ben je acupuncturist of heb je een massagepraktijk? Vul het formulier in en je staat meteen in de gids, {SITE.actie}. Met je eigen pagina, een link naar je website en een punt op de kaart.</p>
        <Link className="knop knop--licht" href="/aanmelden">Meld je praktijk aan</Link>
        <svg className="band__naald" viewBox="0 0 220 600" aria-hidden="true">
          <g transform="rotate(16 110 560)"><path d="M110 560V250" stroke="#dfe6ef" strokeWidth="4" /><rect x="102" y="40" width="16" height="212" rx="6" fill="#d98a55" />
            {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M101 ${50 + i * 7.6}l18 -5`} stroke="#8f4f27" strokeWidth="1.6" />)}
            <circle cx="110" cy="26" r="13" fill="none" stroke="#d98a55" strokeWidth="6" /></g>
          <g fill="none" stroke="#e8604f"><ellipse cx="110" cy="560" rx="26" ry="8" strokeWidth="3" /><ellipse cx="110" cy="560" rx="58" ry="18" strokeWidth="2" opacity=".6" /><ellipse cx="110" cy="560" rx="96" ry="30" strokeWidth="1.5" opacity=".35" /></g>
        </svg>
      </div></section>

      <section className="blok" aria-labelledby="weten"><div className="wrap twee">
        <div>
          <h2 id="weten">Voor je eerste afspraak</h2>
          <p className="intro" style={{ marginBottom: 0 }}>Acupunctuur komt uit de Traditionele Chinese Geneeskunde. Een behandelaar prikt heel dunne naalden op vaste punten van het lichaam. Hier lees je wat je kunt verwachten, wat onderzoek laat zien en waar je op let als je iemand kiest.</p>
          <NietMedisch />
        </div>
        <ul className="artikelen">
          {ARTIKELEN.map((a) => <li key={a.slug}><Link href={`/kennis/${a.slug}`}><h3>{a.titel}</h3><p>{a.kort}</p></Link></li>)}
        </ul>
      </div></section>

      <section className="blok" style={{ paddingTop: 0 }} aria-labelledby="vragen"><div className="wrap">
        <h2 id="vragen" style={{ marginBottom: '1.6rem' }}>Veelgestelde vragen</h2>
        {VRAGEN.slice(0, 5).map((v) => <details className="vraag" key={v.v}><summary>{v.v}</summary><p>{v.a}</p></details>)}
        <p style={{ marginTop: '1.4rem' }}><Link href="/veelgestelde-vragen">Bekijk alle vragen</Link></p>
      </div></section>

      <JsonLd data={{ '@type': 'ItemList', name: 'Acupuncturisten in Nederland', numberOfItems: alle.length, itemListElement: alle.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: `${p.naam}, ${p.plaats}`, url: `${SITE.url}/praktijk/${p.slug}` })) }} />
    </>
  );
}
