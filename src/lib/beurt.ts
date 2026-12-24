/** Gratis prime: per regio krijgt een zaak een half jaar lang een prime plek. Op 1 januari en 1 juli schuift de rij door. */
export const PLEKKEN = 1;
/** Hier is een vaste prime genoeg: Shu Xin en Ren Ji Tang. */
const ZONDER_BEURT = ['noord-holland', 'noord-brabant'];

/** Volgnummer van het half jaar. 0 loopt van de start tot 1 juli 2027. */
export function periode(nu = new Date()) {
  const [jaar, maand] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit' }).format(nu).split('-').map(Number);
  return Math.max(0, (jaar - 2027) * 2 + (maand >= 7 ? 1 : 0));
}
/** Eerste dag van een half jaar. */
export const begin = (p: number) => new Date(Date.UTC(2027 + Math.floor(p / 2), p % 2 ? 6 : 0, 1));

type Kandidaat = {
  slug: string; provincie: string;
  /** Een vaste of betaalde prime doet niet mee in de rij. */
  prime: boolean;
  /** Wie betaalt houdt zijn plaats in de rij, maar heeft de gratis plek niet nodig. Een betaalde prime pakt dus nooit de gratis plek van een ander af. */
  betaald: boolean;
  /** Verborgen zaken houden hun plaats in de rij, zodat de rest niet verspringt, maar krijgen geen beurt. */
  weg: boolean;
  gemaakt?: Date;
};

/** Slugs die nu aan de beurt zijn. De lijst moet op volgorde van binnenkomst staan. */
export function aanDeBeurt(lijst: Kandidaat[], p = periode()) {
  const uit = new Set<string>();
  for (const [regio, hier] of Map.groupBy(lijst, (k) => k.provincie)) {
    if (ZONDER_BEURT.includes(regio)) continue;
    const rij = hier.filter((k) => !k.prime || k.betaald);
    /* wie tijdens dit half jaar binnenkomt sluit achteraan, en krijgt alleen meteen een beurt als er een plek leeg is */
    const nieuw = rij.filter((k) => k.gemaakt && k.gemaakt >= begin(p));
    /* op de pagina staat dat de gratis plek verdwijnt; wie als enige in de rij staat krijgt hem dus niet nog eens */
    const vast = rij.length - nieuw.length <= PLEKKEN && p > 0 ? [] : rij.filter((k) => !nieuw.includes(k));
    const start = vast.length ? (p * PLEKKEN) % vast.length : 0;
    [...vast.slice(start), ...vast.slice(0, start), ...nieuw].filter((k) => !k.weg).slice(0, PLEKKEN).filter((k) => !k.betaald).forEach((k) => uit.add(k.slug));
  }
  return uit;
}
