import type { Metadata } from 'next';
import { Inlog } from '@/components/Inlog';
import { BASIS } from '@/data/praktijken';
import { beheerActie, loguit } from '@/lib/acties';
import { heeftDb, sql } from '@/lib/db';
import { beheerAan, isBeheerder } from '@/lib/veilig';

export const metadata: Metadata = { title: 'Beheer', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

type Rij = { slug: string; naam: string; plaats: string; website: string | null; contactnaam: string; email: string; status: string; prime: boolean; gemaakt: Date; omschrijving: string };
type Bericht = { id: string; soort: string; naam: string; email: string; praktijk: string | null; bericht: string; afgehandeld: boolean; gemaakt: Date };
const dag = (d: Date) => d.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', timeZone: 'Europe/Amsterdam' });
const Knop = ({ actie, slug, id, children }: { actie: string; slug?: string; id?: string; children: React.ReactNode }) => (
  <form action={beheerActie}><input type="hidden" name="slug" value={slug ?? ''} /><input type="hidden" name="id" value={id ?? ''} /><button name="actie" value={actie}>{children}</button></form>
);

export default async function Beheer() {
  if (!beheerAan() || !heeftDb()) return <div className="wrap smal pagina"><h1>Beheer</h1><p>Beheer staat uit. Stel op de server een database en een wachtwoord van minstens twaalf tekens in.</p></div>;
  if (!(await isBeheerder())) return <div className="wrap smal pagina"><h1>Beheer</h1><Inlog /></div>;
  const [rijen, berichten, weg] = await Promise.all([
    sql<Rij>('select slug, naam, plaats, website, contactnaam, email, status, prime, gemaakt, omschrijving from praktijken order by gemaakt desc'),
    sql<Bericht>('select id, soort, naam, email, praktijk, bericht, afgehandeld, gemaakt from berichten order by afgehandeld, gemaakt desc limit 200'),
    sql<{ slug: string }>('select slug from verborgen'),
  ]);
  const verborgen = new Set(weg.map((w) => w.slug));
  return (
    <div className="wrap pagina">
      <h1>Beheer</h1>
      <form action={loguit}><button className="knop knop--licht">Uitloggen</button></form>
      <div className="tekst">
        <h2>Berichten ({berichten.filter((b) => !b.afgehandeld).length} open)</h2>
        <div className="tabel"><table><thead><tr><th>Datum</th><th>Van</th><th>Bericht</th><th></th></tr></thead><tbody>
          {berichten.map((b) => <tr key={b.id} style={{ opacity: b.afgehandeld ? 0.55 : 1 }}><td>{dag(b.gemaakt)}</td><td>{b.naam}<br /><a href={`mailto:${b.email}`}>{b.email}</a></td><td><strong>{b.soort}{b.praktijk && `: ${b.praktijk}`}</strong><br />{b.bericht}</td><td><Knop actie="bericht-klaar" id={b.id}>{b.afgehandeld ? 'Heropen' : 'Afgehandeld'}</Knop></td></tr>)}
        </tbody></table></div>
        <h2>Aangemelde praktijken ({rijen.length})</h2>
        <div className="tabel"><table><thead><tr><th>Datum</th><th>Praktijk</th><th>Contact</th><th></th></tr></thead><tbody>
          {rijen.map((r) => <tr key={r.slug}><td>{dag(r.gemaakt)}</td><td><a href={`/praktijk/${r.slug}`}>{r.naam}</a>, {r.plaats}{r.prime && ' (prime)'}{r.status !== 'actief' && ' (verborgen)'}<br />{r.website}<br />{r.omschrijving}</td><td>{r.contactnaam}<br /><a href={`mailto:${r.email}`}>{r.email}</a></td><td><Knop actie={r.status === 'actief' ? 'verberg' : 'toon'} slug={r.slug}>{r.status === 'actief' ? 'Verberg' : 'Toon weer'}</Knop><Knop actie="prime" slug={r.slug}>{r.prime ? 'Prime uit' : 'Maak prime'}</Knop></td></tr>)}
        </tbody></table></div>
        <h2>Zelf opgezochte praktijken ({BASIS.length})</h2>
        <div className="tabel"><table><tbody>{BASIS.map((b) => <tr key={b.slug}><td>{b.naam}, {b.plaats}{verborgen.has(b.slug) && ' (verborgen)'}</td><td>{b.website}</td><td><Knop actie={verborgen.has(b.slug) ? 'basis-terug' : 'basis-weg'} slug={b.slug}>{verborgen.has(b.slug) ? 'Toon weer' : 'Verberg'}</Knop></td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
