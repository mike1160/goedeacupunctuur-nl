import type { Metadata, Viewport } from 'next';
import Link from '@/components/Link';
import { JsonLd, Merk, vergoedingPad } from '@/components/Delen';
import TaalKiezer from '@/components/TaalKiezer';
import Teller from '@/components/Teller';
import { LETTERS } from '@/lib/letters';
import { landPad, regioPad, rubriekPad } from '@/lib/paden';
import { landNaam, regioNaam, regiosVan, RUBRIEKEN, SITE } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, LANDEN, landTaal, pad, TALEN, THUIS } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { WebsitePopup } from '@/components/WebsitePopup';
import { ALLESIS_WEBSITE, WEBSITETEKST } from '@/teksten/website';
import { PRIMETEKST } from '@/teksten/prime';
import { rubriek } from '@/teksten/rubrieken';
import '../globals.css';

export const generateStaticParams = () => TALEN.map((taal) => ({ taal }));
export const viewport: Viewport = { themeColor: '#f3f7fc' };
export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const m = TEKST[await taalUit(params)].meta;
  return {
    metadataBase: new URL(SITE.url), applicationName: SITE.naam, twitter: { card: 'summary_large_image' },
    title: { default: `${m.titel} | Goede Acupunctuur`, template: '%s | Goede Acupunctuur' }, description: m.omschrijving,
    robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

export default async function Layout({ children, params }: MetTaal & { children: React.ReactNode }) {
  const taal = await taalUit(params);
  const { menu: m, voet: v, meta } = TEKST[taal];
  const u = (p: string) => pad(taal, p);
  const w = WEBSITETEKST[taal];
  const thuis = THUIS[taal];
  const menu = [[u('/acupuncturisten'), m.gids], [u('/kennis'), m.kennis], [vergoedingPad(thuis, taal), m.vergoeding], [u('/veelgestelde-vragen'), m.vragen]];
  return (
    <html lang={HTMLTAAL[taal]} className={LETTERS}>
      <body>
        <a className="sla" href="#inhoud">{m.inhoud}</a>
        <header className="kop">
          <div className="wrap">
            <Link href={u('/')} className="merk"><Merk />Goede Acupunctuur</Link>
            <nav className="breed" aria-label={m.hoofd}>{menu.map(([h, n]) => <Link key={h} href={h}>{n}</Link>)}</nav>
            <TaalKiezer taal={taal} label={m.taal} />
            <Link className="knop" href={u('/aanmelden')}>{m.aanmelden}</Link>
            <details className="menu">
              <summary>{m.menu}</summary>
              <nav aria-label={m.menu}>{RUBRIEKEN.slice(1).map((r) => [u(rubriekPad(r)), rubriek(r, taal).naam]).toSpliced(0, 0, menu[0]).concat(menu.slice(1), [[u('/prijzen'), m.prijzen]]).map(([h, n]) => <a key={h} href={h}>{n}</a>)}<a href={u('/aanmelden')}>{m.aanmelden}</a></nav>
            </details>
          </div>
        </header>
        <main id="inhoud">{children}</main>
        <footer className="voet">
          <div className="wrap">
            <div className="voet__kol">
              <div>
                <h2>Goede Acupunctuur</h2><p>{v.regel}</p><Link href={u('/aanmelden')}>{m.aanmelden}</Link>
                <h2 style={{ marginTop: '1.6rem' }}>{v.landen}</h2>
                <ul>{LANDEN.map((l) => <li key={l}><Link href={landPad(l)(landTaal(l, taal))}>{landNaam(l, taal)}</Link></li>)}</ul>
              </div>
              <div><h2>{v.rubrieken}</h2><ul>{RUBRIEKEN.map((r) => <li key={r}><Link href={u(rubriekPad(r))}>{rubriek(r, taal).Meerv}</Link></li>)}</ul></div>
              <div className="voet__prov"><h2>{landNaam(thuis, taal)}</h2><ul>{regiosVan(thuis).map((r) => <li key={r.slug}><Link href={regioPad(r)(taal)}>{regioNaam(r, taal)}</Link></li>)}</ul></div>
              <div><h2>{v.informatie}</h2><ul>
                <li><Link href={u('/kennis')}>{m.kennis}</Link></li><li><Link href={u('/veelgestelde-vragen')}>{v.vragen}</Link></li>
                <li><Link href={u('/prijzen')}>{m.prijzen}</Link></li><li><Link href={`${u('/prijzen')}#betalen`}>{PRIMETEKST[taal].voetBetalen}</Link></li><li><Link href={u('/prime')}>Prime</Link></li><li><Link href={u('/gratis-website')}>{w.menu}</Link></li><li><Link href={u('/afmelden')} rel="nofollow">{PRIMETEKST[taal].voetAfmelden}</Link></li><li><Link href={u('/over')}>{v.over}</Link></li><li><Link href={u('/contact')}>{v.contact}</Link></li>
                <li><Link href={u('/disclaimer')}>{v.disclaimer}</Link></li><li><Link href={u('/privacy')}>{v.privacy}</Link></li>
              </ul></div>
            </div>
            <p className="voet__onder">{v.onder}<br />© {new Date().getFullYear()} Goede Acupunctuur. Webdesign: <a href="https://allesis.nl">allesis.nl</a></p>
          </div>
        </footer>
        <WebsitePopup kop={w.popKop} tekst={w.popTekst} knop={w.popKnop} href={ALLESIS_WEBSITE} meer={w.meer} meerHref={u('/gratis-website')} sluit={w.sluit} />
        <JsonLd data={{ '@graph': [
          { '@type': 'Organization', '@id': `${SITE.url}/#organisatie`, name: SITE.naam, url: SITE.url, logo: `${SITE.url}/icon.svg` },
          { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.naam, inLanguage: Object.values(HTMLTAAL), description: meta.omschrijving, publisher: { '@id': `${SITE.url}/#organisatie` } },
        ] }} />
        <Teller />
      </body>
    </html>
  );
}
