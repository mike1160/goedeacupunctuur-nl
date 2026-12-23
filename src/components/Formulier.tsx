'use client';
import Link from 'next/link';
import { useActionState, useEffect, useRef } from 'react';
import { meldAan, stuurBericht, wijzig, type Staat } from '@/lib/acties';
import { BEHANDELINGEN, SOORTEN } from '@/lib/site';
import PlaatsInvoer from './PlaatsInvoer';

type W = Record<string, string | string[] | undefined>;

function Veld({ naam, label, hulp, fout, children }: { naam: string; label: string; hulp?: string; fout?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="l" htmlFor={naam}>{label}</label>
      {hulp && <p className="hulp" id={`${naam}-hulp`}>{hulp}</p>}
      {children}
      {fout && <p className="fout" id={`${naam}-fout`}>{fout}</p>}
    </div>
  );
}

function useNaarFout(staat: Staat) {
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (staat.fouten) ref.current?.querySelector<HTMLElement>('[aria-invalid=true], .fout')?.focus();
  }, [staat]);
  return ref;
}

export function PraktijkFormulier({ token, begin, basisUrl }: { token?: string; begin?: W; basisUrl?: string }) {
  const [staat, actie, bezig] = useActionState(token ? wijzig.bind(null, token) : meldAan, {} as Staat);
  const ref = useNaarFout(staat);
  const klaar = useRef<HTMLDivElement>(null);
  useEffect(() => { if (staat.klaar) { klaar.current?.focus({ preventScroll: true }); klaar.current?.scrollIntoView({ block: 'center', behavior: 'instant' }); } }, [staat.klaar]);
  const w: W = staat.waarden ?? begin ?? {};
  const f = staat.fouten ?? {};
  const t = (k: string) => (w[k] as string | undefined) ?? '';
  const inv = (k: string, hulp = false) => ({
    id: k, name: k, defaultValue: t(k), 'aria-invalid': f[k] ? (true as const) : undefined,
    'aria-describedby': [hulp && `${k}-hulp`, f[k] && `${k}-fout`].filter(Boolean).join(' ') || undefined,
  });

  if (staat.klaar) {
    const link = `${basisUrl}/mijn-vermelding/${staat.klaar.token}`;
    return (
      <div className="gelukt" ref={klaar} tabIndex={-1}>
        <h2>{staat.klaar.naam} staat online</h2>
        <p style={{ marginTop: '.8rem' }}>Je praktijk is nu te vinden in de gids en op de kaart, bij {staat.klaar.plaats}.</p>
        {staat.klaar.token && <><p><strong>Bewaar deze persoonlijke link.</strong> Hiermee pas je je vermelding aan of verwijder je die. We tonen de link maar één keer.</p><code>{link}</code></>}
        {staat.klaar.slug && <Link className="knop" href={`/praktijk/${staat.klaar.slug}`}>Bekijk je pagina</Link>}
      </div>
    );
  }
  return (
    <form className="form" action={actie} ref={ref} noValidate key={JSON.stringify(staat.waarden ?? 0)}>
      <Veld naam="naam" label="Naam van je praktijk" fout={f.naam}><input {...inv('naam')} autoComplete="organization" maxLength={90} /></Veld>
      <fieldset>
        <legend>Wat bied je aan?</legend>
        <div className="keus">{Object.entries(SOORTEN).map(([k, n]) => <label key={k}><input type="radio" name="soort" value={k} defaultChecked={(t('soort') || 'acupunctuur') === k} />{n}</label>)}</div>
        {f.soort && <p className="fout">{f.soort}</p>}
      </fieldset>
      <fieldset>
        <legend>Behandelingen</legend>
        <div className="keus">{BEHANDELINGEN.map((b) => <label key={b}><input type="checkbox" name="behandelingen" value={b} defaultChecked={(w.behandelingen as string[] | undefined)?.includes(b)} />{b}</label>)}</div>
      </fieldset>
      <div className="rij">
        <Veld naam="plaats" label="Plaats" fout={f.plaats}><PlaatsInvoer id="plaats" waarde={t('plaats')} aria-invalid={f.plaats ? true : undefined} aria-describedby={f.plaats ? 'plaats-fout' : undefined} /></Veld>
        <Veld naam="postcode" label="Postcode (mag leeg blijven)" fout={f.postcode}><input {...inv('postcode')} autoComplete="postal-code" maxLength={7} /></Veld>
      </div>
      <Veld naam="straat" label="Straat en huisnummer (mag leeg blijven)" hulp="Werk je vanuit huis en wil je je adres niet tonen? Laat dit dan leeg." fout={f.straat}><input {...inv('straat', true)} autoComplete="street-address" maxLength={90} /></Veld>
      <div className="rij">
        <Veld naam="website" label="Website" fout={f.website}><input {...inv('website')} inputMode="url" autoComplete="url" placeholder="www.jouwpraktijk.nl" /></Veld>
        <Veld naam="telefoon" label="Telefoon" fout={f.telefoon}><input {...inv('telefoon')} type="tel" autoComplete="tel" /></Veld>
      </div>
      <Veld naam="omschrijving" label="Vertel kort over je praktijk" hulp="Maximaal 600 tekens. Beschrijf wat je doet en voor wie, zonder genezing te beloven." fout={f.omschrijving}><textarea {...inv('omschrijving', true)} maxLength={600} /></Veld>
      <div className="rij">
        <Veld naam="contactnaam" label="Je eigen naam" hulp="Niet zichtbaar op de site." fout={f.contactnaam}><input {...inv('contactnaam', true)} autoComplete="name" /></Veld>
        <Veld naam="email" label="Je e-mailadres" hulp="Niet zichtbaar op de site." fout={f.email}><input {...inv('email', true)} type="email" autoComplete="email" /></Veld>
      </div>
      <div className="pot" aria-hidden="true"><label>Fax<input name="bedrijf_fax" tabIndex={-1} autoComplete="off" /></label></div>
      {!token && (
        <div>
          <label className="akkoord"><input type="checkbox" name="akkoord" value="ja" aria-invalid={f.akkoord ? true : undefined} /><span>Ik mag deze praktijk aanmelden, de gegevens kloppen en ik ga akkoord met de <Link href="/over#regels" target="_blank">regels voor vermeldingen</Link> en de <Link href="/privacy" target="_blank">privacyverklaring</Link>.</span></label>
          {f.akkoord && <p className="fout">{f.akkoord}</p>}
        </div>
      )}
      {staat.melding && <p role="status" className={token && !staat.fouten ? '' : 'fout'}><strong>{staat.melding}</strong></p>}
      <div><button className="knop knop--zegel" disabled={bezig}>{bezig ? 'Even geduld…' : token ? 'Wijzigingen opslaan' : 'Plaats mijn praktijk gratis'}</button></div>
    </form>
  );
}

