'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from '@/components/Link';

const SLEUTEL = 'website-popup';
const DAGEN = 30;
/* niet op pagina's waar iemand iets invult of betaalt, en niet waar het aanbod al staat */
const NIET = /\/(aanmelden|afmelden|contact|prime|prijzen|gratis-website|mijn-vermelding|beheer|privacy|disclaimer)(\/|$)/;

const gezien = () => { try { return Number(localStorage.getItem(SLEUTEL)) > Date.now() - DAGEN * 864e5; } catch { return true; } };
const onthoud = () => { try { localStorage.setItem(SLEUTEL, String(Date.now())); } catch { /* privémodus */ } };

/** Kaart in de hoek over de gratis website. Verschijnt na twaalf seconden, en na sluiten dertig dagen niet meer. */
export function WebsitePopup({ kop, tekst, knop, href, meer, meerHref, sluit }: { kop: string; tekst: string; knop: string; href: string; meer: string; meerHref: string; sluit: string }) {
  const [open, zetOpen] = useState(false);
  const mag = !NIET.test(usePathname());
  useEffect(() => {
    if (!mag || gezien()) return;
    const t = setTimeout(() => zetOpen(true), 12000);
    return () => clearTimeout(t);
  }, [mag]);
  const dicht = () => { onthoud(); zetOpen(false); };
  useEffect(() => {
    if (!open) return;
    const toets = (e: KeyboardEvent) => { if (e.key === 'Escape') { onthoud(); zetOpen(false); } };
    addEventListener('keydown', toets);
    return () => removeEventListener('keydown', toets);
  }, [open]);
  if (!open || !mag) return null;
  return (
    <aside className="popup" role="dialog" aria-labelledby="popup-kop">
      <button type="button" className="popup__sluit" onClick={dicht} aria-label={sluit}>×</button>
      <h2 id="popup-kop">{kop}</h2>
      <p>{tekst}</p>
      <p className="knoppen"><a className="knop" href={href} onClick={onthoud}>{knop}</a> <Link href={meerHref} onClick={dicht}>{meer}</Link></p>
    </aside>
  );
}
