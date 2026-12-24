'use client';
import Link from 'next/link';
import { useActionState, useEffect, useRef, useState } from 'react';
import { meldAan, stuurBericht, wijzig, type Staat } from '@/lib/acties';
import { behandeling, behandelingenVan, landNaam, RUBRIEKEN, type Rubriek } from '@/lib/site';
import { isLand, LANDEN, pad, THUIS, vul, type Land, type Taal } from '@/lib/talen';
import type { Teksten } from '@/teksten';
import PlaatsInvoer from './PlaatsInvoer';
import { Rijk } from './Rijk';

type Basis = { taal: Taal; x: Teksten['form'] };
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

export function PraktijkFormulier({ taal, x, soorten, token, begin, basisUrl }: Basis & { soorten: Record<Rubriek, string>; token?: string; begin?: W; basisUrl?: string }) {
  const [staat, actie, bezig] = useActionState(token ? wijzig.bind(null, token) : meldAan, {} as Staat);
  const ref = useNaarFout(staat);
  const klaar = useRef<HTMLDivElement>(null);
  useEffect(() => { if (staat.klaar) { klaar.current?.focus({ preventScroll: true }); klaar.current?.scrollIntoView({ block: 'center', behavior: 'instant' }); } }, [staat.klaar]);
  const w: W = staat.waarden ?? begin ?? {};
  const f = staat.fouten ?? {};
  const [land, setLand] = useState<Land>(isLand(w.land) ? w.land : THUIS[taal]);
  const [rub, setRub] = useState<Rubriek[]>((w.rubrieken as Rubriek[] | undefined) ?? []);
  const t = (k: string) => (w[k] as string | undefined) ?? '';
  const inv = (k: string, hulp = false) => ({
    id: k, name: k, defaultValue: t(k), 'aria-invalid': f[k] ? (true as const) : undefined,
    'aria-describedby': [hulp && `${k}-hulp`, f[k] && `${k}-fout`].filter(Boolean).join(' ') || undefined,
  });

  if (staat.klaar) {
    const link = `${basisUrl}${pad(taal, `/mijn-vermelding/${staat.klaar.token}`)}`;
    return (
      <div className="gelukt" ref={klaar} tabIndex={-1}>
        <h2>{vul(x.klaarKop, { naam: staat.klaar.naam })}</h2>
        <p style={{ marginTop: '.8rem' }}>{vul(x.klaar, { plaats: staat.klaar.plaats })}</p>
        {staat.klaar.token && <><p><Rijk t={x.bewaar} taal={taal} /></p><code>{link}</code></>}
        {staat.klaar.slug && <Link className="knop" href={pad(taal, `/praktijk/${staat.klaar.slug}`)}>{x.bekijk}</Link>}
      </div>
    );
  }
  return (
    <form className="form" action={actie} ref={ref} noValidate key={JSON.stringify(staat.waarden ?? 0)}>
      <input type="hidden" name="taal" value={taal} />
      <Veld naam="naam" label={x.naam} fout={f.naam}><input {...inv('naam')} autoComplete="organization" maxLength={90} /></Veld>
      <fieldset>
        <legend>{x.soort}</legend>
        <div className="keus">{RUBRIEKEN.map((k) => <label key={k}><input type="checkbox" name="rubrieken" value={k} checked={rub.includes(k)} onChange={(e) => setRub(e.target.checked ? [...rub, k] : rub.filter((r) => r !== k))} />{soorten[k]}</label>)}</div>
        {f.soort && <p className="fout">{f.soort}</p>}
      </fieldset>
      {rub.length > 0 && <fieldset>
        <legend>{x.behandelingen}</legend>
        <div className="keus">{RUBRIEKEN.filter((r) => rub.includes(r)).flatMap(behandelingenVan).map((b) => <label key={b}><input type="checkbox" name="behandelingen" value={b} defaultChecked={(w.behandelingen as string[] | undefined)?.includes(b)} />{behandeling(b, taal)}</label>)}</div>
      </fieldset>}
      <Veld naam="land" label={x.land}><select id="land" name="land" value={land} onChange={(e) => setLand(e.target.value as Land)}>{LANDEN.map((l) => <option key={l} value={l}>{landNaam(l, taal)}</option>)}</select></Veld>
      <div className="rij">
        <Veld naam="plaats" label={x.plaats} fout={f.plaats}><PlaatsInvoer taal={taal} landen={[land]} id="plaats" waarde={t('plaats')} aria-invalid={f.plaats ? true : undefined} aria-describedby={f.plaats ? 'plaats-fout' : undefined} /></Veld>
        <Veld naam="postcode" label={x.postcode} fout={f.postcode}><input {...inv('postcode')} autoComplete="postal-code" maxLength={7} /></Veld>
      </div>
      <Veld naam="straat" label={x.straat} hulp={x.straatHulp} fout={f.straat}><input {...inv('straat', true)} autoComplete="street-address" maxLength={90} /></Veld>
      <div className="rij">
        <Veld naam="website" label={x.website} fout={f.website}><input {...inv('website')} inputMode="url" autoComplete="url" placeholder={x.websiteVb} /></Veld>
        <Veld naam="telefoon" label={x.telefoon} fout={f.telefoon}><input {...inv('telefoon')} type="tel" autoComplete="tel" /></Veld>
      </div>
      <Veld naam="omschrijving" label={x.omschrijving} hulp={x.omschrijvingHulp} fout={f.omschrijving}><textarea {...inv('omschrijving', true)} maxLength={600} /></Veld>
      <div className="rij">
        <Veld naam="contactnaam" label={x.contactnaam} hulp={x.nietZichtbaar} fout={f.contactnaam}><input {...inv('contactnaam', true)} autoComplete="name" /></Veld>
        <Veld naam="email" label={x.email} hulp={x.nietZichtbaar} fout={f.email}><input {...inv('email', true)} type="email" autoComplete="email" /></Veld>
      </div>
      <div className="pot" aria-hidden="true"><label>Fax<input name="bedrijf_fax" tabIndex={-1} autoComplete="off" /></label></div>
      {!token && (
        <div>
          <label className="akkoord"><input type="checkbox" name="akkoord" value="ja" aria-invalid={f.akkoord ? true : undefined} /><span><Rijk t={x.akkoord} taal={taal} nieuw /></span></label>
          {f.akkoord && <p className="fout">{f.akkoord}</p>}
        </div>
      )}
      {staat.melding && <p role="status" className={token && !staat.fouten ? '' : 'fout'}><strong>{staat.melding}</strong></p>}
      <div><button className="knop knop--zegel" disabled={bezig}>{bezig ? x.bezig : token ? x.opslaan : x.plaatsen}</button></div>
    </form>
  );
}

