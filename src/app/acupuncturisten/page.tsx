import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, Kruim, PraktijkRij } from '@/components/Delen';
import ZoekPlaats from '@/components/ZoekPlaats';
import { leesPlaats, plaatsnaam } from '@/lib/plaatsen';
import { allePraktijken } from '@/lib/praktijken';
import { PROVINCIES, SITE } from '@/lib/site';

export const dynamic = 'force-dynamic';
type P = { searchParams: Promise<{ plaats?: string }> };

export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const { plaats } = await searchParams;
  return {
    title: 'Alle acupuncturisten in Nederland', description: 'Overzicht van acupunctuurpraktijken in alle twaalf provincies. Zoek op je woonplaats en zie welke praktijk het dichtst bij je zit.',
    alternates: { canonical: '/acupuncturisten' }, ...(plaats && { robots: { index: false, follow: true } }),
  };
}

/** Kaarteenheden naar kilometers: 1 graad breedte is 111,2 km en 3,55 eenheden. */
const KM = 111.2 / 3.55;

export default async function Alle({ searchParams }: P) {
  const { plaats } = await searchParams;
  const alle = await allePraktijken();
  const vraag = typeof plaats === 'string' ? plaats.trim().slice(0, 60) : '';
  const plek = vraag ? leesPlaats(vraag) : undefined;
  const gevonden = plek && plek !== 'dubbel' ? plek : undefined;
  const dichtbij = gevonden && alle.map((p) => ({ p, km: Math.hypot(p.x - gevonden.x, p.y - gevonden.y) * KM })).sort((a, b) => a.km - b.km).slice(0, 8);
  return (
    <div className="wrap pagina">
      <Kruim pad={[['Acupuncturisten', '/acupuncturisten']]} />
      <h1>{gevonden ? `Acupuncturisten bij ${plaatsnaam(gevonden.naam)}` : 'Alle acupuncturisten in Nederland'}</h1>
      <ZoekPlaats waarde={vraag} />
      {vraag && !gevonden && <p className="fout">{plek === 'dubbel' ? `${vraag} bestaat in meer dan één provincie. Kies de juiste uit de lijst.` : `We kennen geen plaats met de naam ${vraag}. Controleer de spelling of kies hieronder je provincie.`}</p>}
      <nav className="filters" aria-label="Provincies">{PROVINCIES.map((p) => <Link key={p.slug} href={`/acupuncturisten/${p.slug}`}>{p.naam}</Link>)}</nav>
      {dichtbij ? (
        <>
          <p className="intro">Gesorteerd op afstand vanaf {plaatsnaam(gevonden!.naam)}, hemelsbreed gemeten tussen de plaatsen.</p>
          <ul className="lijst">{dichtbij.map(({ p, km }) => <PraktijkRij key={p.slug} p={p} afstand={km} />)}</ul>
        </>
      ) : (
        <>
          <p className="intro">Prime praktijken staan bovenaan, daarna volgt de lijst op alfabet.</p>
          <ul className="lijst">{alle.map((p) => <PraktijkRij key={p.slug} p={p} />)}</ul>
        </>
      )}
      <JsonLd data={{ '@type': 'ItemList', name: 'Acupuncturisten in Nederland', itemListElement: alle.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.naam, url: `${SITE.url}/praktijk/${p.slug}` })) }} />
    </div>
  );
}
