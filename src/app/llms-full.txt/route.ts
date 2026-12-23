import { ARTIKELEN, BIJGEWERKT } from '@/data/kennis';
import { VRAGEN } from '@/data/vragen';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';
export function GET() {
  const t = `# Goede Acupunctuur: alle informatie over acupunctuur

> Algemene informatie, geen medisch advies. Bijgewerkt op ${BIJGEWERKT}. Bron: ${SITE.url}/kennis

${ARTIKELEN.map((a) => `# ${a.titel}\n\nBron: ${SITE.url}/kennis/${a.slug}\n\n${a.delen.map((d) => `## ${d.kop}\n\n${[...(d.p ?? []), ...(d.lijst ? [d.lijst.map((l) => `- ${l}`).join('\n')] : [])].join('\n\n')}`).join('\n\n')}${a.bronnen ? `\n\nBronnen:\n${a.bronnen.map(([n, u]) => `- ${n}: ${u}`).join('\n')}` : ''}`).join('\n\n---\n\n')}

---

# Veelgestelde vragen

${VRAGEN.map((v) => `## ${v.v}\n\n${v.a}`).join('\n\n')}
`;
  return new Response(t, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
