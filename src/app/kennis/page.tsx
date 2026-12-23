import type { Metadata } from 'next';
import Link from 'next/link';
import { Kruim, NietMedisch } from '@/components/Delen';
import { ARTIKELEN } from '@/data/kennis';

export const metadata: Metadata = { title: 'Over acupunctuur: uitleg en tips', description: 'Algemene informatie over acupunctuur: wat het is, hoe een behandeling verloopt, wat onderzoek zegt, of het veilig is en wat je vergoed krijgt.', alternates: { canonical: '/kennis' } };

export default function Kennis() {
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Over acupunctuur', '/kennis']]} />
      <h1>Over acupunctuur</h1>
      <p className="lead">Korte, nuchtere uitleg voor wie overweegt om naar een acupuncturist te gaan.</p>
      <NietMedisch />
      <ul className="artikelen">{ARTIKELEN.map((a) => <li key={a.slug}><Link href={`/kennis/${a.slug}`}><h3>{a.titel}</h3><p>{a.kort}</p></Link></li>)}</ul>
    </div>
  );
}
