'use client';
import { useActionState } from 'react';
import { login, type Staat } from '@/lib/acties';
export function Inlog() {
  const [staat, actie, bezig] = useActionState(login, {} as Staat);
  return (
    <form className="form" action={actie}>
      <div><label className="l" htmlFor="wachtwoord">Wachtwoord</label><input id="wachtwoord" name="wachtwoord" type="password" autoComplete="current-password" required />{staat.melding && <p className="fout" role="alert">{staat.melding}</p>}</div>
      <div><button className="knop" disabled={bezig}>Inloggen</button></div>
    </form>
  );
}
