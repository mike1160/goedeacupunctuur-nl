'use client';
import { useEffect, useRef, useState } from 'react';
import type { Land, Taal } from '@/lib/talen';

const lijsten = new Map<string, Promise<string[]>>();
const haal = (taal: Taal, land: Land) => {
  const k = `${taal}/${land}`;
  let l = lijsten.get(k);
  if (!l) {
    l = fetch(`/plaatsen/${k}`).then((r) => r.json() as Promise<string[]>).catch(() => { lijsten.delete(k); return []; });
    lijsten.set(k, l);
  }
  return l;
};
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const zoek = (alle: string[], n: string) => [...alle.filter((p) => norm(p).startsWith(n)), ...alle.filter((p) => !norm(p).startsWith(n) && norm(p).includes(n))];

type Props = { id: string; taal: Taal; landen: Land[]; waarde?: string } & React.InputHTMLAttributes<HTMLInputElement>;
/** Plaatsveld met suggesties; zoekt eerst in het eerste land. Werkt zonder JavaScript als gewoon tekstveld. */
export default function PlaatsInvoer({ id, taal, landen, waarde, ...rest }: Props) {
  const [opties, setOpties] = useState<string[]>([]);
  const laatste = useRef('');
  const veld = useRef<HTMLInputElement>(null);
  /* wie via een link naar het zoekveld komt, kan meteen typen */
  useEffect(() => { if (location.hash === `#${id}`) veld.current?.focus(); }, [id]);
  const typ = async (t: string) => {
    laatste.current = t;
    if (t.trim().length < 2) return setOpties([]);
    const n = norm(t);
    const uit: string[] = [];
    for (const land of landen) {
      uit.push(...zoek(await haal(taal, land), n));
      if (laatste.current !== t) return;
      if (uit.length >= 10) break;
    }
    setOpties([...new Set(uit)].slice(0, 10));
  };
  return (
    <>
      <input ref={veld} id={id} name="plaats" defaultValue={waarde} autoComplete="off" list={`${id}-lijst`} onFocus={() => void haal(taal, landen[0])} onChange={(e) => void typ(e.target.value)} {...rest} />
      <datalist id={`${id}-lijst`}>{opties.map((o) => <option key={o} value={o} />)}</datalist>
    </>
  );
}
