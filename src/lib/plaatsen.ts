import 'server-only';
import data from '@/data/plaatsen.json';
import { REGIOS, regioNaam, regioVan } from './site';
import { LANDEN, type Land, type Taal } from './talen';

export type Plaats = { naam: string; provincie: string; land: Land; lat: number; lon: number };
/** Per land: middelpunt (lengte, breedte) en schaal van de kaart. Hoort bij src/data/kaart-*.json. */
const KAART: Record<Land, [number, number, number]> = { nl: [5.2912, 52.15, 3.55], be: [4.4755, 50.5027, 3.9101], de: [10.4695, 51.0909, 1.3349] };
export const opKaart = (land: Land, lat: number, lon: number) => {
  const [l0, b0, s] = KAART[land];
  return { x: +((lon - l0) * Math.cos((b0 * Math.PI) / 180) * s).toFixed(3), y: +((lat - b0) * s).toFixed(3) };
};
export const afstandKm = (a: { lat: number; lon: number }, b: { lat: number; lon: number }) =>
  Math.hypot(a.lat - b.lat, (a.lon - b.lon) * Math.cos(((a.lat + b.lat) * Math.PI) / 360)) * 111.2;

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();

const lijst: Plaats[] = LANDEN.flatMap((land) => (data as unknown as Record<Land, [string, string, number, number][]>)[land].map(([naam, provincie, lat, lon]) => ({ naam, provincie, land, lat, lon })));
const opNaam = new Map<string, Plaats[]>();
for (const p of lijst) { const n = norm(p.naam); const l = opNaam.get(n); if (l) l.push(p); else opNaam.set(n, [p]); }

/** Namen van dezelfde stad in andere talen. De eerste is de naam in de lijst. */
const ANDERS = [
  "'s-hertogenbosch|den bosch|bois-le-duc", "'s-gravenhage|den haag|la haye", 'bruxelles|brussel|brussels', 'antwerpen|anvers', 'gent|gand', 'brugge|bruges', 'liege|luik|luttich', 'namur|namen',
  'mons|bergen', 'tournai|doornik', 'kortrijk|courtrai', 'leuven|louvain|lowen', 'mechelen|malines', 'oostende|ostende|ostend', 'ieper|ypres', 'roeselare|roulers', 'arlon|aarlen|arel', 'bastogne|bastenaken',
  'nivelles|nijvel', 'wavre|waver', 'huy|hoei', 'ixelles|elsene', 'uccle|ukkel', 'schaerbeek|schaarbeek', 'koln|keulen|cologne', 'munchen|munich', 'aachen|aken|aix-la-chapelle',
  'frankfurt am main|frankfurt|francfort', 'nurnberg|neurenberg|nuremberg', 'trier|treves', 'mainz|mayence', 'hannover|hanovre', 'hamburg|hambourg', 'berlin|berlijn', 'dresden|dresde',
].map((g) => g.split('|'));
const alias = new Map(ANDERS.flatMap(([echt, ...rest]) => rest.map((r) => [r, echt] as const)));

const zoek = (naam: string) => { const n = norm(naam); return [...(opNaam.get(n) ?? []), ...(alias.has(n) ? opNaam.get(alias.get(n)!) ?? [] : [])]; };

export function zoekPlaats(naam: string, provincie: string): Plaats | undefined {
  return zoek(naam).find((p) => p.provincie === provincie);
}
export const plaatsnaam = (n: string) => (n === "'s-Gravenhage" ? 'Den Haag' : n === "'s-Hertogenbosch" ? 'Den Bosch' : n);

/** Label in keuzelijsten; de regio staat erbij als een naam vaker voorkomt. */
const metRegio = (naam: string, provincie: string, taal: Taal) => `${plaatsnaam(naam)} (${regioNaam(regioVan(provincie)!, taal)})`;
export function plaatsLabel(naam: string, provincie: string, taal: Taal) {
  const land = regioVan(provincie)!.land;
  const vaker = (opNaam.get(norm(naam)) ?? []).filter((p) => p.land === land).length > 1;
  return vaker ? metRegio(naam, provincie, taal) : plaatsnaam(naam);
}
export const plaatsOpties = (land: Land, taal: Taal) => [...new Set(lijst.filter((p) => p.land === land).map((p) => plaatsLabel(p.naam, p.provincie, taal)))];
export const volLabel = (p: Plaats, taal: Taal) => metRegio(p.naam, p.provincie, taal);

/** Leest wat iemand intypt of kiest. Een lijst betekent: de regio is nodig. `alleen` zoekt niet over de grens. */
export function leesPlaats(tekst: string, land: Land, alleen = false): Plaats | Plaats[] | undefined {
  const mag = (p: Plaats) => !alleen || p.land === land;
  const m = tekst.match(/^(.*) \((.+)\)$/);
  if (m) {
    const n = norm(m[2]);
    const regios = REGIOS.filter((r) => [r.nl[0], r.de[0], r.fr[0]].some((x) => norm(x) === n)).map((r) => r.slug);
    const plek = zoek(m[1]).filter((p) => mag(p) && regios.includes(p.provincie)).sort((a, b) => Number(b.land === land) - Number(a.land === land))[0];
    if (plek) return plek;
  }
  const alle = zoek(tekst).filter(mag);
  const hier = alle.filter((p) => p.land === land);
  const uit = hier.length ? hier : alle;
  return uit.length > 1 ? uit : uit[0];
}
