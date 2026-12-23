import Link from 'next/link';
import kaart from '@/data/kaart.json';
import type { Praktijk } from '@/lib/praktijken';
import { SITE, SOORTEN } from '@/lib/site';

const pad = (ringen: number[][][]) => ringen.map((r) => `M${r.map(([x, y]) => `${x},${-y}`).join('L')}Z`).join('');

export function Silhouet({ slug, punten = [] }: { slug: string; punten?: { x: number; y: number; slug: string }[] }) {
  const p = kaart.find((k) => k.slug === slug)!;
  const xs = p.ringen.flat().map((q) => q[0]);
  const ys = p.ringen.flat().map((q) => -q[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const [b, h] = [Math.max(...xs) - x0, Math.max(...ys) - y0];
  const r = Math.max(b, h) / 34;
  return (
    <svg viewBox={`${x0 - 0.05} ${y0 - 0.05} ${b + 0.1} ${h + 0.1}`} role="img" aria-label={`Kaartje van ${p.naam}`}>
      <path d={pad(p.ringen)} />
      {[...new Map(punten.map((q) => [`${q.x}${q.y}`, q])).values()].map((q) => <circle key={q.slug} cx={q.x} cy={-q.y} r={r} fill="#fff" stroke="#c93323" strokeWidth={r * 0.7} />)}
    </svg>
  );
}

/** Vlakke kaart: zichtbaar voordat (of als nooit) de 3D-kaart laadt. */
export function VlakkeKaart({ punten }: { punten: Praktijk[] }) {
  return (
    <svg viewBox="-4.4 -5.2 8.9 10.4" role="img" aria-label="Kaart van Nederland met acupunctuurpraktijken per provincie">
      <g fill="#e6eefb" stroke="#1f3fa8" strokeWidth=".025">{kaart.map((k) => <path key={k.slug} d={pad(k.ringen)} />)}</g>
      {punten.map((p) => <circle key={p.slug} cx={p.x} cy={-p.y} r={p.prime ? 0.1 : 0.06} fill={p.prime ? '#c93323' : '#142a78'} />)}
    </svg>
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

export function PraktijkRij({ p, afstand }: { p: Praktijk; afstand?: number }) {
  return (
    <li>
      <div>
        <h3><Link href={`/praktijk/${p.slug}`}>{p.naam}</Link>{p.prime && <span className="zegel">Prime</span>}</h3>
        <p>{[p.straat, p.plaats].filter(Boolean).join(', ')}{afstand !== undefined && ` (${afstand < 1 ? 'in je eigen plaats' : `ongeveer ${Math.round(afstand)} km`})`}</p>
        <p>{p.behandelingen.length ? p.behandelingen.join(', ') : SOORTEN[p.soort]}</p>
      </div>
      <Link href={`/praktijk/${p.slug}`} aria-label={`Bekijk ${p.naam} in ${p.plaats}`}>Bekijk praktijk</Link>
    </li>
  );
}

export function Kruim({ pad: k }: { pad: [string, string][] }) {
  const alles: [string, string][] = [['Home', '/'], ...k];
  return (
    <>
      <nav className="kruim" aria-label="Kruimelpad">
        {alles.map(([n, u], i) => (i === alles.length - 1 ? <span key={u} aria-current="page">{n}</span> : <span key={u}><Link href={u}>{n}</Link> / </span>))}
      </nav>
      <JsonLd data={{ '@type': 'BreadcrumbList', itemListElement: alles.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.url + u })) }} />
    </>
  );
}

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />
);

export const praktijkLd = (p: Praktijk) => ({
  '@type': 'LocalBusiness', '@id': `${SITE.url}/praktijk/${p.slug}#praktijk`, name: p.naam, url: p.website ?? `${SITE.url}/praktijk/${p.slug}`,
  ...(p.telefoon && { telephone: p.telefoon }),
  ...(p.omschrijving && { description: p.omschrijving }),
  address: { '@type': 'PostalAddress', streetAddress: p.straat ?? undefined, postalCode: p.postcode ?? undefined, addressLocality: p.plaats, addressCountry: 'NL' },
  makesOffer: p.behandelingen.map((b) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: b } })),
});

export const NietMedisch = () => (
  <aside className="let-op" aria-label="Let op">
    <p><strong>Dit is algemene informatie, geen medisch advies.</strong> Heb je klachten of twijfel je? Ga dan eerst naar je huisarts. Stop nooit met medicijnen of een behandeling zonder overleg met je arts. Bij spoed bel je 112. Lees ook onze <Link href="/disclaimer">disclaimer</Link>.</p>
  </aside>
);
