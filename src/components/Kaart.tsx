'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { maakKaart, ProvincieVorm, Punt } from '@/lib/kaart3d';
import type { Rubriek } from '@/lib/site';
import type { Land } from '@/lib/talen';
import type { Teksten } from '@/teksten';
import { VlakkeKaart } from './Kaartvorm';

const VORM: Record<Land, () => Promise<ProvincieVorm[]>> = {
  nl: () => import('@/data/kaart-nl.json').then((m) => m.default),
  be: () => import('@/data/kaart-be.json').then((m) => m.default),
  de: () => import('@/data/kaart-de.json').then((m) => m.default),
};
type Props = {
  pijl: Rubriek; punten: Punt[]; begin: Land; t: Teksten['kaart'];
  landen: { land: Land; naam: string; pad: string; prik: Record<string, string> }[];
  /** adres van de praktijkpagina's in deze taal, zonder slug */
  praktijkPad: string;
  /** op een landpagina leiden de knoppen naar de andere landpagina's */
  vast?: boolean;
  /** vlakke kaart van het eerste land, zichtbaar zonder WebGL of JavaScript */
  children: React.ReactNode;
};
const SMAL = 900;

/** 3D-kaart met een keuze uit drie landen. */
export default function Kaart({ pijl, punten, begin, landen, praktijkPad, t, vast, children }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const kaartje = useRef<HTMLDivElement>(null);
  const kaart = useRef<ReturnType<typeof maakKaart> | null>(null);
  const [land, setLand] = useState(begin);
  const [vorm, setVorm] = useState<{ land: Land; vormen: ProvincieVorm[] } | null>(null);
  const [klaar, setKlaar] = useState<Land | null>(null);
  const [raak, setRaak] = useState<Punt | null>(null);
  const [laatste, setLaatste] = useState<Punt | null>(null);
  const [pauze, setPauze] = useState(false);
  const [zweef, setZweef] = useState<string | null>(null);
  const [stil, setStil] = useState(false);

  useEffect(() => {
    let weg = false;
    const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    VORM[land]()
      .then(async (vormen) => {
        if (weg) return;
        setVorm({ land, vormen });
        const { maakKaart } = await import('@/lib/kaart3d');
        if (weg || !canvas.current) return;
        setStil(rustig);
        kaart.current = maakKaart({
          canvas: canvas.current, land, pijl, punten: punten.filter((p) => p.land === land), provincies: vormen, stil: rustig,
          bijRaak: (p) => { setRaak(p); if (p) setLaatste(p); },
          bijPlek: ({ x, y, links }) => {
            const el = kaartje.current;
            const c = canvas.current;
            if (!el || !c) return;
            if (innerWidth < SMAL) { el.style.transform = ''; return; }
            const bx = links ? x - el.offsetWidth - 26 : x + 18;
            const by = Math.max(150, Math.min(y - 14, c.clientHeight - el.offsetHeight - 20));
            el.style.transform = `translate(${bx}px, ${by}px)`;
          },
          bijZweef: setZweef,
          schuif: () => (innerWidth >= SMAL ? 0.36 : 0),
          smal: () => innerWidth < SMAL,
        });
        setPauze(false);
        setKlaar(land);
      })
      .catch((e) => console.warn('3D-kaart niet beschikbaar, vlakke kaart blijft staan', e));
    return () => {
      weg = true;
      kaart.current?.stop();
      kaart.current = null;
    };
  }, [punten, land, pijl]);

  const kies = (l: Land) => { if (l === land) return; setRaak(null); setLaatste(null); setZweef(null); setKlaar(null); setLand(l); };
  const willekeurig = () => {
    const over = punten.filter((p) => p.land === land && p.slug !== laatste?.slug);
    if (over.length) kaart.current?.prik(over[Math.floor(Math.random() * over.length)].slug);
  };
  const hier = landen.find((l) => l.land === land)!;
  const aan = klaar === land;

  return (
    <div className={`kaart${aan ? ' kaart--klaar' : ''}`}>
      <nav className="landen" aria-label={t.landen}>
        {landen.map((l) => (
          <a key={l.land} href={l.pad} aria-current={l.land === land ? 'true' : undefined} onClick={vast ? undefined : (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); kies(l.land); }}>{l.naam}</a>
        ))}
      </nav>
      <div className="kaart__veld">
        <div className="kaart__vlak">{land === begin ? children : vorm?.land === land && <VlakkeKaart vormen={vorm.vormen} punten={punten.filter((p) => p.land === land)} />}</div>
        <canvas key={land} ref={canvas} className="kaart__doek" aria-hidden="true" />
        {aan && (
          <div className="kaart__knoppen">
            <span className="kaart__naam">{(zweef && hier.prik[zweef]) || t.tik}</span>
            <button type="button" onClick={willekeurig}>{t.gooi}</button>
            {!stil && (
              <button type="button" className="kaart__pauze" aria-label={pauze ? t.speel : t.pauzeer} onClick={() => { kaart.current?.pauzeer(!pauze); setPauze(!pauze); }}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={pauze ? 'M4 2v12l10-6z' : 'M3 2h4v12H3zM9 2h4v12H9z'} /></svg>
              </button>
            )}
          </div>
        )}
      </div>
      <div className="prikbak">
        <div ref={kaartje} className={`prikkaart${raak ? ' prikkaart--aan' : ''}`} inert={!raak}>
          {laatste && (
            <>
              <div>
                <strong>{laatste.naam}</strong>
                <span>{laatste.prime && <b className="zegel">Prime</b>} {laatste.plaats}</span>
              </div>
              <Link href={`${praktijkPad}/${laatste.slug}`}>{t.bekijk}</Link>
            </>
          )}
        </div>
        {!raak && <p className="prikbak__tip">{t.tik}</p>}
      </div>
    </div>
  );
}
