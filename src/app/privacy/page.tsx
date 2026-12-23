import type { Metadata } from 'next';
import Link from 'next/link';
import { Kruim } from '@/components/Delen';

export const metadata: Metadata = { title: 'Privacy', description: 'Welke gegevens we bewaren, waarom, hoe lang en hoe je ze laat aanpassen of wissen.', alternates: { canonical: '/privacy' } };
export default function Privacy() {
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Privacy', '/privacy']]} />
      <h1>Privacy</h1>
      <p className="lead">Je kunt deze site gebruiken zonder iets over jezelf te vertellen. We plaatsen geen reclame- of volgcookies.</p>
      <div className="tekst">
        <h2>Als je de site bezoekt</h2>
        <p>Onze hostingpartij Vercel verwerkt technische gegevens, zoals je IP-adres, om de pagina’s te tonen en misbruik tegen te gaan. Zoek je op woonplaats, dan staat die plaats in het webadres. We bewaren je zoekopdracht niet in onze database.</p>
        <h2>Als je een praktijk aanmeldt</h2>
        <p>Praktijknaam, plaats, adres, website, telefoon, omschrijving en behandelingen zijn openbaar. Je eigen naam en e-mailadres tonen we niet. Die gebruiken we alleen om contact op te nemen over je vermelding. We bewaren ze tot je de vermelding verwijdert, wat je zelf doet met je persoonlijke link.</p>
        <p>Om misbruik te beperken bewaren we een versleutelde afdruk van het IP-adres waarmee je aanmeldt. Die afdruk verandert elke dag.</p>
        <h2>Praktijken die we zelf hebben opgezocht</h2>
        <p>Voor de start van de gids hebben we zakelijke contactgegevens overgenomen van openbare websites van praktijken. We doen dat op grond van ons gerechtvaardigd belang om een bruikbare gids te maken. Wil je dit niet? <Link href="/contact">Vraag ons</Link> om de vermelding te verwijderen, dan doen we dat.</p>
        <h2>Als je een bericht stuurt</h2>
        <p>We bewaren je naam, e-mailadres en bericht zo lang als nodig is om je vraag af te handelen. Stuur geen medische gegevens.</p>
        <h2>Je rechten</h2>
        <p>Je mag je gegevens inzien, laten verbeteren of laten wissen, en bezwaar maken tegen het gebruik. Stuur ons een <Link href="/contact">bericht</Link>. Ben je niet tevreden, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.</p>
        <p>Laatst bijgewerkt op 23 december 2026.</p>
      </div>
    </div>
  );
}
