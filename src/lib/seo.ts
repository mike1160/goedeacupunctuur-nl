import type { Metadata } from 'next';
import { HTMLTAAL, pad, TALEN, type Taal } from './talen';

/** Een pagina is een vast pad, of een functie als het adres per taal een andere slug heeft. */
export type Pagina = string | ((t: Taal) => string);
export const adresIn = (p: Pagina, t: Taal) => (typeof p === 'string' ? pad(t, p) : p(t));
export const HREFLANG: Record<Taal, string> = { nl: 'nl-NL', vl: 'nl-BE', de: 'de', fr: 'fr' };
export const alternatieven = (p: Pagina, basis = '', talen: Taal[] = TALEN as unknown as Taal[]) => ({
  ...Object.fromEntries(talen.map((t) => [HREFLANG[t], basis + adresIn(p, t)])), 'x-default': basis + adresIn(p, talen[0]),
});
/** Kort een beschrijving in op een heel woord. */
export const kort = (s: string, max = 158) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/[\s,.;:]+\S*$/, '')}…`);
export function meta(taal: Taal, p: Pagina, title: string, description: string, extra: Metadata = {}): Metadata {
  return {
    title, description, alternates: { canonical: adresIn(p, taal), languages: alternatieven(p) }, ...extra,
    openGraph: { type: 'website', siteName: 'Goede Acupunctuur', locale: HTMLTAAL[taal].replace('-', '_'), url: adresIn(p, taal), title, description, ...extra.openGraph, images: `/${taal}/opengraph-image` },
  };
}
