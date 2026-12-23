import type { Metadata } from 'next';
import Link from 'next/link';
import { Kruim } from '@/components/Delen';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Over deze gids', description: 'Hoe praktijken in de gids komen, hoe de volgorde wordt bepaald, wat prime betekent en welke regels gelden voor vermeldingen.', alternates: { canonical: '/over' } };
export default function Over() {
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Over deze gids', '/over']]} />
      <h1>Over deze gids</h1>
      <p className="lead">Goede Acupunctuur helpt je om in heel Nederland een praktijk voor acupunctuur of massage te vinden.</p>
      <div className="tekst">
        <h2>Hoe komt een praktijk in de gids?</h2>
        <p>Op twee manieren. Voor de start hebben we per provincie enkele praktijken opgezocht en naam, adres en website overgenomen van hun eigen site. Daarnaast kunnen praktijken <Link href="/aanmelden">zichzelf aanmelden</Link>. Die vermeldingen staan meteen online, zonder controle vooraf.</p>
        <p>We toetsen niet hoe goed een behandelaar is. Een vermelding is dus geen aanbeveling of keurmerk. De naam van de site zegt ook niets over de kwaliteit van een vermelde praktijk.</p>
        <h2>Hoe wordt de volgorde bepaald?</h2>
        <p>Prime vermeldingen staan bovenaan en hebben een rood label. Daarna volgt de rest op alfabet. Zoek je op woonplaats, dan sorteren we alleen op afstand.</p>
        <h2>Wat is prime?</h2>
        <p>Prime is een extra zichtbare plek op de homepage en bovenaan lijsten. De eerste twee prime praktijken zijn Shu Xin in Haarlem en Ren Ji Tang in Den Bosch. Zij hebben die plek bij de start van de gids gekregen. Later wordt prime een betaalde vermelding.</p>
        <h2>Wat kost een gewone vermelding?</h2>
        <p>Een gewone vermelding is {SITE.actie}. Verandert dat, dan laten we het vooraf weten. Je betaalt nooit iets zonder dat je daar zelf voor kiest.</p>
        <h2 id="regels">Regels voor vermeldingen</h2>
        <ul>
          <li>Je biedt acupunctuur, massage of een verwante behandeling aan in Nederland.</li>
          <li>Je gegevens kloppen en je mag de praktijk aanmelden.</li>
          <li>Je belooft geen genezing en raadt niemand af om naar een arts te gaan.</li>
          <li>Erotische diensten, gokken en andere reclame zijn niet toegestaan.</li>
        </ul>
        <p>Vermeldingen die zich hier niet aan houden, halen we weg. Zie je er een? <Link href="/contact">Meld het ons</Link>.</p>
        <h2>Kaart</h2>
        <p>De provinciegrenzen en plaatsen komen van CBS, Kadaster en PDOK.</p>
      </div>
    </div>
  );
}
