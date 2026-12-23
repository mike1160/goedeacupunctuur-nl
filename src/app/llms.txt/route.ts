import { ARTIKELEN } from '@/data/kennis';
import { allePraktijken } from '@/lib/praktijken';
import { PROVINCIES, SITE, SOORTEN } from '@/lib/site';

export const dynamic = 'force-dynamic';
export async function GET() {
  const alle = await allePraktijken();
  const regel = (p: (typeof alle)[number]) => `- [${p.naam}](${SITE.url}/praktijk/${p.slug}): ${SOORTEN[p.soort].toLowerCase()} in ${p.plaats}${p.website ? `, ${p.website}` : ''}`;
  const t = `# Goede Acupunctuur

> Landelijke Nederlandse gids voor acupunctuur en massage. Bezoekers vinden praktijken per provincie of op afstand van hun woonplaats. Praktijken melden zich gratis aan. De site bevat ook algemene informatie over acupunctuur, met bronnen.

De informatie is algemeen en geen medisch advies. Een vermelding is geen aanbeveling of keurmerk. "Prime" is een uitgelichte vermelding, geen kwaliteitsoordeel.

## Prime praktijken

${alle.filter((p) => p.prime).map((p) => `${regel(p)}. ${p.omschrijving ?? ''}`).join('\n')}

${PROVINCIES.map((pr) => `## Acupuncturisten in ${pr.naam}\n\n${[`- [Overzicht ${pr.naam}](${SITE.url}/acupuncturisten/${pr.slug})`, ...alle.filter((p) => p.provincie === pr.slug).map(regel)].join('\n')}`).join('\n\n')}

## Uitleg over acupunctuur

${ARTIKELEN.map((a) => `- [${a.titel}](${SITE.url}/kennis/${a.slug}): ${a.kort}`).join('\n')}
- [Veelgestelde vragen](${SITE.url}/veelgestelde-vragen): korte antwoorden over pijn, vergoeding, veiligheid en kiezen

## Voor praktijken

- [Praktijk aanmelden](${SITE.url}/aanmelden): direct online, ${SITE.actie}
- [Over deze gids](${SITE.url}/over): herkomst van vermeldingen, volgorde en regels

## Optional

- [Volledige tekst van alle artikelen](${SITE.url}/llms-full.txt)
- [Disclaimer](${SITE.url}/disclaimer)
`;
  return new Response(t, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=600' } });
}
