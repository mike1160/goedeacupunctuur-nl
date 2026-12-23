import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { PraktijkFormulier } from '@/components/Formulier';
import { heeftDb } from '@/lib/db';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Meld je acupunctuur- of massagepraktijk gratis aan', description: 'Zet je praktijk in de landelijke gids voor acupunctuur en massage. Direct online, de eerste maanden gratis, met eigen pagina en een punt op de kaart.', alternates: { canonical: '/aanmelden' } };

export default async function Aanmelden({ searchParams }: { searchParams: Promise<{ verwijderd?: string }> }) {
  const { verwijderd } = await searchParams;
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Praktijk aanmelden', '/aanmelden']]} />
      {verwijderd && <p role="status" className="let-op"><strong>Je vermelding is verwijderd.</strong> Je kunt je altijd opnieuw aanmelden.</p>}
      <h1>Meld je praktijk aan</h1>
      <p className="lead">Voor acupuncturisten en massagepraktijken in heel Nederland. {heeftDb() ? 'Je staat direct online' : 'Je krijgt een vermelding in de gids'}, {SITE.actie}.</p>
      <p>Je krijgt een eigen pagina, een link naar je website en een punt op de kaart. Je zit nergens aan vast: gaan we later geld vragen, dan hoor je dat vooraf en kies je zelf of je wilt blijven.</p>
      {heeftDb() ? <PraktijkFormulier basisUrl={SITE.url} /> : (
        <div className="let-op"><p><strong>Aanmelden kan binnenkort.</strong> We leggen de laatste hand aan het formulier. Kom snel nog eens terug.</p></div>
      )}
    </div>
  );
}
