import 'server-only';
import { randomBytes } from 'node:crypto';
import { sql } from './db';

/** Betalen loopt via allesis.nl: dat adres is aangemeld bij ING Checkout. */
const ALLESIS = process.env.BETAAL_BASIS || 'https://allesis.nl';
export const BETAALPAGINA = `${ALLESIS}/gids-vermelding`;
export const PRIJS = { ex: '19', incl: '22,99', centen: 2299 };
export const nieuweRef = () => `GID-${randomBytes(8).toString('hex').toUpperCase()}`;

/** Vraagt de betaalstatus zelf op bij allesis.nl. We vertrouwen dus nooit wat een ander ons toestuurt. */
export async function verwerkBetaling(id: string): Promise<'nieuw' | 'verwerkt' | 'open' | 'onbekend'> {
  if (!/^[A-Za-z0-9-]{6,64}$/.test(id)) return 'onbekend';
  const r = await fetch(`${ALLESIS}/api/gids/status?id=${id}`, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
  if (!r.ok) return 'open';
  const o = (await r.json()) as { betaald: boolean; referentie: string; order: string; centen: number; test: boolean };
  if (!o.betaald || !o.order || o.centen < PRIJS.centen || (o.test && process.env.VERCEL_ENV === 'production')) return 'open';
  /* elke order telt precies een keer, ook als ING hem vaker meldt; twee keer betalen geeft twee jaar */
  const [b] = await sql<{ slug: string }>(
    `with b as (insert into betalingen (ref, slug, order_id, betaald) select $1 || ':' || $2, slug, $2, now() from betalingen where ref = $1 on conflict do nothing returning slug)
     update praktijken p set verloopt = greatest(p.verloopt, now()) + interval '1 year' from b where p.slug = b.slug returning p.slug`, [o.referentie, o.order]);
  if (b) return 'nieuw';
  const [al] = await sql('select 1 from betalingen where order_id = $1', [o.order]);
  return al ? 'verwerkt' : 'onbekend';
}
