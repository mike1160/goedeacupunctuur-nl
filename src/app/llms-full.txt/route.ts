import { ARTIKELEN, BIJGEWERKT, VERZEKERAARS } from '@/data/kennis';
import { artikelPad, verzekeraarPad } from '@/lib/paden';
import { SITE } from '@/lib/site';
import { TAALNAAM, type Taal } from '@/lib/talen';
import { TEKST } from '@/teksten';
import type { Deel } from '@/teksten/nl';

export const dynamic = 'force-static';
const kaal = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const rij = (r: string[]) => `| ${r.join(' | ')} |`;
const deel = (d: Deel) => [`### ${d.kop}`, ...(d.p ?? []), d.lijst?.map((l) => `- ${l}`).join('\n'), d.tabel && [rij(d.tabel.kop), rij(d.tabel.kop.map(() => '---')), ...d.tabel.rijen.map(rij)].join('\n')].filter(Boolean).join('\n\n');
export function GET() {
  const t = `# Goede Acupunctuur: alle informatie over acupunctuur

> Algemene informatie, geen medisch advies. Bijgewerkt op ${BIJGEWERKT}. Nederlands, Duits en Frans.

${(['nl', 'de', 'fr'] as Taal[]).map((x) => `# ${TAALNAAM[x]}\n\n${[...ARTIKELEN[x], ...(x === 'nl' ? VERZEKERAARS : [])].map((a) => `## ${a.titel}\n\n${SITE.url}${VERZEKERAARS.includes(a) ? verzekeraarPad(a.slug)() : artikelPad(a.id)(x)}\n\n${kaal(a.delen.map(deel).join('\n\n'))}${a.bronnen ? `\n\n${TEKST[x].kennis.bronnen}:\n${a.bronnen.map(([n, u]) => `- ${n}: ${u}`).join('\n')}` : ''}`).join('\n\n')}\n\n## ${TEKST[x].voet.vragen}\n\n${TEKST[x].vragen.map((v) => `### ${v.v}\n\n${v.a}`).join('\n\n')}`).join('\n\n---\n\n')}
`;
  return new Response(t, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
