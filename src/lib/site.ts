export const SITE = {
  naam: 'Goede Acupunctuur',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.goedeacupunctuur.nl').replace(/\/$/, ''),
  omschrijving:
    'Landelijke gids voor acupunctuur en massage. Vind per provincie een acupuncturist, lees wat je kunt verwachten en meld je eigen praktijk gratis aan.',
  /** Eén plek voor de actie: pas dit aan als de gratis periode verandert. */
  actie: 'de eerste maanden gratis',
};

export const PROVINCIES = [
  { slug: 'groningen', naam: 'Groningen', steden: 'Groningen, Ezinge, Veendam en Stadskanaal' },
  { slug: 'friesland', naam: 'Friesland', steden: 'Leeuwarden, Grou, Drachten en Sneek' },
  { slug: 'drenthe', naam: 'Drenthe', steden: 'Emmen, Meppel, Assen en Hoogeveen' },
  { slug: 'overijssel', naam: 'Overijssel', steden: 'Zwolle, Deventer, Enschede en Hengelo' },
  { slug: 'flevoland', naam: 'Flevoland', steden: 'Almere, Lelystad, Dronten en Emmeloord' },
  { slug: 'gelderland', naam: 'Gelderland', steden: 'Arnhem, Nijmegen, Apeldoorn en Ede' },
  { slug: 'utrecht', naam: 'Utrecht', steden: 'Utrecht, Amersfoort, Zeist en Veenendaal' },
  { slug: 'noord-holland', naam: 'Noord-Holland', steden: 'Haarlem, Amsterdam, Alkmaar en Hilversum' },
  { slug: 'zuid-holland', naam: 'Zuid-Holland', steden: 'Rotterdam, Den Haag, Leiden en Delft' },
  { slug: 'zeeland', naam: 'Zeeland', steden: 'Middelburg, Vlissingen, Goes en Terneuzen' },
  { slug: 'noord-brabant', naam: 'Noord-Brabant', steden: "Den Bosch, Eindhoven, Breda en Tilburg" },
  { slug: 'limburg', naam: 'Limburg', steden: 'Maastricht, Venlo, Roermond en Heerlen' },
] as const;

export const provincieVan = (slug: string) => PROVINCIES.find((p) => p.slug === slug);

export const SOORTEN = { acupunctuur: 'Acupunctuur', massage: 'Massage', beide: 'Acupunctuur en massage' } as const;
export type Soort = keyof typeof SOORTEN;

export const BEHANDELINGEN = [
  'Acupunctuur', 'Elektro-acupunctuur', 'Ooracupunctuur', 'Cosmetische acupunctuur', 'Tuina-massage',
  'Cupping', 'Guasha', 'Moxa', 'Kruidengeneeskunde', 'Shiatsu', 'Ontspanningsmassage', 'Sportmassage',
  'Voetreflexmassage',
] as const;
