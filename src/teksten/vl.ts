import nl, { type Teksten } from './nl';

/** Vlaams: dezelfde basis als Nederlands, met Belgische woorden en regels waar dat telt. */
const vl: Teksten = {
  ...nl,
  meta: { ...nl.meta, titel: 'Acupuncturist vinden in Vlaanderen en heel België', omschrijving: 'Gids voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in België, Nederland en Duitsland. Zoek in je buurt, lees wat het ziekenfonds terugbetaalt en schrijf je zaak gratis in.', ogRegel: 'Vind een acupuncturist in België, Nederland en Duitsland' },
  menu: { ...nl.menu, vergoeding: 'Terugbetaling', aanmelden: 'Gratis inschrijven' },
  voet: { ...nl.voet, regel: 'De gids voor acupunctuur, massage, schoonheidssalons, kappers en barbiers in België, Nederland en Duitsland.' },
  home: {
    ...nl.home, lead: 'Vind een acupuncturist of massagepraktijk in je buurt, in België, Nederland en Duitsland.', extra: 'Heb je zelf een praktijk of salon?', extraLink: 'Schrijf je gratis in',
    regiosIntro: 'Kies je provincie en bekijk welke praktijken er zijn.', meeKnop: 'Schrijf je gratis in',
    weten: 'Acupunctuur komt uit de Traditionele Chinese Geneeskunde. Een behandelaar prikt heel dunne naalden op vaste punten van het lichaam. Hier lees je wat je mag verwachten, wat onderzoek laat zien, wat je ziekenfonds terugbetaalt en waar je op let als je iemand kiest.',
  },
  zoek: { label: 'Je gemeente', knop: 'Zoek' },
  land: { ...nl.land, seo: 'Acupunctuur {inLand}: praktijken per regio, op de kaart en op afstand van je gemeente. Met uitleg over terugbetaling.', vergoeding: 'Wat krijg je terugbetaald {inLand}?' },
  regio: { ...nl.regio, tip: 'Kijk op de website van de praktijk voor tarieven, openingsuren en bij welke beroepsvereniging de behandelaar is aangesloten.', kies: 'Vraag naar de opleiding en het lidmaatschap van een beroepsvereniging. Dat laatste bepaalt vaak ook of je ziekenfonds tussenkomt.', leesVergoeding: 'Terugbetaling {inLand}' },
  kennis: { ...nl.kennis, seo: 'Algemene informatie over acupunctuur: wat het is, hoe een behandeling verloopt, wat onderzoek zegt, of het veilig is en wat je ziekenfonds terugbetaalt.' },
  vragenPagina: { ...nl.vragenPagina, seo: 'Doet acupunctuur pijn, betaalt het ziekenfonds iets terug en hoe kies je een goede acupuncturist? Korte antwoorden op veelgestelde vragen.' },
  aanmelden: { ...nl.aanmelden, kop: 'Schrijf je zaak in', titel: 'Schrijf je praktijk of salon gratis in' },
  form: { ...nl.form, plaats: 'Gemeente', websiteVb: 'www.jouwpraktijk.be' },
  fout: { ...nl.fout, website: 'Dit webadres klopt niet. Voorbeeld: www.jouwpraktijk.be' },
  vragen: [
    { v: 'Hoe vind ik een acupuncturist in mijn buurt?', a: '[Vul je gemeente in](/acupuncturisten#zoek-plaats). Je ziet dan de praktijken op volgorde van afstand, ook als de dichtstbijzijnde net over de grens ligt. Je kunt ook je provincie kiezen, op de kaart of in de lijst.' },
    nl.vragen[1],
    { v: 'Betaalt het ziekenfonds acupunctuur terug?', a: 'De verplichte ziekteverzekering betaalt acupunctuur niet als aparte behandeling terug. Sommige ziekenfondsen komen tussen via hun aanvullende voordelen, vaak rond 10 euro per sessie en tot een maximum per jaar. Er verandert op dit moment veel: Solidaris stopte in juli 2026 en Helan stopt op 1 januari 2027. Vraag het dus na bij je eigen ziekenfonds.' },
    { v: 'Hoe kies ik een goede acupuncturist?', a: 'Vraag naar de opleiding, het lidmaatschap van een beroepsvereniging, de verzekering en de prijs. Een goede behandelaar vraagt naar je medische voorgeschiedenis en medicatie, belooft geen genezing en stuurt je door naar je huisarts als dat nodig is.' },
    nl.vragen[4],
    { v: 'Heb ik een voorschrift van de huisarts nodig?', a: 'Om een afspraak te maken meestal niet. Laat klachten wel eerst door een arts bekijken, zodat een ernstige oorzaak niet wordt gemist. Een behandelaar die geen arts is, kan ook naar een diagnose van je arts vragen.' },
    { v: 'Kan ik naar een acupuncturist in Nederland of Duitsland?', a: 'Dat kan, je maakt gewoon zelf een afspraak. Vraag vooraf aan je ziekenfonds of het tussenkomt voor een behandeling in het buitenland.' },
    { v: 'Wat is het verschil tussen acupunctuur en dry needling?', a: 'Bij dry needling prikt een behandelaar, vaak een kinesitherapeut, in een verkrampte plek in een spier. Acupunctuur komt uit de Chinese geneeskunde en gebruikt vaste punten verspreid over het lichaam. De naalden lijken op elkaar, de opleiding en de werkwijze verschillen.' },
    { v: 'Welke zaken kunnen zich inschrijven?', a: nl.vragen[8].a },
    ...nl.vragen.slice(9),
  ],
  privacy: { ...nl.privacy, delen: nl.privacy.delen.map((d) => ({ ...d, p: d.p?.map((t) => t.replace('Autoriteit Persoonsgegevens', 'Gegevensbeschermingsautoriteit')) })) },
};
export default vl;
