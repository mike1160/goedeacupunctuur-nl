import type { Taal } from '@/lib/talen';

/** Teksten van /prime, waar een zaak een jaar prime koopt. */
type T = { titel: string; seo: string; lead: string; zaak: string; uitleg: string; na: string; loopt: string; vast: string; onbekend: string; knop: string; anders: string; nieuw: string };
const nl: T = {
  titel: 'Prime voor je zaak', seo: 'Zet je zaak bovenaan in je rubriek en provincie voor € 49 per jaar exclusief btw. Betalen gaat via allesis.nl met ING Checkout.', lead: 'Voor € 49 per jaar exclusief btw (€ 59,29 inclusief btw) sta je bovenaan in je rubriek en provincie, met een rood label en een plek op de homepage.',
  zaak: 'Je kiest prime voor', uitleg: 'Je betaalt eenmalig voor 12 maanden, via allesis.nl met ING Checkout. Het wordt niet automatisch verlengd. Je prime plek staat aan zodra de betaling binnen is.',
  na: 'Je hebt nu een gratis prime plek tot {datum}. Je betaalde jaar begint pas daarna, dus je verliest niets.', loopt: 'Prime loopt voor deze zaak tot {datum}. Een extra jaar komt daar bovenop.', vast: 'Deze zaak heeft al een vaste prime plek.', onbekend: 'We vinden deze zaak niet. Kies hem in de lijst.',
  knop: 'Naar betalen', anders: 'Kies een andere zaak', nieuw: 'Staat je zaak nog niet in de lijst? [Meld hem eerst gratis aan](/aanmelden).',
};
export const KOOPTEKST: Record<Taal, T> = {
  nl, vl: { ...nl, nieuw: 'Staat je zaak nog niet in de lijst? [Schrijf hem eerst gratis in](/aanmelden).' },
  de: {
    titel: 'Prime für Ihren Betrieb', seo: 'Ihr Betrieb ganz oben in Rubrik und Region für 49 € pro Jahr zuzüglich MwSt. Bezahlung über allesis.nl mit ING Checkout.', lead: 'Für 49 € pro Jahr zuzüglich MwSt. (59,29 € inklusive niederländischer MwSt.) stehen Sie ganz oben in Ihrer Rubrik und Region, mit rotem Etikett und einem Platz auf der Startseite.',
    zaak: 'Sie buchen Prime für', uitleg: 'Sie zahlen einmalig für 12 Monate, über allesis.nl mit ING Checkout. Es verlängert sich nicht automatisch. Ihr Prime-Platz ist aktiv, sobald die Zahlung eingegangen ist.',
    na: 'Sie haben zurzeit einen kostenlosen Prime-Platz bis zum {datum}. Ihr bezahltes Jahr beginnt erst danach, Sie verlieren also nichts.', loopt: 'Prime läuft für diesen Betrieb bis zum {datum}. Ein weiteres Jahr wird angehängt.', vast: 'Dieser Betrieb hat bereits einen festen Prime-Platz.', onbekend: 'Wir finden diesen Betrieb nicht. Wählen Sie ihn in der Liste.',
    knop: 'Zur Zahlung', anders: 'Anderen Betrieb wählen', nieuw: 'Ihr Betrieb steht noch nicht in der Liste? [Tragen Sie ihn zuerst kostenlos ein](/aanmelden).',
  },
  fr: {
    titel: 'Prime pour votre établissement', seo: 'Votre établissement en tête de sa rubrique et de sa région pour 49 € par an hors TVA. Paiement via allesis.nl avec ING Checkout.', lead: "Pour 49 € par an hors TVA (59,29 € TVA néerlandaise comprise), vous figurez en tête de votre rubrique et de votre région, avec une étiquette rouge et une place sur la page d'accueil.",
    zaak: 'Vous choisissez Prime pour', uitleg: "Vous payez une seule fois pour 12 mois, via allesis.nl avec ING Checkout. Il n'y a pas de prolongation automatique. Votre place Prime est active dès réception du paiement.",
    na: "Vous avez actuellement une place Prime gratuite jusqu'au {datum}. Votre année payée ne commence qu'ensuite, vous ne perdez donc rien.", loopt: "Prime est actif pour cet établissement jusqu'au {datum}. Une année de plus s'y ajoute.", vast: 'Cet établissement a déjà une place Prime fixe.', onbekend: 'Nous ne trouvons pas cet établissement. Choisissez-le dans la liste.',
    knop: 'Vers le paiement', anders: 'Choisir un autre établissement', nieuw: "Votre établissement n'est pas encore dans la liste ? [Inscrivez-le d'abord gratuitement](/aanmelden).",
  },
};
