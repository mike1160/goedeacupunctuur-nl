import { HTMLTAAL, vul, type Taal } from '@/lib/talen';
import { isZorg, RUBRIEKEN, type Rubriek } from '@/lib/site';

/**
 * Teksten per rubriek. Een paar woorden per rubriek vullen de vaste zinnen van een taal,
 * zodat vijf rubrieken in vier talen kort en gelijk blijven.
 */
type Woorden = {
  /** naam op de schakelaar */ naam: string;
  /** bijvoorbeeld 'acupuncturist' en 'acupuncturisten'; in het Frans met lidwoord bij enk */ enk: string; meerv: string;
  /** hoe we een vermelding noemen: praktijk, salon, zaak */ een: string; meer: string;
  /** '... is een <wat> in ...', met lidwoord */ wat: string;
  h1: string; kies: string; gooi: string;
};
type Zinnen = {
  schakel: string; titel: string; alle: string; bij: string; seo: string; lead: string;
  land: string; landSeo: string; landLead: string;
  regio: string; regioSeo: string; regioEen: string; regioMeer: string; regioGeen: string; dichtbij: string;
  aantal: [string, string]; aantalLeeg: string; kiesKop: string; kaart: string; tip: string; inland: string; prime: string; adressen: string; en: [string, string];
  /** pagina van een plaats */ stad: string; stadSeo: string; stadEen: string; stadMeer: string; stadBuurt: string; stadKop: string; steden: string;
};

