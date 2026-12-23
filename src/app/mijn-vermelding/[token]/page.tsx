import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PraktijkFormulier } from '@/components/Formulier';
import { verwijder } from '@/lib/acties';
import { sql } from '@/lib/db';
import { plaatsLabel } from '@/lib/plaatsen';
import { hash } from '@/lib/veilig';

export const metadata: Metadata = { title: 'Mijn vermelding', robots: { index: false, follow: false }, referrer: 'no-referrer' };
export const dynamic = 'force-dynamic';

export default async function Mijn({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [r] = await sql<Record<string, string>>('select * from praktijken where token_hash = $1', [hash(token)]);
  if (!r) notFound();
  const { slug, status, naam, soort, straat, postcode, website, telefoon, omschrijving, behandelingen, contactnaam, email } = r;
  return (
    <div className="wrap smal pagina">
      <h1>Mijn vermelding</h1>
      <p>{status === 'actief' ? <>Je praktijk staat online. <Link href={`/praktijk/${slug}`}>Bekijk je pagina</Link></> : 'Je vermelding is door ons verborgen. Neem contact op als je denkt dat dit niet klopt.'}</p>
      <PraktijkFormulier token={token} begin={{ naam, soort, straat, postcode, website, telefoon, omschrijving, behandelingen, contactnaam, email, plaats: plaatsLabel(r.plaats, r.provincie) }} />
      <details className="vraag" style={{ marginTop: '3rem' }}>
        <summary>Vermelding verwijderen</summary>
        <p>Je pagina en al je gegevens worden meteen gewist. Dit kun je niet terugdraaien.</p>
        <form action={verwijder.bind(null, token)} style={{ paddingBottom: '1.4rem' }}><button className="knop knop--zegel">Verwijder mijn vermelding</button></form>
      </details>
    </div>
  );
}
