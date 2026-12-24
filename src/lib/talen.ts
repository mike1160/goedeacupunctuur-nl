/** Talen, landen en adressen. Ook gebruikt door next.config.ts en in de browser. */
export const TALEN = ['nl', 'vl', 'de', 'fr'] as const;
export type Taal = (typeof TALEN)[number];
export const isTaal = (s: string): s is Taal => (TALEN as readonly string[]).includes(s);
export const TAALNAAM: Record<Taal, string> = { nl: 'Nederlands', vl: 'Vlaams', de: 'Deutsch', fr: 'Français' };
export const TAALKORT: Record<Taal, string> = { nl: 'NL', vl: 'VL', de: 'DE', fr: 'FR' };
export const HTMLTAAL: Record<Taal, string> = { nl: 'nl-NL', vl: 'nl-BE', de: 'de-DE', fr: 'fr-BE' };

export const LANDEN = ['nl', 'be', 'de'] as const;
export type Land = (typeof LANDEN)[number];
export const isLand = (s: unknown): s is Land => LANDEN.includes(s as Land);
/** Het land dat je per taal als eerste ziet. */
export const THUIS: Record<Taal, Land> = { nl: 'nl', vl: 'be', de: 'de', fr: 'be' };

/** De taal die bij een land hoort. In België blijft Frans staan voor wie al in het Frans leest. */
export const landTaal = (l: Land, nu: Taal): Taal => (THUIS[nu] === l ? nu : l === 'be' ? 'vl' : l);

/** Eerste deel van het adres, per taal. Nederlands is de vaste naam van de map. */
export const SEGMENT: Record<string, Partial<Record<Taal, string>>> = {
  acupuncturisten: { de: 'akupunkteure', fr: 'acupuncteurs' },
  massagepraktijken: { de: 'massagepraxen', fr: 'massages' },
  schoonheidssalons: { de: 'kosmetikstudios', fr: 'instituts-de-beaute' },
  kappers: { de: 'friseure', fr: 'coiffeurs' },
  barbiers: { de: 'barbershops' },
  prijzen: { de: 'preise', fr: 'tarifs' },
  praktijk: { de: 'praxis', fr: 'cabinet' },
  kennis: { de: 'wissen', fr: 'infos' },
  'veelgestelde-vragen': { de: 'haeufige-fragen', fr: 'questions' },
  aanmelden: { de: 'eintragen', fr: 'inscription' },
  afmelden: { de: 'abmelden', fr: 'retrait' },
  over: { de: 'ueber', fr: 'a-propos' },
  contact: { de: 'kontakt' },
  disclaimer: { de: 'haftungsausschluss', fr: 'avertissement' },
  privacy: { de: 'datenschutz', fr: 'confidentialite' },
};

/** Maakt van een vast pad ('/kennis/x') het adres in een taal ('/de/wissen/x'). */
export function pad(taal: Taal, p: string) {
  const [, eerste = '', rest = ''] = p.match(/^\/([^/?#]*)(.*)$/) ?? [];
  const deel = SEGMENT[eerste]?.[taal] ?? eerste;
  return ((taal === 'nl' ? '' : `/${taal}`) + (deel ? `/${deel}` : '') + rest) || '/';
}
export const vul = (s: string, w: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(w[k] ?? ''));
/** Tekst zonder de [links](/pad), voor zoekmachines en platte tekst. */
export const kaal = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
export const slugify = (s: string) =>
  s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
