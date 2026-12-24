import type { Metadata } from 'next';
import { Kruim } from '@/components/Delen';
import { ContactFormulier } from '@/components/Formulier';
import { heeftDb } from '@/lib/db';
import { meta } from '@/lib/seo';
import { taalUit, type MetTaal } from '@/lib/taal';
import { pad } from '@/lib/talen';
import { TEKST } from '@/teksten';

export async function generateMetadata({ params }: MetTaal): Promise<Metadata> {
  const taal = await taalUit(params);
  const c = TEKST[taal].contact;
  return meta(taal, '/contact', c.titel, c.seo);
}
export default async function Contact({ params, searchParams }: MetTaal & { searchParams: Promise<{ praktijk?: string }> }) {
  const taal = await taalUit(params);
  const { praktijk } = await searchParams;
  const { contact: c, form } = TEKST[taal];
  /* berichten gaan per mail naar info@allesis.nl */
  const formulier = heeftDb();
  return (
    <div className="wrap smal pagina">
      <Kruim taal={taal} pad={[[c.titel, pad(taal, '/contact')]]} />
      <h1>{c.titel}</h1>
      <p className="lead">{c.lead} {formulier ? c.stuur : c.maker}</p>
      <p>{c.afspraak}</p>
      {formulier ? <ContactFormulier taal={taal} x={form} praktijk={typeof praktijk === 'string' ? praktijk.slice(0, 120) : undefined} /> : <p><a className="knop" href="https://allesis.nl/contact">{c.makerKnop}</a></p>}
    </div>
  );
}
