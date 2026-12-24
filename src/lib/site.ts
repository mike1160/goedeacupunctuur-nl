import { slugify, type Land, type Taal } from './talen';

export const SITE = {
  naam: 'Goede Acupunctuur',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.goedeacupunctuur.nl').replace(/\/$/, ''),
};

/** Naam per taal: [naam, met voorzetsel]. Vlaams gebruikt de Nederlandse naam. */
type Naam = [string, string];
export type Regio = { slug: string; land: Land; nl: Naam; de: Naam; fr: Naam; steden: string[] };
const r = (land: Land, slug: string, nl: string, de: string | Naam, fr: Naam, steden: string): Regio => ({
  slug, land, nl: [nl, `in ${nl}`], de: typeof de === 'string' ? [de, `in ${de}`] : de, fr, steden: steden.split(', '),
});

export const REGIOS: Regio[] = [
  r('nl', 'groningen', 'Groningen', 'Groningen', ['Groningue', 'en province de Groningue'], 'Groningen, Ezinge, Veendam, Stadskanaal'),
  r('nl', 'friesland', 'Friesland', 'Friesland', ['Frise', 'en Frise'], 'Leeuwarden, Grou, Drachten, Sneek'),
  r('nl', 'drenthe', 'Drenthe', 'Drenthe', ['Drenthe', 'en Drenthe'], 'Emmen, Meppel, Assen, Hoogeveen'),
  r('nl', 'overijssel', 'Overijssel', 'Overijssel', ['Overijssel', 'en Overijssel'], 'Zwolle, Deventer, Enschede, Hengelo'),
  r('nl', 'flevoland', 'Flevoland', 'Flevoland', ['Flevoland', 'en Flevoland'], 'Almere, Lelystad, Dronten, Emmeloord'),
  r('nl', 'gelderland', 'Gelderland', 'Gelderland', ['Gueldre', 'en Gueldre'], 'Arnhem, Nijmegen, Apeldoorn, Ede'),
  r('nl', 'utrecht', 'Utrecht', 'Utrecht', ['Utrecht', "en province d'Utrecht"], 'Utrecht, Amersfoort, Zeist, Veenendaal'),
  r('nl', 'noord-holland', 'Noord-Holland', 'Nordholland', ['Hollande-Septentrionale', 'en Hollande-Septentrionale'], 'Haarlem, Amsterdam, Alkmaar, Hilversum'),
  r('nl', 'zuid-holland', 'Zuid-Holland', 'Südholland', ['Hollande-Méridionale', 'en Hollande-Méridionale'], 'Rotterdam, Den Haag, Leiden, Delft'),
  r('nl', 'zeeland', 'Zeeland', 'Zeeland', ['Zélande', 'en Zélande'], 'Middelburg, Vlissingen, Goes, Terneuzen'),
  r('nl', 'noord-brabant', 'Noord-Brabant', 'Nordbrabant', ['Brabant-Septentrional', 'en Brabant-Septentrional'], 'Den Bosch, Eindhoven, Breda, Tilburg'),
  r('nl', 'limburg', 'Limburg', 'Niederländisch-Limburg', ['Limbourg néerlandais', 'dans le Limbourg néerlandais'], 'Maastricht, Venlo, Roermond, Heerlen'),

  r('be', 'antwerpen', 'Antwerpen', 'Antwerpen', ['Anvers', "en province d'Anvers"], 'Antwerpen, Mechelen, Turnhout, Schoten'),
  r('be', 'oost-vlaanderen', 'Oost-Vlaanderen', 'Ostflandern', ['Flandre-Orientale', 'en Flandre-Orientale'], 'Gent, Aalst, Oudenaarde, Sint-Niklaas'),
  r('be', 'west-vlaanderen', 'West-Vlaanderen', 'Westflandern', ['Flandre-Occidentale', 'en Flandre-Occidentale'], 'Brugge, Kortrijk, Oostende, Izegem'),
  r('be', 'vlaams-brabant', 'Vlaams-Brabant', 'Flämisch-Brabant', ['Brabant flamand', 'en Brabant flamand'], 'Leuven, Aarschot, Halle, Vilvoorde'),
  r('be', 'belgisch-limburg', 'Belgisch-Limburg', 'Belgisch-Limburg', ['Limbourg belge', 'dans le Limbourg belge'], 'Hasselt, Genk, Tongeren, Herk-de-Stad'),
  r('be', 'brussel', 'Brussel', 'Brüssel', ['Bruxelles', 'à Bruxelles'], 'Brussel, Elsene, Ukkel, Schaarbeek'),
  r('be', 'waals-brabant', 'Waals-Brabant', 'Wallonisch-Brabant', ['Brabant wallon', 'en Brabant wallon'], 'Wavre, Nivelles, Waterloo, Ottignies'),
  r('be', 'henegouwen', 'Henegouwen', ['Hennegau', 'im Hennegau'], ['Hainaut', 'en Hainaut'], 'Mons, Charleroi, Tournai, La Louvière'),
  r('be', 'luik', 'Luik', ['Lüttich', 'in der Provinz Lüttich'], ['Liège', 'en province de Liège'], 'Liège, Verviers, Huy, Eupen'),
  r('be', 'namen', 'Namen', ['Namur', 'in der Provinz Namur'], ['Namur', 'en province de Namur'], 'Namur, Dinant, Ciney, Gembloux'),
  r('be', 'belgisch-luxemburg', 'Belgisch-Luxemburg', 'Belgisch-Luxemburg', ['Luxembourg belge', 'dans le Luxembourg belge'], 'Arlon, Bastogne, Libramont, Marche-en-Famenne'),

  r('de', 'baden-wuerttemberg', 'Baden-Württemberg', 'Baden-Württemberg', ['Bade-Wurtemberg', 'en Bade-Wurtemberg'], 'Stuttgart, Ulm, Karlsruhe, Freiburg'),
  r('de', 'bayern', 'Beieren', 'Bayern', ['Bavière', 'en Bavière'], 'München, Nürnberg, Augsburg, Regensburg'),
  r('de', 'berlin', 'Berlijn', 'Berlin', ['Berlin', 'à Berlin'], 'Mitte, Steglitz, Charlottenburg, Kreuzberg'),
  r('de', 'brandenburg', 'Brandenburg', 'Brandenburg', ['Brandebourg', 'dans le Brandebourg'], 'Potsdam, Cottbus, Oranienburg, Frankfurt (Oder)'),
  r('de', 'bremen', 'Bremen', 'Bremen', ['Brême', 'à Brême'], 'Bremen, Bremerhaven'),
  r('de', 'hamburg', 'Hamburg', 'Hamburg', ['Hambourg', 'à Hambourg'], 'Altona, HafenCity, Eimsbüttel, Harburg'),
  r('de', 'hessen', 'Hessen', 'Hessen', ['Hesse', 'en Hesse'], 'Frankfurt am Main, Wiesbaden, Kassel, Darmstadt'),
  r('de', 'mecklenburg-vorpommern', 'Mecklenburg-Voorpommeren', 'Mecklenburg-Vorpommern', ['Mecklembourg-Poméranie-Occidentale', 'en Mecklembourg-Poméranie-Occidentale'], 'Rostock, Schwerin, Stralsund, Greifswald'),
  r('de', 'niedersachsen', 'Nedersaksen', 'Niedersachsen', ['Basse-Saxe', 'en Basse-Saxe'], 'Hannover, Oldenburg, Osnabrück, Göttingen'),
  r('de', 'nordrhein-westfalen', 'Noordrijn-Westfalen', 'Nordrhein-Westfalen', ['Rhénanie-du-Nord-Westphalie', 'en Rhénanie-du-Nord-Westphalie'], 'Köln, Düsseldorf, Münster, Aachen'),
  r('de', 'rheinland-pfalz', 'Rijnland-Palts', 'Rheinland-Pfalz', ['Rhénanie-Palatinat', 'en Rhénanie-Palatinat'], 'Mainz, Koblenz, Trier, Kaiserslautern'),
  r('de', 'saarland', 'Saarland', ['Saarland', 'im Saarland'], ['Sarre', 'en Sarre'], 'Saarbrücken, Homburg, Saarlouis, Neunkirchen'),
  r('de', 'sachsen', 'Saksen', 'Sachsen', ['Saxe', 'en Saxe'], 'Dresden, Leipzig, Chemnitz, Zwickau'),
  r('de', 'sachsen-anhalt', 'Saksen-Anhalt', 'Sachsen-Anhalt', ['Saxe-Anhalt', 'en Saxe-Anhalt'], 'Halle (Saale), Magdeburg, Dessau, Halberstadt'),
  r('de', 'schleswig-holstein', 'Sleeswijk-Holstein', 'Schleswig-Holstein', ['Schleswig-Holstein', 'dans le Schleswig-Holstein'], 'Kiel, Flensburg, Lübeck, Husby'),
  r('de', 'thueringen', 'Thüringen', 'Thüringen', ['Thuringe', 'en Thuringe'], 'Erfurt, Jena, Weimar, Gera'),
];

