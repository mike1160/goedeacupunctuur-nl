type Deel = { kop: string; p?: string[]; lijst?: string[] };
export type Artikel = { slug: string; titel: string; kort: string; seo: string; delen: Deel[]; bronnen?: [string, string][] };

const COCHRANE_RUG: [string, string] = ['Cochrane: acupunctuur bij chronische lage rugpijn (2020)', 'https://pubmed.ncbi.nlm.nih.gov/33306198/'];
const COCHRANE_MIGRAINE: [string, string] = ['Cochrane: acupunctuur om migraine te voorkomen (2016)', 'https://pubmed.ncbi.nlm.nih.gov/27351677/'];
const NCCIH: [string, string] = ['NCCIH: Acupuncture, effectiveness and safety (Engels)', 'https://www.nccih.nih.gov/health/acupuncture'];
const WKKGZ: [string, string] = ['Ondernemersplein: kwaliteit, klachten en geschillen in de zorg', 'https://ondernemersplein.overheid.nl/kwaliteit-klachten-en-geschillen-de-zorg-wkkgz'];
const ZORGWIJZER: [string, string] = ['Zorgwijzer: vergoeding acupunctuur', 'https://www.zorgwijzer.nl/vergoeding/acupunctuur'];

export const BIJGEWERKT = '2026-12-23';

