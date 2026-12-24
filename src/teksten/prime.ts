import type { Taal } from '@/lib/talen';

type T = {
  kop: string; tekst: string; zaak: string; over: string; faq: string; prijs: string; betaalHulp: string[];
  voetBetalen: string; voetAfmelden: string; kies: string; kiesLeeg: string; kiesKnop: string;
};
const nl: T = {
  kop: 'Twee gratis prime plekken per provincie', tekst: 'Elk half jaar zijn per provincie twee andere zaken aan de beurt. Deze zaken staan er tot {datum}. [Zo werkt de beurtrol](/over).',
  zaak: 'Gratis prime plek tot {datum}. Daarna is een andere zaak in {regio} aan de beurt.',
  over: 'Daarnaast krijgen in elke provincie of deelstaat twee zaken gratis een prime plek. Op 1 januari en 1 juli schuift de rij door naar de volgende twee. De volgorde is die van binnenkomst en wij kiezen dus niet wie beter is. Neemt een zaak in die regio betaald prime, dan komt die op een van de twee gratis plekken.',
  faq: 'Daarnaast hebben in elke provincie of deelstaat twee zaken een gratis prime plek, die elk half jaar naar de volgende twee gaat.',
  prijs: 'Per provincie zijn er ook twee gratis prime plekken. Die gaan elk half jaar naar twee andere zaken. Je hoeft daar niets voor te doen, alleen in de gids te staan.',
  betaalHulp: ['Je persoonlijke link krijg je direct na het aanmelden. Kwijt? [Stuur ons een bericht](/contact).', 'Hebben wij je zaak zelf in de gids gezet? Dan betaal je daar niets voor. Wil je de pagina zelf beheren, [meld je dan aan](/aanmelden).', 'Wil je weg uit de gids? [Meld je zaak af](/afmelden). Dat is altijd gratis.'],
  voetBetalen: 'Betalen of verlengen', voetAfmelden: 'Zaak afmelden', kies: 'Welke zaak wil je afmelden?', kiesLeeg: 'Kies je zaak', kiesKnop: 'Verder',
};
export const PRIMETEKST: Record<Taal, T> = {
  nl,
  vl: {
    ...nl,
    betaalHulp: ['Je persoonlijke link krijg je meteen na het inschrijven. Kwijt? [Stuur ons een bericht](/contact).', 'Hebben wij je zaak zelf in de gids gezet? Dan betaal je daar niets voor. Wil je de pagina zelf beheren, [schrijf je dan in](/aanmelden).', nl.betaalHulp[2]],
  },
  de: {
    kop: 'Zwei kostenlose Prime-Plätze pro Region', tekst: 'Jedes halbe Jahr sind pro Region zwei andere Betriebe an der Reihe. Diese Betriebe stehen hier bis zum {datum}. [So funktioniert der Wechsel](/over).',
    zaak: 'Kostenloser Prime-Platz bis zum {datum}. Danach ist ein anderer Betrieb in dieser Region an der Reihe: {regio}.',
    over: 'Außerdem erhalten in jedem Bundesland und jeder Provinz zwei Betriebe kostenlos einen Prime-Platz. Am 1. Januar und am 1. Juli rückt die Reihe zu den nächsten zwei weiter. Es gilt die Reihenfolge der Aufnahme, wir wählen also nicht nach Qualität. Bucht ein Betrieb in der Region Prime gegen Bezahlung, übernimmt er einen der beiden kostenlosen Plätze.',
    faq: 'Außerdem haben in jedem Bundesland und jeder Provinz zwei Betriebe einen kostenlosen Prime-Platz, der jedes halbe Jahr an die nächsten zwei geht.',
    prijs: 'Pro Bundesland gibt es außerdem zwei kostenlose Prime-Plätze. Sie gehen jedes halbe Jahr an zwei andere Betriebe. Dafür müssen Sie nur im Verzeichnis stehen.',
    betaalHulp: ['Ihren persönlichen Link erhalten Sie direkt nach dem Eintragen. Verloren? [Schreiben Sie uns](/contact).', 'Haben wir Ihren Betrieb selbst aufgenommen? Dann zahlen Sie dafür nichts. Möchten Sie die Seite selbst verwalten, [tragen Sie sich ein](/aanmelden).', 'Sie möchten nicht mehr im Verzeichnis stehen? [Eintrag abmelden](/afmelden). Das ist immer kostenlos.'],
    voetBetalen: 'Bezahlen oder verlängern', voetAfmelden: 'Eintrag abmelden', kies: 'Welchen Betrieb möchten Sie abmelden?', kiesLeeg: 'Betrieb auswählen', kiesKnop: 'Weiter',
  },
  fr: {
    kop: 'Deux places Prime gratuites par région', tekst: "Tous les six mois, c'est le tour de deux autres établissements par région. Ceux-ci restent ici jusqu'au {datum}. [Comment fonctionne le tour de rôle](/over).",
    zaak: "Place Prime gratuite jusqu'au {datum}. Ensuite, ce sera le tour d'un autre établissement de la région : {regio}.",
    over: "De plus, dans chaque province ou Land, deux établissements reçoivent gratuitement une place Prime. Le 1er janvier et le 1er juillet, c'est le tour des deux suivants. Nous suivons l'ordre d'arrivée dans le guide et ne choisissons donc pas selon la qualité. Si un établissement de la région prend Prime contre paiement, il occupe l'une des deux places gratuites.",
    faq: 'De plus, dans chaque province ou Land, deux établissements ont une place Prime gratuite, qui passe aux deux suivants tous les six mois.',
    prijs: "Il y a aussi deux places Prime gratuites par province. Tous les six mois, elles passent à deux autres établissements. Il suffit de figurer dans le guide.",
    betaalHulp: ["Vous recevez votre lien personnel juste après l'inscription. Perdu ? [Écrivez-nous](/contact).", "Nous avons ajouté votre établissement nous-mêmes ? Vous ne payez rien. Pour gérer la page vous-même, [inscrivez-vous](/aanmelden).", 'Vous souhaitez quitter le guide ? [Demandez le retrait](/afmelden). C’est toujours gratuit.'],
    voetBetalen: 'Payer ou prolonger', voetAfmelden: 'Retirer un établissement', kies: 'Quel établissement souhaitez-vous retirer ?', kiesLeeg: 'Choisissez votre établissement', kiesKnop: 'Continuer',
  },
};