const NL_Z: Zinnen = {
  schakel: 'Kies een rubriek', titel: '{Kaal} vinden bij jou in de buurt', alle: 'Alle {meerv}', bij: '{Meerv} bij {plaats}',
  seo: '{Meerv} in Nederland, België en Duitsland. Zoek op je woonplaats en zie welke {een} het dichtst bij je zit, met adres en website.',
  lead: 'Vind {enk} bij jou in de buurt, in Nederland, België en Duitsland.',
  land: '{Kaal} vinden {inLand}', landSeo: '{Meerv} {inLand}: bekijk ze per regio, op de kaart en op afstand van je woonplaats.', landLead: 'Er {staan} {aantal} {inLand} in de gids. Tik op de kaart of kies een regio.',
  regio: '{Kaal} {inRegio}', regioSeo: '{Meerv} {inRegio}, in en rond {steden}. Met adres, website en aanbod.', regioEen: 'Er staat 1 {een} {inRegio} in de gids, in {plaatsen}.', regioMeer: 'Er staan {n} {meer} {inRegio} in de gids, in {plaatsen}.', regioGeen: 'Er staan nog geen {meer} {inRegio} in de gids. Dit zijn de dichtstbijzijnde, gerekend vanaf {stad}.', dichtbij: 'Dichtbij',
  aantal: ['1 {een}', '{n} {meer}'], aantalLeeg: 'nog geen {meer}', kiesKop: 'Waar let je op?', kaart: 'Kaart van {land} met {meerv}', tip: 'Kijk op de website voor prijzen en openingstijden.', inland: 'Per land', prime: 'Prime', adressen: '{n} adressen', en: ['staat', 'staan'],
  stad: 'in {plaats}', stadSeo: '{Meerv} in {plaats} en omgeving: {namen}. Met adres, website en afstand.', stadEen: 'In {plaats} staat 1 {een} in de gids: {namen}.', stadMeer: 'In {plaats} staan {n} {meer} in de gids: {namen}.', stadBuurt: 'Binnen 30 kilometer vind je er nog {m}.', stadKop: 'In de buurt van {plaats}', steden: 'Per plaats',
};
const NL: Record<Rubriek, Woorden> = {
  acupunctuur: { naam: 'Acupunctuur', enk: 'een acupuncturist', meerv: 'acupuncturisten', een: 'praktijk', meer: 'praktijken', wat: 'een praktijk voor acupunctuur', h1: 'Raak het juiste punt.', gooi: 'Gooi een naald', kies: 'Vraag naar de opleiding en het lidmaatschap van een beroepsvereniging. Dat laatste bepaalt vaak ook of je verzekering meebetaalt.' },
  massage: { naam: 'Massage', enk: 'een massagepraktijk', meerv: 'massagepraktijken', een: 'praktijk', meer: 'praktijken', wat: 'een massagepraktijk', h1: 'Even helemaal los.', gooi: 'Gooi een massagestok', kies: 'Vertel vooraf welke druk je prettig vindt en waar je last van hebt. Ben je zwanger, gebruik je bloedverdunners of heb je pas een operatie gehad? Overleg dan eerst met je arts.' },
  schoonheid: { naam: 'Schoonheid', enk: 'een schoonheidssalon', meerv: 'schoonheidssalons', een: 'salon', meer: 'salons', wat: 'een schoonheidssalon', h1: 'Tijd voor jezelf.', gooi: 'Gooi een lippenstift', kies: 'Vraag welke producten de salon gebruikt en meld allergieën vooraf. Laat bij permanente make-up of een peeling eerst voorbeelden van eerder werk zien. Voor een huidprobleem ga je naar je huisarts of een huidtherapeut.' },
  kappers: { naam: 'Kappers', enk: 'een kapper of dameskapsalon', meerv: 'kappers en dameskapsalons', een: 'kapsalon', meer: 'kapsalons', wat: 'een kapsalon', h1: 'Haar zoals jij het wilt.', gooi: 'Gooi een schaar', kies: 'Neem een foto mee van wat je mooi vindt en vraag vooraf wat het kost, vooral bij kleuren. Ben je gevoelig voor haarverf? Vraag dan twee dagen eerder om een test op je huid. Heb je krullen, kies dan een kapper die daar ervaring mee heeft.' },
  barbiers: { naam: 'Barbiers', enk: 'een barbier of herenkapper', meerv: 'barbiers en herenkappers', een: 'zaak', meer: 'zaken', wat: 'een herenkapper en barbier', h1: 'Strak in de scheerlijn.', gooi: 'Gooi een barbierspaal', kies: 'Kijk op de website of je een afspraak nodig hebt of zo kunt binnenlopen. Wil je een fade of een baardmodel, bekijk dan eerst foto’s van hun werk. Bij het scheren hoort voor elke klant een nieuw mesje.' },
};
const VL: Record<Rubriek, Woorden> = {
  ...NL,
  acupunctuur: { ...NL.acupunctuur, kies: 'Vraag naar de opleiding en het lidmaatschap van een beroepsvereniging. Dat laatste bepaalt vaak ook of je ziekenfonds tussenkomt.' },
};
const VL_Z: Zinnen = {
  ...NL_Z, titel: '{Kaal} vinden in je buurt', seo: '{Meerv} in België, Nederland en Duitsland. Zoek op je gemeente en zie welke {een} het dichtst bij je ligt, met adres en website.', lead: 'Vind {enk} in je buurt, in België, Nederland en Duitsland.',
  landSeo: '{Meerv} {inLand}: bekijk ze per regio, op de kaart en op afstand van je gemeente.', tip: 'Kijk op de website voor prijzen en openingsuren.',
};

