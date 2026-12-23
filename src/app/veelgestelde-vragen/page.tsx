import type { Metadata } from 'next';
import { JsonLd, Kruim, NietMedisch } from '@/components/Delen';
import { VRAGEN } from '@/data/vragen';

export const metadata: Metadata = { title: 'Veelgestelde vragen over acupunctuur', description: 'Doet acupunctuur pijn, wordt het vergoed en hoe kies je een goede acupuncturist? Korte antwoorden op veelgestelde vragen.', alternates: { canonical: '/veelgestelde-vragen' } };
export default function Vragen() {
  return (
    <div className="wrap smal pagina">
      <Kruim pad={[['Veelgestelde vragen', '/veelgestelde-vragen']]} />
      <h1>Veelgestelde vragen</h1>
      <div className="tekst">{VRAGEN.map((v) => <section key={v.v}><h2 style={{ fontSize: '1.4rem' }}>{v.v}</h2><p>{v.a}</p></section>)}</div>
      <NietMedisch />
      <JsonLd data={{ '@type': 'FAQPage', mainEntity: VRAGEN.map((v) => ({ '@type': 'Question', name: v.v, acceptedAnswer: { '@type': 'Answer', text: v.a } })) }} />
    </div>
  );
}
