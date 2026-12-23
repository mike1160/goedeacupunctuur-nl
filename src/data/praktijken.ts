import type { Praktijk } from '@/lib/praktijken';

type Basis = Omit<Praktijk, 'x' | 'y' | 'bron' | 'prime' | 'soort' | 'behandelingen'> &
  Partial<Pick<Praktijk, 'prime' | 'soort' | 'behandelingen'>>;

/**
 * Startvermeldingen. Naam, adres en website zijn op 23-12-2026 op de eigen website
 * van elke praktijk gecontroleerd. Voeg hier niets toe zonder die controle.
 */
export const BASIS: Basis[] = [
  {
    slug: 'shu-xin-haarlem', naam: 'Shu Xin', plaats: 'Haarlem', provincie: 'noord-holland',
    straat: 'Kampersingel 2a', postcode: '2012 DK', website: 'https://shuxin.nl', prime: true, soort: 'beide', teken: '舒心',
    omschrijving:
      'Chinees Wellness Center Shu Xin is de praktijk van Feng Ling Liu in het centrum van Haarlem, met ruim 25 jaar ervaring in acupunctuur en Traditionele Chinese Geneeskunde. Je kunt er terecht voor acupunctuur, tuina-massage, cupping, guasha en Chinese kruiden.',
    behandelingen: ['Acupunctuur', 'Tuina-massage', 'Cupping', 'Guasha', 'Moxa', 'Kruidengeneeskunde'],
  },
  {
    slug: 'ren-ji-tang-den-bosch', naam: 'Ren Ji Tang', plaats: "'s-Hertogenbosch", provincie: 'noord-brabant',
    straat: 'Hazenburgstede 7', postcode: '5235 HR', website: 'https://www.renjitang.nl', prime: true, soort: 'beide', teken: '仁济堂',
    omschrijving:
      'Ren Ji Tang is een praktijk voor acupunctuur en Traditionele Chinese Geneeskunde in Den Bosch. Je kunt er terecht voor acupunctuur, tuina, cupping, guasha, moxa en kruidengeneeskunde. Afspraken maak je online.',
    behandelingen: ['Acupunctuur', 'Tuina-massage', 'Cupping', 'Guasha', 'Moxa', 'Kruidengeneeskunde'],
  },
  { slug: 'marjon-lanting-groningen', naam: 'Acupunctuurpraktijk Marjon Lanting', plaats: 'Groningen', provincie: 'groningen', straat: 'Nieuwe Boteringestraat 87', postcode: '9712 PK', website: 'https://acupunctuurgroningen.nl' },
  { slug: 'pistorius-ezinge', naam: 'Acupunctuur Groningen, Begga Pistorius', plaats: 'Ezinge', provincie: 'groningen', straat: 'Van Giffenstraat 23', postcode: '9891 BP', website: 'https://acupunctuur-groningen.nl' },
  { slug: 'ferwerda-leeuwarden', naam: 'Acupunctuur Ferwerda', plaats: 'Leeuwarden', provincie: 'friesland', straat: 'François HaverSchmidtwei 2', postcode: '8914 BC', website: 'https://acupunctuurferwerda.nl' },
  { slug: 'chibalans-leeuwarden', naam: 'Chibalans', plaats: 'Leeuwarden', provincie: 'friesland', straat: 'Oostergrachtswal 37-39', postcode: '8921 AA', website: 'https://chibalans.nl', behandelingen: ['Acupunctuur', 'Kruidengeneeskunde'] },
  { slug: 'acuvitaal-grou', naam: 'AcuVitaal', plaats: 'Grou', provincie: 'friesland', straat: 'De Fûke 46', postcode: '9001 NJ', website: 'https://acupunctuurleeuwarden.nl' },
  { slug: 'celestien-emmen', naam: 'Celestien', plaats: 'Emmen', provincie: 'drenthe', straat: 'Laan van de Marel 366', postcode: '7823 CJ', website: 'https://www.celestien.nl' },
  { slug: 'drukpunt-meppel', naam: 'Drukpunt Acupunctuur', plaats: 'Meppel', provincie: 'drenthe', straat: 'Industrieweg 1', postcode: '7944 HT', website: 'https://drukpunt-acupunctuur.nl' },
  { slug: 'bloesem-zwolle', naam: 'Bloesem Acupunctuur', plaats: 'Zwolle', provincie: 'overijssel', straat: 'Zonnebloemstraat 29a', postcode: '8012 XH', website: 'https://bloesemacupunctuur.nl' },
  { slug: 'praktijk-mei-deventer', naam: 'Praktijk Mei', plaats: 'Deventer', provincie: 'overijssel', straat: 'Stromarkt 6', postcode: '7411 PJ', website: 'https://acupunctuurdeventer.nl' },
  { slug: 'instituut-acupunctuur-enschede', naam: 'Instituut voor Acupunctuur en Stressmanagement', plaats: 'Enschede', provincie: 'overijssel', straat: 'Oliemolensingel 204', postcode: '7511 BE', website: 'https://acupunctuurenschede.nl' },
  { slug: 'heng-ren-tang-almere', naam: 'Heng Ren Tang', plaats: 'Almere', provincie: 'flevoland', straat: 'De Binderij 6B', postcode: '1321 EH', website: 'https://hengrentang.nl' },
  { slug: 'annes-acupunctuur-almere', naam: "Anne's Acupunctuur", plaats: 'Almere', provincie: 'flevoland', straat: 'John Lockeweg 62', postcode: '1349 DD', website: 'https://annesacupunctuur.nl' },
  { slug: 'stroom-almere', naam: 'Stroom Acupunctuur', plaats: 'Almere', provincie: 'flevoland', straat: 'Auguste Comteweg 151', postcode: '1349 CD', website: 'https://stroomacupunctuur.nl' },
  { slug: 'praktijk-de-bruijn-nijmegen', naam: 'Praktijk de Bruijn', plaats: 'Nijmegen', provincie: 'gelderland', straat: 'Berg en Dalseweg 101', postcode: '6522 BC', website: 'https://acupunctuurnijmegen.nl' },
  { slug: 'zolnet-arnhem', naam: 'Zolnet Acupunctuur', plaats: 'Arnhem', provincie: 'gelderland', straat: 'Burgemeester Matsersingel 200', postcode: '6843 NZ', website: 'https://zolnet.nl' },
  { slug: 'dynamic-balance-arnhem', naam: 'Dynamic Balance Acupunctuur', plaats: 'Arnhem', provincie: 'gelderland', straat: 'Tooropstraat 43', postcode: '6813 KS', website: 'https://dynamicbalanceacupunctuur.nl' },
  { slug: 'acupuncturist-nl-utrecht', naam: 'Acupuncturist.nl', plaats: 'Utrecht', provincie: 'utrecht', straat: 'Oudwijkerdwarsstraat 50', postcode: '3581 LG', website: 'https://acupuncturist.nl' },
  { slug: 'beleef-balans-amersfoort', naam: 'Beleef Balans', plaats: 'Amersfoort', provincie: 'utrecht', straat: 'Bastion 14', postcode: '3823 BP', website: 'https://beleefbalans.nl' },
  { slug: 'your-amsterdam-acupuncturist', naam: 'Your Amsterdam Acupuncturist', plaats: 'Amsterdam', provincie: 'noord-holland', straat: 'Archangelkade 17B', website: 'https://youramsterdamacupuncturist.com' },
  { slug: 'yuan-qi-amsterdam', naam: 'Yuan Qi Acupunctuur', plaats: 'Amsterdam', provincie: 'noord-holland', straat: 'Elzenhagensingel 483', postcode: '1022 LA', website: 'https://yuanqi.nl' },
  { slug: 'praktijk-voel-alkmaar', naam: 'Praktijk VOEL', plaats: 'Alkmaar', provincie: 'noord-holland', straat: 'G.H. Hoijtinkstraat 79', postcode: '1827 PM', website: 'https://praktijkvoel.nl', soort: 'beide', behandelingen: ['Elektro-acupunctuur', 'Ontspanningsmassage'] },
  { slug: 'acupunctuur-leiden', naam: 'Acupunctuur Leiden', plaats: 'Leiden', provincie: 'zuid-holland', straat: 'Schuttersveld 91', postcode: '2316 ZZ', website: 'https://acupunctuurleiden.nl' },
  { slug: 'acupunctuur-delft', naam: 'Acupunctuur Delft', plaats: 'Delft', provincie: 'zuid-holland', straat: 'Ezelsveldlaan 148a', postcode: '2611 DK', website: 'https://acupunctuurdelft.nl' },
  { slug: 'acupunctuur-rijnmond-rotterdam', naam: 'Acupunctuur Rijnmond', plaats: 'Rotterdam', provincie: 'zuid-holland', straat: 'Kleiweg 206b', postcode: '3051 SL', website: 'https://acupunctuurrijnmond.nl' },
  { slug: 'acupunctuur-middelburg', naam: 'Acupunctuur Middelburg', plaats: 'Middelburg', provincie: 'zeeland', straat: 'Buitenruststraat 227', postcode: '4337 ER', website: 'https://acupunctuurmiddelburg.nl' },
  { slug: 'acupunctuur-zeeland-vlissingen', naam: 'Acupunctuur Zeeland', plaats: 'Vlissingen', provincie: 'zeeland', straat: 'Westerzicht 254', postcode: '4385 AV', website: 'https://acupunctuur-zeeland.nl' },
  { slug: 'acupunctuur-breda', naam: 'Acupunctuur Breda', plaats: 'Breda', provincie: 'noord-brabant', straat: 'Leuvenaarstraat 91', postcode: '4811 VJ', website: 'https://acupunctuurbreda.nl' },
  { slug: 'kim-boelens-eindhoven', naam: 'Kim Boelens', plaats: 'Eindhoven', provincie: 'noord-brabant', straat: 'Dauphinelaan 17', postcode: '5627 CN', website: 'https://kimboelens.nl' },
  { slug: 'josien-de-groot-maastricht', naam: 'Acupunctuur Maastricht, Josien de Groot', plaats: 'Maastricht', provincie: 'limburg', straat: 'Wilgenlaan 28', postcode: '6212 HB', website: 'https://acupunctuurmaastricht.nl' },
  { slug: 'pellegrino-venlo', naam: 'Acupunctuurstudio Pellegrino', plaats: 'Venlo', provincie: 'limburg', straat: 'Kaldenkerkerweg 56', postcode: '5915 AD', website: 'https://ninapellegrino.nl' },
  { slug: 'acupunctuur-roermond', naam: 'Acupunctuur Roermond', plaats: 'Herten', provincie: 'limburg', straat: 'Groeneweg 2B', postcode: '6049 CE', website: 'https://acupunctuurroermond.nl' },
];
