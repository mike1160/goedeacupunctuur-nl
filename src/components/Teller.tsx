'use client';
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next';

/** Bezoekersteller van Vercel, zonder cookies. Persoonlijke links tellen niet mee: het adres zelf is daar de sleutel. Zoekwoorden gaan er ook af; alleen campagnelabels (utm) blijven staan. */
function schoon(e: BeforeSendEvent) {
  const url = new URL(e.url);
  if (/^(\/(nl|vl|de|fr))?\/(mijn-vermelding|beheer)(\/|$)/.test(url.pathname)) return null;
  for (const k of [...url.searchParams.keys()]) if (!k.startsWith('utm_')) url.searchParams.delete(k);
  url.hash = '';
  return { ...e, url: url.toString() };
}
export default function Teller() {
  return <Analytics beforeSend={schoon} />;
}
