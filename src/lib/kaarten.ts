import be from '@/data/kaart-be.json';
import de from '@/data/kaart-de.json';
import nl from '@/data/kaart-nl.json';
import type { ProvincieVorm } from './kaart3d';
import type { Land } from './talen';

export const KAARTEN: Record<Land, ProvincieVorm[]> = { nl, be, de };
