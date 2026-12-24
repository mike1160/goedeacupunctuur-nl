import type { Praktijk } from '@/lib/praktijken';
import { SALONS } from './salons';

export type Basis = Omit<Praktijk, 'x' | 'y' | 'lat' | 'lon' | 'land' | 'bron' | 'prime' | 'rubrieken' | 'behandelingen'> &
  Partial<Pick<Praktijk, 'prime' | 'rubrieken' | 'behandelingen'>>;

/**
 * Startvermeldingen. Naam, adres en website zijn op 23 en 24-12-2026 op de eigen website
 * van elke praktijk gecontroleerd. Voeg hier niets toe zonder die controle.
 */
export const BASIS: Basis[] = [
  {
    slug: 'shu-xin-haarlem', naam: 'Shu Xin', plaats: 'Haarlem', provincie: 'noord-holland',
    straat: 'Kampersingel 2a', postcode: '2012 DK', website: 'https://shuxin.nl', prime: true, rubrieken: ['acupunctuur', 'massage'], teken: '舒心',
    omschrijving:
      'Chinees Wellness Center Shu Xin is de praktijk van Feng Ling Liu in het centrum van Haarlem, met ruim 25 jaar ervaring in acupunctuur en Traditionele Chinese Geneeskunde. Je kunt er terecht voor acupunctuur, tuina-massage, cupping, guasha en Chinese kruiden.',
    vertaald: {
      de: 'Das Chinees Wellness Center Shu Xin ist die Praxis von Feng Ling Liu im Zentrum von Haarlem, mit gut 25 Jahren Erfahrung in Akupunktur und Traditioneller Chinesischer Medizin. Angeboten werden Akupunktur, Tuina-Massage, Schröpfen, Gua Sha und chinesische Kräuter.',
      fr: "Chinees Wellness Center Shu Xin est le cabinet de Feng Ling Liu, au centre de Haarlem, avec plus de 25 ans d'expérience en acupuncture et en médecine traditionnelle chinoise. On y propose acupuncture, massage tuina, ventouses, gua sha et plantes chinoises.",
    },
    behandelingen: ['Acupunctuur', 'Tuina-massage', 'Cupping', 'Guasha', 'Moxa', 'Kruidengeneeskunde'],
  },
  {
    slug: 'ren-ji-tang-den-bosch', naam: 'Ren Ji Tang', plaats: "'s-Hertogenbosch", provincie: 'noord-brabant',
    straat: 'Hazenburgstede 7', postcode: '5235 HR', website: 'https://www.renjitang.nl', prime: true, rubrieken: ['acupunctuur', 'massage'], teken: '仁济堂',
    omschrijving:
      'Ren Ji Tang is een praktijk voor acupunctuur en Traditionele Chinese Geneeskunde in Den Bosch. Je kunt er terecht voor acupunctuur, tuina, cupping, guasha, moxa en kruidengeneeskunde. Afspraken maak je online.',
    vertaald: {
      de: 'Ren Ji Tang ist eine Praxis für Akupunktur und Traditionelle Chinesische Medizin in Den Bosch. Angeboten werden Akupunktur, Tuina, Schröpfen, Gua Sha, Moxibustion und Kräutertherapie. Termine vereinbaren Sie online.',
      fr: "Ren Ji Tang est un cabinet d'acupuncture et de médecine traditionnelle chinoise à Bois-le-Duc (Den Bosch). On y propose acupuncture, tuina, ventouses, gua sha, moxibustion et phytothérapie. Les rendez-vous se prennent en ligne.",
    },
    behandelingen: ['Acupunctuur', 'Tuina-massage', 'Cupping', 'Guasha', 'Moxa', 'Kruidengeneeskunde'],
  },
  { slug: 'marjon-lanting-groningen', naam: 'Acupunctuurpraktijk Marjon Lanting', plaats: 'Groningen', provincie: 'groningen', straat: 'Nieuwe Boteringestraat 87', postcode: '9712 PK', website: 'https://acupunctuurgroningen.nl', rubrieken: ['acupunctuur', 'massage'] },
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
  { slug: 'annes-acupunctuur-almere', naam: "Anne's Acupunctuur", plaats: 'Almere', provincie: 'flevoland', straat: 'John Lockeweg 62', postcode: '1349 DD', website: 'https://annesacupunctuur.nl', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'stroom-almere', naam: 'Stroom Acupunctuur', plaats: 'Almere', provincie: 'flevoland', straat: 'Auguste Comteweg 151', postcode: '1349 CD', website: 'https://stroomacupunctuur.nl' },
  { slug: 'praktijk-de-bruijn-nijmegen', naam: 'Praktijk de Bruijn', plaats: 'Nijmegen', provincie: 'gelderland', straat: 'Berg en Dalseweg 101', postcode: '6522 BC', website: 'https://acupunctuurnijmegen.nl' },
  { slug: 'zolnet-arnhem', naam: 'Zolnet Acupunctuur', plaats: 'Arnhem', provincie: 'gelderland', straat: 'Burgemeester Matsersingel 200', postcode: '6843 NZ', website: 'https://zolnet.nl' },
  { slug: 'dynamic-balance-arnhem', naam: 'Dynamic Balance Acupunctuur', plaats: 'Arnhem', provincie: 'gelderland', straat: 'Tooropstraat 43', postcode: '6813 KS', website: 'https://dynamicbalanceacupunctuur.nl' },
  { slug: 'acupuncturist-nl-utrecht', naam: 'Acupuncturist.nl', plaats: 'Utrecht', provincie: 'utrecht', straat: 'Oudwijkerdwarsstraat 50', postcode: '3581 LG', website: 'https://acupuncturist.nl' },
  { slug: 'beleef-balans-amersfoort', naam: 'Beleef Balans', plaats: 'Amersfoort', provincie: 'utrecht', straat: 'Bastion 14', postcode: '3823 BP', website: 'https://beleefbalans.nl' },
  { slug: 'your-amsterdam-acupuncturist', naam: 'Your Amsterdam Acupuncturist', plaats: 'Amsterdam', provincie: 'noord-holland', straat: 'Archangelkade 17B', website: 'https://youramsterdamacupuncturist.com' },
  { slug: 'yuan-qi-amsterdam', naam: 'Yuan Qi Acupunctuur', plaats: 'Amsterdam', provincie: 'noord-holland', straat: 'Elzenhagensingel 483', postcode: '1022 LA', website: 'https://yuanqi.nl', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'praktijk-voel-alkmaar', naam: 'Praktijk VOEL', plaats: 'Alkmaar', provincie: 'noord-holland', straat: 'G.H. Hoijtinkstraat 79', postcode: '1827 PM', website: 'https://praktijkvoel.nl', rubrieken: ['acupunctuur', 'massage'], behandelingen: ['Elektro-acupunctuur', 'Ontspanningsmassage'] },
  { slug: 'acupunctuur-leiden', naam: 'Acupunctuur Leiden', plaats: 'Leiden', provincie: 'zuid-holland', straat: 'Schuttersveld 91', postcode: '2316 ZZ', website: 'https://acupunctuurleiden.nl' },
  { slug: 'acupunctuur-delft', naam: 'Acupunctuur Delft', plaats: 'Delft', provincie: 'zuid-holland', straat: 'Ezelsveldlaan 148a', postcode: '2611 DK', website: 'https://acupunctuurdelft.nl' },
  { slug: 'acupunctuur-rijnmond-rotterdam', naam: 'Acupunctuur Rijnmond', plaats: 'Rotterdam', provincie: 'zuid-holland', straat: 'Kleiweg 206b', postcode: '3051 SL', website: 'https://acupunctuurrijnmond.nl', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'acupunctuur-middelburg', naam: 'Acupunctuur Middelburg', plaats: 'Middelburg', provincie: 'zeeland', straat: 'Buitenruststraat 227', postcode: '4337 ER', website: 'https://acupunctuurmiddelburg.nl' },
  { slug: 'acupunctuur-zeeland-vlissingen', naam: 'Acupunctuur Zeeland', plaats: 'Vlissingen', provincie: 'zeeland', straat: 'Westerzicht 254', postcode: '4385 AV', website: 'https://acupunctuur-zeeland.nl' },
  { slug: 'acupunctuur-breda', naam: 'Acupunctuur Breda', plaats: 'Breda', provincie: 'noord-brabant', straat: 'Leuvenaarstraat 91', postcode: '4811 VJ', website: 'https://acupunctuurbreda.nl' },
  { slug: 'kim-boelens-eindhoven', naam: 'Kim Boelens', plaats: 'Eindhoven', provincie: 'noord-brabant', straat: 'Dauphinelaan 17', postcode: '5627 CN', website: 'https://kimboelens.nl' },
  { slug: 'josien-de-groot-maastricht', naam: 'Acupunctuur Maastricht, Josien de Groot', plaats: 'Maastricht', provincie: 'limburg', straat: 'Wilgenlaan 28', postcode: '6212 HB', website: 'https://acupunctuurmaastricht.nl' },
  { slug: 'pellegrino-venlo', naam: 'Acupunctuurstudio Pellegrino', plaats: 'Venlo', provincie: 'limburg', straat: 'Kaldenkerkerweg 56', postcode: '5915 AD', website: 'https://ninapellegrino.nl', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'acupunctuur-roermond', naam: 'Acupunctuur Roermond', plaats: 'Herten', provincie: 'limburg', straat: 'Groeneweg 2B', postcode: '6049 CE', website: 'https://acupunctuurroermond.nl', rubrieken: ['acupunctuur', 'massage'] },

  /* België */
  { slug: 'elena-chinarova-antwerpen', naam: 'Acupunctuur Antwerpen, Elena Chinarova', plaats: 'Wilrijk', provincie: 'antwerpen', straat: 'Groenenborgerlaan 20', postcode: '2610', website: 'https://antwerpen-acupunctuur.be' },
  { slug: 'anil-mintjens-schoten', naam: 'Praktijk Anil Mintjens', plaats: 'Schoten', provincie: 'antwerpen', straat: 'Churchilllaan 38', postcode: '2900', website: 'https://anilmintjens.be' },
  { slug: 'heidi-francken-turnhout', naam: 'Heidi Francken', plaats: 'Turnhout', provincie: 'antwerpen', straat: 'Nachtegalenstraat 9', postcode: '2300', website: 'https://www.acupunctuurturnhout.be', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'jan-eeckhout-gent', naam: 'Jan Eeckhout', plaats: 'Gent', provincie: 'oost-vlaanderen', straat: 'Penitentenstraat 15', postcode: '9000', website: 'https://www.acupunctuurgent.be' },
  { slug: 'sun-peilin-gent', naam: 'Dokter Sun Peilin', plaats: 'Gent', provincie: 'oost-vlaanderen', straat: 'Lavendelstraat 26', postcode: '9000', website: 'https://acupunctuur-sun.be', behandelingen: ['Acupunctuur', 'Kruidengeneeskunde'] },
  { slug: 'van-laethem-nollet-oudenaarde', naam: 'Danny Van Laethem en Isabel Nollet', plaats: 'Oudenaarde', provincie: 'oost-vlaanderen', straat: 'Broekstraat 218', postcode: '9700', website: 'https://www.acupunctuuroudenaarde.be', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'eddy-bol-izegem', naam: 'Acupunctuur Izegem, Eddy Bol', plaats: 'Izegem', provincie: 'west-vlaanderen', straat: 'Mentenhoekstraat 14', postcode: '8870', website: 'https://acupunctuurizegem.be' },
  { slug: 'acupunctuur-maesen-nieuwpoort', naam: 'Acupunctuur Maesen', plaats: 'Nieuwpoort', provincie: 'west-vlaanderen', straat: 'Louisweg 46', postcode: '8620', website: 'https://acupunctuurmaesen.be' },
  { slug: 'marie-anne-discry-houwaart', naam: 'Marie-Anne Discry', plaats: 'Houwaart', provincie: 'vlaams-brabant', straat: 'Haldertstraat 281', postcode: '3390', website: 'https://acupunctuur-aarschot.be' },
  { slug: 'acupuncto-herk-de-stad', naam: 'Acupuncto, Wim Vandebrouck', plaats: 'Herk-de-Stad', provincie: 'belgisch-limburg', straat: 'Bosstraat 74', postcode: '3540', website: 'https://acupuncto.be' },
  { slug: 'yang-acupuncture-bruxelles', naam: 'YANG Acupuncture Healthcare', plaats: 'Woluwe-Saint-Pierre', provincie: 'brussel', straat: 'Rue au Bois 290', postcode: '1150', website: 'https://www.acupuncture-massage.be', rubrieken: ['acupunctuur', 'massage'], behandelingen: ['Acupunctuur', 'Tuina-massage'] },
  { slug: 'pierre-m-wavre', naam: 'Pierre M., kiné et acupuncture', plaats: 'Wavre', provincie: 'waals-brabant', straat: 'Rue Caule 2', postcode: '1300', website: 'https://pierremkine.be' },
  { slug: 'francois-malaise-tournai', naam: 'François Malaise', plaats: 'Tournai', provincie: 'henegouwen', straat: 'Rue Frinoise 33A', postcode: '7500', website: 'https://acupuncture-tournai.be' },
  { slug: 'severine-lauwick-liege', naam: 'Dr Séverine Lauwick', plaats: 'Liège', provincie: 'luik', straat: 'Quai de Rome 15B', postcode: '4000', website: 'https://www.acupuncture-liege.be' },
  { slug: 'ethel-brooks-namur', naam: 'Ethel Brooks Acupuncture', plaats: 'Namur', provincie: 'namen', straat: 'Avenue Reine Astrid 50/01', postcode: '5000', website: 'https://energetiquetraditionnellechinoise.be', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'kineoform-libramont', naam: 'KineoForm', plaats: 'Libramont-Chevigny', provincie: 'belgisch-luxemburg', straat: 'Rue Fonteny-Maroy 33', postcode: '6800', website: 'https://kineoform.be' },

  /* Duitsland */
  { slug: 'ulrich-maerz-ulm', naam: 'Dr. med. Ulrich März', plaats: 'Ulm', provincie: 'baden-wuerttemberg', straat: 'Engelgasse 4', postcode: '89073', website: 'https://www.akupunktur-ulm.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'markus-koenig-heidelberg', naam: 'Dr. med. Markus König', plaats: 'Heidelberg', provincie: 'baden-wuerttemberg', straat: 'Bergheimer Straße 10-12', postcode: '69115', website: 'http://tcm-heidelberg.de' },
  { slug: 'deliah-rueckert-stuttgart', naam: 'Naturheilpraxis Deliah Rückert', plaats: 'Stuttgart', provincie: 'baden-wuerttemberg', straat: 'Sophienstraße 32', postcode: '70178', website: 'https://tcm-stuttgart.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'petra-gerheuser-augsburg', naam: 'Praxis Dr. med. Petra Gerheuser', plaats: 'Augsburg', provincie: 'bayern', straat: 'Maximilianstraße 43', postcode: '86150', website: 'http://tcm-praxis-augsburg.de' },
  { slug: 'michael-huber-muenchen', naam: 'Michael Huber', plaats: 'München', provincie: 'bayern', straat: 'Häberlstraße 7', postcode: '80337', website: 'http://tcm-muenchen.de' },
  { slug: 'tcm-nuernberg', naam: 'Praxis für TCM Nürnberg', plaats: 'Nürnberg', provincie: 'bayern', straat: 'Dilherrstraße 6', postcode: '90429', website: 'https://www.tcm-nuernberg.de' },
  { slug: 'angela-weiler-berlin', naam: 'Dr. med. Angela Weiler', plaats: 'Berlin', provincie: 'berlin', straat: 'Schloßstraße 26', postcode: '12163', website: 'https://www.tcm-praxis-berlin.de' },
  { slug: 'zentrum-tcm-berlin', naam: 'Zentrum für TCM und Integrative Medizin', plaats: 'Berlin', provincie: 'berlin', straat: 'Karlsruher Straße 7A/8', postcode: '10711', website: 'https://www.tcm24.de', behandelingen: ['Acupunctuur', 'Kruidengeneeskunde'], rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'barbara-tappertzhofen-potsdam', naam: 'Dr. rer. nat. Barbara Tappertzhofen', plaats: 'Potsdam', provincie: 'brandenburg', straat: 'Jägerstraße 30', postcode: '14467', website: 'https://akupunktur-potsdam.de' },
  { slug: 'tanabene-cottbus', naam: 'Gesundheitspraxis Tanabene', plaats: 'Cottbus', provincie: 'brandenburg', straat: 'Brandenburger Platz 1', postcode: '03046', website: 'https://www.akupunktur-cottbus.de' },
  { slug: 'antonios-balangas-bremerhaven', naam: 'Dr. med. Antonios Balangas', plaats: 'Bremerhaven', provincie: 'bremen', straat: 'Parkstraße 40', postcode: '27580', website: 'https://tcm-balangas.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'praxis-dr-fu-hamburg', naam: 'Praxis Dr. Fu', plaats: 'Hamburg', provincie: 'hamburg', straat: 'Yokohamastraße 2', postcode: '20457', website: 'https://akupunktur-hamburg.de' },
  { slug: 'tcm-kassel', naam: 'Praxis für TCM Kassel', plaats: 'Kassel', provincie: 'hessen', straat: 'Wilhelmshöher Allee 255', postcode: '34131', website: 'https://www.kassel-tcm.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'praxis-am-oberfeld-darmstadt', naam: 'Praxis am Oberfeld, Dr. Jan Patrick Pech', plaats: 'Darmstadt', provincie: 'hessen', straat: 'Dieburger Straße 113', postcode: '64287', website: 'https://praxis-am-oberfeld.de/akupunktur/' },
  { slug: 'claudia-sander-rostock', naam: 'Dr. med. Claudia Sander', plaats: 'Rostock', provincie: 'mecklenburg-vorpommern', straat: 'St.-Georg-Straße 91', postcode: '18055', website: 'https://www.akupunktur-rostock.de' },
  { slug: 'tcm-oldenburg', naam: 'Zentrum für TCM Oldenburg', plaats: 'Oldenburg', provincie: 'niedersachsen', straat: 'Dählmannsweg 20', postcode: '26135', website: 'https://tcm-oldenburg.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'qiming-guo-koeln', naam: 'Naturheilpraxis Qiming Guo', plaats: 'Köln', provincie: 'nordrhein-westfalen', straat: 'Obenmarspforten 7-11', postcode: '50667', website: 'https://koeln-tcm.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'tcm-praxis-muenster', naam: 'TCM-Praxis Münster', plaats: 'Münster', provincie: 'nordrhein-westfalen', straat: 'Weseler Straße 19-21', postcode: '48151', website: 'https://tcm-praxis-muenster.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'victoria-hauswirth-aachen', naam: 'Victoria Hauswirth', plaats: 'Aachen', provincie: 'nordrhein-westfalen', straat: 'Eupener Straße 6', postcode: '52066', website: 'https://tcm-hauswirth.de', rubrieken: ['acupunctuur', 'massage'], behandelingen: ['Acupunctuur', 'Guasha', 'Tuina-massage'] },
  { slug: 'neumann-cosel-mainz', naam: 'Dr. Malte von Neumann-Cosel', plaats: 'Mainz', provincie: 'rheinland-pfalz', straat: 'Essenheimer Straße 125b', postcode: '55128', website: 'https://tcm-mainz.de' },
  { slug: 'hamacher-koblenz', naam: 'Akupunktur Koblenz, T. M. Hamacher', plaats: 'Koblenz', provincie: 'rheinland-pfalz', straat: 'Boelckestraße 63', postcode: '56073', website: 'https://koblenz-akupunktur.de' },
  { slug: 'patrick-ruhnke-saarbruecken', naam: 'TCM-Praxis Dr. Patrick Ruhnke', plaats: 'Saarbrücken', provincie: 'saarland', straat: 'Käthe-Kollwitz-Straße 13', postcode: '66115', website: 'https://www.tcm-ruhnke.de' },
  { slug: 'katrin-schumacher-homburg', naam: 'Dr. med. Katrin Schumacher', plaats: 'Homburg', provincie: 'saarland', straat: 'Untere Allee 78', postcode: '66424', website: 'https://tcm-homburg.de' },
  { slug: 'jens-doering-dresden', naam: 'Naturheilpraxis Jens Doering', plaats: 'Dresden', provincie: 'sachsen', straat: 'Mühlenblick 8a', postcode: '01157', website: 'https://www.akupunktur-doering.de' },
  { slug: 'ulrike-hoffmann-halle', naam: 'Praxis Ulrike Hoffmann', plaats: 'Halle', provincie: 'sachsen-anhalt', straat: 'Spechtweg 17', postcode: '06120', website: 'https://www.taijigong.de' },
  { slug: 'imme-schmidt-kiel', naam: 'Heilpraktikerin Imme Schmidt', plaats: 'Kiel', provincie: 'schleswig-holstein', straat: 'Fröbelstraße 28b', postcode: '24113', website: 'https://www.tcm-praxis-kiel.de', rubrieken: ['acupunctuur', 'massage'] },
  { slug: 'venka-kuhn-husby', naam: 'TCM Praxis Venka Kuhn', plaats: 'Husby', provincie: 'schleswig-holstein', straat: 'Flensburger Straße 31', postcode: '24975', website: 'https://www.tcm-flensburg.de' },
  { slug: 'angelika-hartmann-jena', naam: 'Angelika Hartmann', plaats: 'Jena', provincie: 'thueringen', straat: 'Murmeltierweg 1', postcode: '07749', website: 'https://tcm-jena.de', rubrieken: ['acupunctuur', 'massage'] },
  ...SALONS,
];
