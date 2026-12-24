import 'server-only';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies, headers } from 'next/headers';

export const hash = (s: string) => createHash('sha256').update(s).digest('hex');
export const nieuwToken = () => randomBytes(24).toString('base64url');

/** Alleen een dagelijks wisselende afdruk van het IP-adres, nooit het adres zelf. */
export async function ipHash() {
  const h = await headers();
  const ip = h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'lokaal';
  return hash(`${new Date().toISOString().slice(0, 10)}|${process.env.ADMIN_PASSWORD || process.env.DATABASE_URL || 'zout'}|${ip}`).slice(0, 32);
}

const NAAM = 'ga_beheer';
const teken = (tot: string) => createHmac('sha256', `sessie:${process.env.ADMIN_PASSWORD}`).update(tot).digest('hex');
const gelijk = (a: string, b: string) => timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)));

/** Beheer staat uit zolang er geen sterk wachtwoord is ingesteld. */
export const beheerAan = () => (process.env.ADMIN_PASSWORD ?? '').length >= 12;
export const wachtwoordOk = (w: string) => beheerAan() && gelijk(w, process.env.ADMIN_PASSWORD!);

export async function startSessie() {
  const tot = String(Date.now() + 12 * 3600_000);
  (await cookies()).set(NAAM, `${tot}.${teken(tot)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL), sameSite: 'strict', path: '/', maxAge: 12 * 3600,
  });
}
export async function stopSessie() {
  (await cookies()).delete(NAAM);
}
export async function isBeheerder() {
  if (!beheerAan()) return false;
  const [tot, sig] = ((await cookies()).get(NAAM)?.value ?? '').split('.');
  return Boolean(tot && sig && Number(tot) > Date.now() && gelijk(sig, teken(tot)));
}
