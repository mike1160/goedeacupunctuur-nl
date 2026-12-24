import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { BASIS } from '@/data/praktijken';
import { aanDeBeurt } from './beurt';
import { heeftDb, sql } from './db';
import { afstandKm, opKaart, plaatsnaam, zoekPlaats } from './plaatsen';
import { regioVan, type Rubriek } from './site';
import type { Land, Taal } from './talen';

export type Praktijk = {
  slug: string; naam: string; plaats: string; provincie: string;
  straat?: string; postcode?: string; website?: string; telefoon?: string; omschrijving?: string; teken?: string;
  rubrieken: Rubriek[]; behandelingen: string[]; prime: boolean;
  /** Gratis prime via de beurtrol, zie beurt.ts. */
  beurt?: boolean;
  land: Land; lat: number; lon: number; x: number; y: number;
  /** Omschrijving per taal, alleen bij praktijken uit de startlijst. */
  vertaald?: Partial<Record<Taal, string>>;
  /** Zaken met meer adressen vormen op de homepage samen een blok. */
  merk?: string;
  /** basis = door de redactie opgezocht, eigen = door de praktijk zelf aangemeld */
  bron: 'basis' | 'eigen';
};

type Rij = Omit<Praktijk, 'x' | 'y' | 'lat' | 'lon' | 'land' | 'bron' | 'beurt'> & { gemaakt: string };

const uitDb = unstable_cache(
  async () => {
    const [rijen, weg, betaald] = await Promise.all([
      sql<Rij>(`select slug, naam, case when rubrieken <> '{}' then rubrieken when soort = 'beide' then array['acupunctuur','massage'] else array[soort] end as rubrieken, plaats, provincie, straat, postcode, website, telefoon, omschrijving, behandelingen, prime or slug in (select slug from primes where tot > now()) as prime, gemaakt::text as gemaakt
                from praktijken where status = 'actief' and verloopt > now() order by gemaakt desc`),
      sql<{ slug: string }>('select slug from verborgen'),
      sql<{ slug: string }>('select slug from primes where tot > now()'),
    ]);
    return { rijen, weg: weg.map((w) => w.slug), betaald: betaald.map((b) => b.slug) };
  },
  ['praktijken-v5'],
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

/** Vaste en betaalde prime eerst, dan de gratis prime van dit half jaar, daarna op naam. Dezelfde volgorde overal, zoals uitgelegd op /over. */
export const allePraktijken = cache(async (): Promise<Praktijk[]> => {
  let rijen: Rij[] = [];
  let weg: string[] = [];
  let betaald: string[] = [];
  if (heeftDb()) {
    try {
      ({ rijen, weg, betaald } = await uitDb());
    } catch (e) {
      console.error('Database niet bereikbaar, alleen startvermeldingen getoond', e);
    }
  }
  const beurt = aanDeBeurt([
    ...BASIS.map((b) => ({ slug: b.slug, provincie: b.provincie, prime: !!b.prime || betaald.includes(b.slug), betaald: !b.prime && betaald.includes(b.slug), weg: weg.includes(b.slug) })),
    ...rijen.toReversed().map((r) => ({ slug: r.slug, provincie: r.provincie, prime: r.prime, betaald: r.prime, weg: false, gemaakt: new Date(r.gemaakt) })),
  ]);
  const basis = BASIS.filter((b) => !weg.includes(b.slug)).map((b) =>
    metPlek({ rubrieken: ['acupunctuur'] as Rubriek[], behandelingen: b.rubrieken ? [] : ['Acupunctuur'], ...b, prime: !!b.prime || betaald.includes(b.slug), bron: 'basis' as const }));
  const eigen = rijen.map((r) => metPlek({ ...r, bron: 'eigen' as const }));
  /* vaste prime, betaalde prime, gratis prime, gewoon */
  const vast = new Set(BASIS.filter((b) => b.prime).map((b) => b.slug));
  const rang = (p: Praktijk) => (vast.has(p.slug) ? 0 : p.beurt ? 2 : p.prime ? 1 : 3);
  return [...basis, ...eigen].map((p): Praktijk => (beurt.has(p.slug) ? { ...p, prime: true, beurt: true } : p)).sort((a, b) => rang(a) - rang(b) || (rang(a) === 0 ? eerst(a.slug) - eerst(b.slug) : 0) || a.naam.localeCompare(b.naam, 'nl'));
});

export const omschrijving = (p: Praktijk, taal: Taal) => p.vertaald?.[taal] ?? p.omschrijving ?? '';
export const dichtstbij = (lijst: Praktijk[], plek: { lat: number; lon: number }) => lijst.map((p) => ({ p, km: afstandKm(p, plek) })).sort((a, b) => a.km - b.km);
/** Alleen wat de kaart in de browser nodig heeft. */
export const alsPunten = (lijst: Praktijk[]) => lijst.map(({ slug, naam, plaats, provincie, land, x, y, prime, beurt }) => ({ slug, naam, plaats, provincie, land, x, y, prime, beurt }));

export const inRubriek = (lijst: Praktijk[], r: Rubriek) => lijst.filter((p) => p.rubrieken.includes(r));
