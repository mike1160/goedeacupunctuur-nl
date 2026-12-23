import PlaatsInvoer from './PlaatsInvoer';

export default function ZoekPlaats({ waarde }: { waarde?: string }) {
  return (
    <form className="zoek" action="/acupuncturisten" role="search">
      <label className="sr" htmlFor="zoek-plaats">Je woonplaats</label>
      <PlaatsInvoer id="zoek-plaats" waarde={waarde} placeholder="Je woonplaats" required />
      <button className="knop" type="submit">Zoek</button>
    </form>
  );
}
