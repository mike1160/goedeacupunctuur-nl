'use server';
import { refresh, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { BASIS } from '@/data/praktijken';
import { begin, periode } from './beurt';
import { sql, heeftDb } from './db';
import { allePraktijken } from './praktijken';
import { leesPlaats } from './plaatsen';
import { BEHANDELINGEN, isRubriek } from './site';
import { isLand, isTaal, pad, slugify, THUIS, vul, type Land, type Taal } from './talen';
import { TEKST } from '@/teksten';
import { AFMELDTEKST } from '@/teksten/afmelden';
import { BETAALPAGINA, nieuweRef } from './betalen';
import { KENMERK, meld } from './meldingen';
import { magNog } from './rem';
import { seinZoekmachines } from './zoekmachines';
import { hash, ipHash, isBeheerder, nieuwToken, startSessie, stopSessie, wachtwoordOk } from './veilig';

export type Staat = {
  fouten?: Record<string, string>; melding?: string; waarden?: Record<string, string | string[]>;
  klaar?: { slug: string; naam: string; token?: string; plaats: string };
};

const NIET_OK = /\b(erotisch\w*|eroti[ckq]\w*|happy ?end\w*|escorts?|sex\w*|seks\w*|tantra ?massage|nuru|body ?to ?body|casino\w*|goksite\w*|viagra|porno?\w*)\b/i;
const CLAIM = /\b(genees(t|en)? (kanker|alles|elke)|gegarandeerd|heilt (krebs|alles|jede)|garantiert\w*|gueri(t|r|son) (le cancer|tout|garantie?)|garantie?s?|100 ?% (genezing|resultaat|heilung|erfolg|guerison))\b/i;
const plat = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const taalVan = (f: FormData): Taal => { const t = String(f.get('taal') ?? ''); return isTaal(t) ? t : 'nl'; };
const POSTCODE: Record<Land, RegExp> = { nl: /^[1-9]\d{3} ?[A-Z]{2}$/, be: /^[1-9]\d{3}$/, de: /^\d{5}$/ };

function lees(f: FormData) {
  const t = (k: string, max: number) => String(f.get(k) ?? '').replace(/[\u0000-\u001f<>]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max);
  const land = f.get('land');
  return {
    land: isLand(land) ? land : THUIS[taalVan(f)],
    naam: t('naam', 90), rubrieken: [...new Set(f.getAll('rubrieken').filter(isRubriek))], plaats: t('plaats', 60), straat: t('straat', 90), postcode: t('postcode', 10).toUpperCase(),
    website: t('website', 200), telefoon: t('telefoon', 24), omschrijving: t('omschrijving', 600),
    behandelingen: f.getAll('behandelingen').map(String).filter((b) => BEHANDELINGEN.includes(b)),
    contactnaam: t('contactnaam', 80), email: t('email', 160).toLowerCase(),
  };
}
const mailOk = (m: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);

function controleer(v: ReturnType<typeof lees>, taal: Taal) {
  const x = TEKST[taal].fout;
  const fouten: Record<string, string> = {};
  if (v.naam.length < 2) fouten.naam = x.naam;
  if (!v.rubrieken.length) fouten.soort = x.soort;
  const gevonden = leesPlaats(v.plaats, v.land, true);
  const plek = Array.isArray(gevonden) ? undefined : gevonden;
  if (!plek) fouten.plaats = gevonden ? x.plaatsDubbel : x.plaats;
  if (v.postcode && !POSTCODE[v.land].test(v.postcode)) fouten.postcode = x.postcode;
  if (v.website) {
    try {
      const u = new URL(/^https?:\/\//i.test(v.website) ? v.website : `https://${v.website}`);
      if (!u.hostname.includes('.') || u.username) throw 0;
      v.website = u.href.replace(/\/$/, '');
    } catch {
      fouten.website = x.website;
    }
  }
  if (v.telefoon && !/^[+\d][\d ()/.-]{7,}$/.test(v.telefoon)) fouten.telefoon = x.telefoon;
  if (!v.website && !v.telefoon) fouten.website ??= x.bereik;
  if (v.contactnaam.length < 2) fouten.contactnaam = x.jeNaam;
  if (!mailOk(v.email)) fouten.email = x.email;
  const tekst = plat(`${v.naam} ${v.omschrijving} ${v.website}`);
  if (NIET_OK.test(tekst)) fouten.omschrijving = x.nietOk;
  else if (CLAIM.test(tekst)) fouten.omschrijving = x.claim;
  return { fouten, plek };
}

export async function meldAan(_: Staat, f: FormData): Promise<Staat> {
  const v = lees(f);
  const taal = taalVan(f);
  const x = TEKST[taal].fout;
  const waarden = { ...v };
  if (f.get('bedrijf_fax')) return { klaar: { slug: '', naam: v.naam, plaats: v.plaats } };
  const { fouten, plek } = controleer(v, taal);
  if (f.get('akkoord') !== 'ja') fouten.akkoord = x.akkoord;
  if (Object.keys(fouten).length || !plek) return { fouten, waarden };
  if (!heeftDb()) return { melding: x.later, waarden };
  const token = nieuwToken();
  let slug = slugify(`${v.naam} ${plek.naam}`).slice(0, 80);
  try {
    const ip = await ipHash();
    const [{ n }] = await sql<{ n: number }>("select count(*)::int n from praktijken where ip_hash = $1 and gemaakt > now() - interval '1 day'", [ip]);
    if (n >= 5 || !(await magNog('aanmelding'))) return { melding: x.teveel, waarden };
    const host = (u?: string | null) => (u ? new URL(u).hostname.replace(/^www\./, '') : '');
    const alle = await allePraktijken();
    const dubbel = alle.find((p) => p.provincie === plek.provincie &&
      (p.naam.toLowerCase() === v.naam.toLowerCase() || (v.website && host(p.website) === host(v.website))));
    if (dubbel) return { melding: vul(x.dubbel, { naam: dubbel.naam, plaats: dubbel.plaats }), waarden };
    const [{ bezet }] = await sql<{ bezet: boolean }>('select exists(select 1 from praktijken where slug = $1) bezet', [slug]);
    if (bezet || alle.some((p) => p.slug === slug)) slug += `-${token.slice(0, 4).toLowerCase().replace(/[^a-z0-9]/g, 'x')}`;
    await sql(
      `insert into praktijken (slug, naam, soort, rubrieken, plaats, provincie, straat, postcode, website, telefoon, omschrijving, behandelingen, contactnaam, email, token_hash, ip_hash)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
      [slug, v.naam, v.rubrieken[0], v.rubrieken, plek.naam, plek.provincie, v.straat || null, v.postcode || null, v.website || null, v.telefoon || null,
        v.omschrijving, v.behandelingen, v.contactnaam, v.email, hash(token), ip]);
  } catch (e) {
    console.error('Aanmelden mislukt', e);
    return { melding: x.later, waarden };
  }
  updateTag('praktijken');
  seinZoekmachines(slug);
  return { klaar: { slug, naam: v.naam, token, plaats: plek.naam } };
}

export async function wijzig(_: Staat, f: FormData): Promise<Staat> {
  const token = String(f.get('token') ?? '');
  if (!KENMERK.test(token)) return {};
  const v = lees(f);
  const taal = taalVan(f);
  const x = TEKST[taal].fout;
  const waarden = { ...v };
  const { fouten, plek } = controleer(v, taal);
  if (Object.keys(fouten).length || !plek) return { fouten, waarden };
  try {
    const r = await sql<{ slug: string }>(
      `update praktijken set naam=$2, soort=$3, plaats=$4, provincie=$5, straat=$6, postcode=$7, website=$8, telefoon=$9, omschrijving=$10,
       behandelingen=$11, contactnaam=$12, email=$13, rubrieken=$14, gewijzigd=now() where token_hash=$1 returning slug`,
      [hash(token), v.naam, v.rubrieken[0], plek.naam, plek.provincie, v.straat || null, v.postcode || null, v.website || null, v.telefoon || null,
        v.omschrijving, v.behandelingen, v.contactnaam, v.email, v.rubrieken]);
    if (!r.length) return { melding: x.weg, waarden };
    seinZoekmachines(r[0].slug);
  } catch (e) {
    console.error('Wijzigen mislukt', e);
    return { melding: x.later, waarden };
  }
  updateTag('praktijken');
  return { melding: x.opgeslagen, waarden };
}

/** Maakt een betaalreferentie en stuurt door naar de betaalpagina op allesis.nl (ING Checkout). */
export async function verleng(token: string, taal: Taal) {
  const [p] = await sql<{ slug: string; naam: string }>("select slug, naam from praktijken where token_hash = $1 and status = 'actief'", [hash(token)]);
  if (!p) redirect(pad(isTaal(taal) ? taal : 'nl', '/aanmelden'));
  const ref = nieuweRef();
  await sql('insert into betalingen (ref, slug) values ($1, $2)', [ref, p.slug]);
  redirect(`${BETAALPAGINA}?${new URLSearchParams({ ref, zaak: p.naam, taal })}`);
}

/** Een jaar prime. Kan voor elke zaak in de gids, dus ook voor zaken die wij zelf hebben opgezocht en die geen persoonlijke link hebben. */
export async function koopPrime(slug: string, taal: Taal) {
  const t = isTaal(taal) ? taal : 'nl';
  const p = (await allePraktijken()).find((x) => x.slug === String(slug));
  if (!p || BASIS.some((b) => b.slug === p.slug && b.prime)) redirect(pad(t, '/prime'));
  if (!(await magNog('betaling'))) redirect(pad(t, '/contact'));
  const ref = nieuweRef();
  await sql('insert into betalingen (ref, slug, vanaf) values ($1, $2, $3)', [ref, p.slug, p.beurt ? begin(periode() + 1) : null]);
  redirect(`${BETAALPAGINA}?${new URLSearchParams({ ref, zaak: p.naam, taal: t, soort: 'prime' })}`);
}

/** Een afmelding wordt pas uitgevoerd na goedkeuring op allesis.nl. Tot die tijd blijft de vermelding staan. */
const loopt = async (slug: string) => (await sql("select 1 from meldingen where soort = 'afmelding' and besluit is null and gegevens->>'slug' = $1", [slug])).length > 0;

export async function meldAf(_: Staat, f: FormData): Promise<Staat> {
  const slug = String(f.get('slug') ?? '');
  const token = String(f.get('token') ?? '');
  const taal = taalVan(f);
  const x = TEKST[taal].fout;
  const t = (k: string, m: number) => String(f.get(k) ?? '').replace(/[\u0000-\u001f<>]+/g, ' ').trim().slice(0, m);
  let v = { naam: t('naam', 80), email: t('email', 160).toLowerCase(), reden: t('reden', 600) };
  if (f.get('bedrijf_fax')) return { melding: 'ok' };
  try {
    const p = (await allePraktijken()).find((y) => y.slug === slug);
    const [eigen] = await sql<{ naam: string; plaats: string; contactnaam: string; email: string; token_hash: string }>('select naam, plaats, contactnaam, email, token_hash from praktijken where slug = $1', [slug]);
    if (!p && !eigen) return { melding: AFMELDTEKST[taal].onbekend, waarden: v };
    const viaLink = Boolean(token && eigen && eigen.token_hash === hash(token));
    if (viaLink) v = { ...v, naam: eigen.contactnaam, email: eigen.email };
    const fouten: Record<string, string> = {};
    if (v.naam.length < 2) fouten.naam = x.jeNaam;
    if (!mailOk(v.email)) fouten.email = x.email;
    if (Object.keys(fouten).length) return { fouten, waarden: v };
    if (await loopt(slug)) return { melding: 'ok' };
    if (!(await magNog('afmelding'))) return { melding: x.teveel, waarden: v };
    const domein = p?.website && new URL(p.website).hostname.replace(/^www\./, '');
    const bewijs = viaLink ? 'Ja: aangevraagd via de persoonlijke link van de eigenaar.'
      : eigen?.email === v.email ? 'Waarschijnlijk: het e-mailadres is hetzelfde als bij de aanmelding. Dat adres is niet gecontroleerd.'
        : domein && v.email.endsWith(`@${domein}`) ? `Waarschijnlijk: het e-mailadres hoort bij hun website (${domein}). Dat adres is niet gecontroleerd.`
          : 'Onbekend: controleer dit zelf, bijvoorbeeld door de zaak te bellen.';
    await meld('afmelding', { slug, bron: eigen ? 'eigen' : 'basis', zaak: eigen?.naam ?? p?.naam, plaats: eigen?.plaats ?? p?.plaats, website: p?.website, telefoon: p?.telefoon, naam: v.naam, email: v.email, tekst: v.reden, eigenaar: bewijs });
  } catch (e) {
    console.error('Afmelden mislukt', e);
    return { melding: x.later, waarden: v };
  }
  if (token) refresh();
  return { melding: 'ok' };
}

export async function stuurBericht(_: Staat, f: FormData): Promise<Staat> {
  const t = (k: string, m: number) => String(f.get(k) ?? '').trim().slice(0, m);
  const v = { soort: t('soort', 40), naam: t('naam', 80), email: t('email', 160), praktijk: t('praktijk', 120), bericht: t('bericht', 3000) };
  if (f.get('bedrijf_fax')) return { melding: 'ok' };
  const x = TEKST[taalVan(f)].fout;
  const fouten: Record<string, string> = {};
  if (v.naam.length < 2) fouten.naam = x.jeNaam;
  if (!mailOk(v.email)) fouten.email = x.email;
  if (v.bericht.length < 5) fouten.bericht = x.bericht;
  if (Object.keys(fouten).length) return { fouten, waarden: v };
  try {
    const ip = await ipHash();
    const [{ n }] = await sql<{ n: number }>("select count(*)::int n from berichten where ip_hash = $1 and gemaakt > now() - interval '1 day'", [ip]);
    if (n >= 8 || !(await magNog('bericht'))) return { fouten: { bericht: x.teveel }, waarden: v };
    await sql('insert into berichten (soort, naam, email, praktijk, bericht, ip_hash) values ($1,$2,$3,$4,$5,$6)', [v.soort, v.naam, v.email, v.praktijk || null, v.bericht, ip]);
    await meld('bericht', { onderwerp: v.soort, naam: v.naam, email: v.email, zaak: v.praktijk, tekst: v.bericht });
  } catch (e) {
    console.error('Bericht mislukt', e);
    return { fouten: { bericht: x.later }, waarden: v };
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
