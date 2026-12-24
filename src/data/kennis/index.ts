import type { Taal } from '@/lib/talen';
import de from './de';
import fr from './fr';
import nl, { type Artikel } from './nl';
import vl from './vl';

export { VERZEKERAARS, verzekeraar } from './verzekeraars';
export type { Artikel };
export const BIJGEWERKT = '2026-12-24';
export const ARTIKELEN: Record<Taal, Artikel[]> = { nl, vl, de, fr };
/** Artikel met een vast id in een taal. */
export const artikel = (id: string, taal: Taal) => ARTIKELEN[taal].find((a) => a.id === id)!;
export const VERGOEDING = { nl: 'vergoeding-nederland', be: 'vergoeding-belgie', de: 'vergoeding-duitsland' } as const;