const DE_Z: Zinnen = {
  schakel: 'Rubrik wählen', titel: '{Meerv} in Ihrer Nähe', alle: 'Alle {meerv}', bij: '{Meerv} in der Nähe von {plaats}',
  seo: '{Meerv} in Deutschland, den Niederlanden und Belgien. Suchen Sie nach Ihrem Wohnort und sehen Sie, wer am nächsten liegt, mit Adresse und Website.',
  lead: 'Finden Sie {enk} in Ihrer Nähe, in Deutschland, den Niederlanden und Belgien.',
  land: '{Meerv} {inLand}', landSeo: '{Meerv} {inLand}: nach Region, auf der Karte und nach Entfernung von Ihrem Wohnort.', landLead: 'Im Verzeichnis {staan} {aantal} {inLand}. Tippen Sie auf die Karte oder wählen Sie eine Region.',
  regio: '{Meerv} {inRegio}', regioSeo: '{Meerv} {inRegio}, in und um {steden}. Mit Adresse, Website und Angebot.', regioEen: 'Im Verzeichnis steht 1 {een} {inRegio}, in {plaatsen}.', regioMeer: 'Im Verzeichnis stehen {n} {meer} {inRegio}, in {plaatsen}.', regioGeen: 'Im Verzeichnis stehen noch keine {meer} {inRegio}. Das sind die nächstgelegenen, gemessen ab {stad}.', dichtbij: 'In der Nähe',
  aantal: ['1 {een}', '{n} {meer}'], aantalLeeg: 'noch keine {meer}', kiesKop: 'Worauf achten Sie?', kaart: 'Karte mit {meerv}: {land}', tip: 'Preise und Öffnungszeiten finden Sie auf der Website.', inland: 'Nach Land', prime: 'Prime', adressen: '{n} Adressen', en: ['steht', 'stehen'],
  stad: 'in {plaats}', stadSeo: '{Meerv} in {plaats} und Umgebung: {namen}. Mit Adresse, Website und Entfernung.', stadEen: 'In {plaats} steht 1 {een} im Verzeichnis: {namen}.', stadMeer: 'In {plaats} stehen {n} {meer} im Verzeichnis: {namen}.', stadBuurt: 'Im Umkreis von 30 Kilometern finden Sie noch {m}.', stadKop: 'In der Nähe von {plaats}', steden: 'Nach Ort',
};
const DE: Record<Rubriek, Woorden> = {
  acupunctuur: { naam: 'Akupunktur', enk: 'eine Akupunkturpraxis', meerv: 'Akupunkturpraxen', een: 'Praxis', meer: 'Praxen', wat: 'eine Praxis für Akupunktur', h1: 'Genau auf den Punkt.', gooi: 'Nadel werfen', kies: 'Fragen Sie nach Ausbildung und Qualifikation. Davon hängt oft auch ab, ob Ihre Kasse oder Versicherung zahlt.' },
  massage: { naam: 'Massage', enk: 'eine Massagepraxis', meerv: 'Massagepraxen', een: 'Praxis', meer: 'Praxen', wat: 'eine Massagepraxis', h1: 'Einfach mal loslassen.', gooi: 'Massagestab werfen', kies: 'Sagen Sie vorher, welcher Druck Ihnen angenehm ist und wo es zwickt. Sind Sie schwanger, nehmen Sie Blutverdünner oder wurden Sie gerade operiert? Dann fragen Sie zuerst ärztlich nach.' },
  schoonheid: { naam: 'Kosmetik', enk: 'ein Kosmetikstudio', meerv: 'Kosmetikstudios', een: 'Studio', meer: 'Studios', wat: 'ein Kosmetikstudio', h1: 'Zeit für Sie.', gooi: 'Lippenstift werfen', kies: 'Fragen Sie, welche Produkte verwendet werden, und nennen Sie Allergien vorab. Lassen Sie sich bei Permanent Make-up oder einem Peeling zuerst frühere Arbeiten zeigen. Hautprobleme gehören in die Arztpraxis.' },
  kappers: { naam: 'Friseure', enk: 'einen Friseur für Damen und die ganze Familie', meerv: 'Friseure und Damensalons', een: 'Salon', meer: 'Salons', wat: 'ein Friseursalon', h1: 'Haare, wie Sie sie mögen.', gooi: 'Schere werfen', kies: 'Nehmen Sie ein Foto mit und fragen Sie vorher nach dem Preis, vor allem beim Färben. Reagieren Sie empfindlich auf Haarfarbe? Bitten Sie zwei Tage vorher um einen Hauttest. Bei Locken lohnt sich ein Salon mit Erfahrung.' },
  barbiers: { naam: 'Barbershops', enk: 'einen Barbershop oder Herrenfriseur', meerv: 'Barbershops und Herrenfriseure', een: 'Barbershop', meer: 'Barbershops', wat: 'ein Herrenfriseur und Barbershop', h1: 'Klare Kante.', gooi: 'Barbierstab werfen', kies: 'Sehen Sie auf der Website nach, ob Sie einen Termin brauchen oder einfach vorbeikommen können. Für einen Fade oder eine Bartform lohnt ein Blick auf Fotos früherer Arbeiten. Bei der Rasur gehört für jeden Kunden eine neue Klinge dazu.' },
};

