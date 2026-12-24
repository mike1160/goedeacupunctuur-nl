import { rubriekPad } from '@/lib/paden';
import type { Rubriek } from '@/lib/site';
import { LANDEN, pad, THUIS, type Land, type Taal } from '@/lib/talen';
import { TEKST } from '@/teksten';
import PlaatsInvoer from './PlaatsInvoer';

export default function ZoekPlaats({ taal, land = THUIS[taal], waarde, rubriek }: { taal: Taal; land?: Land; waarde?: string; rubriek: Rubriek }) {
  const t = TEKST[taal].zoek;
  return (
    <form className="zoek" action={pad(taal, rubriekPad(rubriek))} role="search">
      <label className="sr" htmlFor="zoek-plaats">{t.label}</label>
      {land !== THUIS[taal] && <input type="hidden" name="land" value={land} />}
      <PlaatsInvoer id="zoek-plaats" taal={taal} landen={[land, ...LANDEN.filter((l) => l !== land)]} waarde={waarde} placeholder={t.label} required />
      <button className="knop" type="submit">{t.knop}</button>
    </form>
  );
}
