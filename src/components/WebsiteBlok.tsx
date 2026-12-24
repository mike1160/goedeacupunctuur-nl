import Link from '@/components/Link';
import { pad, type Taal } from '@/lib/talen';
import { ALLESIS_WEBSITE, WEBSITETEKST } from '@/teksten/website';

/** Kort blok over de gratis website van Allesis; het hele aanbod staat op /gratis-website. */
export function WebsiteBlok({ taal }: { taal: Taal }) {
  const t = WEBSITETEKST[taal];
  return (
    <section className="blok" aria-labelledby="website"><div className="wrap twee">
      <div>
        <h2 id="website">{t.titel}</h2>
        <p className="intro">{t.lead}</p>
        <p>{t.kort}</p>
        <p className="knoppen"><a className="knop" href={ALLESIS_WEBSITE}>{t.knop}</a> <Link href={pad(taal, '/gratis-website')}>{t.meer}</Link></p>
      </div>
      <ul className="artikelen artikelen--vast">{t.wat.slice(0, 4).map(([kop, tekst]) => <li key={kop}><h3>{kop}</h3><p>{tekst}</p></li>)}</ul>
    </div></section>
  );
}