const FR_Z: Zinnen = {
  schakel: 'Choisir une rubrique', titel: '{Meerv} près de chez vous', alle: 'Tous les {meerv}', bij: '{Meerv} près de {plaats}',
  seo: '{Meerv} en Belgique, aux Pays-Bas et en Allemagne. Cherchez par commune et voyez qui est le plus proche, avec adresse et site web.',
  lead: 'Trouvez {enk} près de chez vous, en Belgique, aux Pays-Bas et en Allemagne.',
  land: '{Meerv} {inLand}', landSeo: '{Meerv} {inLand} : par région, sur la carte et par distance depuis votre commune.', landLead: 'Le guide compte {aantal} {inLand}. Touchez la carte ou choisissez une région.',
  regio: '{Meerv} {inRegio}', regioSeo: '{Meerv} {inRegio}, à {steden} et environs. Adresse, site web et prestations.', regioEen: 'Le guide compte 1 {een} {inRegio}, à {plaatsen}.', regioMeer: 'Le guide compte {n} {meer} {inRegio}, à {plaatsen}.', regioGeen: 'Le guide ne compte pas encore de {een} {inRegio}. Voici les adresses les plus proches, en partant de {stad}.', dichtbij: 'À proximité',
  aantal: ['1 {een}', '{n} {meer}'], aantalLeeg: 'pas encore de {een}', kiesKop: 'À quoi faire attention ?', kaart: 'Carte des {meerv} : {land}', tip: 'Les tarifs et les horaires figurent sur le site web.', inland: 'Par pays', prime: 'Prime', adressen: '{n} adresses', en: ['', ''],
  stad: 'à {plaats}', stadSeo: '{Meerv} à {plaats} et environs : {namen}. Adresse, site web et distance.', stadEen: 'À {plaats}, le guide compte 1 {een} : {namen}.', stadMeer: 'À {plaats}, le guide compte {n} {meer} : {namen}.', stadBuurt: 'Dans un rayon de 30 kilomètres, vous en trouverez encore {m}.', stadKop: 'Près de {plaats}', steden: 'Par commune',
};
const FR: Record<Rubriek, Woorden> = {
  acupunctuur: { naam: 'Acupuncture', enk: 'un acupuncteur', meerv: 'acupuncteurs', een: 'cabinet', meer: 'cabinets', wat: "cabinet d'acupuncture", h1: 'Visez juste.', gooi: 'Lancer une aiguille', kies: "Renseignez-vous sur la formation et l'affiliation à une association professionnelle. Celle-ci détermine souvent si votre mutualité intervient." },
  massage: { naam: 'Massage', enk: 'un cabinet de massage', meerv: 'cabinets de massage', een: 'cabinet', meer: 'cabinets', wat: 'cabinet de massage', h1: 'Lâchez prise.', gooi: 'Lancer un bâton de massage', kies: "Dites d'abord quelle pression vous convient et où vous êtes tendu. Vous êtes enceinte, vous prenez des anticoagulants ou vous venez d'être opéré ? Demandez l'avis de votre médecin." },
  schoonheid: { naam: 'Beauté', enk: 'un institut de beauté', meerv: 'instituts de beauté', een: 'institut', meer: 'instituts', wat: 'institut de beauté', h1: 'Du temps pour vous.', gooi: 'Lancer un rouge à lèvres', kies: 'Demandez quels produits sont utilisés et signalez vos allergies. Pour un maquillage permanent ou un peeling, demandez à voir des réalisations. Pour un problème de peau, consultez votre médecin.' },
  kappers: { naam: 'Coiffeurs', enk: 'un coiffeur ou un salon pour dames', meerv: 'coiffeurs et salons pour dames', een: 'salon', meer: 'salons', wat: 'salon de coiffure', h1: 'Des cheveux à votre goût.', gooi: 'Lancer des ciseaux', kies: 'Apportez une photo et demandez le prix avant de commencer, surtout pour une couleur. Votre peau réagit aux colorations ? Demandez un test deux jours avant. Pour des cheveux bouclés, choisissez un salon qui en a l’habitude.' },
  barbiers: { naam: 'Barbiers', enk: 'un barbier ou un coiffeur pour hommes', meerv: 'barbiers et coiffeurs pour hommes', een: 'barbier', meer: 'barbiers', wat: 'coiffeur pour hommes et barbier', h1: 'Net et sans bavure.', gooi: 'Lancer une enseigne de barbier', kies: "Vérifiez sur le site s'il faut un rendez-vous ou si l'on peut passer librement. Pour un dégradé ou une barbe taillée, regardez d'abord des photos de leur travail. Le rasage se fait avec une lame neuve pour chaque client." },
};

