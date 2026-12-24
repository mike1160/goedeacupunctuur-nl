import { ARTIKELEN, artikel, verzekeraar } from '@/data/kennis';
import { landSlug, regioSlug, RUBRIEKPAD, type Regio, type Rubriek } from './site';
import { pad, type Land, type Taal } from './talen';

export const artikelPad = (id: string) => (t: Taal) => pad(t, `/kennis/${artikel(id, t).slug}`);
/** Pagina's per zorgverzekeraar bestaan alleen in het Nederlands. */
export const verzekeraarPad = (slug: string) => () => pad('nl', `/kennis/${slug}`);
export const rubriekPad = (r: Rubriek) => `/${RUBRIEKPAD[r]}`;
export const regioPad = (x: Regio, r: Rubriek = 'acupunctuur') => (t: Taal) => pad(t, `${rubriekPad(r)}/${regioSlug(x, t)}`);
export const landPad = (l: Land, r: Rubriek = 'acupunctuur') => (t: Taal) => pad(t, `${rubriekPad(r)}/${landSlug(l, t)}`);
export const stadPad = (slug: string, r: Rubriek) => (t: Taal) => pad(t, `${rubriekPad(r)}/${slug}`);
/** Voor links in lopende tekst: /kennis/<id> krijgt de vertaalde slug. */
export const linkIn = (t: Taal) => (vast: string) => {
  const id = vast.match(/^\/kennis\/([a-z-]+)$/)?.[1];
  const v = id && verzekeraar(id);
  if (v) return verzekeraarPad(v.slug)();
  return id && ARTIKELEN.nl.some((a) => a.id === id) ? artikelPad(id)(t) : pad(t, vast);
};
