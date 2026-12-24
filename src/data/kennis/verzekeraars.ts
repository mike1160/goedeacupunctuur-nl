import type { Deel } from '@/teksten/nl';
import type { Artikel } from './nl';

/** Vergoeding per zorgverzekeraar in 2027, nagekeken in de polisvoorwaarden en op de sites van de verzekeraars (24 december 2026). Alleen in het Nederlands. */
type Pakket = { naam: string; jaar: number; dag: number };
type Verzekeraar = { id: string; naam: string; kort?: string; pakketten: Pakket[]; geen?: string; weetje: string; behandelaar: string[]; extra: Deel[]; bronnen: [string, string][] };

const ZORGWIJZER: [string, string] = ['Zorgwijzer: vergoeding acupunctuur per verzekeraar', 'https://www.zorgwijzer.nl/vergoeding/acupunctuur'];
const euro = (n: number) => `€ ${n.toLocaleString('nl-NL')}`;
const AANGEWEZEN = 'Je acupuncturist moet door {naam} zijn aangewezen. Alleen lid zijn van een beroepsvereniging is dus niet genoeg.';

const LIJST: Verzekeraar[] = [
  {
    id: 'vergoeding-zilveren-kruis', naam: 'Zilveren Kruis',
    pakketten: [{ naam: 'Aanvullend 2 sterren', jaar: 250, dag: 40 }, { naam: 'Aanvullend 3 sterren', jaar: 450, dag: 40 }, { naam: 'Aanvullend 4 sterren', jaar: 650, dag: 40 }],
    geen: 'Met Aanvullend 1 ster en de Basis Plus Module krijg je niets vergoed.',
    weetje: 'Je behandelaar moet een persoonlijke AGB-code hebben en lid zijn van een vereniging op de lijst van Zilveren Kruis.',
    behandelaar: ['Je behandelaar heeft een geldige persoonlijke AGB-code. Dat is het nummer waaronder een zorgverlener geregistreerd staat.', 'Je behandelaar is lid van een beroepsvereniging op de lijst van Zilveren Kruis. Voor 2027 staan daar onder meer NVA, NAAV, Zhong, NBCG, WAVAN, TCMned en AVIG op.', 'Je hebt geen verwijzing van je huisarts nodig.'],
    extra: [
      { kop: 'Dit moet op de rekening staan', lijst: ['de persoonlijke AGB-code van je behandelaar', 'de AGB-code van de praktijk', 'de beroepsvereniging', 'de prestatiecode of behandelcode'], },
      { kop: 'Wat valt erbuiten?', p: ['Groepsbehandelingen worden niet vergoed. Een behandeling door een alternatief genezer die ook je huisarts is, ook niet.', 'Heb je een collectieve verzekering, een Optimaal-pakket of ZieZo? Dan gelden andere bedragen of krijg je niets. Kijk op je polisblad.'] },
    ],
    bronnen: [['Zilveren Kruis: alternatieve geneeswijzen 2027', 'https://www.zilverenkruis.nl/consumenten/vergoedingen/alternatieve-geneeswijzen'], ['Zilveren Kruis: erkende beroepsverenigingen 2027 (pdf)', 'https://www.zilverenkruis.nl/-/media/zilverenkruis/files/consumenten/vergoedingen_downloads/2027/reglementen/90408-2701-zk-alternatievegeneeswijzen.pdf']],
  },
  {
    id: 'vergoeding-vgz', naam: 'VGZ',
    pakketten: [{ naam: 'Aanvullend Beter', jaar: 300, dag: 40 }, { naam: 'Aanvullend Best', jaar: 500, dag: 40 }],
    geen: 'Met Aanvullend Instap en Aanvullend Goed krijg je niets vergoed.',
    weetje: AANGEWEZEN,
    behandelaar: ['VGZ vergoedt alleen behandelingen bij een zorgverlener die het zelf heeft aangewezen.', 'Zoek je behandelaar op in de Zorgzoeker op vgz.nl. Doe dat voor je eerste afspraak.', 'Staat je behandelaar er niet in? Dan krijg je volgens de voorwaarden geen vergoeding, ook niet voor een deel.'],
    extra: [{ kop: 'Wat valt erbuiten?', p: ['Behandelingen voor welbevinden, preventie, schoonheid of hulp bij afvallen vallen er niet onder. Laboratoriumonderzoek en scans ook niet.', 'Heb je een gemeentepakket, een collectief pakket of VGZbewuzt? Dan gelden andere bedragen of krijg je niets.'] }],
    bronnen: [['VGZ: voorwaarden Aanvullend Goed, Beter en Best 2027 (pdf), artikel 9', 'https://voorwaarden.vgz.nl/d0132-202611-vgz-aanvullend-gbb-tand-gbb-2027.pdf'], ['VGZ: alternatieve behandelingen', 'https://www.vgz.nl/vergoedingen/alternatieve-zorg/alternatieve-behandelingen']],
  },
  {
    id: 'vergoeding-cz', naam: 'CZ',
    pakketten: [{ naam: 'Jongeren', jaar: 200, dag: 30 }, { naam: '50+', jaar: 350, dag: 40 }, { naam: 'Plus', jaar: 350, dag: 40 }, { naam: 'Top', jaar: 550, dag: 40 }],
    weetje: 'Je behandelaar moet lid zijn van een beroepsvereniging die CZ erkent.',
    behandelaar: ['Je behandelaar is therapeut of arts en lid van een beroepsvereniging die CZ erkent.', 'De behandeling volgt de richtlijnen van die vereniging.', 'In de Zorgvinder op cz.nl zie je bij wie je terechtkunt.'],
    extra: [
      { kop: 'Welke behandelingen tellen mee?', p: ['Acupunctuur staat met naam in de voorwaarden. Ook ooracupunctuur (auriculotherapie) en shiatsu worden vergoed. CZ heeft een vaste lijst: alternatieve behandelingen die er niet op staan, worden niet vergoed.'] },
      { kop: 'CZdirect', p: ['Bij CZdirect krijg je volgens Zorgwijzer in 2027 geen vergoeding voor acupunctuur. Let daarop als je overstapt.'] },
    ],
    bronnen: [['CZ: vergoedingen en voorwaarden Plus 2027 (pdf)', 'https://www.cz.nl/-/media/files/cz/actueel/voorwaardenoverzicht/vb-av-plus.pdf?sc_lang=nl-NL'], ['CZ: aanvullende verzekering Top (Engels)', 'https://www.cz.nl/en/zorgverzekering/aanvullende-verzekering/top'], [`${ZORGWIJZER[0]} (voor Jongeren en 50+)`, ZORGWIJZER[1]]],
  },
  {
    id: 'vergoeding-menzis', naam: 'Menzis',
    pakketten: [{ naam: 'JongerenVerzorgd', jaar: 200, dag: 40 }, { naam: 'ExtraVerzorgd 2', jaar: 300, dag: 40 }, { naam: 'ExtraVerzorgd 3', jaar: 500, dag: 40 }],
    geen: 'Met ExtraVerzorgd 1, Aanvullend en Extra Aanvullend krijg je niets vergoed.',
    weetje: 'Je behandelaar moet in Nederland gevestigd zijn, een AGB-code hebben en lid zijn van een vereniging die Menzis erkent.',
    behandelaar: ['Je behandelaar is in Nederland gevestigd. Een praktijk over de grens valt er dus buiten.', 'Je behandelaar heeft een AGB-code. Dat is het nummer waaronder een zorgverlener geregistreerd staat.', 'Je behandelaar is als gediplomeerd lid aangesloten bij een erkende vereniging. Voor acupunctuur zijn dat in 2027: NVA, NAAV, Zhong, NBCG Yi, WAVAN, TCMned en AVIG.'],
    extra: [
      { kop: 'Dit moet op de rekening staan', p: ['De AGB-code en de beroepsvereniging van je behandelaar moeten allebei op de rekening staan.'] },
      { kop: 'Wat valt erbuiten?', p: ['Laserbehandelingen, zoals om te stoppen met roken, worden niet vergoed. Groepsbehandelingen en voedingssupplementen ook niet.'] },
    ],
    bronnen: [['Menzis: vergoeding alternatieve zorg', 'https://www.menzis.nl/zorg-en-vergoedingen/a/alternatieve-behandelwijzen-en-geneesmiddelen'], ['Menzis: erkende beroepsverenigingen 2027 (pdf)', 'https://www.menzis.nl/-/m/publieke-sites/menzis/consument/downloads/2027/erkende-beroepsverenigingen-alternatieve-zorg-menzis-2027.pdf']],
  },
  {
    id: 'vergoeding-unive', naam: 'Univé',
    pakketten: [{ naam: 'Aanvullend Beter', jaar: 200, dag: 40 }, { naam: 'Aanvullend Best', jaar: 300, dag: 40 }],
    geen: 'Met Aanvullend Goed krijg je niets vergoed.',
    weetje: AANGEWEZEN,
    behandelaar: ['Univé vergoedt alleen behandelingen bij een zorgverlener die het zelf heeft aangewezen.', 'Het overzicht staat op unive.nl. Controleer het voor je eerste afspraak.', 'Staat je behandelaar er niet in? Dan krijg je volgens de voorwaarden geen vergoeding.'],
    extra: [{ kop: 'Lager dan bij VGZ', p: ['Univé en VGZ horen bij dezelfde groep en hun voorwaarden lijken op elkaar. De bedragen niet: met Aanvullend Best krijg je bij Univé maximaal € 300 per jaar en [bij VGZ](/kennis/vergoeding-vgz) € 500. Vergelijk ook de premie voordat je kiest.'] }, { kop: 'Wat valt erbuiten?', p: ['Behandelingen voor welbevinden, preventie, schoonheid of hulp bij afvallen vallen er niet onder. Voor collectieve pakketten en gemeentepakketten gelden andere voorwaarden.'] }],
    bronnen: [['Univé: voorwaarden Goed, Beter en Best 2027 (pdf), artikel 9', 'https://www.unive.nl/binaries/br/content/assets/particulier-sales/zorgverzekering/2027/av-voorwaarden/voorwaarden-2027-unive-zorg-budget-goed-beter-best-en-tand.pdf'], ['Univé: alternatieve zorg', 'https://www.unive.nl/zorgverzekering/vergoedingen/alternatieve-zorg']],
  },
  {
    id: 'vergoeding-onvz', naam: 'ONVZ',
    pakketten: [{ naam: 'Startfit', jaar: 100, dag: 30 }, { naam: 'Benfit', jaar: 350, dag: 40 }, { naam: 'Optifit', jaar: 550, dag: 50 }, { naam: 'Topfit', jaar: 1000, dag: 65 }, { naam: 'Superfit', jaar: 1500, dag: 75 }],
    geen: 'Met Introfit krijg je niets vergoed.',
    weetje: 'Nieuw in 2027: je acupuncturist moet door ONVZ zijn aangewezen.',
    behandelaar: ['Vanaf 1 januari 2027 vergoedt ONVZ alternatieve zorg alleen nog bij aangewezen zorgverleners.', 'Zoek je behandelaar op in de Zorgzoeker 2027 op onvz.nl.', 'Staat je behandelaar er niet in? Dan krijg je geen vergoeding, behalve als je onder de overgangsregeling valt.'],
    extra: [
      { kop: 'Al in behandeling? Er is een overgangsregeling', p: ['Ben je al in behandeling bij iemand die vanaf 2027 niet meer is aangewezen? Dan mag je daar nog tot en met 31 december 2027 naartoe. Vraag ONVZ vooraf of je onder die regeling valt en laat dat per mail bevestigen.'] },
      { kop: 'Hogere bedragen per dag', p: ['ONVZ vergoedt met de grotere pakketten meer per dag dan de andere vijf verzekeraars in ons overzicht: € 50 tot € 75. Je betaalt dan minder per behandeling zelf bij. De premie is ook hoger, dus reken uit of het voor jou loont.'] },
    ],
    bronnen: [['ONVZ: voorwaarden aanvullende verzekeringen 2027 (pdf), artikel 9', 'https://www.onvz.nl/globalassets/files/onvz/onvz-nl/2027/onvz-aanvullende-verzekeringen-en-tandverzekeringen-2027.pdf'], ['ONVZ: wijzigingen in 2027', 'https://www.onvz.nl/zorgverzekering/wijzigingen/2027/aanvullende-verzekeringen'], ['ONVZ: alternatieve zorg', 'https://www.onvz.nl/zorgverzekering/vergoedingen/alternatieve-zorg']],
  },
];

