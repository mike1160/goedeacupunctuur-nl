import type { Taal } from '@/lib/talen';
import de from './de';
import fr from './fr';
import nl, { type Teksten } from './nl';
import vl from './vl';
export type { Teksten };
export const TEKST: Record<Taal, Teksten> = { nl, vl, de, fr };
