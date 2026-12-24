import { PRIMETEKST } from './prime';
export type Deel = { kop: string; id?: string; p?: string[]; lijst?: string[]; tabel?: { kop: string[]; rijen: string[][] } };
export type Tekstpagina = { titel: string; seo: string; lead: string; delen: Deel[] };

/** Links in lopende tekst: [tekst](/vast-pad). Het pad wordt per taal omgezet. */
const nl = {
  bijgewerkt: 'Laatst bijgewerkt op 24 december 2026.',
  meta: {
    titel: 'Acupuncturist vinden in Nederland, België en Duitsland',
    omschrijving: 'Gids voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in Nederland, België en Duitsland. Zoek in je buurt, lees wat je vergoed krijgt en meld je zaak gratis aan.',
    ogRegel: 'Vind een acupuncturist in Nederland, België en Duitsland',
  },
  menu: { inhoud: 'Naar de inhoud', hoofd: 'Hoofdmenu', menu: 'Menu', taal: 'Kies je taal', gids: 'Acupuncturisten', kennis: 'Over acupunctuur', vergoeding: 'Vergoeding', vragen: 'Vragen', aanmelden: 'Gratis aanmelden', prijzen: 'Prijzen', home: 'Home', kruim: 'Kruimelpad' },
  voet: {
    regel: 'De gids voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in Nederland, België en Duitsland.', landen: 'Landen', rubrieken: 'Rubrieken', informatie: 'Informatie', over: 'Over deze gids', contact: 'Contact', disclaimer: 'Disclaimer', privacy: 'Privacy',
    onder: 'Deze site geeft algemene informatie en geen medisch advies. Raadpleeg bij klachten je huisarts. Een vermelding is geen aanbeveling of kwaliteitskeurmerk.', vragen: 'Veelgestelde vragen',
  },
  home: {
    h1: 'Raak het juiste punt.', lead: 'Vind een acupuncturist of massagepraktijk bij jou in de buurt, in Nederland, België en Duitsland.',
    extra: 'Heb je zelf een praktijk of salon?', extraLink: 'Meld je gratis aan',
    prime: 'Prime', naar: 'Naar {site}',
    regios: 'Acupuncturisten {inLand}', regiosIntro: 'Kies je provincie en bekijk welke praktijken er zitten.', alle: 'Alle {n} praktijken',
    ookIn: 'Ook over de grens', ookInTekst: 'Woon je bij de grens? De dichtstbijzijnde praktijk zit soms in een ander land. Zoek je op woonplaats, dan kijken we in alle drie de landen.', praktijken: '{n} praktijken',
    meeKop: 'Zet jouw zaak op de kaart', mee: 'Voor acupuncturisten, masseurs, schoonheidssalons, kappers en barbiers. Je krijgt een eigen pagina, een link naar je website en een punt op de kaart. De eerste 12 maanden zijn gratis, daarna kost het € 19 per jaar exclusief btw.', meeKnop: 'Meld je gratis aan',
    wetenKop: 'Voor je eerste afspraak', weten: 'Acupunctuur komt uit de Traditionele Chinese Geneeskunde. Een behandelaar prikt heel dunne naalden op vaste punten van het lichaam. Hier lees je wat je kunt verwachten, wat onderzoek laat zien, wat je vergoed krijgt en waar je op let als je iemand kiest.',
    vragen: 'Veelgestelde vragen', alleVragen: 'Bekijk alle vragen',
  },
  kaart: { aria: 'Kaart van {land} met acupunctuurpraktijken', landen: 'Kies een land', tik: 'Tik op een regio', prik: 'Prik in {regio}', gooi: 'Gooi een naald', pauzeer: 'Pauzeer', speel: 'Speel af', bekijk: 'Bekijk' },
  zoek: { label: 'Je woonplaats', knop: 'Zoek' },
  gids: {
    titel: 'Alle acupuncturisten', seo: 'Acupunctuurpraktijken in Nederland, België en Duitsland. Zoek op je woonplaats en zie welke praktijk het dichtst bij je zit.', bij: 'Acupuncturisten bij {plaats}',
    dubbel: '{plaats} bestaat op meer dan één plek. Kies de juiste uit de lijst.', onbekend: 'We kennen geen plaats met de naam {plaats}. Controleer de spelling of kies hieronder je regio.',
    afstand: 'Gesorteerd op afstand vanaf {plaats}, hemelsbreed gemeten tussen de plaatsen.', volgorde: 'Prime staat bovenaan, daarna volgt de lijst op alfabet.',
    eigenPlaats: 'in je eigen plaats', km: 'ongeveer {km} km', regios: "Regio's", bekijkNaam: 'Bekijk {naam} in {plaats}',
  },
  land: { titel: 'Acupuncturist vinden {inLand}', seo: 'Acupunctuur {inLand}: praktijken per regio, op de kaart en op afstand van je woonplaats. Met uitleg over vergoeding.', lead: 'Er staan {n} praktijken {inLand} in de gids. Tik op de kaart of kies een regio.', vergoeding: 'Wat krijg je vergoed {inLand}?' },
  regio: {
    titel: 'Acupuncturist {inRegio}', seo: 'Acupunctuur {inRegio}: bekijk praktijken in en rond {steden}. Met adres, website en behandelingen.', een: 'Er staat 1 praktijk {inRegio} in de gids, in {plaatsen}.', meer: 'Er staan {n} praktijken {inRegio} in de gids, in {plaatsen}.', geen: 'Er staan nog geen praktijken {inRegio} in de gids.',
    tip: 'Kijk op de website van de praktijk voor tarieven, openingstijden en bij welke beroepsvereniging de behandelaar is aangesloten.', aanmelden: 'Heb je een praktijk of salon in {steden} of ergens anders {inRegio}? [Meld je gratis aan](/aanmelden).',
    kiesKop: 'Zo kies je een behandelaar', kies: 'Vraag naar de opleiding en het lidmaatschap van een beroepsvereniging. Dat laatste bepaalt vaak ook of je verzekering meebetaalt.', leesKiezen: 'Een acupuncturist kiezen', leesVergoeding: 'Vergoeding {inLand}', buren: "Andere regio's",
  },
  praktijk: {
    prime: 'Prime vermelding', standaard: '{naam} is {wat} in {plaats}, {regio}.', adres: 'Adres', route: 'Bekijk de route', aanbod: 'Aanbod', telefoon: 'Telefoon', website: 'Website', naarSite: 'Naar de website',
    eigen: 'De eigenaar heeft deze gegevens zelf ingevuld.', basis: 'We hebben deze gegevens overgenomen van hun eigen website.', fout: 'Klopt er iets niet?', laatWeten: 'Laat het ons weten', buurt: 'Ook in de buurt', in: 'in',
  },
  kennis: { titel: 'Over acupunctuur', seoTitel: 'Over acupunctuur: uitleg en tips', seo: 'Algemene informatie over acupunctuur: wat het is, hoe een behandeling verloopt, wat onderzoek zegt, of het veilig is en wat je vergoed krijgt.', lead: 'Korte, nuchtere uitleg voor wie overweegt om naar een acupuncturist te gaan.', bronnen: 'Bronnen', verder: 'Lees verder', zoek: 'Zoek een acupuncturist' },
  vragenPagina: { titel: 'Veelgestelde vragen over acupunctuur', seo: 'Doet acupunctuur pijn, wordt het vergoed en hoe kies je een goede acupuncturist? Korte antwoorden op veelgestelde vragen.', kop: 'Veelgestelde vragen' },
  letOp: '**Dit is algemene informatie, geen medisch advies.** Heb je klachten of twijfel je? Ga dan eerst naar je huisarts. Stop nooit met medicijnen of een behandeling zonder overleg met je arts. Bij spoed bel je 112. Lees ook onze [disclaimer](/disclaimer).',
  letOpLabel: 'Let op',
  weg: { titel: 'Net naast het punt', tekst: 'Deze pagina bestaat niet of is verplaatst.' },
  aanmelden: {
    titel: 'Meld je praktijk of salon gratis aan', seo: 'Voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in Nederland, België en Duitsland. 12 maanden gratis, met eigen pagina en een punt op de kaart.', kop: 'Meld je zaak aan',
    lead: 'Voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in Nederland, België en Duitsland. De eerste 12 maanden zijn gratis.', direct: 'Je staat meteen online.',
    uitleg: 'Je krijgt een eigen pagina in vier talen, een link naar je website en een punt op de kaart. Na 12 maanden kies je zelf of je verlengt voor € 19 per jaar exclusief btw. Doe je niets, dan stopt het vanzelf. [Bekijk de prijzen](/prijzen).',
  },
  form: {
    land: 'Land', naam: 'Naam van je praktijk of salon', soort: 'In welke rubrieken hoor je thuis? Je mag er meer kiezen.', behandelingen: 'Wat bied je aan?', plaats: 'Plaats', postcode: 'Postcode (mag leeg blijven)', straat: 'Straat en huisnummer (mag leeg blijven)', straatHulp: 'Werk je vanuit huis en wil je je adres niet tonen? Laat dit dan leeg.', website: 'Website', websiteVb: 'www.jouwpraktijk.nl', telefoon: 'Telefoon',
    omschrijving: 'Vertel kort over je zaak', omschrijvingHulp: 'Maximaal 600 tekens. Beschrijf wat je doet en voor wie, zonder genezing te beloven.', contactnaam: 'Je eigen naam', email: 'Je e-mailadres', nietZichtbaar: 'Niet zichtbaar op de site.',
    akkoord: 'Ik mag deze zaak aanmelden, de gegevens kloppen en ik ga akkoord met de [regels voor vermeldingen](/over#regels) en de [privacyverklaring](/privacy).', bezig: 'Even geduld…', opslaan: 'Wijzigingen opslaan', plaatsen: 'Plaats mijn zaak gratis',
    klaarKop: '{naam} staat online', klaar: 'Je zaak is nu te vinden in de gids en op de kaart, bij {plaats}.', bewaar: '**Bewaar deze persoonlijke link.** Hiermee pas je je vermelding aan of meld je je af. We tonen de link maar één keer.', bekijk: 'Bekijk je pagina',
    waarover: 'Waar gaat het over?', onderwerpen: ['Vraag', 'Vermelding aanpassen', 'Vermelding verwijderen', 'Prime vermelding', 'Klacht over een vermelding'], praktijk: 'Zaak (als het over een vermelding gaat)', jeNaam: 'Je naam', bericht: 'Je bericht', berichtHulp: 'Deel geen medische gegevens.', versturen: 'Versturen…', verstuur: 'Verstuur bericht', verstuurdKop: 'Je bericht is verstuurd', verstuurd: 'We lezen het en reageren per e-mail als dat nodig is.',
  },
  fout: {
    naam: 'Vul de naam van je zaak in.', soort: 'Kies minstens één rubriek.', plaatsDubbel: 'Deze plaats komt vaker voor. Kies die met de juiste regio uit de lijst.', plaats: 'Deze plaats kennen we niet. Kies een plaats uit de lijst.', postcode: 'Deze postcode klopt niet.', website: 'Dit webadres klopt niet. Voorbeeld: www.jouwpraktijk.nl', telefoon: 'Dit telefoonnummer klopt niet.', bereik: 'Vul een website of telefoonnummer in, zodat mensen je kunnen bereiken.',
    jeNaam: 'Vul je naam in.', email: 'Dit e-mailadres klopt niet.', nietOk: 'Erotische diensten en gokken plaatsen we niet op deze gids.', claim: 'Beloof geen genezing of gegarandeerd resultaat. Beschrijf wat je doet.', akkoord: 'Geef akkoord om je zaak te kunnen plaatsen.', later: 'Dit lukt op dit moment niet. Probeer het later nog eens.', teveel: 'Je hebt dit vandaag al vaak gedaan. Probeer het morgen opnieuw.', dubbel: '{naam} in {plaats} staat al in de gids. Wil je iets aanpassen? Stuur ons een bericht via de contactpagina.', weg: 'Deze vermelding bestaat niet meer.', opgeslagen: 'Je wijzigingen staan online.', bericht: 'Schrijf kort waar het over gaat.',
  },
  mijn: { titel: 'Mijn vermelding', online: 'Je vermelding staat online.', bekijk: 'Bekijk je pagina', verborgen: 'Je vermelding is door ons verborgen. Neem contact op als je denkt dat dit niet klopt.', weg: 'Vermelding verwijderen', wegTekst: 'Je pagina en al je gegevens worden meteen gewist. Dit kun je niet terugdraaien.', wegKnop: 'Verwijder mijn vermelding' },
  contact: { titel: 'Contact', seo: 'Stel een vraag, geef een wijziging door of laat een vermelding verwijderen.', lead: 'Klopt een vermelding niet, wil je er een laten verwijderen of heb je een vraag over de gids?', stuur: 'Stuur een bericht.', maker: 'Neem contact op met de maker van deze site.', makerKnop: 'Contact via allesis.nl', afspraak: 'Voor een afspraak neem je rechtstreeks contact op met de praktijk of salon. Vragen over je gezondheid kunnen we niet beantwoorden, daarvoor ga je naar je huisarts.' },
  vragen: [
    { v: 'Hoe vind ik een acupuncturist bij mij in de buurt?', a: '[Vul je woonplaats in](/acupuncturisten#zoek-plaats). Je ziet dan de praktijken op volgorde van afstand, ook als de dichtstbijzijnde net over de grens zit. Je kunt ook je provincie kiezen, op de kaart of in de lijst.' },
    { v: 'Doet acupunctuur pijn?', a: 'De naalden zijn veel dunner dan een injectienaald. De meeste mensen voelen een klein prikje en daarna soms een zwaar, warm of tintelend gevoel rond de naald. Doet het echt pijn? Zeg dat dan meteen, de behandelaar kan de naald verplaatsen of weghalen.' },
    { v: 'Wordt acupunctuur vergoed?', a: 'Niet vanuit de basisverzekering. Veel aanvullende verzekeringen vergoeden een deel, meestal tot een maximumbedrag per jaar en alleen als de behandelaar is aangesloten bij een beroepsvereniging die je verzekeraar erkent. Een vergoeding uit de aanvullende verzekering gaat niet van je eigen risico af. Controleer altijd je eigen polis.' },
    { v: 'Hoe kies ik een goede acupuncturist?', a: 'Vraag naar de opleiding, het lidmaatschap van een beroepsvereniging, de klachtenregeling en de kosten. Een goede behandelaar vraagt naar je medische voorgeschiedenis en medicijnen, belooft geen genezing en stuurt je door naar je huisarts als dat nodig is.' },
    { v: 'Is acupunctuur veilig?', a: 'Ernstige complicaties zijn zeldzaam als een goed opgeleide behandelaar steriele wegwerpnaalden gebruikt. Een blauwe plek, een druppel bloed of vermoeidheid komt vaker voor. Meld het vooraf als je zwanger bent, bloedverdunners gebruikt, een pacemaker hebt of een verminderde afweer hebt.' },
    { v: 'Heb ik een verwijzing van de huisarts nodig?', a: 'Nee, je kunt zelf een afspraak maken. Heb je nieuwe, hevige of onverklaarde klachten? Ga dan eerst naar je huisarts, zodat een ernstige oorzaak niet wordt gemist.' },
    { v: 'Kan ik naar een acupuncturist in België of Duitsland?', a: 'Dat kan, je maakt gewoon zelf een afspraak. Vraag vooraf aan je zorgverzekeraar of die een behandeling in het buitenland vergoedt en welke eisen dan gelden voor de behandelaar.' },
    { v: 'Wat is het verschil tussen acupunctuur en dry needling?', a: 'Bij dry needling prikt een behandelaar, vaak een fysiotherapeut, in een verkrampte plek in een spier. Acupunctuur komt uit de Chinese geneeskunde en gebruikt vaste punten verspreid over het lichaam. De naalden lijken op elkaar, de opleiding en de werkwijze verschillen.' },
    { v: 'Welke zaken kunnen zich aanmelden?', a: 'Praktijken voor acupunctuur en massage, schoonheidssalons, kappers en barbiers. Je kunt in meer rubrieken tegelijk staan, bijvoorbeeld bij acupunctuur en massage. Erotische massage plaatsen we niet.' },
    { v: 'Wat is een prime vermelding?', a: 'Een prime vermelding staat bovenaan, is herkenbaar aan het rode label en krijgt een eigen plek op de homepage. Op dit moment zijn dat Shu Xin in Haarlem, Ren Ji Tang in Den Bosch en The Barberstation in Gelderland en Utrecht. Elke zaak kan [prime nemen](/prime) voor € 49 per jaar exclusief btw.' + ` ${PRIMETEKST.nl.faq}` },
    { v: 'Wat kost een vermelding?', a: 'De eerste 12 maanden zijn gratis. Daarna kost een basisvermelding € 19 per jaar exclusief btw. Je verlengt zelf, er wordt nooit automatisch iets afgeschreven. Doe je niets, dan stopt je vermelding vanzelf.' },
  ],
  over: {
    titel: 'Over deze gids', seo: 'Hoe praktijken in de gids komen, hoe de volgorde wordt bepaald, wat prime betekent en welke regels gelden voor vermeldingen.', lead: 'Goede Acupunctuur helpt je om in Nederland, België en Duitsland een praktijk voor acupunctuur of massage te vinden, en een schoonheidssalon, kapper of barbier.',
    delen: [
      { kop: 'Hoe komt een praktijk in de gids?', p: ['Op twee manieren. Voor de start hebben we per regio enkele praktijken en salons opgezocht en naam, adres en website gecontroleerd op hun eigen site. Een deel vonden we via OpenStreetMap. Daarnaast kunnen zaken [zichzelf aanmelden](/aanmelden). Die vermeldingen controleren we niet vooraf.', 'We toetsen niet hoe goed een behandelaar is. Een vermelding is dus geen aanbeveling of keurmerk. De naam van de site zegt ook niets over de kwaliteit van een vermelde praktijk.'] },
      { kop: 'Hoe wordt de volgorde bepaald?', p: ['Prime vermeldingen staan bovenaan en hebben een rood label. Daarna volgt de rest op alfabet. Zoek je op woonplaats, dan sorteren we alleen op afstand.'] },
      { kop: 'Wat is prime?', p: ['Prime is een extra zichtbare plek op de homepage en bovenaan lijsten. Bij de start van de gids kregen drie merken die plek: Shu Xin in Haarlem, Ren Ji Tang in Den Bosch en The Barberstation in Gelderland en Utrecht. Voor andere zaken kost [prime](/prime) € 49 per jaar exclusief btw. Het aantal betaalde prime vermeldingen per regio is niet beperkt.', PRIMETEKST.nl.over] },
      { kop: 'Wat kost een gewone vermelding?', p: ['De eerste 12 maanden zijn gratis. Daarna kost het € 19 per jaar exclusief btw. Je betaalt nooit iets zonder dat je daar zelf voor kiest. Lees meer bij [prijzen](/prijzen).'] },
      { kop: 'Regels voor vermeldingen', id: 'regels', lijst: ['Je hebt een praktijk voor acupunctuur of massage, een schoonheidssalon, een kapsalon of een barbershop in Nederland, België of Duitsland.', 'Je houdt je aan de regels die in jouw land voor je beroep gelden.', 'Je gegevens kloppen en je mag de zaak aanmelden.', 'Je belooft geen genezing en raadt niemand af om naar een arts te gaan.', 'Erotische diensten, gokken en andere reclame zijn niet toegestaan.'], p: ['Vermeldingen die zich hier niet aan houden, halen we weg. Zie je er een? [Meld het ons](/contact).'] },
      { kop: 'Kaarten en plaatsnamen', p: ['Nederland: CBS, Kadaster en PDOK. België: Statbel via geoBoundaries (ODbL). Duitsland: BKG via geoBoundaries (dl-de/by-2-0). Belgische en Duitse plaatsnamen: GeoNames (CC BY 4.0). Een deel van de salons en kappers: © OpenStreetMap-bijdragers (ODbL). De kaarten zijn vereenvoudigd.'] },
    ],
  } as Tekstpagina,
  disclaimer: {
    titel: 'Disclaimer', seo: 'De informatie op deze site is algemeen en geen medisch advies. Lees wat je wel en niet van deze gids mag verwachten.', lead: 'De informatie op deze site is algemeen en vervangt nooit het advies van een arts.',
    delen: [
      { kop: 'Geen medisch advies', p: ['We stellen geen diagnose en geven geen behandeladvies. Heb je klachten, ben je zwanger, gebruik je medicijnen of ben je onder behandeling? Overleg dan met je huisarts of specialist voordat je naar een acupuncturist of masseur gaat.', 'Stop nooit met medicijnen of een behandeling door iets wat je hier leest, of door wat een behandelaar uit deze gids zegt, zonder overleg met je arts. Bel bij spoed 112.'] },
      { kop: 'Geen garantie op resultaat', p: ['Acupunctuur werkt niet bij iedereen. Voor veel klachten is de werking niet of beperkt aangetoond. We beloven geen genezing of verbetering.'] },
      { kop: 'Vermeldingen zijn geen aanbeveling', p: ['Praktijken in deze gids werken zelfstandig. We controleren geen diploma’s, registraties of kwaliteit. Een prime vermelding zegt alleen iets over de plek in de gids. Vraag zelf naar opleiding, beroepsvereniging, tarieven en klachtenregeling. De afspraak en de behandeling zijn een zaak tussen jou en de praktijk.'] },
      { kop: 'Vergoedingen en regels', p: ['Informatie over verzekeringen en wetten is een samenvatting en kan veranderen. Alleen je eigen polis en je verzekeraar of ziekenfonds geven uitsluitsel.'] },
      { kop: 'Juistheid van gegevens', p: ['We doen ons best om de gegevens te laten kloppen, maar adressen en prijzen kunnen veranderen. Controleer ze bij de praktijk. Zie je een fout? [Geef het door](/contact).'] },
      { kop: 'Links en aansprakelijkheid', p: ['We zijn niet verantwoordelijk voor de inhoud van websites waar we naar verwijzen. Voor zover de wet dat toestaat, zijn we niet aansprakelijk voor schade door het gebruik van deze site of door een behandeling bij een vermelde praktijk.'] },
    ],
  } as Tekstpagina,
  privacy: {
    titel: 'Privacy', seo: 'Welke gegevens we bewaren, waarom, hoe lang en hoe je ze laat aanpassen of wissen.', lead: 'Je kunt deze site gebruiken zonder iets over jezelf te vertellen. We plaatsen geen reclame- of volgcookies.',
    delen: [
      { kop: 'Als je de site bezoekt', p: ['Onze hostingpartij Vercel verwerkt technische gegevens, zoals je IP-adres, om de pagina’s te tonen en misbruik tegen te gaan. Zoek je op woonplaats, dan staat die plaats in het webadres. We bewaren je zoekopdracht niet in onze database.', 'We tellen bezoeken met Vercel Web Analytics. Dat werkt zonder cookies. We zien welke pagina’s bekeken worden, via welke site mensen komen, uit welk land en met wat voor apparaat, maar niet wie je bent. Zoekopdrachten en persoonlijke beheerlinks tellen we niet mee.', 'Sluit je de pop-up over websites, dan onthoudt je browser dat 30 dagen, zodat je hem niet steeds opnieuw ziet. Wij krijgen dat niet te zien.'] },
      { kop: 'Als je een zaak aanmeldt', p: ['Naam, plaats, adres, website, telefoon, omschrijving en behandelingen zijn openbaar. Je eigen naam en e-mailadres tonen we niet. Die gebruiken we alleen om contact op te nemen over je vermelding. Verleng je een vermelding, dan verwerken Allesis en ING je betaling. Wij bewaren alleen het betaalkenmerk en de datum. We bewaren ze tot je je afmeldt. Dat vraag je aan met je persoonlijke link of onderaan je pagina. We controleren of de aanvraag van de eigenaar komt en wissen daarna je gegevens. Stuur je een bericht of een afmelding, dan komt die via onze mailprovider Resend bij Allesis binnen.', 'Om misbruik te beperken bewaren we een versleutelde afdruk van het IP-adres waarmee je aanmeldt. Die afdruk verandert elke dag.'] },
      { kop: 'Zaken die we zelf hebben opgezocht', p: ['Voor de start van de gids hebben we zakelijke contactgegevens overgenomen van openbare websites van praktijken en salons. We doen dat op grond van ons gerechtvaardigd belang om een bruikbare gids te maken. Wil je dit niet? Kies onderaan de pagina van je zaak voor afmelden, dan halen we die weg.'] },
      { kop: 'Als je een bericht stuurt', p: ['We bewaren je naam, e-mailadres en bericht zo lang als nodig is om je vraag af te handelen. Stuur geen medische gegevens.'] },
      { kop: 'Je rechten', p: ['Je mag je gegevens inzien, laten verbeteren of laten wissen, en bezwaar maken tegen het gebruik. Stuur ons een [bericht](/contact). Ben je niet tevreden, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.'] },
    ],
  } as Tekstpagina,
};
export type Teksten = typeof nl;
export default nl;
