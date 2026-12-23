import type { Metadata } from 'next';
import Link from 'next/link';
import { Kruim } from '@/components/Delen';

export const metadata: Metadata = { title: 'Disclaimer', description: 'De informatie op deze site is algemeen en geen medisch advies. Lees wat je wel en niet van deze gids mag verwachten.', alternates: { canonical: '/disclaimer' } };
export default function Disclaimer() {
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Disclaimer', '/disclaimer']]} />
      <h1>Disclaimer</h1>
      <p className="lead">De informatie op deze site is algemeen en vervangt nooit het advies van een arts.</p>
      <div className="tekst">
        <h2>Geen medisch advies</h2>
        <p>We stellen geen diagnose en geven geen behandeladvies. Heb je klachten, ben je zwanger, gebruik je medicijnen of ben je onder behandeling? Overleg dan met je huisarts of specialist voordat je naar een acupuncturist of masseur gaat.</p>
        <p>Stop nooit met medicijnen of een behandeling door iets wat je hier leest, of door wat een behandelaar uit deze gids zegt, zonder overleg met je arts. Bel bij spoed 112.</p>
        <h2>Geen garantie op resultaat</h2>
        <p>Acupunctuur werkt niet bij iedereen. Voor veel klachten is de werking niet of beperkt aangetoond. We beloven geen genezing of verbetering.</p>
        <h2>Vermeldingen zijn geen aanbeveling</h2>
        <p>Praktijken in deze gids werken zelfstandig. We controleren geen diploma’s, registraties of kwaliteit. Een prime vermelding zegt alleen iets over de plek in de gids. Vraag zelf naar opleiding, beroepsvereniging, tarieven en klachtenregeling. De afspraak en de behandeling zijn een zaak tussen jou en de praktijk.</p>
        <h2>Juistheid van gegevens</h2>
        <p>We doen ons best om de gegevens te laten kloppen, maar adressen, prijzen en vergoedingen kunnen veranderen. Controleer ze bij de praktijk en je zorgverzekeraar. Zie je een fout? <Link href="/contact">Geef het door</Link>.</p>
        <h2>Links naar andere sites</h2>
        <p>We zijn niet verantwoordelijk voor de inhoud van websites waar we naar verwijzen.</p>
        <h2>Aansprakelijkheid</h2>
        <p>Voor zover de wet dat toestaat, zijn we niet aansprakelijk voor schade door het gebruik van deze site of door een behandeling bij een vermelde praktijk.</p>
        <p>Laatst bijgewerkt op 23 december 2026.</p>
      </div>
    </div>
  );
}
