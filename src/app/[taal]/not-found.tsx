import Weg from '@/components/Weg';
import { pad, TALEN, type Taal } from '@/lib/talen';
import { TEKST } from '@/teksten';
export default function NietGevonden() {
  return <Weg per={Object.fromEntries(TALEN.map((t) => [t, { ...TEKST[t].weg, knop: TEKST[t].kennis.zoek, pad: pad(t, '/acupuncturisten') }])) as Record<Taal, { titel: string; tekst: string; knop: string; pad: string }>} />;
}
