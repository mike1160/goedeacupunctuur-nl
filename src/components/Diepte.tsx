'use client';
import { useEffect, useRef } from 'react';

/** Zet de scrollstand (0 tot 1) als --s op de header; de lagen rekenen daarmee zelf hun plek uit. */
export default function Diepte({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let bezig = 0;
    const zet = () => { bezig = 0; el.style.setProperty('--s', String(Math.min(1, Math.max(0, scrollY / (el.offsetTop + el.offsetHeight))).toFixed(4))); };
    const bij = () => { bezig ||= requestAnimationFrame(zet); };
    addEventListener('scroll', bij, { passive: true });
    zet();
    return () => { removeEventListener('scroll', bij); cancelAnimationFrame(bezig); };
  }, []);
  return <div className="toneel" ref={ref} aria-hidden="true">{children}</div>;
}
