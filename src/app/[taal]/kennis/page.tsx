import type { Metadata } from 'next';
import Link from '@/components/Link';
import { Kruim, NietMedisch } from '@/components/Delen';
import { ARTIKELEN, VERZEKERAARS } from '@/data/kennis';
import { artikelPad, verzekeraarPad } from '@/lib/paden';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { TEKST } from '@/teksten';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  const k = TEKST[taal].kennis;
  return meta(taal, '/kennis', k.seoTitel, k.seo);
}
export default async function Kennis({ params }: MetTaal) {
  const taal = await taalUit(params);
  const k = TEKST[taal].kennis;
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[k.titel, pad(taal, '/kennis')]]} />
      <h1>{k.titel}</h1>
      <p className="lead">{k.lead}</p>
      <NietMedisch taal={taal} />
      <ul className="artikelen">{ARTIKELEN[taal].map((a) => <li key={a.id}><Link href={artikelPad(a.id)(taal)}><h3>{a.titel}</h3><p>{a.kort}</p></Link></li>)}</ul>
      {taal === 'nl' && <><h2>Vergoeding per zorgverzekeraar</h2><ul className="artikelen">{VERZEKERAARS.map((a) => <li key={a.id}><Link href={verzekeraarPad(a.slug)()}><h3>{a.titel}</h3><p>{a.kort}</p></Link></li>)}</ul></>}
    </div>
  );
}
