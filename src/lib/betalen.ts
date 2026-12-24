import 'server-only';
import { randomBytes } from 'node:crypto';
import { sql } from './db';

/** Betalen loopt via allesis.nl: dat adres is aangemeld bij ING Checkout. */
const ALLESIS = process.env.BETAAL_BASIS || 'https://allesis.nl';
export const BETAALPAGINA = `${ALLESIS}/gids-vermelding`;
export const PRIJS = { ex: '19', incl: '22,99', centen: 2299 };
/** Het betaalde bedrag bepaalt wat iemand krijgt: een jaar vermelding of een jaar prime. */
export const PRIME = { ex: '49', incl: '59,29', centen: 5929 };
export const nieuweRef = () => `GID-${randomBytes(8).toString('hex').toUpperCase()}`;

/** Vraagt de betaalstatus zelf op bij allesis.nl. We vertrouwen dus nooit wat een ander ons toestuurt. */
export async function verwerkBetaling(id: string): Promise<{ uitslag: 'nieuw' | 'verwerkt' | 'open' | 'onbekend'; zaak?: string }> {
  if (!/^[A-Za-z0-9-]{6,64}$/.test(id)) return { uitslag: 'onbekend' };
  const r = await fetch(`${ALLESIS}/api/gids/status?id=${id}`, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
  if (!r.ok) return { uitslag: 'open' };
  const o = (await r.json()) as { betaald: boolean; referentie: string; order: string; centen: number; test: boolean };
  if (!o.betaald || !o.order || o.centen < PRIJS.centen || (o.test && process.env.VERCEL_ENV === 'production')) return { uitslag: 'open' };
  const [al] = await sql('select 1 from betalingen where order_id = $1', [o.order]);
  if (al) return { uitslag: 'verwerkt' };
  /* elke order telt precies een keer, ook als ING hem vaker meldt; twee keer betalen geeft twee jaar */
  const [b] = await sql<{ slug: string }>(o.centen >= PRIME.centen ?
    /* loopt er nog een gratis prime plek, dan begint het betaalde jaar pas daarna; de vermelding zelf loopt minstens even lang door */
    `with b as (insert into betalingen (ref, slug, vanaf, order_id, betaald) select $1 || ':' || $2, slug, vanaf, $2, now() from betalingen where ref = $1 on conflict do nothing returning slug, vanaf),
       p as (insert into primes (slug, tot) select slug, greatest(now(), vanaf) + interval '1 year' from b
             on conflict (slug) do update set tot = greatest(primes.tot + interval '1 year', excluded.tot) returning slug, tot),
       u as (update praktijken x set verloopt = greatest(x.verloopt, p.tot) from p where x.slug = p.slug)
     select slug from p` :
    `with b as (insert into betalingen (ref, slug, order_id, betaald) select $1 || ':' || $2, slug, $2, now() from betalingen where ref = $1 on conflict do nothing returning slug)
     update praktijken p set verloopt = greatest(p.verloopt, now()) + interval '1 year' from b where p.slug = b.slug returning p.slug`, [o.referentie, o.order]);
  if (b) return { uitslag: 'nieuw', zaak: b.slug };
  /* betaald, maar niets om toe te kennen: allesis.nl mailt dan dat iemand dit moet nakijken */
  return { uitslag: 'onbekend' };
}
