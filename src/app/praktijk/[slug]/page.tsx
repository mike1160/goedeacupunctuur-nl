import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd, Kruim, NietMedisch, praktijkLd } from '@/components/Delen';
import { allePraktijken } from '@/lib/praktijken';
import { provincieVan, SOORTEN } from '@/lib/site';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ slug: string }> };
const vind = async (params: P['params']) => { const { slug } = await params; return (await allePraktijken()).find((p) => p.slug === slug); };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await vind(params);
  if (!p) return {};
  return { title: `${p.naam}, ${SOORTEN[p.soort].toLowerCase()} in ${p.plaats}`, description: (p.omschrijving || `${p.naam} is een praktijk voor ${SOORTEN[p.soort].toLowerCase()} in ${p.plaats}. Bekijk het adres, de website en de behandelingen.`).slice(0, 158), alternates: { canonical: `/praktijk/${p.slug}` } };
}

export default async function PraktijkPagina({ params }: P) {
  const p = await vind(params);
  if (!p) notFound();
  const pr = provincieVan(p.provincie)!;
  const buren = (await allePraktijken()).filter((q) => q.slug !== p.slug).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, 3);
  const adres = [p.straat, [p.postcode, p.plaats].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Acupuncturisten', '/acupuncturisten'], [pr.naam, `/acupuncturisten/${pr.slug}`], [p.naam, `/praktijk/${p.slug}`]]} />
      <h1>{p.naam}</h1>
      {p.prime && <span className="zegel">Prime vermelding</span>}
      <p className="lead" style={{ marginTop: '1rem' }}>{p.omschrijving || `${p.naam} is een praktijk voor ${SOORTEN[p.soort].toLowerCase()} in ${p.plaats}, ${pr.naam}.`}</p>
      <dl className="gegevens">
        <dt>Adres</dt><dd>{adres}<br /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.naam} ${adres}`)}`} rel="noopener">Bekijk de route</a></dd>
        <dt>Aanbod</dt><dd>{p.behandelingen.length ? p.behandelingen.join(', ') : SOORTEN[p.soort]}</dd>
        {p.telefoon && <><dt>Telefoon</dt><dd><a href={`tel:${p.telefoon.replace(/[^+\d]/g, '')}`}>{p.telefoon}</a></dd></>}
        {p.website && <><dt>Website</dt><dd><a href={p.website} rel={p.bron === 'eigen' ? 'ugc noopener' : 'noopener'}>{new URL(p.website).hostname.replace(/^www\./, '')}</a></dd></>}
      </dl>
      {p.website && <a className="knop" href={p.website} rel={p.bron === 'eigen' ? 'ugc noopener' : 'noopener'}>Naar de website</a>}
      <NietMedisch />
      <p>{p.bron === 'eigen' ? 'De praktijk heeft deze gegevens zelf ingevuld.' : 'We hebben deze gegevens overgenomen van de website van de praktijk.'} Klopt er iets niet of wil je de vermelding laten verwijderen? <Link href={`/contact?praktijk=${encodeURIComponent(p.naam)}`}>Laat het ons weten</Link>.</p>
      <h2 style={{ fontSize: '1.6rem', margin: '2.6rem 0 1rem' }}>Ook in de buurt</h2>
      <ul className="artikelen">{buren.map((b) => <li key={b.slug}><Link href={`/praktijk/${b.slug}`}><h3>{b.naam}</h3><p>{b.plaats}</p></Link></li>)}</ul>
      <JsonLd data={praktijkLd(p)} />
    </div>
  );
}
