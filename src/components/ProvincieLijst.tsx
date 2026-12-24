import Link from '@/components/Link';

export type Zaak = { slug: string; naam: string; plek: string; provincie: string; prime: boolean; wat: string; /** hoort bij de rubriek van deze kaart */ hier: boolean };
export type Provincie = { kop: string; ook: string; pad: string; meer: string; leeg: string };

/** De zaken in de aangetikte provincie, onder de kaart. De lijst komt al op volgorde binnen: prime eerst. */
export default function ProvincieLijst({ slug, zaken, p, praktijkPad, bekijk }: { slug: string; zaken: Zaak[]; p: Provincie; praktijkPad: string; bekijk: string }) {
  const er = zaken.filter((z) => z.provincie === slug);
  const hier = er.filter((z) => z.hier);
  const ook = er.filter((z) => !z.hier);
  const lijst = (l: Zaak[]) => (
    <ul className="lijst">
      {l.map((z) => (
        <li key={z.slug}>
          <div>
            <h3><Link href={`${praktijkPad}/${z.slug}`}>{z.naam}</Link>{z.prime && <span className="zegel">Prime</span>}</h3>
            <p>{z.plek}</p>
            <p>{z.wat}</p>
          </div>
          <Link href={`${praktijkPad}/${z.slug}`} aria-label={`${bekijk}: ${z.naam}`}>{bekijk}</Link>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <h2>{p.kop}</h2>
      {hier.length ? <>{lijst(hier)}<p className="provlijst__meer"><Link href={p.pad}>{p.meer}</Link></p></> : <p>{p.leeg}</p>}
      {ook.length > 0 && <><h2 className="provlijst__ook">{p.ook}</h2>{lijst(ook)}</>}
    </>
  );
}
