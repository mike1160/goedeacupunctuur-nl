import 'server-only';
import { regioSlug, REGIOS, landSlug, type Rubriek } from './site';
import { dichtstbij, inRubriek, type Praktijk } from './praktijken';
import { LANDEN, slugify, TALEN, type Land, type Taal } from './talen';

/** Een plaats waar minstens een zaak uit de rubriek staat. */
export type Stad = { slug: string; plaats: string; provincie: string; land: Land; hier: Praktijk[]; buurt: { p: Praktijk; km: number }[] };

/** Adressen die al van een regio of land zijn, zoals Utrecht en Antwerpen. Daar is de regiopagina de juiste. */
const BEZET = new Set(TALEN.flatMap((t) => [...REGIOS.map((r) => regioSlug(r, t)), ...LANDEN.map((l) => landSlug(l, t))]));
/** Talen die in een land gesproken worden. Alleen daarin komt een plaatspagina in zoekmachines. */
export const LANDTALEN: Record<Land, Taal[]> = { nl: ['nl'], be: ['vl', 'fr'], de: ['de'] };
const STRAAL = 30;

export function steden(alle: Praktijk[], r: Rubriek): Stad[] {
  const lijst = inRubriek(alle, r);
  const per = new Map<string, Praktijk[]>();
  for (const p of lijst) { const s = slugify(p.plaats); if (!BEZET.has(s)) per.set(s, [...(per.get(s) ?? []), p]); }
  return [...per].flatMap(([slug, hier]) => {
    const [{ plaats, provincie, land }] = hier;
    /* twee plaatsen met dezelfde naam delen geen pagina */
    if (hier.some((p) => p.provincie !== provincie)) return [];
    return { slug, plaats, provincie, land, hier, buurt: dichtstbij(lijst.filter((p) => !hier.includes(p)), hier[0]).filter((b) => b.km <= STRAAL).slice(0, 8) };
  }).sort((a, b) => a.plaats.localeCompare(b.plaats, 'nl'));
}
/** Met minder dan drie zaken in en om de plaats heeft een pagina te weinig te bieden voor zoekmachines. */
export const rijk = (s: Stad) => s.hier.length + s.buurt.length >= 3;
export const vindbaar = (s: Stad, t: Taal) => rijk(s) && LANDTALEN[s.land].includes(t);
