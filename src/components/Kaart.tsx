'use client';
import Link from '@/components/Link';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ProvincieLijst, { type Provincie, type Zaak } from './ProvincieLijst';
import type { maakKaart, ProvincieVorm, Punt } from '@/lib/kaart3d';
import type { Rubriek } from '@/lib/site';
import type { Land } from '@/lib/talen';
import type { Teksten } from '@/teksten';

const VORM: Record<Land, () => Promise<ProvincieVorm[]>> = {
  nl: () => import('@/data/kaart-nl.json').then((m) => m.default),
  be: () => import('@/data/kaart-be.json').then((m) => m.default),
  de: () => import('@/data/kaart-de.json').then((m) => m.default),
};
type Props = {
  pijl: Rubriek; punten: Punt[]; land: Land; t: Teksten['kaart'];
  /** elk land met de pagina in de taal van dat land */
  landen: { land: Land; naam: string; taal: string; pad: string }[];
  /** tekst per regio als je eroverheen beweegt */
  prik: Record<string, string>;
  /** alle zaken in dit land, voor de lijst onder de kaart */
  zaken: Zaak[]; provincies: Record<string, Provincie>;
  /** adres van de praktijkpagina's in deze taal, zonder slug */
  praktijkPad: string;
  /** vlakke kaart van het land, zichtbaar zonder WebGL of JavaScript */
  children: React.ReactNode;
};
const SMAL = 900;

/** 3D-kaart van een land, met links naar de andere landen. */
export default function Kaart({ pijl, punten, land, landen, prik, zaken, provincies, praktijkPad, t, children }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const kaartje = useRef<HTMLDivElement>(null);
  const kaart = useRef<ReturnType<typeof maakKaart> | null>(null);
  const [klaar, setKlaar] = useState<Land | null>(null);
  const [raak, setRaak] = useState<Punt | null>(null);
  const [laatste, setLaatste] = useState<Punt | null>(null);
  const [pauze, setPauze] = useState(false);
  const [zweef, setZweef] = useState<string | null>(null);
  const [stil, setStil] = useState(false);
  const [gekozen, setGekozen] = useState<{ slug: string; plek: HTMLElement } | null>(null);
  const smalPlek = useRef<HTMLDivElement>(null);

  /* breng de lijst in beeld, maar laat een deel van de kaart staan */
  useEffect(() => {
    if (!gekozen) return;
    const over = gekozen.plek.getBoundingClientRect().top - innerHeight * 0.5;
    if (over > 0) scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [gekozen]);

  useEffect(() => {
    let weg = false;
    const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    VORM[land]()
      .then(async (vormen) => {
        if (weg) return;
        const { maakKaart } = await import('@/lib/kaart3d');
        if (weg || !canvas.current) return;
        setStil(rustig);
        kaart.current = maakKaart({
          canvas: canvas.current, land, pijl, punten, provincies: vormen, stil: rustig,
          bijRaak: (p) => { setRaak(p); if (p) setLaatste(p); },
          bijPlek: ({ x, y, links }) => {
            const el = kaartje.current;
            const c = canvas.current;
            if (!el || !c) return;
            if (innerWidth < SMAL) { el.style.transform = ''; return; }
            const bx = Math.min(links ? x - el.offsetWidth - 26 : x + 18, c.clientWidth - el.offsetWidth - 16);
            const by = Math.max(150, Math.min(y - 14, c.clientHeight - el.offsetHeight - 20));
            el.style.transform = `translate(${bx}px, ${by}px)`;
          },
          bijZweef: setZweef,
          bijProvincie: (slug) => {
            /* op een breed scherm vult de kaart de hele kop; de lijst komt dan onder die kop */
            const plek = innerWidth >= SMAL ? document.getElementById('provlijst') : smalPlek.current;
            if (plek) setGekozen({ slug, plek });
          },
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

  const willekeurig = () => {
    const over = punten.filter((p) => p.slug !== laatste?.slug);
    if (over.length) kaart.current?.prik(over[Math.floor(Math.random() * over.length)].slug);
  };
  const aan = klaar === land;

  return (
    <div className={`kaart${aan ? ' kaart--klaar' : ''}`}>
      <nav className="landen" aria-label={t.landen}>
        {landen.map((l) => (
          <Link key={l.land} href={l.pad} hrefLang={l.taal} scroll={false} aria-current={l.land === land ? 'true' : undefined}>{l.naam}</Link>
        ))}
      </nav>
      <div className="kaart__veld">
        <div className="kaart__vlak">{children}</div>
        <canvas key={land} ref={canvas} className="kaart__doek" aria-hidden="true" />
        {aan && (
          <div className="kaart__knoppen">
            <span className="kaart__naam">{(zweef && prik[zweef]) || t.tik}</span>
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
      <div ref={smalPlek} className="provlijst" aria-live="polite" />
      {gekozen && provincies[gekozen.slug] && createPortal(<ProvincieLijst slug={gekozen.slug} zaken={zaken} p={provincies[gekozen.slug]} praktijkPad={praktijkPad} bekijk={t.bekijk} />, gekozen.plek)}
    </div>
  );
}