type Kerntaal = 'nl' | 'de' | 'fr';
const kern = (t: Taal): Kerntaal => (t === 'vl' ? 'nl' : t);
export const regioNaam = (x: Regio, t: Taal) => x[kern(t)][0];
export const inRegio = (x: Regio, t: Taal) => x[kern(t)][1];
/** Adres van een regio in een taal: /acupuncturisten/bayern, /fr/acupuncteurs/baviere. */
export const regioSlug = (x: Regio, t: Taal) => (kern(t) === 'nl' ? x.slug : slugify(x[kern(t)][0]));
export const regioVan = (slug: string) => REGIOS.find((x) => x.slug === slug);
export const regioUitAdres = (s: string, t: Taal) => REGIOS.find((x) => regioSlug(x, t) === s);
export const regiosVan = (land: Land) => REGIOS.filter((x) => x.land === land);

export const LANDINFO: Record<Land, Record<Kerntaal, Naam>> = {
  nl: { nl: ['Nederland', 'in Nederland'], de: ['Niederlande', 'in den Niederlanden'], fr: ['Pays-Bas', 'aux Pays-Bas'] },
  be: { nl: ['België', 'in België'], de: ['Belgien', 'in Belgien'], fr: ['Belgique', 'en Belgique'] },
  de: { nl: ['Duitsland', 'in Duitsland'], de: ['Deutschland', 'in Deutschland'], fr: ['Allemagne', 'en Allemagne'] },
};
export const landNaam = (l: Land, t: Taal) => LANDINFO[l][kern(t)][0];
export const inLand = (l: Land, t: Taal) => LANDINFO[l][kern(t)][1];
export const landSlug = (l: Land, t: Taal) => slugify(landNaam(l, t));
export const landUitAdres = (s: string, t: Taal) => (['nl', 'be', 'de'] as Land[]).find((l) => landSlug(l, t) === s);

