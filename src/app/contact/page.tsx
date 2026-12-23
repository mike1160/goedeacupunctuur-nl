import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { ContactFormulier } from '@/components/Formulier';
import { heeftDb } from '@/lib/db';

export const metadata: Metadata = { title: 'Contact', description: 'Stel een vraag, geef een wijziging door of laat een vermelding verwijderen.', alternates: { canonical: '/contact' } };
export default async function Contact({ searchParams }: { searchParams: Promise<{ praktijk?: string }> }) {
  const { praktijk } = await searchParams;
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Contact', '/contact']]} />
      <h1>Contact</h1>
      <p className="lead">Klopt een vermelding niet, wil je er een laten verwijderen of heb je een vraag over de gids? {heeftDb() ? 'Stuur een bericht.' : 'Neem contact op met de maker van deze site.'}</p>
      <p>Voor een afspraak neem je rechtstreeks contact op met de praktijk. Vragen over je gezondheid kunnen we niet beantwoorden, daarvoor ga je naar je huisarts.</p>
      {heeftDb() ? <ContactFormulier praktijk={typeof praktijk === 'string' ? praktijk.slice(0, 120) : undefined} /> : (
        <p><a className="knop" href="https://allesis.nl/contact">Contact via allesis.nl</a></p>
      )}
    </div>
  );
}
