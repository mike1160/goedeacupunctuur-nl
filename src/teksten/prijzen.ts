import type { Taal } from '@/lib/talen';

export type PrijsTekst = {
  titel: string; seo: string; lead: string; basis: string; prime: string; gratis: string; daarna: string; vraag: string; primePrijs: string; knop: string; knopPrime: string;
  basisPunten: string[]; primePunten: string[]; hoeKop: string; hoe: string[];
  einde: string; verlengKop: string; verleng: string; verlengKnop: string; verlengd: string;
};
const nl: PrijsTekst = {
  titel: 'Wat kost een vermelding?', seo: 'Een basisvermelding is de eerste 12 maanden gratis en kost daarna € 19 per jaar exclusief btw. Het stopt vanzelf als je niet verlengt.', lead: 'Het eerste jaar is gratis. Daarna beslis je zelf of je € 19 per jaar wilt betalen.',
  basis: 'Basis', prime: 'Prime', gratis: 'Eerste 12 maanden gratis', daarna: 'Daarna € 19 per jaar, exclusief btw (€ 22,99 inclusief 21% btw)', vraag: '€ 49 per jaar', primePrijs: 'Exclusief btw (€ 59,29 inclusief 21% btw). Je gewone vermelding zit erbij in', knop: 'Meld je gratis aan', knopPrime: 'Neem prime',
  basisPunten: ['Eigen pagina in vier talen', 'Link naar je website', 'Punt op de kaart', 'Meer rubrieken tegelijk, bijvoorbeeld acupunctuur en massage', 'Zelf aanpassen en altijd afmelden'],
  primePunten: ['Alles van Basis', 'Bovenaan in je rubriek en regio', 'Eigen plek op de homepage', 'Herkenbaar aan het rode label'],
  hoeKop: 'Zo werkt betalen', hoe: ['Je vult bij het aanmelden geen betaalgegevens in.', 'Verlengen doe je zelf, via je persoonlijke link. We schrijven nooit automatisch iets af.', 'Verleng je niet? Dan verdwijnt je vermelding na 12 maanden uit de gids en betaal je niets.', 'Afrekenen gaat via allesis.nl, met ING Checkout. Allesis maakt en beheert deze gids.'],
  einde: 'Je vermelding loopt tot en met {datum}.', verlengKop: 'Vermelding verlengen', verleng: 'Eén jaar extra kost € 19 exclusief btw (€ 22,99 inclusief btw). Het jaar komt boven op je huidige einddatum. Het wordt niet automatisch verlengd.', verlengKnop: 'Verleng met 1 jaar', verlengd: 'Je betaling is ontvangen en je vermelding is verlengd.',
};
const de: PrijsTekst = {
  titel: 'Was kostet ein Eintrag?', seo: 'Ein Basis-Eintrag ist 12 Monate kostenlos und kostet danach 19 € pro Jahr zuzüglich MwSt. Ohne Verlängerung endet er von selbst.', lead: 'Das erste Jahr ist kostenlos. Danach entscheiden Sie selbst, ob Sie 19 € pro Jahr zahlen möchten.',
  basis: 'Basis', prime: 'Prime', gratis: 'Die ersten 12 Monate kostenlos', daarna: 'Danach 19 € pro Jahr zuzüglich MwSt. (22,99 € inklusive 21 % niederländischer MwSt.)', vraag: '49 € pro Jahr', primePrijs: 'Zuzüglich MwSt. (59,29 € inklusive 21 % niederländischer MwSt.). Ihr normaler Eintrag ist enthalten', knop: 'Kostenlos eintragen', knopPrime: 'Prime buchen',
  basisPunten: ['Eigene Seite in vier Sprachen', 'Link zu Ihrer Website', 'Punkt auf der Karte', 'Mehrere Rubriken zugleich, zum Beispiel Akupunktur und Massage', 'Selbst ändern und jederzeit abmelden'],
  primePunten: ['Alles aus Basis', 'Ganz oben in Ihrer Rubrik und Region', 'Eigener Platz auf der Startseite', 'Erkennbar am roten Etikett'],
  hoeKop: 'So funktioniert die Bezahlung', hoe: ['Beim Eintragen geben Sie keine Zahlungsdaten an.', 'Sie verlängern selbst über Ihren persönlichen Link. Wir buchen nie automatisch ab.', 'Sie verlängern nicht? Dann verschwindet Ihr Eintrag nach 12 Monaten und Sie zahlen nichts.', 'Bezahlt wird über allesis.nl mit ING Checkout. Allesis erstellt und betreibt dieses Verzeichnis.'],
  einde: 'Ihr Eintrag läuft bis einschließlich {datum}.', verlengKop: 'Eintrag verlängern', verleng: 'Ein weiteres Jahr kostet 19 € zuzüglich MwSt. (22,99 € inklusive MwSt.). Das Jahr wird an Ihr jetziges Enddatum angehängt. Es verlängert sich nicht automatisch.', verlengKnop: 'Um 1 Jahr verlängern', verlengd: 'Ihre Zahlung ist eingegangen und Ihr Eintrag wurde verlängert.',
};
const fr: PrijsTekst = {
  titel: 'Combien coûte une inscription ?', seo: "L'inscription Basis est gratuite pendant 12 mois, puis coûte 19 € par an hors TVA. Elle s'arrête d'elle-même si vous ne la prolongez pas.", lead: 'La première année est gratuite. Ensuite, vous décidez vous-même si vous voulez payer 19 € par an.',
  basis: 'Basis', prime: 'Prime', gratis: 'Gratuit les 12 premiers mois', daarna: 'Ensuite 19 € par an hors TVA (22,99 € avec 21 % de TVA)', vraag: '49 € par an', primePrijs: "Hors TVA (59,29 € avec 21 % de TVA). L'inscription ordinaire est comprise", knop: 'Inscrivez-vous gratuitement', knopPrime: 'Choisir Prime',
  basisPunten: ['Votre page en quatre langues', 'Un lien vers votre site', 'Un point sur la carte', "Plusieurs rubriques à la fois, par exemple l'acupuncture et le massage", 'Modification par vous-même et retrait à tout moment'],
  primePunten: ['Tout ce que contient Basis', 'En tête de votre rubrique et de votre région', "Votre place sur la page d'accueil", "Reconnaissable à l'étiquette rouge"],
  hoeKop: 'Comment se passe le paiement', hoe: ["Vous ne donnez aucune donnée de paiement à l'inscription.", 'Vous prolongez vous-même via votre lien personnel. Nous ne prélevons jamais rien automatiquement.', 'Vous ne prolongez pas ? Votre inscription disparaît après 12 mois et vous ne payez rien.', 'Le paiement passe par allesis.nl, avec ING Checkout. Allesis crée et gère ce guide.'],
  einde: "Votre inscription est valable jusqu'au {datum} inclus.", verlengKop: "Prolonger l'inscription", verleng: "Une année de plus coûte 19 € hors TVA (22,99 € TVA comprise). Elle s'ajoute à votre date de fin actuelle. Il n'y a pas de prolongation automatique.", verlengKnop: "Prolonger d'un an", verlengd: 'Votre paiement est reçu et votre inscription est prolongée.',
};
export const PRIJSTEKST: Record<Taal, PrijsTekst> = { nl, vl: { ...nl, knop: 'Schrijf je gratis in', hoe: ['Je vult bij het inschrijven geen betaalgegevens in.', ...nl.hoe.slice(1)] }, de, fr };
