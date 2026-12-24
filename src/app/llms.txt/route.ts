import { ARTIKELEN, VERZEKERAARS } from '@/data/kennis';
import { artikelPad, landPad, regioPad, rubriekPad, verzekeraarPad } from '@/lib/paden';
import { allePraktijken, inRubriek, omschrijving } from '@/lib/praktijken';
import { inLand, inRegio, regiosVan, RUBRIEKEN, SITE } from '@/lib/site';
import { LANDEN, pad, TAALNAAM, TALEN } from '@/lib/talen';
import { TEKST } from '@/teksten';
import { PRIMETEKST } from '@/teksten/prime';
import { rubriek, watIsHet } from '@/teksten/rubrieken';

export const revalidate = 43200;
export async function GET() {
  const alle = await allePraktijken();
  const regel = (p: (typeof alle)[number]) => `- [${p.naam}](${SITE.url}/praktijk/${p.slug}): ${watIsHet(p.rubrieken, 'nl')} in ${p.plaats}${p.website ? `, ${p.website}` : ''}`;
  const t = `# Goede Acupunctuur

> Gids voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in Nederland, België en Duitsland. Elke rubriek heeft een eigen pagina per land en regio, en zoeken op afstand van een woonplaats. Zaken melden zich zelf aan. De site legt ook uit wat verzekeringen en ziekenfondsen per land vergoeden, met bronnen. Beschikbaar in het Nederlands, Vlaams, Duits en Frans.

English: directory of acupuncture and massage practices, beauty salons, hairdressers and barbers in the Netherlands, Belgium and Germany, with sourced information on reimbursement per country.

De informatie is algemeen en geen medisch advies. Een vermelding is geen aanbeveling of keurmerk. "Prime" is een uitgelichte vermelding, geen kwaliteitsoordeel.

De gids telt nu ${alle.length} zaken: ${RUBRIEKEN.map((r) => `${inRubriek(alle, r).length} ${rubriek(r, 'nl').meerv}`).join(', ')}. Een zaak kan in meer rubrieken staan.

## Talen

${TALEN.map((x) => `- [${TAALNAAM[x]}](${SITE.url}${pad(x, '/')}): ${TEKST[x].meta.omschrijving}`).join('\n')}

## Prime

${alle.filter((p) => p.prime && !p.beurt).map((p) => `${regel(p)}. ${omschrijving(p, 'nl')}`).join('\n')}

${PRIMETEKST.nl.over}

${RUBRIEKEN.map((r) => {
    const er = inRubriek(alle, r);
    const x = rubriek(r, 'nl');
    return [`## ${x.Meerv}\n\n${x.kies}\n\n- [${x.alle}](${SITE.url}${pad('nl', rubriekPad(r))})`, ...LANDEN.map((l) => `### ${x.Meerv} ${inLand(l, 'nl')}\n\n${[
      `- [Overzicht en kaart](${SITE.url}${landPad(l, r)('nl')})`,
      ...regiosVan(l).flatMap((g) => { const hier = er.filter((p) => p.provincie === g.slug); return hier.length ? [`- [${x.regio({ inRegio: inRegio(g, 'nl') })}](${SITE.url}${regioPad(g, r)('nl')})`, ...hier.map((p) => `  ${regel(p)}`)] : []; }),
    ].join('\n')}`)].join('\n\n');
  }).join('\n\n')}

${TALEN.map((x) => `## ${TEKST[x].kennis.titel} (${TAALNAAM[x]})\n\n${ARTIKELEN[x].map((a) => `- [${a.titel}](${SITE.url}${artikelPad(a.id)(x)}): ${a.kort}`).join('\n')}\n- [${TEKST[x].voet.vragen}](${SITE.url}${pad(x, '/veelgestelde-vragen')})`).join('\n\n')}

## Vergoeding acupunctuur per Nederlandse zorgverzekeraar in 2027

${VERZEKERAARS.map((a) => `- [${a.titel}](${SITE.url}${verzekeraarPad(a.slug)()}): ${a.kort}`).join('\n')}

## Voor praktijken en salons

- [Aanmelden](${SITE.url}/aanmelden): de eerste 12 maanden gratis
- [Prijzen](${SITE.url}/prijzen): daarna € 19 per jaar exclusief btw, geen automatische verlenging
- [Over deze gids](${SITE.url}/over): herkomst van vermeldingen, volgorde en regels

## Optional

- [Prime voor een zaak](${SITE.url}/prime): € 49 per jaar exclusief btw
- [Gratis website met reserveringssysteem](${SITE.url}/gratis-website): gebouwd door Allesis bij hosting van € 20 per maand exclusief btw
- [Volledige tekst van alle artikelen](${SITE.url}/llms-full.txt)
- [Disclaimer](${SITE.url}/disclaimer)
`;
  return new Response(t, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, s-maxage=600' } });
}
