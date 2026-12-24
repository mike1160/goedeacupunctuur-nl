import type { Metadata } from 'next';
import Link from '@/components/Link';
import { notFound } from 'next/navigation';
import { AfmeldFormulier, PraktijkFormulier } from '@/components/Formulier';
import { verleng } from '@/lib/acties';
import { heeftDb, sql } from '@/lib/db';
import { plaatsLabel } from '@/lib/plaatsen';
import { regioVan } from '@/lib/site';
import { taalUit, type MetTaal } from '@/lib/taal';
import { HTMLTAAL, pad, vul } from '@/lib/talen';
import { KENMERK } from '@/lib/meldingen';
import { hash } from '@/lib/veilig';
import { TEKST } from '@/teksten';
import { AFMELDTEKST } from '@/teksten/afmelden';
import { PRIJSTEKST } from '@/teksten/prijzen';
import { namen } from '@/teksten/rubrieken';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  return { title: TEKST[await taalUit(params)].mijn.titel, robots: { index: false, follow: false }, referrer: 'no-referrer' };
}
export default async function Mijn({ params }: MetTaal<{ token: string }>) {
  const taal = await taalUit(params);
  const { token } = await params;
  const { mijn: t, form } = TEKST[taal];
  if (!heeftDb() || !KENMERK.test(token)) notFound();
  const [r] = await sql<Record<string, string>>('select * from praktijken where token_hash = $1', [hash(token)]);
  if (!r) notFound();
  const a = AFMELDTEKST[taal];
  const [af] = await sql<{ gemaakt: Date }>("select gemaakt from meldingen where soort = 'afmelding' and besluit is null and gegevens->>'slug' = $1", [r.slug]);
  const { slug, status, naam, straat, postcode, website, telefoon, omschrijving, behandelingen, contactnaam, email } = r;
  const k = PRIJSTEKST[taal];
  const oud: Record<string, string[]> = { beide: ['acupunctuur', 'massage'] };
  const rubrieken = r.rubrieken.length ? r.rubrieken : (oud[r.soort] ?? [r.soort]);
  const einde = new Date(r.verloopt).toLocaleDateString(HTMLTAAL[taal], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Amsterdam' });
  return (
    <div className="wrap smal pagina">
      <h1>{t.titel}</h1>
      <p>{status === 'actief' ? <>{t.online} <Link href={pad(taal, `/praktijk/${slug}`)}>{t.bekijk}</Link></> : t.verborgen}</p>
      {status === 'actief' && (
        <section className="let-op" aria-labelledby="verlengen">
          <h2 id="verlengen" style={{ fontSize: '1.4rem' }}>{k.verlengKop}</h2>
          <p><strong>{vul(k.einde, { datum: einde })}</strong></p><p>{k.verleng}</p>
          <form action={verleng.bind(null, token, taal)}><button className="knop">{k.verlengKnop}</button></form>
        </section>
      )}
      <PraktijkFormulier taal={taal} x={form} soorten={namen(taal)} token={token} begin={{ naam, rubrieken, straat, postcode, website, telefoon, omschrijving, behandelingen, contactnaam, email, land: regioVan(r.provincie)?.land, plaats: plaatsLabel(r.plaats, r.provincie, taal) }} />
      {af ? <p className="let-op" role="status" style={{ marginTop: '3rem' }}>{vul(a.loopt, { datum: af.gemaakt.toLocaleDateString(HTMLTAAL[taal], { day: 'numeric', month: 'long', timeZone: 'Europe/Amsterdam' }) })}</p> : (
        <details className="vraag" style={{ marginTop: '3rem' }}>
          <summary>{a.kop}</summary>
          <p>{a.lead} {a.uitleg}</p>
          <AfmeldFormulier taal={taal} slug={slug} token={token} a={a} />
        </details>
      )}
    </div>
  );
}
