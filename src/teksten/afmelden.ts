import type { Taal } from '@/lib/talen';

type T = {
  kop: string; seo: string; lead: string; uitleg: string; zaak: string; welke: string; naam: string; email: string; emailHulp: string; reden: string;
  knop: string; bezig: string; klaarKop: string; klaar: string; al: string; link: string; vraag: string; onbekend: string; loopt: string;
};
export const AFMELDTEKST: Record<Taal, T> = {
  nl: {
    kop: 'Meld je zaak af', seo: 'Haal de vermelding van je praktijk of salon uit de gids.', lead: 'We halen je pagina, je punt op de kaart en je gegevens weg.',
    uitleg: 'We controleren eerst of de aanvraag van de eigenaar komt. Zo kan niemand anders je zaak afmelden.', zaak: 'Je zaak', welke: 'Zoek je zaak op in de gids en kies onderaan die pagina voor afmelden.',
    naam: 'Je naam', email: 'Je e-mailadres', emailHulp: 'Gebruik het liefst het adres waarmee je bent aangemeld, of dat op je website staat.', reden: 'Wil je er iets bij vertellen? (mag leeg blijven)',
    knop: 'Vraag afmelding aan', bezig: 'Even geduld…', klaarKop: 'Je aanvraag is binnen', klaar: 'We kijken er persoonlijk naar. Na goedkeuring verdwijnt je vermelding meteen.',
    al: 'Voor deze zaak loopt al een aanvraag. Je hoeft niets meer te doen.', link: 'Is dit jouw zaak? Meld je af', vraag: 'Wil je niet meer in de gids staan?', onbekend: 'Deze zaak staat niet in de gids.', loopt: 'Je afmelding is aangevraagd op {datum}. Tot de goedkeuring blijft je vermelding staan.',
  },
  vl: {
    kop: 'Meld je zaak af', seo: 'Haal de vermelding van je praktijk of salon uit de gids.', lead: 'We halen je pagina, je punt op de kaart en je gegevens weg.',
    uitleg: 'We controleren eerst of de aanvraag van de eigenaar komt. Zo kan niemand anders je zaak afmelden.', zaak: 'Je zaak', welke: 'Zoek je zaak op in de gids en kies onderaan die pagina voor afmelden.',
    naam: 'Je naam', email: 'Je e-mailadres', emailHulp: 'Gebruik liefst het adres waarmee je bent aangemeld, of dat op je website staat.', reden: 'Wil je er iets bij vertellen? (mag leeg blijven)',
    knop: 'Vraag afmelding aan', bezig: 'Even geduld…', klaarKop: 'We hebben je aanvraag ontvangen', klaar: 'We bekijken ze persoonlijk. Na goedkeuring verdwijnt je vermelding meteen.',
    al: 'Voor deze zaak loopt al een aanvraag. Je hoeft niets meer te doen.', link: 'Is dit jouw zaak? Meld je af', vraag: 'Wil je niet meer in de gids staan?', onbekend: 'Deze zaak staat niet in de gids.', loopt: 'Je afmelding is aangevraagd op {datum}. Tot de goedkeuring blijft je vermelding staan.',
  },
  de: {
    kop: 'Eintrag abmelden', seo: 'Lassen Sie den Eintrag Ihrer Praxis oder Ihres Salons entfernen.', lead: 'Wir entfernen Ihre Seite, Ihren Punkt auf der Karte und Ihre Daten.',
    uitleg: 'Wir prüfen zuerst, ob die Anfrage vom Inhaber kommt. So kann niemand sonst Ihren Betrieb abmelden.', zaak: 'Ihr Betrieb', welke: 'Suchen Sie Ihren Betrieb im Verzeichnis und wählen Sie unten auf der Seite die Abmeldung.',
    naam: 'Ihr Name', email: 'Ihre E-Mail-Adresse', emailHulp: 'Am besten die Adresse, mit der Sie eingetragen sind oder die auf Ihrer Website steht.', reden: 'Möchten Sie etwas ergänzen? (freiwillig)',
    knop: 'Abmeldung anfragen', bezig: 'Einen Moment…', klaarKop: 'Ihre Anfrage ist eingegangen', klaar: 'Wir prüfen sie persönlich. Nach der Freigabe verschwindet Ihr Eintrag sofort.',
    al: 'Für diesen Betrieb läuft bereits eine Anfrage. Sie müssen nichts weiter tun.', link: 'Ist das Ihr Betrieb? Eintrag abmelden', vraag: 'Möchten Sie nicht mehr im Verzeichnis stehen?', onbekend: 'Dieser Betrieb steht nicht im Verzeichnis.', loopt: 'Ihre Abmeldung wurde am {datum} angefragt. Bis zur Freigabe bleibt Ihr Eintrag online.',
  },
  fr: {
    kop: 'Retirer votre établissement', seo: 'Faites retirer votre cabinet ou votre salon du guide.', lead: 'Nous retirons votre page, votre point sur la carte et vos données.',
    uitleg: "Nous vérifions d'abord que la demande vient du propriétaire. Personne d'autre ne peut ainsi retirer votre établissement.", zaak: 'Votre établissement', welke: 'Cherchez votre établissement dans le guide et choisissez le retrait en bas de sa page.',
    naam: 'Votre nom', email: 'Votre adresse e-mail', emailHulp: "De préférence l'adresse de votre inscription ou celle de votre site.", reden: 'Souhaitez-vous ajouter quelque chose ? (facultatif)',
    knop: 'Demander le retrait', bezig: 'Un instant…', klaarKop: 'Nous avons reçu votre demande', klaar: 'Nous la vérifions personnellement. Après accord, votre inscription disparaît immédiatement.',
    al: "Une demande est déjà en cours pour cet établissement. Vous n'avez plus rien à faire.", link: "C'est votre établissement ? Demandez le retrait", vraag: 'Vous ne souhaitez plus figurer dans le guide ?', onbekend: 'Cet établissement ne figure pas dans le guide.', loopt: "Vous avez demandé le retrait le {datum}. Votre inscription reste en ligne jusqu'à notre accord.",
  },
};