/** De vijf rubrieken. Een zaak kan in meer dan een rubriek staan. */
export const RUBRIEKEN = ['acupunctuur', 'massage', 'schoonheid', 'kappers', 'barbiers'] as const;
export type Rubriek = (typeof RUBRIEKEN)[number];
export const isRubriek = (s: unknown): s is Rubriek => RUBRIEKEN.includes(s as Rubriek);
/** Vast eerste deel van het adres; SEGMENT in talen.ts vertaalt het. */
export const RUBRIEKPAD: Record<Rubriek, string> = { acupunctuur: 'acupuncturisten', massage: 'massagepraktijken', schoonheid: 'schoonheidssalons', kappers: 'kappers', barbiers: 'barbiers' };
export const rubriekUitPad = (s: string) => RUBRIEKEN.find((r) => RUBRIEKPAD[r] === s);
/** Rubrieken over gezondheid krijgen de medische disclaimer en de links over vergoeding. */
export const isZorg = (r: Rubriek) => r === 'acupunctuur' || r === 'massage';

/** Vaste sleutels in de database, met de vertaling per taal. */
const PER_RUBRIEK: Record<Rubriek, Record<string, [string, string]>> = {
  acupunctuur: {
    Acupunctuur: ['Akupunktur', 'Acupuncture'], 'Elektro-acupunctuur': ['Elektroakupunktur', 'Électro-acupuncture'], Ooracupunctuur: ['Ohrakupunktur', 'Auriculothérapie'],
    'Cosmetische acupunctuur': ['Kosmetische Akupunktur', 'Acupuncture esthétique'], Moxa: ['Moxibustion', 'Moxibustion'], Kruidengeneeskunde: ['Kräutertherapie', 'Phytothérapie'],
  },
  massage: {
    'Tuina-massage': ['Tuina-Massage', 'Massage tuina'], Cupping: ['Schröpfen', 'Ventouses'], Guasha: ['Gua Sha', 'Gua sha'], Shiatsu: ['Shiatsu', 'Shiatsu'],
    Ontspanningsmassage: ['Entspannungsmassage', 'Massage relaxant'], Sportmassage: ['Sportmassage', 'Massage sportif'], Voetreflexmassage: ['Fußreflexzonenmassage', 'Réflexologie plantaire'],
  },
  schoonheid: {
    Gezichtsbehandeling: ['Gesichtsbehandlung', 'Soin du visage'], Pedicure: ['Pediküre', 'Pédicure'], Manicure: ['Maniküre', 'Manucure'], Nagelstyling: ['Nageldesign', 'Stylisme ongulaire'], Harsen: ['Waxing', 'Épilation à la cire'],
    'Wenkbrauwen en wimpers': ['Augenbrauen und Wimpern', 'Sourcils et cils'], 'Permanente make-up': ['Permanent Make-up', 'Maquillage permanent'], 'Make-up': ['Make-up', 'Maquillage'],
  },
  kappers: {
    'Dames knippen': ['Damenschnitt', 'Coupe femme'], Kleuren: ['Färben', 'Coloration'], 'Balayage en highlights': ['Balayage und Strähnen', 'Balayage et mèches'], 'Föhnen en stylen': ['Föhnen und Styling', 'Brushing et coiffage'],
    Krullen: ['Locken', 'Boucles'], Bruidskapsel: ['Brautfrisur', 'Coiffure de mariée'], 'Kinderen knippen': ['Kinderhaarschnitt', 'Coupe enfant'],
  },
  barbiers: { 'Heren knippen': ['Herrenschnitt', 'Coupe homme'], Fade: ['Fade', 'Dégradé'], 'Baard trimmen': ['Bart trimmen', 'Taille de barbe'], Scheren: ['Rasur', 'Rasage'] },
};
const BEHANDELING: Record<string, [string, string]> = Object.assign({}, ...Object.values(PER_RUBRIEK));
export const BEHANDELINGEN = Object.keys(BEHANDELING);
export const behandelingenVan = (r: Rubriek) => Object.keys(PER_RUBRIEK[r]);
export const behandeling = (b: string, t: Taal) => (t === 'de' ? BEHANDELING[b]?.[0] : t === 'fr' ? BEHANDELING[b]?.[1] : b) ?? b;
