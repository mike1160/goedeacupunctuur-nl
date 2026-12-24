import type { Taal } from '@/lib/talen';

type T = {
  kop: string; tekst: string; zaak: string; over: string; faq: string; prijs: string; betaalHulp: string[];
  voetBetalen: string; voetAfmelden: string; kies: string; kiesLeeg: string; kiesKnop: string;
};
const nl: T = {
  kop: 'Nu met een gratis prime plek', tekst: 'Deze zaken staan tot {datum} gratis als prime in de gids. [Bekijk de prijzen](/prijzen).',
  zaak: 'Deze gratis prime plek verdwijnt op {datum}, tenzij je een abonnement afsluit voor € 49 per jaar exclusief btw. [Prime afsluiten](/prime?zaak={slug}). Je gewone vermelding blijft staan.',
  over: 'Daarnaast staat in bijna elke provincie of deelstaat één zaak tijdelijk gratis als prime in de gids. We kiezen die op volgorde van binnenkomst, niet op kwaliteit. Op de pagina van de zaak staat tot wanneer dat loopt. Daarna is prime betaald. In Noord-Holland en Noord-Brabant is er geen gratis plek, omdat Shu Xin en Ren Ji Tang, klanten van Allesis, daar al prime zijn.',
  faq: 'Daarnaast heeft in bijna elke provincie of deelstaat één zaak tijdelijk een gratis prime plek.',
  prijs: 'Heb je nu een gratis prime plek? Die verdwijnt op de datum die op je pagina staat, tenzij je een abonnement afsluit.',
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
    kop: 'Zurzeit mit kostenlosem Prime-Platz', tekst: 'Diese Betriebe stehen bis zum {datum} kostenlos als Prime im Verzeichnis. [Preise ansehen](/prijzen).',
    zaak: 'Dieser kostenlose Prime-Platz endet am {datum}, sofern Sie kein Abonnement für 49 € pro Jahr zuzüglich MwSt. abschließen. [Prime buchen](/prime?zaak={slug}). Ihr normaler Eintrag bleibt bestehen.',
    over: 'Außerdem steht in jedem Bundesland und fast jeder Provinz ein Betrieb vorübergehend kostenlos als Prime im Verzeichnis. Wir wählen nach der Reihenfolge der Aufnahme, nicht nach Qualität. Auf der Seite des Betriebs steht, bis wann das gilt. Danach ist Prime kostenpflichtig. In Nordholland und Nordbrabant gibt es keinen kostenlosen Platz, weil Shu Xin und Ren Ji Tang, Kunden von Allesis, dort bereits Prime sind.',
    faq: 'Außerdem hat in jedem Bundesland und fast jeder Provinz ein Betrieb vorübergehend einen kostenlosen Prime-Platz.',
    prijs: 'Sie haben zurzeit einen kostenlosen Prime-Platz? Er endet an dem Datum auf Ihrer Seite, sofern Sie kein Abonnement abschließen.',
    betaalHulp: ['Ihren persönlichen Link erhalten Sie direkt nach dem Eintragen. Verloren? [Schreiben Sie uns](/contact).', 'Haben wir Ihren Betrieb selbst aufgenommen? Dann zahlen Sie dafür nichts. Möchten Sie die Seite selbst verwalten, [tragen Sie sich ein](/aanmelden).', 'Sie möchten nicht mehr im Verzeichnis stehen? [Eintrag abmelden](/afmelden). Das ist immer kostenlos.'],
    voetBetalen: 'Bezahlen oder verlängern', voetAfmelden: 'Eintrag abmelden', kies: 'Welchen Betrieb möchten Sie abmelden?', kiesLeeg: 'Betrieb auswählen', kiesKnop: 'Weiter',
  },
  fr: {
    kop: 'Actuellement avec une place Prime gratuite', tekst: "Ces établissements figurent gratuitement comme Prime dans le guide jusqu'au {datum}. [Voir les tarifs](/prijzen).",
    zaak: "Cette place Prime gratuite prend fin le {datum}, sauf si vous souscrivez un abonnement à 49 € par an hors TVA. [Choisir Prime](/prime?zaak={slug}). Votre inscription ordinaire reste en ligne.",
    over: "De plus, dans presque chaque province ou Land, un établissement figure temporairement et gratuitement comme Prime. Nous suivons l'ordre d'arrivée dans le guide, pas la qualité. La date de fin est indiquée sur la page de l'établissement. Ensuite, Prime est payant. En Hollande-Septentrionale et en Brabant-Septentrional, il n'y a pas de place gratuite, car Shu Xin et Ren Ji Tang, clients d'Allesis, y sont déjà Prime.",
    faq: 'De plus, dans presque chaque province ou Land, un établissement a temporairement une place Prime gratuite.',
    prijs: "Vous avez actuellement une place Prime gratuite ? Elle prend fin à la date indiquée sur votre page, sauf si vous souscrivez un abonnement.",
    betaalHulp: ["Vous recevez votre lien personnel juste après l'inscription. Perdu ? [Écrivez-nous](/contact).", "Nous avons ajouté votre établissement nous-mêmes ? Vous ne payez rien. Pour gérer la page vous-même, [inscrivez-vous](/aanmelden).", 'Vous souhaitez quitter le guide ? [Demandez le retrait](/afmelden). C’est toujours gratuit.'],
    voetBetalen: 'Payer ou prolonger', voetAfmelden: 'Retirer un établissement', kies: 'Quel établissement souhaitez-vous retirer ?', kiesLeeg: 'Choisissez votre établissement', kiesKnop: 'Continuer',
  },
};
