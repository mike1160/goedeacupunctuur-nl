'use client';
import { useRef, useState } from 'react';

let lijst: Promise<string[]> | null = null;
const haal = (): Promise<string[]> => (lijst ??= fetch('/plaatsen').then((r) => r.json() as Promise<string[]>).catch(() => { lijst = null; return []; }));
const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Plaatsveld met suggesties. Werkt zonder JavaScript als gewoon tekstveld. */
export default function PlaatsInvoer({ id, waarde, ...rest }: { id: string; waarde?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const [opties, setOpties] = useState<string[]>([]);
  const laatste = useRef('');
  const typ = async (t: string) => {
    laatste.current = t;
    if (t.trim().length < 2) return setOpties([]);
    const alle = await haal();
    if (laatste.current !== t) return;
    const n = norm(t);
    setOpties([...alle.filter((p) => norm(p).startsWith(n)), ...alle.filter((p) => !norm(p).startsWith(n) && norm(p).includes(n))].slice(0, 10));
  };
  return (
    <>
      <input id={id} name="plaats" defaultValue={waarde} autoComplete="off" list={`${id}-lijst`} onFocus={() => void haal()} onChange={(e) => void typ(e.target.value)} {...rest} />
      <datalist id={`${id}-lijst`}>{opties.map((o) => <option key={o} value={o} />)}</datalist>
    </>
  );
}
