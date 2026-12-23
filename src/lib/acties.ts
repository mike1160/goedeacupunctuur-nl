'use server';
import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { sql, heeftDb } from './db';
import { allePraktijken } from './praktijken';
import { leesPlaats } from './plaatsen';
import { BEHANDELINGEN, SOORTEN } from './site';
import { hash, ipHash, isBeheerder, nieuwToken, startSessie, stopSessie, wachtwoordOk } from './veilig';

export type Staat = {
  fouten?: Record<string, string>; melding?: string; waarden?: Record<string, string | string[]>;
  klaar?: { slug: string; naam: string; token?: string; plaats: string };
};

const NIET_OK = /\b(erotisch\w*|eroti[ck]\w*|happy ?end\w*|escorts?|sex\w*|seks\w*|tantra ?massage|nuru|body ?to ?body|casino\w*|goksite\w*|viagra|porno?\w*)\b/i;
const CLAIM = /\b(genees(t|en)? (kanker|alles|elke)|gegarandeerd|100 ?% (genezing|resultaat))\b/i;

function lees(f: FormData) {
  const t = (k: string, max: number) => String(f.get(k) ?? '').replace(/[\u0000-\u001f<>]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max);
  return {
    naam: t('naam', 90), soort: t('soort', 20), plaats: t('plaats', 60), straat: t('straat', 90), postcode: t('postcode', 10).toUpperCase(),
    website: t('website', 200), telefoon: t('telefoon', 24), omschrijving: t('omschrijving', 600),
    behandelingen: f.getAll('behandelingen').map(String).filter((b) => (BEHANDELINGEN as readonly string[]).includes(b)),
    contactnaam: t('contactnaam', 80), email: t('email', 160).toLowerCase(),
  };
}
const mailOk = (m: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);

