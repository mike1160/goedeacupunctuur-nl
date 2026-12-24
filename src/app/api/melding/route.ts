import { revalidateTag } from 'next/cache';
import { sql } from '@/lib/db';
import { besluit, KENMERK, type Melding } from '@/lib/meldingen';

export const dynamic = 'force-dynamic';
const kop = { headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } };
const fout = (status: number) => Response.json({ fout: status }, { ...kop, status });

/** allesis.nl haalt hier de inhoud van een melding op. Het kenmerk is geheim en staat alleen in de mail aan info@allesis.nl. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('id') ?? '';
  if (!KENMERK.test(id)) return fout(404);
  const [m] = await sql<Melding>('select soort, gegevens, gemaild, besluit, gemaakt from meldingen where id = $1', [id]);
  return m ? Response.json(m, kop) : fout(404);
}
/** Goedkeuren of afwijzen van een afmelding, vanaf allesis.nl/gids-afmelding. */
export async function POST(req: Request) {
  const { id, besluit: keuze } = (await req.json().catch(() => ({}))) as { id?: string; besluit?: string };
  if (!KENMERK.test(String(id)) || (keuze !== 'ja' && keuze !== 'nee')) return fout(404);
  const gelukt = await besluit(String(id), keuze);
  if (gelukt && keuze === 'ja') revalidateTag('praktijken', { expire: 0 });
  return Response.json({ gelukt }, kop);
}
