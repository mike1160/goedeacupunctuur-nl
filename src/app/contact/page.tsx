import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { ContactFormulier } from '@/components/Formulier';

export const metadata: Metadata = { title: 'Contact', description: 'Stel een vraag, geef een wijziging door of laat een vermelding verwijderen.', alternates: { canonical: '/contact' } };
export default async function Contact({ searchParams }: { searchParams: Promise<{ praktijk?: string }> }) {
  const { praktijk } = await searchParams;
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Contact', '/contact']]} />
      <h1>Contact</h1>
      <p className="lead">Klopt een vermelding niet, wil je er een laten verwijderen of heb je een vraag over de gids? Stuur een bericht.</p>
      <p>Voor een afspraak neem je rechtstreeks contact op met de praktijk. Vragen over je gezondheid kunnen we niet beantwoorden, daarvoor ga je naar je huisarts.</p>
      <ContactFormulier praktijk={typeof praktijk === 'string' ? praktijk.slice(0, 120) : undefined} />
    </div>
  );
}
