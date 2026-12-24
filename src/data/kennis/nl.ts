import { PAKKETRIJEN } from './verzekeraars';
import type { Deel } from '@/teksten/nl';

/** `id` is in elke taal gelijk; `slug` is het adres in die taal. */
export type Artikel = { id: string; slug: string; titel: string; kort: string; seo: string; delen: Deel[]; bronnen?: [string, string][] };

const COCHRANE_RUG: [string, string] = ['Cochrane: acupunctuur bij chronische lage rugpijn (2020)', 'https://pubmed.ncbi.nlm.nih.gov/33306198/'];
const COCHRANE_MIGRAINE: [string, string] = ['Cochrane: acupunctuur om migraine te voorkomen (2016)', 'https://pubmed.ncbi.nlm.nih.gov/27351677/'];
const NCCIH: [string, string] = ['NCCIH: Acupuncture, effectiveness and safety (Engels)', 'https://www.nccih.nih.gov/health/acupuncture'];
const WKKGZ: [string, string] = ['Ondernemersplein: kwaliteit, klachten en geschillen in de zorg', 'https://ondernemersplein.overheid.nl/kwaliteit-klachten-en-geschillen-de-zorg-wkkgz'];
const ZORGWIJZER: [string, string] = ['Zorgwijzer: vergoeding acupunctuur', 'https://www.zorgwijzer.nl/vergoeding/acupunctuur'];

