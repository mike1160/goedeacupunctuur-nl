import type { Deel } from '@/teksten/nl';
import nl, { type Artikel } from './nl';

/** Vlaams: Nederlandse basis met Belgische woorden, en een eigen tekst waar de regels anders zijn. */
const eigen: Record<string, Partial<Artikel>> = {
  'vergoeding-acupunctuur': { titel: 'Terugbetaling in België, Nederland en Duitsland', seo: 'Wordt acupunctuur terugbetaald? Vergelijk België, Nederland en Duitsland: ziekenfonds, aanvullende verzekering en gesetzliche Krankenkasse.' },
  'acupuncturist-kiezen': {
    seo: 'Waar let je op bij het kiezen van een acupuncturist in België? Opleiding, beroepsvereniging, prijs en waarschuwingssignalen.',
    delen: [
      { kop: 'Vraag dit voordat je een afspraak maakt', lijst: ['Welke opleiding heb je gevolgd?', 'Van welke beroepsvereniging ben je lid?', 'Heb je ervaring met mijn soort klacht?', 'Wat kost een sessie en hoeveel sessies denk je dat nodig zijn?', 'Gebruik je steriele wegwerpnaalden?', 'Vul je het formulier voor mijn ziekenfonds in?'] },
      { kop: 'Arts of niet?', p: ['Sommige acupuncturisten zijn arts of kinesitherapeut, andere niet. Acupunctuur wordt genoemd in de wet van 29 april 1999 over niet-conventionele praktijken. Vraag gewoon naar het diploma en naar het lidmaatschap van een vereniging, zoals de Belgian Acupunctors Federation (BAF). Artsen vind je bij de beroepsvereniging van arts-acupuncturisten.'] },
      nl.find((a) => a.id === 'acupuncturist-kiezen')!.delen.at(-1)!,
    ], bronnen: [['Arts-acupuncturisten in België (ABMA)', 'https://www.acupuncture.be/']],
  },
};
const vl: Artikel[] = nl.map((a) => ({ ...a, ...eigen[a.id], delen: (eigen[a.id]?.delen ?? a.delen).map((d): Deel => ({ ...d, lijst: d.lijst?.map((l) => l.replace('je verloskundige', 'je vroedvrouw')) })) }));
export default vl;
