import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Ma_Shan_Zheng, Young_Serif } from 'next/font/google';
import Link from 'next/link';
import { JsonLd, Merk } from '@/components/Delen';
import { PROVINCIES, SITE } from '@/lib/site';
import './globals.css';

const kop = Young_Serif({ weight: '400', subsets: ['latin'], variable: '--kop' });
const tekst = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--tekst' });
const penseel = Ma_Shan_Zheng({ weight: '400', preload: false, variable: '--penseel' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Acupuncturist vinden in heel Nederland | Goede Acupunctuur', template: '%s | Goede Acupunctuur' },
  description: SITE.omschrijving,
  applicationName: SITE.naam,
  openGraph: { type: 'website', locale: 'nl_NL', siteName: SITE.naam },
  twitter: { card: 'summary_large_image' },
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
};
export const viewport: Viewport = { themeColor: '#f3f7fc' };

const MENU = [['/acupuncturisten', 'Acupuncturisten'], ['/kennis', 'Over acupunctuur'], ['/veelgestelde-vragen', 'Vragen']] as const;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${kop.variable} ${tekst.variable} ${penseel.variable}`}>
      <body>
        <a className="sla" href="#inhoud">Naar de inhoud</a>
        <header className="kop">
          <div className="wrap">
            <Link href="/" className="merk"><Merk />Goede Acupunctuur</Link>
            <nav className="breed" aria-label="Hoofdmenu">{MENU.map(([u, n]) => <Link key={u} href={u}>{n}</Link>)}</nav>
            <Link className="knop" href="/aanmelden">Praktijk aanmelden</Link>
            <details className="menu">
              <summary>Menu</summary>
              <nav aria-label="Menu">{MENU.map(([u, n]) => <a key={u} href={u}>{n}</a>)}<a href="/aanmelden">Praktijk aanmelden</a></nav>
            </details>
          </div>
        </header>
        <main id="inhoud">{children}</main>
        <footer className="voet">
          <div className="wrap">
            <div className="voet__kol">
              <div><h2>Goede Acupunctuur</h2><p>De landelijke gids voor acupunctuur en massage.</p><Link href="/aanmelden">Praktijk aanmelden</Link></div>
              <div className="voet__prov"><h2>Per provincie</h2><ul>{PROVINCIES.map((p) => <li key={p.slug}><Link href={`/acupuncturisten/${p.slug}`}>{p.naam}</Link></li>)}</ul></div>
              <div><h2>Informatie</h2><ul>
                <li><Link href="/kennis">Over acupunctuur</Link></li><li><Link href="/veelgestelde-vragen">Veelgestelde vragen</Link></li>
                <li><Link href="/over">Over deze gids</Link></li><li><Link href="/contact">Contact</Link></li>
                <li><Link href="/disclaimer">Disclaimer</Link></li><li><Link href="/privacy">Privacy</Link></li>
              </ul></div>
            </div>
            <p className="voet__onder">Deze site geeft algemene informatie en geen medisch advies. Raadpleeg bij klachten je huisarts. Een vermelding is geen aanbeveling of kwaliteitskeurmerk.<br />© {new Date().getFullYear()} Goede Acupunctuur. Webdesign: <a href="https://allesis.nl">allesis.nl</a></p>
          </div>
        </footer>
        <JsonLd data={{ '@graph': [
          { '@type': 'Organization', '@id': `${SITE.url}/#organisatie`, name: SITE.naam, url: SITE.url, logo: `${SITE.url}/icon.svg` },
          { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.naam, inLanguage: 'nl-NL', description: SITE.omschrijving, publisher: { '@id': `${SITE.url}/#organisatie` } },
        ] }} />
      </body>
    </html>
  );
}