const nl: Artikel[] = [
  {
    id: 'wat-is-acupunctuur', slug: 'wat-is-acupunctuur', titel: 'Wat is acupunctuur?', kort: 'Waar het vandaan komt en hoe het idee erachter werkt.',
    seo: 'Acupunctuur is een behandeling uit de Traditionele Chinese Geneeskunde met dunne naalden op vaste punten. Lees over qi, meridianen en de moderne blik.',
    delen: [
      { kop: 'In het kort', p: ['Acupunctuur is een behandelwijze waarbij een behandelaar heel dunne naalden in de huid prikt, op vaste punten van het lichaam. De methode is een onderdeel van de Traditionele Chinese Geneeskunde en wordt al meer dan tweeduizend jaar beschreven.'] },
      { kop: 'Het Chinese idee: qi en meridianen', p: ['Volgens de Chinese geneeskunde stroomt er levensenergie, qi, door banen in het lichaam. Die banen heten meridianen. Als de stroom uit balans is, zou je klachten krijgen. Met naalden op punten langs een meridiaan probeert de acupuncturist het evenwicht te herstellen.', 'Qi en meridianen zijn begrippen uit een traditie. Ze zijn niet aangetoond als lichamelijke structuren.'] },
      { kop: 'De moderne blik', p: ['Onderzoekers kijken vooral naar het effect van de prik op zenuwen, spieren en pijnverwerking in de hersenen. Ook aandacht, rust en verwachting spelen waarschijnlijk een rol. Hoe groot elk aandeel is, staat niet vast.'] },
      { kop: 'Verschillende vormen', lijst: ['Lichaamsacupunctuur: naalden op punten verspreid over het lichaam.', 'Ooracupunctuur: kleine naaldjes of zaadjes op punten in de oorschelp.', 'Elektro-acupunctuur: een zwak stroompje tussen twee naalden.', 'Moxa: een punt wordt verwarmd met smeulend bijvoetkruid.', 'Japanse acupunctuur: vaak dunnere naalden en lichter geprikt.'] },
    ], bronnen: [NCCIH],
  },
  {
    id: 'hoe-verloopt-een-behandeling', slug: 'hoe-verloopt-een-behandeling', titel: 'Hoe verloopt een behandeling?', kort: 'Van het eerste gesprek tot het gevoel achteraf.',
    seo: 'Wat gebeurt er bij de acupuncturist? Zo verloopt de intake, het prikken en de tijd erna. Met tips om je voor te bereiden.',
    delen: [
      { kop: 'Het eerste gesprek', p: ['De eerste keer begint met een gesprek over je klachten, je medische voorgeschiedenis, medicijnen, slaap en leefstijl. Veel behandelaars voelen ook je pols en bekijken je tong, zoals gebruikelijk is in de Chinese geneeskunde. Reken op een uur of langer.'] },
      { kop: 'Het prikken', p: ['Je ligt meestal op een behandeltafel. De behandelaar plaatst een aantal naalden, die vaak twintig tot dertig minuten blijven zitten. Je kunt een klein prikje voelen en daarna een zwaar, warm of tintelend gevoel. Naalden horen steriel te zijn en worden na één keer weggegooid.'] },
      { kop: 'Na afloop', p: ['Sommige mensen voelen zich ontspannen, anderen moe of licht in het hoofd. Sta rustig op en wacht even voor je gaat autorijden als je je niet fit voelt. Een klein blauw plekje kan voorkomen.'] },
      { kop: 'Zo bereid je je voor', lijst: ['Eet iets lichts van tevoren, kom niet met een lege maag.', 'Draag makkelijke kleding die je kunt oprollen.', 'Neem een lijst mee van je medicijnen.', 'Schrijf op wat je wilt vragen en wat je wilt bereiken.', 'Spreek af na hoeveel keer jullie bekijken of het helpt.'] },
    ],
  },
  {
    id: 'wat-zegt-onderzoek', slug: 'wat-zegt-onderzoek', titel: 'Wat zegt onderzoek over acupunctuur?', kort: 'Waar aanwijzingen voor zijn en waar de twijfel zit.',
    seo: 'Helpt acupunctuur? Een eerlijk overzicht van onderzoek bij lage rugpijn en migraine, met de bronnen erbij.',
    delen: [
      { kop: 'Het eerlijke antwoord', p: ['Voor sommige pijnklachten zijn er aanwijzingen dat acupunctuur verlichting geeft. Het verschil met een nepbehandeling is in onderzoek vaak klein. Voor veel andere klachten is er te weinig goed onderzoek om er iets zeker over te zeggen.'] },
      { kop: 'Chronische lage rugpijn', p: ['Een groot overzicht van Cochrane uit 2020 bekeek 33 onderzoeken met ruim 8.000 deelnemers. Mensen die acupunctuur kregen hadden kort na de behandeling minder pijn dan mensen zonder behandeling. Vergeleken met nepacupunctuur was het verschil te klein om in het dagelijks leven veel uit te maken.'] },
      { kop: 'Migraine', p: ['Een Cochrane-overzicht uit 2016 vond dat acupunctuur het aantal migraineaanvallen kan verminderen. Ook hier was het verschil met nepacupunctuur klein.'] },
      { kop: 'Waarom is dit lastig te onderzoeken?', p: ['Een nepnaald is moeilijk te maken. Ook een lichte prik op een willekeurige plek kan iets doen. De behandelaar weet bovendien altijd of hij echt prikt. Daardoor lopen conclusies uiteen.'] },
      { kop: 'Wat betekent dit voor jou?', p: ['Zie acupunctuur als aanvulling, niet als vervanging van zorg door je arts. Spreek vooraf af wat je wilt bereiken en stop als je na een aantal keer niets merkt. Wees voorzichtig met iedereen die genezing belooft, zeker bij ernstige ziekten.'] },
    ], bronnen: [COCHRANE_RUG, COCHRANE_MIGRAINE, NCCIH],
  },
  {
    id: 'is-acupunctuur-veilig', slug: 'is-acupunctuur-veilig', titel: 'Is acupunctuur veilig?', kort: 'Bijwerkingen en situaties waarin je extra moet opletten.',
    seo: 'Welke bijwerkingen heeft acupunctuur en wanneer moet je oppassen? Over zwangerschap, bloedverdunners, een pacemaker en hygiëne.',
    delen: [
      { kop: 'Wat vaker voorkomt', p: ['Een blauwe plek, een druppel bloed, een gevoelige prikplek of vermoeidheid. Dat gaat meestal snel over.'] },
      { kop: 'Wat zelden voorkomt', p: ['Ernstige complicaties zijn zeldzaam, maar bestaan. Voorbeelden zijn een infectie door onsteriele naalden of een klaplong door te diep prikken bij de borstkas. Een goede opleiding en steriele wegwerpnaalden maken die kans veel kleiner.'] },
      { kop: 'Overleg eerst met je arts als je', lijst: ['zwanger bent of dat kunt zijn;', 'bloedverdunners gebruikt of een stollingsziekte hebt;', 'een pacemaker of ander implantaat hebt, vooral bij elektro-acupunctuur;', 'een verminderde afweer hebt of wordt behandeld voor kanker;', 'epilepsie hebt of snel flauwvalt;', 'een kunsthartklep hebt.'] },
      { kop: 'Bel direct een arts bij', lijst: ['kortademigheid of pijn op de borst na een behandeling;', 'een prikplek die rood, warm of dik wordt, of als je koorts krijgt;', 'uitval, verwardheid of plotselinge hevige pijn. Bel bij spoed 112.'] },
    ], bronnen: [NCCIH],
  },
  {
    id: 'vergoeding-acupunctuur', slug: 'vergoeding-acupunctuur', titel: 'Vergoeding in Nederland, België en Duitsland', kort: 'De drie landen naast elkaar, met wat je vooraf controleert.',
    seo: 'Wordt acupunctuur vergoed? Vergelijk Nederland, België en Duitsland: basisverzekering, aanvullende verzekering, ziekenfonds en gesetzliche Krankenkasse.',
    delen: [
      { kop: 'De drie landen naast elkaar', p: ['De regels verschillen sterk per land. Dit zijn de hoofdlijnen, eind december 2026.'], tabel: { kop: ['', 'Nederland', 'België', 'Duitsland'], rijen: [
        ['Verplichte verzekering', 'Betaalt niets', 'Betaalt acupunctuur niet als aparte behandeling', 'Betaalt bij langdurige pijn in de onderrug of knieartrose'],
        ['Aanvullend', 'Vaak wel, meestal € 25 tot € 65 per dag', 'Sommige ziekenfondsen, vaak rond € 10 per sessie', 'Soms, via een extra regeling of Zusatzversicherung'],
        ['Maximum per jaar', 'Ongeveer € 100 tot € 1.000, afhankelijk van je polis', 'Vaak € 50 tot € 120', 'Meestal 10 behandelingen in 6 weken'],
        ['Eis aan de behandelaar', 'Lid van een beroepsvereniging die je verzekeraar erkent', 'Verschilt per ziekenfonds', 'Arts met een speciale vergunning'],
      ] } },
      { kop: 'Lees verder per land', lijst: ['[Vergoeding in Nederland](/kennis/vergoeding-nederland)', '[Terugbetaling in België](/kennis/vergoeding-belgie)', '[Vergoeding in Duitsland](/kennis/vergoeding-duitsland)'] },
      { kop: 'Behandeling over de grens', p: ['Wil je naar een praktijk in een ander land? Vraag je verzekeraar of ziekenfonds vooraf of die kosten in het buitenland vergoedt. Laat het antwoord op papier of per mail bevestigen. Vraag ook welke gegevens op de rekening moeten staan.'] },
      { kop: 'Wat kost een behandeling?', p: ['Elke praktijk bepaalt zelf de prijs. Een eerste afspraak met intake is vaak duurder dan een vervolgbehandeling. Vraag ernaar voordat je een afspraak maakt.'] },
    ],
  },
  {
    id: 'vergoeding-nederland', slug: 'vergoeding-nederland', titel: 'Acupunctuur en je zorgverzekering in Nederland', kort: 'Aanvullende pakketten in 2027, eigen risico en declareren.',
    seo: 'Vergoeding acupunctuur 2027: niet uit de basisverzekering, wel uit veel aanvullende pakketten. Met bedragen van Zilveren Kruis, VGZ, CZ, Menzis, Univé en ONVZ.',
    delen: [
      { kop: 'Niet uit de basisverzekering', p: ['De basisverzekering vergoedt geen acupunctuur. Veel aanvullende verzekeringen betalen wel een deel. Zoek in je polis naar alternatieve geneeswijzen.'] },
      { kop: 'Voorbeelden voor 2027', p: ['We hebben deze bedragen op 24 december 2026 nagekeken in de voorwaarden en op de sites van de verzekeraars. Alleen CZ Jongeren en CZ 50+ komen van Zorgwijzer. Alle bedragen zijn maxima. Het bedrag per jaar geldt voor alle alternatieve behandelingen samen. Kies een pakket voor de eisen en een rekenvoorbeeld.'], tabel: { kop: ['Pakket', 'Per jaar', 'Per dag'], rijen: PAKKETRIJEN } },
      { kop: 'Geen vergoeding', p: ['Volgens het overzicht van Zorgwijzer vergoeden a.s.r., CZdirect, FBTO, VGZbewuzt, VinkVink en ZieZo in 2027 geen acupunctuur.'] },
      { kop: 'Eigen risico', p: ['Een vergoeding uit je aanvullende verzekering gaat niet van je eigen risico af. Het verplichte eigen risico geldt alleen voor zorg uit de basisverzekering.'] },
      { kop: 'Je behandelaar moet erkend zijn', p: ['Verzekeraars betalen alleen als je behandelaar lid is van een beroepsvereniging die zij erkennen. Voorbeelden zijn NVA, NAAV, Zhong, NBCG Yi en WAVAN. Welke verenigingen meetellen, verschilt per verzekeraar.', '[VGZ](/kennis/vergoeding-vgz), [Univé](/kennis/vergoeding-unive) en vanaf 2027 ook [ONVZ](/kennis/vergoeding-onvz) gaan verder: zij betalen alleen bij zorgverleners die zij zelf hebben aangewezen.'] },
      { kop: 'Dit controleer je vooraf', lijst: ['Zit acupunctuur in jouw aanvullende pakket?', 'Wat is het maximum per dag en per jaar?', 'Staat je behandelaar op de lijst van je verzekeraar?', 'Welke gegevens moeten op de rekening staan?', 'Moet je de rekening zelf indienen?'] },
      { kop: 'Overstappen', p: ['Je kunt elk jaar tot en met 31 december je zorgverzekering opzeggen. Voor een aanvullende verzekering mag een verzekeraar je weigeren of vragen stellen over je gezondheid. Zeg je oude aanvullende pakket dus pas op als je nieuwe rond is.'] },
    ], bronnen: [ZORGWIJZER],
  },
  {
    id: 'vergoeding-belgie', slug: 'vergoeding-belgie', titel: 'Acupunctuur en je ziekenfonds in België', kort: 'Welke ziekenfondsen in 2026 en 2027 nog iets terugbetalen.',
    seo: 'Terugbetaling acupunctuur in België: wat betalen Helan, Partenamut, CM, Solidaris en de Liberale Mutualiteit? Met de wijzigingen voor 2027.',
    delen: [
      { kop: 'Niet uit de verplichte verzekering', p: ['De verplichte ziekteverzekering betaalt acupunctuur niet als aparte behandeling terug. Een ziekenfonds kan wel zelf iets geven via zijn aanvullende voordelen. Dat verschilt per ziekenfonds en soms per regio.'] },
      { kop: 'Overzicht per ziekenfonds', p: ['Dit vonden we eind december 2026. Controleer het altijd bij je eigen ziekenfonds, want er verandert veel.'], tabel: { kop: ['Ziekenfonds', 'Terugbetaling'], rijen: [
        ['Helan', '€ 12 per sessie, maximaal 6 sessies per jaar. Stopt op 1 januari 2027'], ['Partenamut', 'Maximaal € 10 per sessie en € 120 per jaar, samen met andere alternatieve therapieën'], ['Liberale Mutualiteit', '€ 10 per sessie, maximaal 5 per jaar. Kan per regio verschillen'], ['Vlaams & Neutraal Ziekenfonds', 'Ongeveer € 50 per jaar voor alternatieve behandelingen samen'], ['Solidaris (Vlaanderen)', 'Gestopt sinds 1 juli 2026'], ['CM (Vlaanderen)', 'Geen standaard terugbetaling'], ['MC (Franstalig)', 'Maximaal € 15 per sessie en € 75 per jaar'],
      ] } },
      { kop: 'Waarom verandert er zoveel?', p: ['Minister Vandenbroucke stelde in mei 2026 voor dat ziekenfondsen alleen nog voordelen mogen geven die bewezen met gezondheid of welzijn te maken hebben. Acupunctuur lijkt daar niet onder te vallen. Helan noemt die hervorming als reden om te stoppen.'] },
      { kop: 'Eisen aan je acupuncturist', p: ['Vaak moet je acupuncturist arts zijn of lid van een erkende vereniging. Partenamut noemt bijvoorbeeld de Belgian Acupunctors Federation (BAF), ABADIC en EUFOM. Vraag je ziekenfonds welke lijst het gebruikt.'] },
      { kop: 'Zo vraag je geld terug', lijst: ['Vraag je ziekenfonds naar het juiste formulier.', 'Laat je behandelaar het invullen of vraag een duidelijke factuur.', 'Dien het in via de app, de website of een kantoor.', 'Let op de termijn. Bij Helan is dat twee jaar na de behandeling.'] },
      { kop: 'Wat kost een sessie?', p: ['Reken op ongeveer € 35 tot € 70. Een eerste consult kan duurder zijn. Vraag de prijs vooraf.'] },
    ], bronnen: [['Helan: osteopathie, acupunctuur en chiropraxie', 'https://www.helan.be/en/our-offer/health-insurance/benefits-and-reimbursements/osteophaty-acupuncture-chiropractic/'], ['Partenamut: alternatieve therapieën', 'https://www.partenamut.be/fr/remboursements-avantages/paramedical-et-autres-therapies/therapies-alternatives'], ['Liberale Mutualiteit: terugbetaling acupunctuur', 'https://www.lm-ml.be/nl/voordelen-en-diensten/terugbetaling-acupunctuur'], ['Mutualiteiten-vergelijken.be: acupunctuur', 'https://www.mutualiteiten-vergelijken.be/terugbetaling/acupunctuur/'], ['VRT NWS: hervorming van de ziekenfondsen', 'https://www.vrt.be/vrtnws/nl/2026/05/19/vandenbroucke-wil-hervormen-homeopathie-of-skivakantie-alleen-b/']],
  },
  {
    id: 'vergoeding-duitsland', slug: 'vergoeding-duitsland', titel: 'Acupunctuur en de Krankenkasse in Duitsland', kort: 'Wanneer de wettelijke verzekering betaalt en wanneer niet.',
    seo: 'Vergoeding acupunctuur in Duitsland: de gesetzliche Krankenkasse betaalt bij langdurige pijn in de onderrug en knieartrose. Lees de voorwaarden.',
    delen: [
      { kop: 'Twee klachten zitten in het vaste pakket', p: ['De gesetzliche Krankenkasse betaalt acupunctuur bij chronische pijn in de lendenwervelkolom en bij knieartrose. De pijn moet minstens zes maanden duren.'] },
      { kop: 'Voorwaarden', lijst: ['Een arts met een speciale vergunning voert de behandeling uit.', 'Je krijgt meestal tot 10 behandelingen binnen 6 weken.', 'In uitzonderingen zijn 15 behandelingen binnen 12 weken mogelijk.', 'Een nieuwe reeks kan op zijn vroegst na 12 maanden.'] },
      { kop: 'Bij de Heilpraktiker', p: ['Behandelingen bij een Heilpraktiker betaal je zelf. Een private of aanvullende verzekering vergoedt soms een deel. Vraag dat vooraf na.'] },
      { kop: 'Andere klachten', p: ['Voor andere klachten betaalt de wettelijke verzekering normaal niet. Sommige Krankenkassen geven iets extra via een vrijwillige regeling of bonusprogramma. Vraag vooraf een schriftelijke bevestiging.'] },
      { kop: 'Wie mag behandelen?', p: ['Wie in Duitsland ziekten behandelt zonder arts te zijn, heeft een vergunning nodig als Heilpraktiker. Dat geldt ook voor acupunctuur.'] },
    ], bronnen: [['Verbraucherzentrale: wanneer betaalt de Krankenkasse acupunctuur (Duits)', 'https://www.verbraucherzentrale.de/node/12462'], ['betanet: acupunctuur bij chronische pijn (Duits)', 'https://www.betanet.de/akupunktur-bei-chronischem-schmerz.html'], ['Heilpraktikergesetz, artikel 1 (Duits)', 'https://www.gesetze-im-internet.de/heilprg/__1.html']],
  },
  {
    id: 'acupuncturist-kiezen', slug: 'acupuncturist-kiezen', titel: 'Hoe kies je een acupuncturist?', kort: 'Vragen die je vooraf stelt en signalen om weg te blijven.',
    seo: 'Waar let je op bij het kiezen van een acupuncturist? Opleiding, beroepsvereniging, klachtenregeling, kosten en waarschuwingssignalen.',
    delen: [
      { kop: 'Vraag dit voordat je een afspraak maakt', lijst: ['Welke opleiding heb je gedaan?', 'Van welke beroepsvereniging ben je lid?', 'Heb je ervaring met mijn soort klacht?', 'Wat kost een behandeling en hoeveel keer denk je dat nodig is?', 'Gebruik je steriele wegwerpnaalden?', 'Waar kan ik terecht met een klacht?'] },
      { kop: 'De titel verschilt per land', p: ['In Nederland is acupuncturist geen beschermde titel. Iedereen mag zich zo noemen. Daarom is een lidmaatschap van een beroepsvereniging een nuttig houvast: die stelt eisen aan opleiding en bijscholing. Sommige acupuncturisten zijn ook arts of fysiotherapeut. Zij staan met dat beroep in het BIG-register.', 'In Duitsland heeft een behandelaar die geen arts is een vergunning als Heilpraktiker nodig. In België is acupunctuur genoemd in de wet van 29 april 1999. Vraag daar naar het lidmaatschap van een beroepsvereniging, zoals de BAF.'] },
      { kop: 'Je rechten bij een klacht', p: ['In Nederland vallen ook aanbieders van alternatieve zorg onder de Wet kwaliteit, klachten en geschillen zorg. Ze moeten een klachtenregeling hebben en zijn aangesloten bij een erkende geschilleninstantie.'] },
      { kop: 'Loop weg als iemand', lijst: ['genezing belooft of garandeert;', 'zegt dat je met medicijnen of een behandeling in het ziekenhuis moet stoppen;', 'je afraadt om naar je arts te gaan;', 'je onder druk zet om veel behandelingen vooraf te betalen;', 'niet duidelijk is over prijs of opleiding.'] },
    ], bronnen: [WKKGZ, ['Nederlandse Vereniging voor Acupunctuur', 'https://www.acupunctuur.nl']],
  },
  {
    id: 'tuina-cupping-en-massage', slug: 'tuina-cupping-en-massage', titel: 'Tuina, cupping, guasha en massage', kort: 'Andere behandelingen die je in deze gids tegenkomt.',
    seo: 'Wat is het verschil tussen tuina, cupping, guasha, moxa, shiatsu en ontspanningsmassage? Korte uitleg per behandeling en waar je op let.',
    delen: [
      { kop: 'Tuina', p: ['Chinese massage waarbij de behandelaar drukt, knijpt, rolt en strijkt. Vaak steviger dan een ontspanningsmassage en regelmatig gecombineerd met acupunctuur.'] },
      { kop: 'Cupping', p: ['Glazen of kunststof cups worden vacuüm op de huid gezet. Dat laat ronde, rode of paarse plekken achter, die na enkele dagen tot twee weken verdwijnen.'] },
      { kop: 'Guasha', p: ['De behandelaar schraapt met een gladde steen of lepel over geoliede huid. Ook hier zijn rode strepen achteraf normaal.'] },
      { kop: 'Shiatsu', p: ['Een drukmassage uit Japan. Je houdt je kleding aan en ligt vaak op een mat op de grond.'] },
      { kop: 'Ontspanningsmassage en sportmassage', p: ['Een ontspanningsmassage is rustig en gericht op loslaten. Een sportmassage richt zich op spieren die je zwaar belast.'] },
      { kop: 'Wanneer beter niet', lijst: ['bij koorts of een infectie;', 'op een wond, ontstoken huid of een plek met trombose;', 'bij bloedverdunners: overleg eerst, vooral bij cupping en guasha;', 'tijdens een zwangerschap: kies iemand met ervaring en overleg met je verloskundige.'] },
    ],
  },
];
export default nl;
