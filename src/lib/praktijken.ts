import 'server-only';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { BASIS } from '@/data/praktijken';
import { heeftDb, sql } from './db';
import { plaatsnaam, zoekPlaats } from './plaatsen';
import type { Soort } from './site';

export type Praktijk = {
  slug: string; naam: string; plaats: string; provincie: string;
  straat?: string; postcode?: string; website?: string; telefoon?: string; omschrijving?: string; teken?: string;
  soort: Soort; behandelingen: string[]; prime: boolean;
  x: number; y: number;
  /** basis = door de redactie opgezocht, eigen = door de praktijk zelf aangemeld */
  bron: 'basis' | 'eigen';
};

type Rij = Omit<Praktijk, 'x' | 'y' | 'bron'>;

const uitDb = unstable_cache(
  async () => {
    const [rijen, weg] = await Promise.all([
      sql<Rij>(`select slug, naam, soort, plaats, provincie, straat, postcode, website, telefoon, omschrijving, behandelingen, prime
                from praktijken where status = 'actief' order by gemaakt desc`),
      sql<{ slug: string }>('select slug from verborgen'),
    ]);
    return { rijen, weg: weg.map((w) => w.slug) };
  },
  ['praktijken-v1'],
  { tags: ['praktijken'], revalidate: 300 },
);

const metPlek = <T extends { plaats: string; provincie: string }>(p: T) => {
  const plek = zoekPlaats(p.plaats, p.provincie);
  return { ...p, plaats: plaatsnaam(p.plaats), x: plek?.x ?? 0, y: plek?.y ?? 0 };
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
    metPlek({ soort: 'acupunctuur' as Soort, behandelingen: ['Acupunctuur'], prime: false, ...b, bron: 'basis' as const }));
  const eigen = rijen.map((r) => metPlek({ ...r, bron: 'eigen' as const }));
  return [...basis, ...eigen].sort((a, b) => Number(b.prime) - Number(a.prime) || (a.prime ? eerst(a.slug) - eerst(b.slug) : 0) || a.naam.localeCompare(b.naam, 'nl'));
});
