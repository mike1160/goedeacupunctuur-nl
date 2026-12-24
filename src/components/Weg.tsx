'use client';
import Link from '@/components/Link';
import { useParams } from 'next/navigation';
import { isTaal, type Taal } from '@/lib/talen';
export default function Weg({ per }: { per: Record<Taal, { titel: string; tekst: string; knop: string; pad: string }> }) {
  const { taal } = useParams<{ taal: string }>();
  const w = per[isTaal(taal ?? '') ? (taal as Taal) : 'nl'];
  return <div className="wrap smal pagina"><h1>{w.titel}</h1><p className="lead">{w.tekst}</p><Link className="knop" href={w.pad}>{w.knop}</Link></div>;
}
