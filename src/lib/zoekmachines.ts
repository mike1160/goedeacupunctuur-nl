import 'server-only';
import { after } from 'next/server';
import { SITE } from './site';
import { pad, TALEN } from './talen';

/** Openbare sleutel voor IndexNow (Bing, waar ook Copilot en andere assistenten uit putten); hoort bij public/<sleutel>.txt. */
const SLEUTEL = 'a18d07626810ce51aecc50bbd7d98a73';

/** Seint zoekmachines dat een vermelding nieuw, gewijzigd of weg is. Mislukt dat, dan merkt de bezoeker er niets van. */
export function seinZoekmachines(slug: string) {
  if (process.env.VERCEL_ENV !== 'production' || !SITE.url.startsWith('https://')) return;
  after(async () => {
    try {
      await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(8000),
        body: JSON.stringify({ host: new URL(SITE.url).host, key: SLEUTEL, keyLocation: `${SITE.url}/${SLEUTEL}.txt`, urlList: TALEN.map((t) => SITE.url + pad(t, `/praktijk/${slug}`)) }),
      });
    } catch (e) { console.warn('IndexNow niet bereikt', e); }
  });
}