export function ContactFormulier({ taal, x, praktijk }: Basis & { praktijk?: string }) {
  const [staat, actie, bezig] = useActionState(stuurBericht, {} as Staat);
  const ref = useNaarFout(staat);
  const f = staat.fouten ?? {};
  const w = staat.waarden ?? {};
  if (staat.melding === 'ok') return <div className="gelukt" role="status"><h2>{x.verstuurdKop}</h2><p style={{ margin: '.8rem 0 0' }}>{x.verstuurd}</p></div>;
  const inv = (k: string) => ({ id: k, name: k, defaultValue: (w[k] as string) ?? '', 'aria-invalid': f[k] ? (true as const) : undefined, 'aria-describedby': f[k] ? `${k}-fout` : undefined });
  return (
    <form className="form" action={actie} ref={ref} noValidate key={JSON.stringify(staat.waarden ?? 0)}>
      <input type="hidden" name="taal" value={taal} />
      <Veld naam="soort" label={x.waarover}>
        <select id="soort" name="soort" defaultValue={(w.soort as string) || x.onderwerpen[praktijk ? 1 : 0]}>{x.onderwerpen.map((o) => <option key={o}>{o}</option>)}</select>
      </Veld>
      <Veld naam="praktijk" label={x.praktijk}><input {...inv('praktijk')} defaultValue={(w.praktijk as string) ?? praktijk ?? ''} /></Veld>
      <div className="rij">
        <Veld naam="naam" label={x.jeNaam} fout={f.naam}><input {...inv('naam')} autoComplete="name" /></Veld>
        <Veld naam="email" label={x.email} fout={f.email}><input {...inv('email')} type="email" autoComplete="email" /></Veld>
      </div>
      <Veld naam="bericht" label={x.bericht} hulp={x.berichtHulp} fout={f.bericht}><textarea {...inv('bericht')} maxLength={3000} /></Veld>
      <div className="pot" aria-hidden="true"><label>Fax<input name="bedrijf_fax" tabIndex={-1} autoComplete="off" /></label></div>
      <div><button className="knop" disabled={bezig}>{bezig ? x.versturen : x.verstuur}</button></div>
    </form>
  );
}
