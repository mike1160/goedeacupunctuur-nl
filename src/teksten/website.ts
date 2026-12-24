import type { Taal } from '@/lib/talen';

/** Aanbod van Allesis: gratis website bij hosting. Voorwaarden gelijk houden aan allesis.nl/gratis-website-bij-hosting. */
export const ALLESIS_WEBSITE = 'https://allesis.nl/gratis-website-bij-hosting';
type T = {
  popKop: string; popTekst: string; popKnop: string; sluit: string;
  menu: string; titel: string; seo: string; lead: string; kort: string; meer: string; knop: string; prijs: string; prijsUitleg: string;
  watKop: string; wat: [string, string][]; stapKop: string; stappen: string[]; letKop: string; let: string[]; wie: string; vraag: string;
};
const nl: T = {
  popKop: 'Heb je zelf een zaak?', popTekst: 'Allesis bouwt gratis een nieuwe website voor je, met reserveringssysteem. Je betaalt alleen de hosting: € 20 per maand exclusief btw, minimaal 12 maanden.', popKnop: 'Bekijk op allesis.nl', sluit: 'Sluiten',
  menu: 'Gratis website', titel: 'Een nieuwe website voor je zaak, gratis gebouwd', seo: 'Allesis bouwt je website met reserveringssysteem gratis bij hosting van € 20 per maand exclusief btw. Voor praktijken, salons, kappers en barbiers.',
  lead: 'Allesis bouwt je website zonder bouwkosten, compleet met reserveringssysteem en beveiliging via Cloudflare. Je betaalt alleen de hosting: € 20 per maand exclusief btw.',
  kort: 'Klanten boeken zelf een afspraak, ook ’s avonds. Je site is beveiligd via Cloudflare en er wordt elke dag een back-up gemaakt.', meer: 'Bekijk wat je krijgt', knop: 'Vraag je website aan op allesis.nl', prijs: '€ 20 per maand', prijsUitleg: 'Exclusief btw (€ 24,20 inclusief btw). De website zelf kost niets.',
  watKop: 'Dit zit erbij', wat: [
    ['Reserveringssysteem', 'Klanten kiezen online een behandeling, dag en tijd.'],
    ['Eigen ontwerp', 'Een site met meer pagina’s in jouw stijl, die op de telefoon net zo goed werkt als op de computer.'],
    ['Cloudflare', 'Bescherming tegen aanvallen die een site platleggen, en tegen robots die je formulieren vol spam zetten.'],
    ['Hosting en beveiliging', 'Snelle hosting, een beveiligde verbinding, updates en elke dag een back-up.'],
    ['Vindbaar in Google en AI', 'De basis voor zoekmachines en voor assistenten als ChatGPT en Gemini is ingebouwd.'],
    ['Webshop of cadeaubonnen', 'Ook een webshop of een koppeling met andere software kan, zolang het binnen 80 uur werk past.'],
    ['Persoonlijke hulp', 'Een vast aanspreekpunt dat je site kent.'],
  ],
  stapKop: 'Zo gaat het', stappen: ['Vraag de website aan op allesis.nl en betaal de hosting per maand of per jaar.', 'Geef je wensen, teksten en foto’s door. Allesis bouwt de site en laat hem eerst aan je zien.', 'Ben je akkoord, dan gaat de site online.'],
  letKop: 'Goed om vooraf te weten', let: ['De hosting loopt minstens 12 maanden. Daarna kun je per jaar opzeggen.', 'Gratis bouwen geldt tot 80 uur werk. Is er meer nodig, dan hoor je dat vooraf en beslis je zelf.', 'De website hoort bij de hosting. Zeg je de hosting op, dan stopt de website. In de eerste 24 maanden kan hij niet naar een ander bedrijf verhuizen.', 'Je domeinnaam blijft altijd van jou.', 'E-mail op je eigen domeinnaam kan erbij voor € 15 per jaar exclusief btw.', 'Allesis kan een aanvraag weigeren.'],
  wie: 'Allesis maakt en beheert ook deze gids. Voor een vermelding in de gids heb je geen website van Allesis nodig.', vraag: 'Eerst iets vragen? [Stuur een bericht](/contact).',
};
export const WEBSITETEKST: Record<Taal, T> = {
  nl, vl: nl,
  de: {
    popKop: 'Haben Sie selbst einen Betrieb?', popTekst: 'Allesis erstellt Ihnen kostenlos eine neue Website mit Buchungssystem. Sie zahlen nur das Hosting: 20 € pro Monat zuzüglich MwSt., mindestens 12 Monate.', popKnop: 'Auf allesis.nl ansehen', sluit: 'Schließen',
    menu: 'Kostenlose Website', titel: 'Eine neue Website für Ihren Betrieb, kostenlos erstellt', seo: 'Allesis erstellt Ihre Website mit Buchungssystem kostenlos beim Hosting für 20 € pro Monat zuzüglich MwSt. Für Praxen, Kosmetikstudios, Friseure und Barbershops.',
    lead: 'Allesis erstellt Ihre Website ohne Baukosten, komplett mit Buchungssystem und Schutz durch Cloudflare. Sie zahlen nur das Hosting: 20 € pro Monat zuzüglich MwSt.',
    kort: 'Kunden buchen ihren Termin selbst, auch abends. Ihre Website ist durch Cloudflare geschützt und wird täglich gesichert.', meer: 'Das ist enthalten', knop: 'Website auf allesis.nl anfragen', prijs: '20 € pro Monat', prijsUitleg: 'Zuzüglich MwSt. (24,20 € inklusive niederländischer MwSt.). Die Website selbst kostet nichts.',
    watKop: 'Das ist enthalten', wat: [
      ['Buchungssystem', 'Kunden wählen online Behandlung, Tag und Uhrzeit.'],
      ['Eigenes Design', 'Eine Website mit mehreren Seiten in Ihrem Stil, die auf dem Handy genauso gut funktioniert wie am Computer.'],
      ['Cloudflare', 'Schutz vor Angriffen, die eine Website lahmlegen, und vor Robotern, die Ihre Formulare mit Spam füllen.'],
      ['Hosting und Sicherheit', 'Schnelles Hosting, eine verschlüsselte Verbindung, Updates und tägliche Backups.'],
      ['Auffindbar bei Google und KI', 'Die Grundlagen für Suchmaschinen und für Assistenten wie ChatGPT und Gemini sind eingebaut.'],
      ['Onlineshop oder Gutscheine', 'Auch ein Onlineshop oder eine Anbindung an andere Software ist möglich, solange es in 80 Arbeitsstunden passt.'],
      ['Persönliche Hilfe', 'Ein fester Ansprechpartner, der Ihre Website kennt.'],
    ],
    stapKop: 'So läuft es ab', stappen: ['Fragen Sie die Website auf allesis.nl an und zahlen Sie das Hosting monatlich oder jährlich. Die Seite dort ist auf Niederländisch.', 'Schicken Sie Wünsche, Texte und Fotos. Allesis erstellt die Website und zeigt sie Ihnen zuerst.', 'Sind Sie einverstanden, geht die Website online.'],
    letKop: 'Gut zu wissen', let: ['Das Hosting läuft mindestens 12 Monate. Danach können Sie jährlich kündigen.', 'Kostenlos sind bis zu 80 Arbeitsstunden. Ist mehr nötig, erfahren Sie das vorher und entscheiden selbst.', 'Die Website gehört zum Hosting. Kündigen Sie das Hosting, endet auch die Website. In den ersten 24 Monaten kann sie nicht zu einem anderen Anbieter umziehen.', 'Ihr Domainname gehört immer Ihnen.', 'E-Mail unter Ihrem eigenen Domainnamen ist für 15 € pro Jahr zuzüglich MwSt. möglich.', 'Allesis kann eine Anfrage ablehnen.'],
    wie: 'Allesis erstellt und betreibt auch dieses Verzeichnis. Für einen Eintrag brauchen Sie keine Website von Allesis.', vraag: 'Haben Sie vorher eine Frage? [Schreiben Sie uns](/contact).',
  },
  fr: {
    popKop: 'Vous avez un établissement ?', popTekst: "Allesis crée gratuitement votre nouveau site, avec système de réservation. Vous ne payez que l'hébergement : 20 € par mois hors TVA, pendant 12 mois au minimum.", popKnop: 'Voir sur allesis.nl', sluit: 'Fermer',
    menu: 'Site web gratuit', titel: 'Un nouveau site pour votre établissement, créé gratuitement', seo: 'Allesis crée gratuitement votre site avec système de réservation, avec un hébergement à 20 € par mois hors TVA. Pour cabinets, instituts, coiffeurs et barbiers.',
    lead: "Allesis crée votre site sans frais de réalisation, avec un système de réservation et la protection de Cloudflare. Vous ne payez que l'hébergement : 20 € par mois hors TVA.",
    kort: 'Vos clients réservent eux-mêmes, même le soir. Votre site est protégé par Cloudflare et sauvegardé chaque jour.', meer: 'Voir ce qui est compris', knop: 'Demander votre site sur allesis.nl', prijs: '20 € par mois', prijsUitleg: 'Hors TVA (24,20 € TVA néerlandaise comprise). Le site lui-même ne coûte rien.',
    watKop: 'Ce qui est compris', wat: [
      ['Système de réservation', "Vos clients choisissent en ligne un soin, un jour et une heure."],
      ['Design personnel', "Un site de plusieurs pages dans votre style, aussi agréable sur téléphone que sur ordinateur."],
      ['Cloudflare', 'Une protection contre les attaques qui bloquent un site et contre les robots qui remplissent vos formulaires de spam.'],
      ['Hébergement et sécurité', 'Un hébergement rapide, une connexion sécurisée, des mises à jour et une sauvegarde chaque jour.'],
      ['Visible sur Google et les IA', 'Les bases pour les moteurs de recherche et les assistants comme ChatGPT et Gemini sont intégrées.'],
      ['Boutique ou bons cadeaux', "Une boutique en ligne ou une liaison avec un autre logiciel est possible, dans la limite de 80 heures de travail."],
      ['Aide personnelle', 'Un interlocuteur fixe qui connaît votre site.'],
    ],
    stapKop: 'Comment ça se passe', stappen: ["Demandez le site sur allesis.nl et payez l'hébergement par mois ou par an. La page y est en néerlandais.", "Envoyez vos souhaits, vos textes et vos photos. Allesis crée le site et vous le montre d'abord.", 'Si vous êtes d’accord, le site est mis en ligne.'],
    letKop: 'Bon à savoir', let: ["L'hébergement dure au moins 12 mois. Ensuite, vous pouvez résilier chaque année.", "La création est gratuite jusqu'à 80 heures de travail. S'il en faut plus, vous le savez à l'avance et vous décidez.", "Le site est lié à l'hébergement. Si vous résiliez l'hébergement, le site s'arrête. Pendant les 24 premiers mois, il ne peut pas être transféré chez un autre prestataire.", 'Votre nom de domaine vous appartient toujours.', "L'e-mail avec votre propre nom de domaine est possible pour 15 € par an hors TVA.", 'Allesis peut refuser une demande.'],
    wie: "Allesis crée et gère aussi ce guide. Vous n'avez pas besoin d'un site d'Allesis pour figurer dans le guide.", vraag: "Une question d'abord ? [Écrivez-nous](/contact).",
  },
};
