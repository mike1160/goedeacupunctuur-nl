import 'server-only';
import { PROVINCIES } from './site';
import data from '@/data/plaatsen.json';

export type Plaats = { naam: string; provincie: string; x: number; y: number };
const lijst: Plaats[] = (data as [string, string, number, number][]).map(([naam, provincie, x, y]) => ({ naam, provincie, x, y }));

const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const ALIAS: Record<string, string> = { 'den bosch': "'s-hertogenbosch", 'den haag': "'s-gravenhage" };

export function zoekPlaats(naam: string, provincie?: string): Plaats | undefined {
  const n = ALIAS[norm(naam)] ?? norm(naam);
  const treffers = lijst.filter((p) => norm(p.naam) === n);
  return (provincie && treffers.find((p) => p.provincie === provincie)) || treffers[0];
}
export const plaatsnaam = (n: string) => (n === "'s-Gravenhage" ? 'Den Haag' : n === "'s-Hertogenbosch" ? 'Den Bosch' : n);

const provNaam = (s: string) => PROVINCIES.find((p) => p.slug === s)?.naam ?? s;
const perNaam = new Map<string, Set<string>>();
for (const p of lijst) perNaam.set(p.naam, (perNaam.get(p.naam) ?? new Set()).add(p.provincie));

/** Label in keuzelijsten; de provincie staat erbij als een naam vaker voorkomt. */
export const plaatsLabel = (naam: string, provincie: string) =>
  (perNaam.get(naam)?.size ?? 0) > 1 ? `${plaatsnaam(naam)} (${provNaam(provincie)})` : plaatsnaam(naam);
export const plaatsOpties = [...new Set(lijst.map((p) => plaatsLabel(p.naam, p.provincie)))];

/** Leest wat iemand intypt of kiest. Geeft 'dubbel' als de provincie nodig is. */
export function leesPlaats(tekst: string): Plaats | 'dubbel' | undefined {
  const m = tekst.match(/^(.*) \(([^)]+)\)$/);
  const prov = m && PROVINCIES.find((p) => p.naam === m[2]);
  if (m && prov) {
    const plek = zoekPlaats(m[1], prov.slug);
    return plek?.provincie === prov.slug ? plek : undefined;
  }
  const plek = zoekPlaats(tekst);
  return plek && (perNaam.get(plek.naam)?.size ?? 0) > 1 ? 'dubbel' : plek;
}
