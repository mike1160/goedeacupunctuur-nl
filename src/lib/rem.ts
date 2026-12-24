import 'server-only';
import { sql } from './db';
import { meld } from './meldingen';

/**
 * Rem op misbruik en gebruik. Alles draait op gratis pakketten; bij te veel verkeer stopt eerst een formulier,
 * niet de hele site. Elke waarschuwing gaat hooguit een keer per dag naar info@allesis.nl.
 */
const PER_DAG = { aanmelding: 40, bericht: 40, afmelding: 30, betaling: 100 };
const TELLER: Record<keyof typeof PER_DAG, string> = {
  aanmelding: 'select count(*)::int n from praktijken where gemaakt > now() - interval \'1 day\'',
  bericht: 'select count(*)::int n from berichten where gemaakt > now() - interval \'1 day\'',
  afmelding: "select count(*)::int n from meldingen where soort = 'afmelding' and gemaakt > now() - interval '1 day'",
  betaling: 'select count(*)::int n from betalingen where betaald is null and gemaakt > now() - interval \'1 day\'',
};
const NAAM: Record<keyof typeof PER_DAG, string> = { aanmelding: 'nieuwe aanmeldingen', bericht: 'berichten', afmelding: 'afmeldingen', betaling: 'gestarte betalingen' };
const MB = 1024 * 1024;
/* het gratis pakket van Neon stopt bij 1 GB */
const OPSLAG = { waarschuw: 600 * MB, stop: 850 * MB };
const vandaag = () => new Date().toISOString().slice(0, 10);

const waarschuw = (sleutel: string, kop: string, tekst: string) => meld('gebruik', { kop, tekst }, `gebruik:${sleutel}:${vandaag()}`);

export async function opslagOk() {
  const [{ bytes }] = await sql<{ bytes: string }>('select pg_database_size(current_database()) bytes');
  const vol = Number(bytes);
  if (vol > OPSLAG.waarschuw) {
    const stop = vol > OPSLAG.stop;
    await waarschuw(stop ? 'opslag-stop' : 'opslag', stop ? 'Database bijna vol, formulieren gestopt' : 'Database raakt vol',
      `De database gebruikt ${Math.round(vol / MB)} MB van de gratis 1024 MB.${stop ? ' Aanmelden, berichten en afmelden staan stil tot er ruimte is.' : ` Bij ${OPSLAG.stop / MB} MB stoppen de formulieren vanzelf.`}`);
  }
  return vol <= OPSLAG.stop;
}

/** Mag er nog een bij? Halverwege de daglimiet volgt een waarschuwing, bij de limiet stopt het formulier tot er weer ruimte is. */
export async function magNog(soort: keyof typeof PER_DAG) {
  const [{ n }] = await sql<{ n: number }>(TELLER[soort]);
  const max = PER_DAG[soort];
  const stop = n >= max;
  if (n >= max / 2) {
    await waarschuw(`${soort}${stop ? '-stop' : ''}`, `${stop ? 'Gestopt' : 'Veel gebruik'}: ${NAAM[soort]}`,
      `In de laatste 24 uur kwamen er ${n} ${NAAM[soort]} binnen. ${stop ? 'De limiet is bereikt. Dit formulier staat stil tot het aantal in 24 uur weer lager is. De site zelf blijft gewoon werken.' : `Bij ${max} stopt dit formulier vanzelf. Kijk of het echte zaken zijn.`}`);
  }
  return !stop && (await opslagOk());
}
