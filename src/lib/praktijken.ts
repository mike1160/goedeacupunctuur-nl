import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { BASIS } from '@/data/praktijken';
import { heeftDb, sql } from './db';
import { afstandKm, opKaart, plaatsnaam, zoekPlaats } from './plaatsen';
import { regioVan, type Rubriek } from './site';
import type { Land, Taal } from './talen';

export type Praktijk = {
  slug: string; naam: string; plaats: string; provincie: string;
  straat?: string; postcode?: string; website?: string; telefoon?: string; omschrijving?: string; teken?: string;
  rubrieken: Rubriek[]; behandelingen: string[]; prime: boolean;
  land: Land; lat: number; lon: number; x: number; y: number;
  /** Omschrijving per taal, alleen bij praktijken uit de startlijst. */
  vertaald?: Partial<Record<Taal, string>>;
  /** Zaken met meer adressen vormen op de homepage samen een blok. */
  merk?: string;
  /** basis = door de redactie opgezocht, eigen = door de praktijk zelf aangemeld */
  bron: 'basis' | 'eigen';
};

type Rij = Omit<Praktijk, 'x' | 'y' | 'lat' | 'lon' | 'land' | 'bron'>;

const uitDb = unstable_cache(
  async () => {
    const [rijen, weg] = await Promise.all([
      sql<Rij>(`select slug, naam, case when rubrieken <> '{}' then rubrieken when soort = 'beide' then array['acupunctuur','massage'] else array[soort] end as rubrieken, plaats, provincie, straat, postcode, website, telefoon, omschrijving, behandelingen, prime
                from praktijken where status = 'actief' and verloopt > now() order by gemaakt desc`),
      sql<{ slug: string }>('select slug from verborgen'),
    ]);
    return { rijen, weg: weg.map((w) => w.slug) };
  },
  ['praktijken-v3'],
  { tags: ['praktijken'], revalidate: 86400 },
);

const metPlek = <T extends { plaats: string; provincie: string }>(p: T) => {
  const land = regioVan(p.provincie)?.land ?? 'nl';
  const plek = zoekPlaats(p.plaats, p.provincie);
  if (!plek) console.error('Plaats niet gevonden', p.plaats, p.provincie);
  const lat = plek?.lat ?? 0;
  const lon = plek?.lon ?? 0;
  return { ...p, plaats: plaatsnaam(p.plaats), land, lat, lon, ...(plek ? opKaart(land, lat, lon) : { x: 0, y: 0 }) };
};

/** Prime praktijken uit de startlijst houden de volgorde van die lijst. */
const eerst = (slug: string) => { const i = BASIS.findIndex((b) => b.slug === slug); return i < 0 ? 999 : i; };

/** Prime eerst, daarna op naam. Dezelfde volgorde overal, zoals uitgelegd op /over. */
export const allePraktijken = cache(async (): Promise<Praktijk[]> => {
  let rijen: Rij[] = [];
  let weg: string[] = [];
  if (heeftDb()) {
    try {
      ({ rijen, weg } = await uitDb());
    } catch (e) {
      console.error('Database niet bereikbaar, alleen startvermeldingen getoond', e);
    }
  }
  const basis = BASIS.filter((b) => !weg.includes(b.slug)).map((b) =>
    metPlek({ rubrieken: ['acupunctuur'] as Rubriek[], behandelingen: b.rubrieken ? [] : ['Acupunctuur'], prime: false, ...b, bron: 'basis' as const }));
  const eigen = rijen.map((r) => metPlek({ ...r, bron: 'eigen' as const }));
  return [...basis, ...eigen].sort((a, b) => Number(b.prime) - Number(a.prime) || (a.prime ? eerst(a.slug) - eerst(b.slug) : 0) || a.naam.localeCompare(b.naam, 'nl'));
});

export const omschrijving = (p: Praktijk, taal: Taal) => p.vertaald?.[taal] ?? p.omschrijving ?? '';
export const dichtstbij = (lijst: Praktijk[], plek: { lat: number; lon: number }) => lijst.map((p) => ({ p, km: afstandKm(p, plek) })).sort((a, b) => a.km - b.km);
/** Alleen wat de kaart in de browser nodig heeft. */
export const alsPunten = (lijst: Praktijk[]) => lijst.map(({ slug, naam, plaats, provincie, land, x, y, prime }) => ({ slug, naam, plaats, provincie, land, x, y, prime }));

export const inRubriek = (lijst: Praktijk[], r: Rubriek) => lijst.filter((p) => p.rubrieken.includes(r));
