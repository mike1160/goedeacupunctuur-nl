'use client';
import { HTMLTAAL, isTaal, pad, SEGMENT, TAALKORT, TAALNAAM, TALEN, type Taal } from '@/lib/talen';

/** Dezelfde pagina in een andere taal. De juiste adressen staan als hreflang in de kop van elke pagina. */
function adres(doel: Taal, nu: Taal) {
  const alt = document.querySelector<HTMLLinkElement>(`link[rel=alternate][hreflang="${HREFLANG[doel]}"]`);
  if (alt) return new URL(alt.href).pathname;
  const [eerste, ...rest] = location.pathname.split('/').filter(Boolean).slice(isTaal(location.pathname.split('/')[1]) ? 1 : 0);
  const vast = Object.keys(SEGMENT).find((k) => (SEGMENT[k][nu] ?? k) === eerste) ?? eerste ?? '';
  return pad(doel, `/${[vast, ...rest].filter(Boolean).join('/')}`);
}
const HREFLANG: Record<Taal, string> = { nl: 'nl-NL', vl: 'nl-BE', de: 'de', fr: 'fr' };

export default function TaalKiezer({ taal, label }: { taal: Taal; label: string }) {
  return (
    <details className="taal" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}>
      <summary aria-label={`${label}: ${TAALNAAM[taal]}`}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10" cy="10" r="8" /><ellipse cx="10" cy="10" rx="3.6" ry="8" /><path d="M2 10h16" /></g></svg>
        {TAALKORT[taal]}
      </summary>
      <ul>
        {TALEN.map((t) => (
          <li key={t}>
            <a href={pad(t, '/')} lang={HTMLTAAL[t]} hrefLang={HTMLTAAL[t]} aria-current={t === taal ? 'true' : undefined} onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => { e.preventDefault(); location.href = adres(t, taal) + location.search; }}>{TAALNAAM[t]}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