export function ContactFormulier({ praktijk }: { praktijk?: string }) {
  const [staat, actie, bezig] = useActionState(stuurBericht, {} as Staat);
  const ref = useNaarFout(staat);
  const f = staat.fouten ?? {};
  const w = staat.waarden ?? {};
  if (staat.melding === 'ok') return <div className="gelukt" role="status"><h2>Je bericht is verstuurd</h2><p style={{ margin: '.8rem 0 0' }}>We lezen het en reageren per e-mail als dat nodig is.</p></div>;
  const inv = (k: string) => ({ id: k, name: k, defaultValue: (w[k] as string) ?? '', 'aria-invalid': f[k] ? (true as const) : undefined, 'aria-describedby': f[k] ? `${k}-fout` : undefined });
  return (
    <form className="form" action={actie} ref={ref} noValidate key={JSON.stringify(staat.waarden ?? 0)}>
      <Veld naam="soort" label="Waar gaat het over?">
        <select id="soort" name="soort" defaultValue={(w.soort as string) || (praktijk ? 'Vermelding aanpassen' : 'Vraag')}>{['Vraag', 'Vermelding aanpassen', 'Vermelding verwijderen', 'Prime vermelding', 'Klacht over een vermelding'].map((o) => <option key={o}>{o}</option>)}</select>
      </Veld>
      <Veld naam="praktijk" label="Praktijk (als het over een vermelding gaat)"><input {...inv('praktijk')} defaultValue={(w.praktijk as string) ?? praktijk ?? ''} /></Veld>
      <div className="rij">
        <Veld naam="naam" label="Je naam" fout={f.naam}><input {...inv('naam')} autoComplete="name" /></Veld>
        <Veld naam="email" label="Je e-mailadres" fout={f.email}><input {...inv('email')} type="email" autoComplete="email" /></Veld>
      </div>
      <Veld naam="bericht" label="Je bericht" hulp="Deel geen medische gegevens." fout={f.bericht}><textarea {...inv('bericht')} maxLength={3000} /></Veld>
      <div className="pot" aria-hidden="true"><label>Fax<input name="bedrijf_fax" tabIndex={-1} autoComplete="off" /></label></div>
      <div><button className="knop" disabled={bezig}>{bezig ? 'Versturen…' : 'Verstuur bericht'}</button></div>
    </form>
  );
}