const ALLES: Record<Taal, [Zinnen, Record<Rubriek, Woorden>]> = { nl: [NL_Z, NL], vl: [VL_Z, VL], de: [DE_Z, DE], fr: [FR_Z, FR] };
const groot = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Alle teksten van een rubriek in een taal. */
export function rubriek(r: Rubriek, taal: Taal) {
  const [z, woorden] = ALLES[taal];
  const w = woorden[r];
  const vast = { ...w, Meerv: groot(w.meerv), Kaal: groot(w.enk.replace(/^een /, '')) };
  const maak = (s: string) => (x: Record<string, string | number> = {}) => vul(s, { ...vast, ...x });
  const aantal = (n: number) => (n ? vul(z.aantal[n === 1 ? 0 : 1], { ...vast, n }) : vul(z.aantalLeeg, vast));
  return {
    ...w, schakel: z.schakel, kiesKop: z.kiesKop, tip: z.tip, dichtbij: z.dichtbij, aantal, prime: z.prime,
    titel: maak(z.titel)(), alle: maak(z.alle)(), seo: maak(z.seo)(), lead: maak(z.lead)(), Meerv: vast.Meerv,
    bij: maak(z.bij), kaart: maak(z.kaart), land: maak(z.land), landSeo: maak(z.landSeo), regio: maak(z.regio), regioSeo: maak(z.regioSeo),
    landLead: (inLand: string, n: number) => maak(z.landLead)({ inLand, aantal: aantal(n), staan: z.en[n === 1 ? 0 : 1] }),
    steden: z.steden, inStad: maak(z.stad), stadKop: maak(z.stadKop), stadSeo: maak(z.stadSeo),
    stadLead: (n: number, m: number, plaats: string, namen: string) => maak(n > 1 ? z.stadMeer : z.stadEen)({ n, plaats, namen }) + (m ? ` ${maak(z.stadBuurt)({ m })}` : ''),
    regioLead: (n: number, x: Record<string, string>) => maak(n > 1 ? z.regioMeer : n ? z.regioEen : z.regioGeen)({ ...x, n }),
  };
}
export const adressen = (n: number, taal: Taal) => vul(ALLES[taal][0].adressen, { n });
/** 'een praktijk voor acupunctuur en massage', of de losse omschrijvingen achter elkaar. */
export function watIsHet(rs: Rubriek[], taal: Taal) {
  const w = ALLES[taal][1];
  const zorg = rs.filter(isZorg);
  const samen = zorg.length === 2 ? [`${w.acupunctuur.wat} ${{ nl: 'en', vl: 'en', de: 'und', fr: 'et' }[taal]} ${taal === 'de' ? 'Massage' : 'massage'}`] : zorg.map((r) => w[r].wat);
  return new Intl.ListFormat(HTMLTAAL[taal]).format([...samen, ...rs.filter((r) => !isZorg(r)).map((r) => w[r].wat)]);
}
/** De namen op de schakelaar, ook voor het aanmeldformulier. */
export const namen = (taal: Taal) => Object.fromEntries(RUBRIEKEN.map((r) => [r, ALLES[taal][1][r].naam])) as Record<Rubriek, string>;
