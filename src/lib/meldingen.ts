import 'server-only';
import { after } from 'next/server';
import { sql } from './db';
import { nieuwToken } from './veilig';
import { seinZoekmachines } from './zoekmachines';

/**
 * De gids heeft geen eigen mailserver. We bewaren een melding met een geheim kenmerk en geven alleen dat
 * kenmerk door aan allesis.nl. Dat haalt de inhoud hier op (/api/melding) en mailt die naar info@allesis.nl.
 */
const ALLESIS = process.env.BETAAL_BASIS || 'https://allesis.nl';
export const KENMERK = /^[\w-]{32}$/;
export type Soort = 'bericht' | 'afmelding' | 'gebruik';
export type Gegevens = Record<string, string | undefined>;
export type Melding = { id: string; soort: Soort; gegevens: Gegevens; gemaild: Date | null; besluit: 'ja' | 'nee' | null; gemaakt: Date };

async function verstuur(id: string) {
  const r = await fetch(`${ALLESIS}/api/gids/melding`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }), cache: 'no-store', signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`allesis.nl antwoordde ${r.status}`);
  await sql('update meldingen set gemaild = now() where id = $1', [id]);
}

/** Bewaart de melding en mailt die op de achtergrond. Lukt de mail niet, dan probeert de dagelijkse controle het opnieuw. */
export async function meld(soort: Soort, gegevens: Gegevens, sleutel?: string) {
  const id = nieuwToken();
  const nieuw = await sql('insert into meldingen (id, soort, gegevens, sleutel) values ($1,$2,$3,$4) on conflict (sleutel) do nothing returning id', [id, soort, JSON.stringify(gegevens), sleutel ?? null]);
  if (!nieuw.length) return;
  const mail = () => verstuur(id).catch((e) => console.error('Melding mailen mislukt', soort, e));
  try { after(mail); } catch { await mail(); /* de dagelijkse controle kent geen `after` */ }
}

export async function mailOpen() {
  const open = await sql<{ id: string }>("select id from meldingen where gemaild is null and gemaakt > now() - interval '7 days' and gemaakt < now() - interval '2 minutes' order by gemaakt limit 20");
  for (const { id } of open) await verstuur(id).catch((e) => console.error('Melding opnieuw mailen mislukt', e));
  return open.length;
}

/** Voert jouw besluit over een afmelding uit. Een tweede klik verandert niets meer. */
export async function besluit(id: string, keuze: 'ja' | 'nee') {
  const [m] = await sql<{ gegevens: Gegevens }>("update meldingen set besluit = $2, besloten = now() where id = $1 and soort = 'afmelding' and besluit is null returning gegevens", [id, keuze]);
  if (!m) return false;
  if (keuze === 'ja') {
    if (m.gegevens.bron === 'eigen') await sql('delete from praktijken where slug = $1', [m.gegevens.slug]);
    else await sql('insert into verborgen (slug) values ($1) on conflict do nothing', [m.gegevens.slug]);
  }
  if (keuze === 'ja' && m.gegevens.slug) seinZoekmachines(m.gegevens.slug);
  return true;
}