export const ARTIKELEN: Artikel[] = [
  {
    slug: 'wat-is-acupunctuur', titel: 'Wat is acupunctuur?', kort: 'Waar het vandaan komt en hoe het idee erachter werkt.',
    seo: 'Acupunctuur is een behandeling uit de Traditionele Chinese Geneeskunde met dunne naalden op vaste punten. Lees over qi, meridianen en de moderne blik.',
    delen: [
      { kop: 'In het kort', p: ['Acupunctuur is een behandelwijze waarbij een behandelaar heel dunne naalden in de huid prikt, op vaste punten van het lichaam. De methode is een onderdeel van de Traditionele Chinese Geneeskunde en wordt al meer dan tweeduizend jaar beschreven.'] },
      { kop: 'Het Chinese idee: qi en meridianen', p: ['Volgens de Chinese geneeskunde stroomt er levensenergie, qi, door banen in het lichaam. Die banen heten meridianen. Als de stroom uit balans is, zou je klachten krijgen. Met naalden op punten langs een meridiaan probeert de acupuncturist het evenwicht te herstellen.', 'Qi en meridianen zijn begrippen uit een traditie. Ze zijn niet aangetoond als lichamelijke structuren.'] },
      { kop: 'De moderne blik', p: ['Onderzoekers kijken vooral naar het effect van de prik op zenuwen, spieren en pijnverwerking in de hersenen. Ook aandacht, rust en verwachting spelen waarschijnlijk een rol. Hoe groot elk aandeel is, staat niet vast.'] },
      { kop: 'Verschillende vormen', lijst: ['Lichaamsacupunctuur: naalden op punten verspreid over het lichaam.', 'Ooracupunctuur: kleine naaldjes of zaadjes op punten in de oorschelp.', 'Elektro-acupunctuur: een zwak stroompje tussen twee naalden.', 'Moxa: een punt wordt verwarmd met smeulend bijvoetkruid.', 'Japanse acupunctuur: vaak dunnere naalden en lichter geprikt.'] },
    ], bronnen: [NCCIH],
  },
  {
    slug: 'hoe-verloopt-een-behandeling', titel: 'Hoe verloopt een behandeling?', kort: 'Van het eerste gesprek tot het gevoel achteraf.',
    seo: 'Wat gebeurt er bij de acupuncturist? Zo verloopt de intake, het prikken en de tijd erna. Met tips om je voor te bereiden.',
    delen: [
      { kop: 'Het eerste gesprek', p: ['De eerste keer begint met een gesprek over je klachten, je medische voorgeschiedenis, medicijnen, slaap en leefstijl. Veel behandelaars voelen ook je pols en bekijken je tong, zoals gebruikelijk is in de Chinese geneeskunde. Reken op een uur of langer.'] },
      { kop: 'Het prikken', p: ['Je ligt meestal op een behandeltafel. De behandelaar plaatst een aantal naalden, die vaak twintig tot dertig minuten blijven zitten. Je kunt een klein prikje voelen en daarna een zwaar, warm of tintelend gevoel. Naalden horen steriel te zijn en worden na één keer weggegooid.'] },
      { kop: 'Na afloop', p: ['Sommige mensen voelen zich ontspannen, anderen moe of licht in het hoofd. Sta rustig op en wacht even voor je gaat autorijden als je je niet fit voelt. Een klein blauw plekje kan voorkomen.'] },
      { kop: 'Zo bereid je je voor', lijst: ['Eet iets lichts van tevoren, kom niet met een lege maag.', 'Draag makkelijke kleding die je kunt oprollen.', 'Neem een lijst mee van je medicijnen.', 'Schrijf op wat je wilt vragen en wat je wilt bereiken.', 'Spreek af na hoeveel keer jullie bekijken of het helpt.'] },
    ],
  },
  {
    slug: 'wat-zegt-onderzoek', titel: 'Wat zegt onderzoek over acupunctuur?', kort: 'Waar aanwijzingen voor zijn en waar de twijfel zit.',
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
    slug: 'is-acupunctuur-veilig', titel: 'Is acupunctuur veilig?', kort: 'Bijwerkingen en situaties waarin je extra moet opletten.',
    seo: 'Welke bijwerkingen heeft acupunctuur en wanneer moet je oppassen? Over zwangerschap, bloedverdunners, een pacemaker en hygiëne.',
    delen: [
      { kop: 'Wat vaker voorkomt', p: ['Een blauwe plek, een druppel bloed, een gevoelige prikplek of vermoeidheid. Dat gaat meestal snel over.'] },
      { kop: 'Wat zelden voorkomt', p: ['Ernstige complicaties zijn zeldzaam, maar bestaan. Voorbeelden zijn een infectie door onsteriele naalden of een klaplong door te diep prikken bij de borstkas. Een goede opleiding en steriele wegwerpnaalden maken die kans veel kleiner.'] },
      { kop: 'Overleg eerst met je arts als je', lijst: ['zwanger bent of dat kunt zijn;', 'bloedverdunners gebruikt of een stollingsziekte hebt;', 'een pacemaker of ander implantaat hebt, vooral bij elektro-acupunctuur;', 'een verminderde afweer hebt of wordt behandeld voor kanker;', 'epilepsie hebt of snel flauwvalt;', 'een kunsthartklep hebt.'] },
      { kop: 'Bel direct een arts bij', lijst: ['kortademigheid of pijn op de borst na een behandeling;', 'een prikplek die rood, warm of dik wordt, of als je koorts krijgt;', 'uitval, verwardheid of plotselinge hevige pijn. Bel bij spoed 112.'] },
    ], bronnen: [NCCIH],
  },
  {
    slug: 'vergoeding-acupunctuur', titel: 'Wat kost acupunctuur en wordt het vergoed?', kort: 'Over je aanvullende verzekering, eigen risico en declareren.',
    seo: 'Acupunctuur zit niet in het basispakket. Lees wanneer je aanvullende verzekering betaalt, hoe het zit met eigen risico en wat je vooraf controleert.',
    delen: [
      { kop: 'Niet in de basisverzekering', p: ['De basisverzekering vergoedt geen acupunctuur. Veel aanvullende verzekeringen doen dat wel voor een deel, vaak onder de naam alternatieve geneeswijzen.'] },
      { kop: 'Eigen risico', p: ['Een vergoeding uit je aanvullende verzekering gaat niet van je eigen risico af.'] },
      { kop: 'Dit controleer je vooraf', lijst: ['Zit acupunctuur in jouw aanvullende pakket?', 'Wat is het maximum per dag en per jaar?', 'Welke beroepsverenigingen erkent je verzekeraar, en is je behandelaar daar lid van?', 'Geldt het maximum voor alle alternatieve behandelingen samen?', 'Moet je de rekening zelf indienen?'] },
      { kop: 'Wat kost een behandeling?', p: ['Elke praktijk bepaalt zelf de prijs. Een eerste afspraak met intake is vaak duurder dan een vervolgbehandeling. Je vindt de tarieven op de website van de praktijk. Vraag ernaar voordat je een afspraak maakt.'] },
      { kop: 'Overstappen', p: ['Je kunt elk jaar tot en met 31 december je zorgverzekering opzeggen. Voor een aanvullende verzekering mag een verzekeraar je weigeren of vragen stellen over je gezondheid. Zeg je oude aanvullende pakket dus pas op als je nieuwe rond is.'] },
    ], bronnen: [ZORGWIJZER],
  },
  {
    slug: 'acupuncturist-kiezen', titel: 'Hoe kies je een acupuncturist?', kort: 'Vragen die je vooraf stelt en signalen om weg te blijven.',
    seo: 'Waar let je op bij het kiezen van een acupuncturist? Opleiding, beroepsvereniging, klachtenregeling, kosten en waarschuwingssignalen.',
    delen: [
      { kop: 'Vraag dit voordat je een afspraak maakt', lijst: ['Welke opleiding heb je gedaan?', 'Van welke beroepsvereniging ben je lid?', 'Heb je ervaring met mijn soort klacht?', 'Wat kost een behandeling en hoeveel keer denk je dat nodig is?', 'Gebruik je steriele wegwerpnaalden?', 'Waar kan ik terecht met een klacht?'] },
      { kop: 'Acupuncturist is geen beschermde titel', p: ['Iedereen mag zich acupuncturist noemen. Daarom is een lidmaatschap van een beroepsvereniging een nuttig houvast: die stelt eisen aan opleiding en bijscholing. Sommige acupuncturisten zijn ook arts of fysiotherapeut. Zij staan met dat beroep in het BIG-register.'] },
      { kop: 'Je rechten bij een klacht', p: ['Ook aanbieders van alternatieve zorg vallen onder de Wet kwaliteit, klachten en geschillen zorg. Ze moeten een klachtenregeling hebben en zijn aangesloten bij een erkende geschilleninstantie.'] },
      { kop: 'Loop weg als iemand', lijst: ['genezing belooft of garandeert;', 'zegt dat je met medicijnen of een behandeling in het ziekenhuis moet stoppen;', 'je afraadt om naar je arts te gaan;', 'je onder druk zet om veel behandelingen vooraf te betalen;', 'niet duidelijk is over prijs of opleiding.'] },
    ], bronnen: [WKKGZ, ['Nederlandse Vereniging voor Acupunctuur', 'https://www.acupunctuur.nl']],
  },
  {
    slug: 'tuina-cupping-en-massage', titel: 'Tuina, cupping, guasha en massage', kort: 'Andere behandelingen die je in deze gids tegenkomt.',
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