/** Alle pakketten met een vergoeding, voor de tabel in het overzichtsartikel. */
export const PAKKETRIJEN = LIJST.flatMap((v) => v.pakketten.map((p) => [`[${v.naam} ${p.naam}](/kennis/${v.id})`, euro(p.jaar), euro(p.dag)]));

const PRIJS = 75;
export const VERZEKERAARS: Artikel[] = LIJST.map((v) => {
  const hoog = v.pakketten.reduce((a, b) => (b.jaar > a.jaar ? b : a));
  const laag = v.pakketten[0];
  const bereik = `${euro(laag.jaar)} tot ${euro(hoog.jaar)}`;
  const weetje = v.weetje.replace('{naam}', v.naam);
  return {
    id: v.id, slug: `acupunctuur-${v.id}`, titel: `Vergoeding acupunctuur bij ${v.naam} in 2027`, kort: `${bereik} per jaar, per pakket uitgelegd.`,
    seo: `Acupunctuur vergoed door ${v.naam}? In 2027 krijg je ${bereik} per jaar uit een aanvullend pakket. Bekijk de bedragen per dag en de eisen.`,
    delen: [
      { kop: 'Kort antwoord', p: [`Ja, ${v.naam} vergoedt acupunctuur in 2027, maar niet uit de basisverzekering. Je hebt een aanvullend pakket nodig. Je krijgt dan maximaal ${bereik} per jaar. ${weetje}`] },
      { kop: 'Vergoeding per pakket', p: ['Alle bedragen zijn maxima. Het bedrag per jaar geldt voor alle alternatieve behandelingen en geneesmiddelen samen.', ...(v.geen ? [v.geen] : [])], tabel: { kop: ['Pakket', 'Per jaar', 'Per dag'], rijen: v.pakketten.map((p) => [p.naam, euro(p.jaar), euro(p.dag)]) } },
      { kop: 'Rekenvoorbeeld', p: [`Stel dat een behandeling ${euro(PRIJS)} kost en je geen andere alternatieve zorg gebruikt. Met ${hoog.naam} krijg je ${euro(hoog.dag)} per behandeling terug${hoog.dag >= PRIJS ? ', dus alles' : ` en betaal je ${euro(PRIJS - hoog.dag)} zelf`}. ${hoog.jaar % hoog.dag ? `Na ${Math.floor(hoog.jaar / hoog.dag)} behandelingen heb je nog ${euro(hoog.jaar % hoog.dag)} over voor dat jaar.` : `Na ${hoog.jaar / hoog.dag} behandelingen is je vergoeding voor dat jaar op.`} Prijzen verschillen per praktijk.`] },
      { kop: 'Eisen aan je acupuncturist', lijst: v.behandelaar },
      ...v.extra,
      { kop: 'Eigen risico', p: ['Je eigen risico geldt niet voor zorg uit een aanvullende verzekering. De vergoeding gaat er dus niet van af.'] },
      { kop: 'Vergelijk met andere verzekeraars', p: ['Je eigen polis is altijd leidend. In het [overzicht van alle bedragen](/kennis/vergoeding-nederland) zie je wat andere verzekeraars vergoeden en waar je op let bij overstappen.'] },
    ],
    bronnen: v.bronnen,
  };
});
export const verzekeraar = (id: string) => VERZEKERAARS.find((a) => a.id === id);
