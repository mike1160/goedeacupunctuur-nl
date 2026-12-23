import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd, Kruim, NietMedisch, PraktijkRij } from '@/components/Delen';
import { allePraktijken } from '@/lib/praktijken';
import { PROVINCIES, provincieVan, SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ provincie: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const pr = provincieVan((await params).provincie);
  if (!pr) return {};
  return { title: `Acupuncturist in ${pr.naam}`, description: `Acupunctuur in ${pr.naam}: bekijk praktijken in en rond ${pr.steden}. Met adres, website en behandelingen.`, alternates: { canonical: `/acupuncturisten/${pr.slug}` } };
}

export default async function Provincie({ params }: P) {
  const pr = provincieVan((await params).provincie);
  if (!pr) notFound();
  const hier = (await allePraktijken()).filter((p) => p.provincie === pr.slug);
  const plaatsen = [...new Set(hier.map((p) => p.plaats))];
  return (
    <div className="wrap pagina">
      <Kruim pad={[['Acupuncturisten', '/acupuncturisten'], [pr.naam, `/acupuncturisten/${pr.slug}`]]} />
      <h1>Acupuncturist in {pr.naam}</h1>
      <p className="intro">{hier.length === 1 ? 'Er staat 1 praktijk' : `Er staan ${hier.length} praktijken`} in {pr.naam} in de gids{plaatsen.length > 0 && `, in ${plaatsen.length > 1 ? `${plaatsen.slice(0, -1).join(', ')} en ${plaatsen.at(-1)}` : plaatsen[0]}`}. Kijk op de website van de praktijk voor tarieven, openingstijden en bij welke beroepsvereniging de behandelaar is aangesloten.</p>
      <ul className="lijst">{hier.map((p) => <PraktijkRij key={p.slug} p={p} />)}</ul>
      <p style={{ margin: '2rem 0' }}>Heb je een praktijk in {pr.steden.replace(' en ', ' of ')} of ergens anders in {pr.naam}? <Link href="/aanmelden">Meld je gratis aan</Link>, dan sta je er meteen bij.</p>
      <h2 style={{ fontSize: '1.6rem' }}>Zo kies je een behandelaar</h2>
      <p className="intro" style={{ marginBottom: 0 }}>Vraag naar de opleiding en het lidmaatschap van een beroepsvereniging. Dat laatste bepaalt vaak ook of je aanvullende verzekering meebetaalt. Lees verder over <Link href="/kennis/acupuncturist-kiezen">een acupuncturist kiezen</Link> en over <Link href="/kennis/vergoeding-acupunctuur">vergoeding</Link>.</p>
      <NietMedisch />
      <nav className="filters" aria-label="Andere provincies">{PROVINCIES.map((p) => <Link key={p.slug} href={`/acupuncturisten/${p.slug}`} aria-current={p.slug === pr.slug ? 'page' : undefined}>{p.naam}</Link>)}</nav>
      <JsonLd data={{ '@type': 'ItemList', name: `Acupuncturisten in ${pr.naam}`, itemListElement: hier.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.naam, url: `${SITE.url}/praktijk/${p.slug}` })) }} />
    </div>
  );
}
