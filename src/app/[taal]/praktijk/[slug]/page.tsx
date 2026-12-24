import type { Metadata } from 'next';
import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { aanbod, JsonLd, Kruim, NietMedisch, praktijkLd } from '@/components/Delen';
import Toneel, { heeftToneel } from '@/components/Toneel';
import { Rijk } from '@/components/Rijk';
import { wisselDatum } from '@/components/Rubrieken';
import { regioPad, rubriekPad, stadPad } from '@/lib/paden';
import { allePraktijken, dichtstbij, omschrijving, type Praktijk } from '@/lib/praktijken';
import { kort, meta } from '@/lib/seo';
import { steden } from '@/lib/steden';
import { inRegio, isZorg, regioNaam, regioVan } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, pad, vul, type Taal } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { AFMELDTEKST } from '@/teksten/afmelden';
import { PRIMETEKST } from '@/teksten/prime';
import { rubriek, watIsHet } from '@/teksten/rubrieken';

/* Bewaard op het netwerk van Vercel; bij een wijziging in de gids meteen ververst. Dat scheelt rekenwerk en databasegebruik. */
export const revalidate = 43200;
export const generateStaticParams = () => [];
type P = MetTaal<{ slug: string }>;
const vind = async (params: P['params']) => { const { slug } = await params; return (await allePraktijken()).find((p) => p.slug === slug); };
const standaard = (p: Praktijk, taal: Taal) => vul(TEKST[taal].praktijk.standaard, { naam: p.naam, wat: watIsHet(p.rubrieken, taal), plaats: p.plaats, regio: regioNaam(regioVan(p.provincie)!, taal) });

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const taal = await taalUit(params);
  const p = await vind(params);
  if (!p) return {};
  const t = TEKST[taal];
  return meta(taal, `/praktijk/${p.slug}`, `${p.naam}, ${new Intl.ListFormat(HTMLTAAL[taal]).format(p.rubrieken.map((r) => taal === 'de' ? rubriek(r, taal).naam : rubriek(r, taal).naam.toLowerCase()))} ${t.praktijk.in} ${p.plaats}`, kort(omschrijving(p, taal) || `${standaard(p, taal)} ${t.praktijk.adres}, ${t.praktijk.website.toLowerCase()}, ${t.praktijk.aanbod.toLowerCase()}.`, 158));
}

export default async function PraktijkPagina({ params }: P) {
  const taal = await taalUit(params);
  const p = await vind(params);
  if (!p) notFound();
  const { praktijk: t } = TEKST[taal];
  const eerste = p.rubrieken[0];
  const r = regioVan(p.provincie)!;
  const tekst = omschrijving(p, taal) || standaard(p, taal);
  const alle = await allePraktijken();
  const buren = dichtstbij(alle.filter((q) => q.slug !== p.slug && q.rubrieken.some((x) => p.rubrieken.includes(x))), p).slice(0, 3);
  const adres = [p.straat, [p.postcode, p.plaats].filter(Boolean).join(' ')].filter(Boolean).join(', ');
  const rel = p.bron === 'eigen' ? 'ugc noopener' : 'noopener';
  return (
    <>
    {heeftToneel(p.slug) && <Toneel slug={p.slug} teken={p.teken} />}
    <div className={`wrap smal pagina${heeftToneel(p.slug) ? ' pagina--toneel' : ''}`}>
      <Kruim taal={taal} pad={[[rubriek(eerste, taal).Meerv, pad(taal, rubriekPad(eerste))], [regioNaam(r, taal), regioPad(r, eerste)(taal)], [p.naam, pad(taal, `/praktijk/${p.slug}`)]]} />
      <h1>{p.naam}</h1>
      {p.prime && <span className="zegel">{t.prime}</span>}
      {p.beurt && <p style={{ margin: '.5rem 0 0' }}><Rijk t={vul(PRIMETEKST[taal].zaak, { datum: wisselDatum(taal), slug: p.slug })} taal={taal} /></p>}
      <p className="lead" style={{ marginTop: '1rem' }}>{tekst}</p>
      <ul className="filters" aria-label={TEKST[taal].voet.rubrieken}>{p.rubrieken.map((x) => ({ x, s: steden(alle, x).find((y) => y.hier.some((z) => z.slug === p.slug)) })).map(({ x, s }) => s && <li key={`${x}-stad`}><Link href={stadPad(s.slug, x)(taal)}>{rubriek(x, taal).regio({ inRegio: rubriek(x, taal).inStad({ plaats: s.plaats }) })}</Link></li>)}{p.rubrieken.map((x) => <li key={x}><Link href={regioPad(r, x)(taal)}>{rubriek(x, taal).regio({ inRegio: inRegio(r, taal) })}</Link></li>)}</ul>
      <dl className="gegevens">
        <dt>{t.adres}</dt><dd>{adres}<br /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.naam} ${adres}`)}`} rel="noopener">{t.route}</a></dd>
        <dt>{t.aanbod}</dt><dd>{aanbod(p, taal)}</dd>
        {p.telefoon && <><dt>{t.telefoon}</dt><dd><a href={`tel:${p.telefoon.replace(/[^+\d]/g, '')}`}>{p.telefoon}</a></dd></>}
        {p.website && <><dt>{t.website}</dt><dd><a href={p.website} rel={rel}>{new URL(p.website).hostname.replace(/^www\./, '')}</a></dd></>}
      </dl>
      {p.website && <a className="knop" href={p.website} rel={rel}>{t.naarSite}</a>}
      {p.rubrieken.some(isZorg) && <NietMedisch taal={taal} />}
      <p>{p.bron === 'eigen' ? t.eigen : t.basis} {t.fout} <Link href={`${pad(taal, '/contact')}?praktijk=${encodeURIComponent(p.naam)}`}>{t.laatWeten}</Link>.</p>
      <p>{AFMELDTEKST[taal].vraag} <Link href={`${pad(taal, '/afmelden')}?zaak=${p.slug}`} rel="nofollow" prefetch={false}>{AFMELDTEKST[taal].link}</Link>.</p>
      <h2 style={{ fontSize: '1.6rem', margin: '2.6rem 0 1rem' }}>{t.buurt}</h2>
      <ul className="artikelen">{buren.map(({ p: b }) => <li key={b.slug}><Link href={pad(taal, `/praktijk/${b.slug}`)}><h3>{b.naam}</h3><p>{b.plaats}</p></Link></li>)}</ul>
      <JsonLd data={praktijkLd(p, taal, tekst)} />
    </div>
    </>
  );
}
