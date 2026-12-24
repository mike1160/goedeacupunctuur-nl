import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Delen, JsonLd, Kruim, NietMedisch } from '@/components/Delen';
import { ARTIKELEN, artikel, BIJGEWERKT, VERGOEDING } from '@/data/kennis';
import { artikelPad } from '@/lib/paden';
import { meta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, pad, TALEN, THUIS } from '@/lib/talen';
import { TEKST } from '@/teksten';

type P = MetTaal<{ slug: string }>;
export const generateStaticParams = () => TALEN.flatMap((taal) => ARTIKELEN[taal].map((a) => ({ taal, slug: a.slug })));
async function vind(params: P['params']) {
  const taal = await taalUit(params);
  const { slug } = await params;
  return { taal, slug, a: ARTIKELEN[taal].find((x) => x.slug === slug) };
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { taal, a } = await vind(params);
  return a ? meta(taal, artikelPad(a.id), a.titel, a.seo, { openGraph: { type: 'article', modifiedTime: BIJGEWERKT } }) : {};
}

export default async function Artikel({ params }: P) {
  const { taal, slug, a } = await vind(params);
  if (!a) {
    const elders = TALEN.map((t) => ARTIKELEN[t].find((x) => x.slug === slug)).find(Boolean);
    if (elders) permanentRedirect(artikelPad(elders.id)(taal));
    notFound();
  }
  const { kennis: k, bijgewerkt } = TEKST[taal];
  const verder = a.id.startsWith('vergoeding') ? ['vergoeding-acupunctuur', ...Object.values(VERGOEDING)] : [VERGOEDING[THUIS[taal]], ...ARTIKELEN[taal].map((x) => x.id).filter((id) => !id.startsWith('vergoeding'))];
  const org = { '@id': `${SITE.url}/#organisatie`, '@type': 'Organization', name: SITE.naam };
  return (
    <article className="wrap smal pagina">
      <Kruim taal={taal} pad={[[k.titel, pad(taal, '/kennis')], [a.titel, artikelPad(a.id)(taal)]]} />
      <h1>{a.titel}</h1>
      <div className="tekst">
        <Delen delen={a.delen} taal={taal} />
        <NietMedisch taal={taal} />
        {a.bronnen && <><h2>{k.bronnen}</h2><ul>{a.bronnen.map(([n, u]) => <li key={u}><a href={u}>{n}</a></li>)}</ul></>}
        <p>{bijgewerkt}</p>
        <h2>{k.verder}</h2>
      </div>
      <ul className="artikelen">{verder.filter((id) => id !== a.id).slice(0, 3).map((id) => artikel(id, taal)).map((x) => <li key={x.id}><Link href={artikelPad(x.id)(taal)}><h3>{x.titel}</h3><p>{x.kort}</p></Link></li>)}</ul>
      <p style={{ marginTop: '2rem' }}><Link className="knop" href={pad(taal, '/acupuncturisten')}>{k.zoek}</Link></p>
      <JsonLd data={{ '@type': 'Article', headline: a.titel, description: a.seo, inLanguage: HTMLTAAL[taal], datePublished: '2026-12-23', dateModified: BIJGEWERKT, mainEntityOfPage: SITE.url + artikelPad(a.id)(taal), image: `${SITE.url}/${taal}/opengraph-image`, author: org, publisher: org, citation: a.bronnen?.map(([, u]) => u) }} />
    </article>
  );
}
