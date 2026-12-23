'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { maakKaart, ProvincieVorm, Punt } from '@/lib/kaart3d';

type Props = { punten: Punt[]; provincies: ProvincieVorm[]; children: React.ReactNode };

/** 3D-kaart. `children` is de vlakke SVG-kaart die zichtbaar blijft zonder WebGL of JavaScript. */
export default function Kaart({ punten, provincies, children }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const kaartje = useRef<HTMLDivElement>(null);
  const kaart = useRef<ReturnType<typeof maakKaart> | null>(null);
  const [klaar, setKlaar] = useState(false);
  const [raak, setRaak] = useState<Punt | null>(null);
  const [laatste, setLaatste] = useState<Punt | null>(null);
  const [pauze, setPauze] = useState(false);
  const [zweef, setZweef] = useState<string | null>(null);
  const [stil, setStil] = useState(false);

  useEffect(() => {
    let weg = false;
    const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('@/lib/kaart3d')
      .then(({ maakKaart }) => {
        if (weg || !canvas.current) return;
        setStil(rustig);
        kaart.current = maakKaart({
          canvas: canvas.current, punten, provincies, stil: rustig,
          bijRaak: (p) => { setRaak(p); if (p) setLaatste(p); },
          bijPlek: ({ x, y }) => {
            const el = kaartje.current;
            const c = canvas.current;
            if (!el || !c || innerWidth < 900) return;
            const bx = x + 18 + el.offsetWidth > c.clientWidth - 20 ? x - el.offsetWidth - 26 : x + 18;
            const by = Math.max(96, Math.min(y - 14, c.clientHeight - el.offsetHeight - 20));
            el.style.transform = `translate(${bx}px, ${by}px)`;
          },
          bijZweef: setZweef,
          schuif: () => (innerWidth >= 900 ? 0.36 : 0),
        });
        setKlaar(true);
      })
      .catch((e) => console.warn('3D-kaart niet beschikbaar, vlakke kaart blijft staan', e));
    return () => {
      weg = true;
      kaart.current?.stop();
      kaart.current = null;
    };
  }, [punten, provincies]);

  const willekeurig = () => {
    const over = punten.filter((p) => p.slug !== laatste?.slug);
    kaart.current?.prik(over[Math.floor(Math.random() * over.length)].slug);
  };
  const naam = zweef && provincies.find((p) => p.slug === zweef)?.naam;

  return (
    <div className={`kaart${klaar ? ' kaart--klaar' : ''}`}>
      <div className="kaart__vlak">{children}</div>
      <canvas ref={canvas} className="kaart__doek" aria-hidden="true" />
      <div ref={kaartje} className={`prikkaart${raak ? ' prikkaart--aan' : ''}`} inert={!raak}>
        {laatste && (
          <>
            {laatste.prime && <span className="zegel">Prime</span>}
            <strong>{laatste.naam}</strong>
            <span>{laatste.plaats}</span>
            <Link href={`/praktijk/${laatste.slug}`}>Bekijk praktijk</Link>
          </>
        )}
      </div>
      {klaar && (
        <div className="kaart__knoppen">
          <span className="kaart__naam">{naam ? `Prik in ${naam}` : 'Tik op een provincie'}</span>
          <button type="button" onClick={willekeurig}>Gooi een naald</button>
          {!stil && (
            <button type="button" aria-pressed={pauze} onClick={() => { kaart.current?.pauzeer(!pauze); setPauze(!pauze); }}>
              {pauze ? 'Speel af' : 'Pauzeer'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
