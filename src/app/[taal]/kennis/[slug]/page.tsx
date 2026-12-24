import type { Metadata } from 'next';
import Link from '@/components/Link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Delen, JsonLd, Kruim, NietMedisch } from '@/components/Delen';
import ZoekPlaats from '@/components/ZoekPlaats';
import { ARTIKELEN, artikel, BIJGEWERKT, VERGOEDING, VERZEKERAARS } from '@/data/kennis';
import { artikelPad, verzekeraarPad } from '@/lib/paden';
import { meta } from '@/lib/seo';
import { SITE } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, pad, TALEN, THUIS } from '@/lib/talen';
import { TEKST } from '@/teksten';

type P = MetTaal<{ slug: string }>;
export const generateStaticParams = () => TALEN.flatMap((taal) => [...ARTIKELEN[taal], ...(taal === 'nl' ? VERZEKERAARS : [])].map((a) => ({ taal, slug: a.slug })));
async function vind(params: P['params']) {
  const taal = await taalUit(params);
  const { slug } = await params;
  const polis = VERZEKERAARS.find((x) => x.slug === slug);
  const a = ARTIKELEN[taal].find((x) => x.slug === slug) ?? (taal === 'nl' ? polis : undefined);
  return { taal, slug, a, polis, adres: polis ? verzekeraarPad(slug) : a && artikelPad(a.id) };
}
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { taal, a, polis, adres } = await vind(params);
  return a && adres ? meta(taal, adres, a.titel, a.seo, { ...(polis && { alternates: { canonical: adres(taal) } }), openGraph: { type: 'article', modifiedTime: BIJGEWERKT } }) : {};
}

export default async function Artikel({ params }: P) {
  const { taal, slug, a, polis, adres } = await vind(params);
  if (!a || !adres) {
    if (polis) permanentRedirect(artikelPad(VERGOEDING.nl)(taal));
    const elders = TALEN.map((t) => ARTIKELEN[t].find((x) => x.slug === slug)).find(Boolean);
    if (elders) permanentRedirect(artikelPad(elders.id)(taal));
    notFound();
  }
  const { kennis: k, bijgewerkt } = TEKST[taal];
  const verder = a.id.startsWith('vergoeding') ? ['vergoeding-acupunctuur', ...Object.values(VERGOEDING)] : [VERGOEDING[THUIS[taal]], ...ARTIKELEN[taal].map((x) => x.id).filter((id) => !id.startsWith('vergoeding'))];
  const org = { '@id': `${SITE.url}/#organisatie`, '@type': 'Organization', name: SITE.naam };
  return (
    <article className="wrap smal pagina">
      <Kruim taal={taal} pad={[[k.titel, pad(taal, '/kennis')], ...(polis ? [[artikel(VERGOEDING.nl, taal).titel, artikelPad(VERGOEDING.nl)(taal)] as [string, string]] : []), [a.titel, adres(taal)]]} />
      <h1>{a.titel}</h1>
      <div className="tekst">
        <Delen delen={a.delen} taal={taal} />
        <NietMedisch taal={taal} />
        {a.bronnen && <><h2>{k.bronnen}</h2><ul>{a.bronnen.map(([n, u]) => <li key={u}><a href={u}>{n}</a></li>)}</ul></>}
        <p>{bijgewerkt}</p>
        {polis && <><h2>Zoek een acupuncturist in de buurt</h2><ZoekPlaats taal={taal} rubriek="acupunctuur" /></>}
        <h2>{polis ? 'Andere zorgverzekeraars' : k.verder}</h2>
      </div>
      <ul className="artikelen">{(polis ? VERZEKERAARS.filter((x) => x !== polis) : verder.filter((id) => id !== a.id).slice(0, 3).map((id) => artikel(id, taal))).map((x) => <li key={x.id}><Link href={polis ? verzekeraarPad(x.slug)() : artikelPad(x.id)(taal)}><h3>{x.titel}</h3><p>{x.kort}</p></Link></li>)}</ul>
      <p style={{ marginTop: '2rem' }}><Link className="knop" href={pad(taal, '/acupuncturisten')}>{k.zoek}</Link></p>
      <JsonLd data={{ '@type': 'Article', headline: a.titel, description: a.seo, inLanguage: HTMLTAAL[taal], datePublished: '2026-12-23', dateModified: BIJGEWERKT, mainEntityOfPage: SITE.url + adres(taal), image: `${SITE.url}/${taal}/opengraph-image`, author: org, publisher: org, citation: a.bronnen?.map(([, u]) => u) }} />
    </article>
  );
}