function controleer(v: ReturnType<typeof lees>) {
  const fouten: Record<string, string> = {};
  if (v.naam.length < 2) fouten.naam = 'Vul de naam van je praktijk in.';
  if (!(v.soort in SOORTEN)) fouten.soort = 'Kies wat je aanbiedt.';
  const gevonden = leesPlaats(v.plaats);
  const plek = gevonden === 'dubbel' ? undefined : gevonden;
  if (gevonden === 'dubbel') fouten.plaats = 'Deze plaats komt vaker voor. Kies die met de juiste provincie uit de lijst.';
  else if (!plek) fouten.plaats = 'Deze plaats kennen we niet. Kies een plaats uit de lijst.';
  if (v.postcode && !/^[1-9]\d{3} ?[A-Z]{2}$/.test(v.postcode)) fouten.postcode = 'Schrijf je postcode als 1234 AB.';
  if (v.website) {
    try {
      const u = new URL(/^https?:\/\//i.test(v.website) ? v.website : `https://${v.website}`);
      if (!u.hostname.includes('.') || u.username) throw 0;
      v.website = u.href.replace(/\/$/, '');
    } catch {
      fouten.website = 'Dit webadres klopt niet. Voorbeeld: www.jouwpraktijk.nl';
    }
  }
  if (v.telefoon && !/^[+\d][\d ()-]{8,}$/.test(v.telefoon)) fouten.telefoon = 'Dit telefoonnummer klopt niet.';
  if (!v.website && !v.telefoon) fouten.website ??= 'Vul een website of telefoonnummer in, zodat mensen je kunnen bereiken.';
  if (v.contactnaam.length < 2) fouten.contactnaam = 'Vul je naam in.';
  if (!mailOk(v.email)) fouten.email = 'Dit e-mailadres klopt niet.';
  const tekst = `${v.naam} ${v.omschrijving} ${v.website}`;
  if (NIET_OK.test(tekst)) fouten.omschrijving = 'Erotische diensten en gokken plaatsen we niet op deze gids.';
  else if (CLAIM.test(tekst)) fouten.omschrijving = 'Beloof geen genezing of gegarandeerd resultaat. Beschrijf wat je doet.';
  return { fouten, plek };
}

const DB_WEG = 'Aanmelden lukt op dit moment niet. Probeer het later nog eens.';

export async function meldAan(_: Staat, f: FormData): Promise<Staat> {
  const v = lees(f);
  const waarden = { ...v };
  if (f.get('bedrijf_fax')) return { klaar: { slug: '', naam: v.naam, plaats: v.plaats } };
  const { fouten, plek } = controleer(v);
  if (f.get('akkoord') !== 'ja') fouten.akkoord = 'Geef akkoord om je praktijk te kunnen plaatsen.';
  if (Object.keys(fouten).length || !plek) return { fouten, waarden };
  if (!heeftDb()) return { melding: DB_WEG, waarden };
  const token = nieuwToken();
  let slug = `${v.naam} ${plek.naam}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
  try {
    const ip = await ipHash();
    const [{ n }] = await sql<{ n: number }>("select count(*)::int n from praktijken where ip_hash = $1 and gemaakt > now() - interval '1 day'", [ip]);
    if (n >= 5) return { melding: 'Je hebt vandaag al meerdere praktijken aangemeld. Probeer het morgen opnieuw.', waarden };
    const host = (u?: string | null) => (u ? new URL(u).hostname.replace(/^www\./, '') : '');
    const alle = await allePraktijken();
    const dubbel = alle.find((p) => p.provincie === plek.provincie &&
      (p.naam.toLowerCase() === v.naam.toLowerCase() || (v.website && host(p.website) === host(v.website))));
    if (dubbel) return { melding: `${dubbel.naam} in ${dubbel.plaats} staat al in de gids. Wil je iets aanpassen? Stuur ons een bericht via de contactpagina.`, waarden };
    const [{ bezet }] = await sql<{ bezet: boolean }>('select exists(select 1 from praktijken where slug = $1) bezet', [slug]);
    if (bezet || alle.some((p) => p.slug === slug)) slug += `-${token.slice(0, 4).toLowerCase().replace(/[^a-z0-9]/g, 'x')}`;
    await sql(
      `insert into praktijken (slug, naam, soort, plaats, provincie, straat, postcode, website, telefoon, omschrijving, behandelingen, contactnaam, email, token_hash, ip_hash)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)`,
      [slug, v.naam, v.soort, plek.naam, plek.provincie, v.straat || null, v.postcode || null, v.website || null, v.telefoon || null,
        v.omschrijving, v.behandelingen, v.contactnaam, v.email, hash(token), ip]);
  } catch (e) {
    console.error('Aanmelden mislukt', e);
    return { melding: DB_WEG, waarden };
  }
  updateTag('praktijken');
  return { klaar: { slug, naam: v.naam, token, plaats: plek.naam } };
}

export async function wijzig(token: string, _: Staat, f: FormData): Promise<Staat> {
  const v = lees(f);
  const waarden = { ...v };
  const { fouten, plek } = controleer(v);
  if (Object.keys(fouten).length || !plek) return { fouten, waarden };
  try {
    const r = await sql(
      `update praktijken set naam=$2, soort=$3, plaats=$4, provincie=$5, straat=$6, postcode=$7, website=$8, telefoon=$9, omschrijving=$10,
       behandelingen=$11, contactnaam=$12, email=$13, gewijzigd=now() where token_hash=$1 returning id`,
      [hash(token), v.naam, v.soort, plek.naam, plek.provincie, v.straat || null, v.postcode || null, v.website || null, v.telefoon || null,
        v.omschrijving, v.behandelingen, v.contactnaam, v.email]);
    if (!r.length) return { melding: 'Deze vermelding bestaat niet meer.', waarden };
  } catch (e) {
    console.error('Wijzigen mislukt', e);
    return { melding: 'Opslaan lukt op dit moment niet. Probeer het later nog eens.', waarden };
  }
  updateTag('praktijken');
  return { melding: 'Je wijzigingen staan online.', waarden };
}

export async function verwijder(token: string) {
  await sql('delete from praktijken where token_hash = $1', [hash(token)]);
  updateTag('praktijken');
  redirect('/aanmelden?verwijderd=1');
}

export async function stuurBericht(_: Staat, f: FormData): Promise<Staat> {
  const t = (k: string, m: number) => String(f.get(k) ?? '').trim().slice(0, m);
  const v = { soort: t('soort', 40), naam: t('naam', 80), email: t('email', 160), praktijk: t('praktijk', 120), bericht: t('bericht', 3000) };
  if (f.get('bedrijf_fax')) return { melding: 'ok' };
  const fouten: Record<string, string> = {};
  if (v.naam.length < 2) fouten.naam = 'Vul je naam in.';
  if (!mailOk(v.email)) fouten.email = 'Dit e-mailadres klopt niet.';
  if (v.bericht.length < 5) fouten.bericht = 'Schrijf kort waar het over gaat.';
  if (Object.keys(fouten).length) return { fouten, waarden: v };
  try {
    const ip = await ipHash();
    const [{ n }] = await sql<{ n: number }>("select count(*)::int n from berichten where ip_hash = $1 and gemaakt > now() - interval '1 day'", [ip]);
    if (n >= 8) return { fouten: { bericht: 'Je hebt vandaag al veel berichten gestuurd. Probeer het morgen opnieuw.' }, waarden: v };
    await sql('insert into berichten (soort, naam, email, praktijk, bericht, ip_hash) values ($1,$2,$3,$4,$5,$6)', [v.soort, v.naam, v.email, v.praktijk || null, v.bericht, ip]);
  } catch (e) {
    console.error('Bericht mislukt', e);
    return { fouten: { bericht: 'Versturen lukt op dit moment niet. Probeer het later nog eens.' }, waarden: v };
  }
  return { melding: 'ok' };
}

/* ---- beheer ---- */
export async function login(_: Staat, f: FormData): Promise<Staat> {
  const ip = await ipHash();
  const [{ n }] = await sql<{ n: number }>("select count(*)::int n from pogingen where ip_hash = $1 and gemaakt > now() - interval '15 minutes'", [ip]);
  if (n >= 6) return { melding: 'Te veel pogingen. Wacht een kwartier.' };
  if (!wachtwoordOk(String(f.get('wachtwoord') ?? ''))) {
    await sql('insert into pogingen (ip_hash) values ($1)', [ip]);
    return { melding: 'Dit wachtwoord klopt niet.' };
  }
  await startSessie();
  redirect('/beheer');
}
export async function loguit() {
  await stopSessie();
  redirect('/beheer');
}
export async function beheerActie(f: FormData) {
  if (!(await isBeheerder())) redirect('/beheer');
  const slug = String(f.get('slug') ?? '');
  const id = Number(f.get('id'));
  switch (f.get('actie')) {
    case 'verberg': await sql("update praktijken set status='verborgen' where slug=$1", [slug]); break;
    case 'toon': await sql("update praktijken set status='actief' where slug=$1", [slug]); break;
    case 'prime': await sql('update praktijken set prime = not prime where slug=$1', [slug]); break;
    case 'basis-weg': await sql('insert into verborgen (slug) values ($1) on conflict do nothing', [slug]); break;
    case 'basis-terug': await sql('delete from verborgen where slug=$1', [slug]); break;
    case 'bericht-klaar': await sql('update berichten set afgehandeld = not afgehandeld where id=$1', [id]); break;
  }
  updateTag('praktijken');
  redirect('/beheer');
}
