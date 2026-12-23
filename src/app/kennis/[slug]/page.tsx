import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd, Kruim, NietMedisch } from '@/components/Delen';
import { ARTIKELEN, BIJGEWERKT } from '@/data/kennis';
import { SITE } from '@/lib/site';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTIKELEN.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = ARTIKELEN.find((x) => x.slug === slug);
  return a ? { title: a.titel, description: a.seo, alternates: { canonical: `/kennis/${slug}` }, openGraph: { type: 'article', modifiedTime: BIJGEWERKT } } : {};
}

export default async function Artikel({ params }: P) {
  const { slug } = await params;
  const a = ARTIKELEN.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article className="wrap smal pagina">
      <Kruim pad={[['Over acupunctuur', '/kennis'], [a.titel, `/kennis/${a.slug}`]]} />
      <h1>{a.titel}</h1>
      <div className="tekst">
        {a.delen.map((d) => (
          <section key={d.kop}>
            <h2>{d.kop}</h2>
            {d.p?.map((t) => <p key={t}>{t}</p>)}
            {d.lijst && <ul>{d.lijst.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
        <NietMedisch />
        {a.bronnen && <><h2>Bronnen</h2><ul>{a.bronnen.map(([n, u]) => <li key={u}><a href={u}>{n}</a></li>)}</ul></>}
        <p>Laatst bijgewerkt op 23 december 2026.</p>
        <h2>Lees verder</h2>
      </div>
      <ul className="artikelen">{ARTIKELEN.filter((x) => x.slug !== a.slug).slice(0, 3).map((x) => <li key={x.slug}><Link href={`/kennis/${x.slug}`}><h3>{x.titel}</h3><p>{x.kort}</p></Link></li>)}</ul>
      <p style={{ marginTop: '2rem' }}><Link className="knop" href="/acupuncturisten">Zoek een acupuncturist</Link></p>
      <JsonLd data={{ '@type': 'Article', headline: a.titel, description: a.seo, inLanguage: 'nl-NL', datePublished: BIJGEWERKT, dateModified: BIJGEWERKT, mainEntityOfPage: `${SITE.url}/kennis/${a.slug}`, image: `${SITE.url}/opengraph-image`, author: { '@id': `${SITE.url}/#organisatie`, '@type': 'Organization', name: SITE.naam }, publisher: { '@id': `${SITE.url}/#organisatie`, '@type': 'Organization', name: SITE.naam }, citation: a.bronnen?.map(([, u]) => u) }} />
    </article>
  );
}
