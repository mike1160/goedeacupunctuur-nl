import Link from '@/components/Link';
import { Fragment } from 'react';
import { pad, type Taal } from '@/lib/talen';

const DEEL = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;
/** Vast pad naar het adres in een taal; artikelen krijgen hun eigen vertaalde adres via `kennis`. */
export type Linkmaker = (vast: string) => string;

/** Lopende tekst met **vet** en [links](/vast-pad). */
export function Rijk({ t, taal, link, nieuw }: { t: string; taal: Taal; link?: Linkmaker; nieuw?: boolean }) {
  return t.split(DEEL).map((d, i) => {
    if (d.startsWith('**')) return <strong key={i}>{d.slice(2, -2)}</strong>;
    const m = d.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={link ? link(m[2]) : pad(taal, m[2])} {...(nieuw && { target: '_blank' })}>{m[1]}</Link> : <Fragment key={i}>{d}</Fragment>;
  });
}
