import type { Artikel } from './nl';

const NCCIH: [string, string] = ['NCCIH: Acupuncture, effectiveness and safety (Englisch)', 'https://www.nccih.nih.gov/health/acupuncture'];
const VZ: [string, string] = ['Verbraucherzentrale: Akupunktur, wann zahlt die Krankenkasse?', 'https://www.verbraucherzentrale.de/node/12462'];
const HPG: [string, string] = ['Heilpraktikergesetz, § 1', 'https://www.gesetze-im-internet.de/heilprg/__1.html'];

const de: Artikel[] = [
  {
    id: 'wat-is-acupunctuur', slug: 'was-ist-akupunktur', titel: 'Was ist Akupunktur?', kort: 'Woher sie kommt und welche Idee dahintersteht.',
    seo: 'Akupunktur ist eine Behandlung aus der Traditionellen Chinesischen Medizin mit dünnen Nadeln an festgelegten Punkten. Über Qi, Meridiane und die moderne Sicht.',
    delen: [
      { kop: 'Kurz erklärt', p: ['Bei der Akupunktur werden sehr dünne Nadeln an festgelegten Punkten in die Haut gesetzt. Die Methode gehört zur Traditionellen Chinesischen Medizin und wird seit mehr als zweitausend Jahren beschrieben.'] },
      { kop: 'Die chinesische Idee: Qi und Meridiane', p: ['Nach chinesischer Vorstellung fließt die Lebensenergie Qi durch Bahnen im Körper, die Meridiane. Gerät der Fluss aus dem Gleichgewicht, sollen Beschwerden entstehen. Nadeln an Punkten entlang der Meridiane sollen das Gleichgewicht wiederherstellen.', 'Qi und Meridiane sind Begriffe aus einer Tradition. Als körperliche Strukturen sind sie nicht nachgewiesen.'] },
      { kop: 'Die moderne Sicht', p: ['Forschende untersuchen vor allem, wie der Stich auf Nerven, Muskeln und die Schmerzverarbeitung im Gehirn wirkt. Auch Zuwendung, Ruhe und Erwartung spielen wahrscheinlich eine Rolle. Wie groß jeder Anteil ist, steht nicht fest.'] },
      { kop: 'Verschiedene Formen', lijst: ['Körperakupunktur: Nadeln an Punkten am ganzen Körper.', 'Ohrakupunktur: kleine Nadeln oder Samenkörner an Punkten der Ohrmuschel.', 'Elektroakupunktur: ein schwacher Strom zwischen zwei Nadeln.', 'Moxibustion: ein Punkt wird mit glimmendem Beifuß erwärmt.', 'Japanische Akupunktur: oft dünnere Nadeln und sanftere Stiche.'] },
    ], bronnen: [NCCIH],
  },
  {
    id: 'hoe-verloopt-een-behandeling', slug: 'ablauf-einer-behandlung', titel: 'Wie läuft eine Behandlung ab?', kort: 'Vom ersten Gespräch bis zum Gefühl danach.',
    seo: 'Was passiert bei der Akupunktur? So laufen Erstgespräch, Nadeln und die Zeit danach ab. Mit Tipps zur Vorbereitung.',
    delen: [
      { kop: 'Das erste Gespräch', p: ['Beim ersten Termin geht es um Ihre Beschwerden, Vorerkrankungen, Medikamente, Schlaf und Lebensweise. Oft werden auch Puls und Zunge betrachtet, wie es in der chinesischen Medizin üblich ist. Rechnen Sie mit einer Stunde oder mehr.'] },
      { kop: 'Die Nadeln', p: ['Meist liegen Sie auf einer Behandlungsliege. Die Nadeln bleiben oft zwanzig bis dreißig Minuten in der Haut. Sie spüren vielleicht einen kleinen Pikser und danach ein schweres, warmes oder kribbelndes Gefühl. Die Nadeln müssen steril sein und werden nach einmaligem Gebrauch entsorgt.'] },
      { kop: 'Danach', p: ['Manche fühlen sich entspannt, andere müde oder etwas schwindlig. Stehen Sie langsam auf und warten Sie mit dem Autofahren, wenn Sie sich nicht fit fühlen. Ein kleiner blauer Fleck kann vorkommen.'] },
      { kop: 'So bereiten Sie sich vor', lijst: ['Essen Sie vorher eine Kleinigkeit, kommen Sie nicht mit leerem Magen.', 'Tragen Sie bequeme Kleidung, die sich hochkrempeln lässt.', 'Bringen Sie eine Liste Ihrer Medikamente mit.', 'Notieren Sie Ihre Fragen und Ihr Ziel.', 'Vereinbaren Sie, nach wie vielen Sitzungen Sie gemeinsam Bilanz ziehen.'] },
    ],
  },
  {
    id: 'wat-zegt-onderzoek', slug: 'was-sagt-die-forschung', titel: 'Was sagt die Forschung zur Akupunktur?', kort: 'Wo es Hinweise gibt und wo Zweifel bleiben.',
    seo: 'Hilft Akupunktur? Ein ehrlicher Überblick über Studien zu Rückenschmerzen und Migräne, mit Quellen.',
    delen: [
      { kop: 'Die ehrliche Antwort', p: ['Bei einigen Schmerzen gibt es Hinweise, dass Akupunktur Linderung bringt. Der Unterschied zu einer Scheinbehandlung ist in Studien oft klein. Für viele andere Beschwerden gibt es zu wenig gute Forschung für sichere Aussagen.'] },
      { kop: 'Chronische Rückenschmerzen', p: ['Eine große Cochrane-Übersicht von 2020 wertete 33 Studien mit gut 8.000 Teilnehmenden aus. Wer Akupunktur bekam, hatte kurz danach weniger Schmerzen als Menschen ohne Behandlung. Im Vergleich zu Scheinakupunktur war der Unterschied zu klein, um im Alltag viel auszumachen.'] },
      { kop: 'Migräne', p: ['Laut einer Cochrane-Übersicht von 2016 kann Akupunktur die Zahl der Migräneanfälle verringern. Auch hier war der Unterschied zu Scheinakupunktur klein.'] },
      { kop: 'Warum ist das schwer zu erforschen?', p: ['Eine Scheinnadel ist schwer herzustellen. Auch ein leichter Stich an einer beliebigen Stelle kann etwas bewirken. Außerdem weiß die behandelnde Person immer, ob sie wirklich sticht. Deshalb gehen die Schlussfolgerungen auseinander.'] },
      { kop: 'Was heißt das für Sie?', p: ['Sehen Sie Akupunktur als Ergänzung, nicht als Ersatz für ärztliche Behandlung. Legen Sie vorher ein Ziel fest und hören Sie auf, wenn Sie nach einigen Sitzungen nichts merken. Seien Sie vorsichtig, wenn jemand Heilung verspricht, vor allem bei schweren Krankheiten.'] },
    ], bronnen: [['Cochrane: Akupunktur bei chronischen Rückenschmerzen (2020)', 'https://pubmed.ncbi.nlm.nih.gov/33306198/'], ['Cochrane: Akupunktur zur Vorbeugung von Migräne (2016)', 'https://pubmed.ncbi.nlm.nih.gov/27351677/'], NCCIH],
  },
  {
    id: 'is-acupunctuur-veilig', slug: 'ist-akupunktur-sicher', titel: 'Ist Akupunktur sicher?', kort: 'Nebenwirkungen und wann Sie besonders aufpassen.',
    seo: 'Welche Nebenwirkungen hat Akupunktur und wann ist Vorsicht nötig? Über Schwangerschaft, Blutverdünner, Herzschrittmacher und Hygiene.',
    delen: [
      { kop: 'Was öfter vorkommt', p: ['Ein blauer Fleck, ein Tropfen Blut, eine empfindliche Einstichstelle oder Müdigkeit. Das geht meist schnell vorbei.'] },
      { kop: 'Was selten vorkommt', p: ['Schwere Komplikationen sind selten, aber möglich. Beispiele sind eine Infektion durch unsterile Nadeln oder ein Lungenkollaps durch zu tiefes Stechen am Brustkorb. Eine gute Ausbildung und sterile Einmalnadeln senken das Risiko deutlich.'] },
      { kop: 'Sprechen Sie vorher mit Ihrer Ärztin oder Ihrem Arzt, wenn Sie', lijst: ['schwanger sind oder sein könnten;', 'Blutverdünner nehmen oder eine Gerinnungsstörung haben;', 'einen Herzschrittmacher oder ein anderes Implantat haben, vor allem bei Elektroakupunktur;', 'ein geschwächtes Immunsystem haben oder wegen Krebs behandelt werden;', 'Epilepsie haben oder leicht ohnmächtig werden;', 'eine künstliche Herzklappe haben.'] },
      { kop: 'Holen Sie sofort ärztliche Hilfe bei', lijst: ['Atemnot oder Brustschmerzen nach einer Behandlung;', 'einer roten, warmen oder geschwollenen Einstichstelle oder Fieber;', 'Lähmungen, Verwirrtheit oder plötzlichen starken Schmerzen. Im Notfall wählen Sie 112.'] },
    ], bronnen: [NCCIH],
  },
  {
    id: 'vergoeding-acupunctuur', slug: 'kostenuebernahme-im-vergleich', titel: 'Kostenübernahme in Deutschland, den Niederlanden und Belgien', kort: 'Die drei Länder im Vergleich und was Sie vorher klären.',
    seo: 'Wer zahlt Akupunktur? Vergleich von Deutschland, den Niederlanden und Belgien: gesetzliche Krankenkasse, Zusatzversicherung und belgische Mutualität.',
    delen: [
      { kop: 'Die drei Länder im Vergleich', p: ['Die Regeln unterscheiden sich stark. Dies sind die Grundzüge, Stand Ende Dezember 2026.'], tabel: { kop: ['', 'Deutschland', 'Niederlande', 'Belgien'], rijen: [
        ['Pflichtversicherung', 'Zahlt bei chronischen Schmerzen der Lendenwirbelsäule oder Kniearthrose', 'Zahlt nichts', 'Zahlt Akupunktur nicht als eigene Leistung'],
        ['Zusätzlich', 'Manchmal über Satzungsleistung oder Zusatzversicherung', 'Oft, meist 25 bis 65 € pro Tag', 'Einige Krankenkassen, oft rund 10 € pro Sitzung'],
        ['Grenze', 'Meist 10 Sitzungen in 6 Wochen', 'Etwa 100 bis 1.000 € im Jahr, je nach Vertrag', 'Oft 50 bis 120 € im Jahr'],
        ['Wer behandelt?', 'Ärztin oder Arzt mit Genehmigung', 'Mitglied eines anerkannten Berufsverbands', 'Je nach Krankenkasse verschieden'],
      ] } },
      { kop: 'Mehr zu jedem Land', lijst: ['[Kostenübernahme in Deutschland](/kennis/vergoeding-duitsland)', '[Kostenübernahme in den Niederlanden](/kennis/vergoeding-nederland)', '[Kostenübernahme in Belgien](/kennis/vergoeding-belgie)'] },
      { kop: 'Behandlung im Nachbarland', p: ['Möchten Sie in eine Praxis in einem anderen Land? Fragen Sie Ihre Kasse vorher, ob sie Kosten im Ausland übernimmt. Lassen Sie sich die Antwort schriftlich geben. Fragen Sie auch, welche Angaben auf der Rechnung stehen müssen.'] },
      { kop: 'Was kostet eine Behandlung?', p: ['Viele Praxen legen ihre Preise für Selbstzahler selbst fest. Der erste Termin mit Anamnese ist oft teurer als die folgenden. Fragen Sie nach dem Preis, bevor Sie einen Termin vereinbaren.'] },
    ],
  },
  {
    id: 'vergoeding-nederland', slug: 'kostenuebernahme-niederlande', titel: 'Akupunktur und Krankenversicherung in den Niederlanden', kort: 'Zusatzpakete 2027, Selbstbeteiligung und Rechnungen.',
    seo: 'Akupunktur in den Niederlanden: nicht in der Basisversicherung, aber in vielen Zusatzpaketen. Mit Beispielen für 2027.',
    delen: [
      { kop: 'Nicht in der Basisversicherung', p: ['Die niederländische Basisversicherung zahlt keine Akupunktur. Viele Zusatzversicherungen übernehmen einen Teil. In der Police steht das meist unter „alternatieve geneeswijzen“.'] },
      { kop: 'Beispiele für 2027', p: ['Die Beträge stammen aus der Übersicht von Zorgwijzer. Das Maximum gilt oft für alle alternativen Behandlungen zusammen. Meist werden rund 40 € pro Tag erstattet.'], tabel: { kop: ['Versicherer und Paket', 'Maximum pro Jahr'], rijen: [['ONVZ Startfit', '100 €'], ['ONVZ Topfit', '1.000 €'], ['Zilveren Kruis 2 sterren', '250 €'], ['Zilveren Kruis 3 sterren', '450 €'], ['VGZ Beter', '300 €'], ['VGZ Best', '500 €'], ['CZ Plus', '350 €'], ['CZ Top', '550 €'], ['Menzis ExtraVerzorgd 2', '300 €'], ['Menzis ExtraVerzorgd 3', '500 €'], ['Univé Beter', '200 €'], ['Univé Best', '300 €']] } },
      { kop: 'Selbstbeteiligung', p: ['Der niederländische Eigenanteil (eigen risico) gilt nur für Leistungen der Basisversicherung. Erstattungen aus der Zusatzversicherung sind davon nicht betroffen.'] },
      { kop: 'Anerkannter Berufsverband', p: ['Versicherer zahlen nur, wenn die behandelnde Person Mitglied eines anerkannten Verbands ist, etwa NVA, NAAV, Zhong, NBCG Yi oder WAVAN. Welche Verbände zählen, unterscheidet sich je Versicherer.', 'VGZ, Univé und ab 2027 auch ONVZ zahlen nur bei Behandelnden, die sie selbst ausgewählt haben.'] },
      { kop: 'Sie sind in Deutschland versichert?', p: ['Dann gelten diese Pakete für Sie nicht. Fragen Sie Ihre eigene Kasse, ob sie eine Behandlung in den Niederlanden erstattet.'] },
    ], bronnen: [['Zorgwijzer: Erstattung von Akupunktur (Niederländisch)', 'https://www.zorgwijzer.nl/vergoeding/acupunctuur']],
  },
  {
    id: 'vergoeding-belgie', slug: 'kostenuebernahme-belgien', titel: 'Akupunktur und Krankenkasse in Belgien', kort: 'Welche belgischen Kassen 2026 und 2027 noch etwas zahlen.',
    seo: 'Akupunktur in Belgien: Was erstatten Helan, Partenamut, CM, Solidaris und die Liberale Krankenkasse? Mit den Änderungen für 2027.',
    delen: [
      { kop: 'Nicht in der Pflichtversicherung', p: ['Die belgische Pflichtversicherung zahlt Akupunktur nicht als eigene Leistung. Eine Krankenkasse (Mutualität) kann aber über ihre Zusatzvorteile etwas erstatten. Das ist je Kasse und manchmal je Region verschieden.'] },
      { kop: 'Übersicht nach Kasse', p: ['Diesen Stand fanden wir Ende Dezember 2026. Fragen Sie immer bei Ihrer eigenen Kasse nach, denn vieles ändert sich.'], tabel: { kop: ['Kasse', 'Erstattung'], rijen: [['Helan', '12 € pro Sitzung, höchstens 6 im Jahr. Endet am 1. Januar 2027'], ['Partenamut', 'Höchstens 10 € pro Sitzung und 120 € im Jahr, zusammen mit anderen alternativen Therapien'], ['Liberale Krankenkasse', '10 € pro Sitzung, höchstens 5 im Jahr. Je nach Region verschieden'], ['Vlaams & Neutraal Ziekenfonds', 'Etwa 50 € im Jahr für alternative Behandlungen zusammen'], ['Solidaris (Flandern)', 'Seit 1. Juli 2026 eingestellt'], ['CM (Flandern)', 'Keine reguläre Erstattung'], ['MC (französischsprachig)', 'Höchstens 15 € pro Sitzung und 75 € im Jahr']] } },
      { kop: 'Warum ändert sich so viel?', p: ['Der Gesundheitsminister schlug im Mai 2026 vor, dass Kassen nur noch Vorteile anbieten dürfen, die nachweislich mit Gesundheit oder Wohlbefinden zu tun haben. Akupunktur scheint nicht darunter zu fallen. Helan nennt diese Reform als Grund.'] },
      { kop: 'Anforderungen an die Praxis', p: ['Oft muss die behandelnde Person Ärztin oder Arzt sein oder einem anerkannten Verband angehören. Partenamut nennt zum Beispiel BAF, ABADIC und EUFOM.'] },
      { kop: 'Was kostet eine Sitzung?', p: ['Rechnen Sie mit etwa 35 bis 70 €. Der erste Termin kann teurer sein.'] },
    ], bronnen: [['Helan (Englisch)', 'https://www.helan.be/en/our-offer/health-insurance/benefits-and-reimbursements/osteophaty-acupuncture-chiropractic/'], ['Partenamut (Französisch)', 'https://www.partenamut.be/fr/remboursements-avantages/paramedical-et-autres-therapies/therapies-alternatives'], ['Mutualiteiten-vergelijken.be (Niederländisch)', 'https://www.mutualiteiten-vergelijken.be/terugbetaling/acupunctuur/'], ['VRT NWS zur Reform (Niederländisch)', 'https://www.vrt.be/vrtnws/nl/2026/05/19/vandenbroucke-wil-hervormen-homeopathie-of-skivakantie-alleen-b/']],
  },
  {
    id: 'vergoeding-duitsland', slug: 'kostenuebernahme-deutschland', titel: 'Wann zahlt die Krankenkasse Akupunktur?', kort: 'Was gesetzlich Versicherte bekommen und was Sie selbst zahlen.',
    seo: 'Akupunktur auf Kassenkosten: bei chronischen Schmerzen der Lendenwirbelsäule und Kniegelenksarthrose. Voraussetzungen, Zahl der Sitzungen und Ausnahmen.',
    delen: [
      { kop: 'Zwei Fälle gehören zur Regelleistung', p: ['Die gesetzlichen Krankenkassen zahlen Körperakupunktur bei chronischen Schmerzen der Lendenwirbelsäule und bei chronischen Schmerzen durch Kniegelenksarthrose. Die Schmerzen müssen seit mindestens sechs Monaten bestehen.'] },
      { kop: 'Voraussetzungen', lijst: ['Die Behandlung übernimmt eine Ärztin oder ein Arzt mit entsprechender Genehmigung.', 'Üblich sind bis zu 10 Sitzungen innerhalb von 6 Wochen.', 'In Ausnahmefällen sind 15 Sitzungen innerhalb von 12 Wochen möglich.', 'Eine neue Behandlungsreihe ist frühestens nach 12 Monaten möglich.'] },
      { kop: 'Behandlung beim Heilpraktiker', p: ['Diese Sitzungen zahlen gesetzlich Versicherte selbst. Eine Zusatzversicherung oder private Krankenversicherung erstattet je nach Vertrag einen Teil. Klären Sie das vorher.'] },
      { kop: 'Andere Beschwerden', p: ['Für andere Beschwerden zahlen die gesetzlichen Kassen normalerweise nicht. Manche geben freiwillig einen Zuschuss, etwa als Satzungsleistung oder über ein Bonusprogramm. Lassen Sie sich eine Zusage schriftlich geben.'] },
      { kop: 'Das fragen Sie vor der ersten Sitzung', lijst: ['Haben Sie die Genehmigung, Akupunktur mit der Kasse abzurechnen?', 'Erfüllt meine Diagnose die Voraussetzungen?', 'Was zahle ich selbst, wenn ich mehr Sitzungen möchte?', 'Bekomme ich vorher einen schriftlichen Kostenplan?'] },
      { kop: 'Wer darf behandeln?', p: ['Wer Krankheiten behandelt, ohne Ärztin oder Arzt zu sein, braucht nach dem Heilpraktikergesetz eine Erlaubnis. Das gilt auch für Akupunktur.'] },
    ], bronnen: [VZ, ['betanet: Akupunktur bei chronischen Schmerzen', 'https://www.betanet.de/akupunktur-bei-chronischem-schmerz.html'], HPG],
  },
  {
    id: 'acupuncturist-kiezen', slug: 'gute-praxis-finden', titel: 'Wie finden Sie eine gute Akupunkturpraxis?', kort: 'Fragen für vorab und Warnsignale.',
    seo: 'Worauf achten Sie bei der Wahl einer Akupunkturpraxis? Qualifikation, Kosten, Hygiene und Warnsignale.',
    delen: [
      { kop: 'Fragen vor dem ersten Termin', lijst: ['Welche Ausbildung haben Sie in Akupunktur?', 'Sind Sie Ärztin, Arzt oder Heilpraktiker?', 'Haben Sie Erfahrung mit meinen Beschwerden?', 'Was kostet eine Sitzung und wie viele sind voraussichtlich nötig?', 'Verwenden Sie sterile Einmalnadeln?', 'Rechnen Sie mit meiner Krankenkasse ab?'] },
      { kop: 'Ärztlich oder Heilpraktiker', p: ['In Deutschland dürfen Ärztinnen und Ärzte sowie Heilpraktiker mit Erlaubnis Krankheiten mit Akupunktur behandeln. Ärztinnen und Ärzte können dafür die Zusatzbezeichnung Akupunktur erwerben.', 'In den Niederlanden ist die Bezeichnung nicht geschützt. Fragen Sie dort nach der Mitgliedschaft in einem Berufsverband. In Belgien hilft dieselbe Frage weiter.'] },
      { kop: 'Gehen Sie, wenn jemand', lijst: ['Heilung verspricht oder garantiert;', 'sagt, dass Sie Medikamente oder eine Behandlung im Krankenhaus abbrechen sollen;', 'Ihnen vom Arztbesuch abrät;', 'Sie drängt, viele Sitzungen im Voraus zu bezahlen;', 'bei Preis oder Ausbildung unklar bleibt.'] },
    ], bronnen: [HPG],
  },
  {
    id: 'tuina-cupping-en-massage', slug: 'tuina-schroepfen-massage', titel: 'Tuina, Schröpfen, Gua Sha und Massage', kort: 'Weitere Behandlungen in diesem Verzeichnis.',
    seo: 'Was ist der Unterschied zwischen Tuina, Schröpfen, Gua Sha, Shiatsu und Entspannungsmassage? Kurz erklärt, mit Hinweisen.',
    delen: [
      { kop: 'Tuina', p: ['Chinesische Massage mit Drücken, Kneten, Rollen und Streichen. Oft kräftiger als eine Entspannungsmassage und häufig mit Akupunktur kombiniert.'] },
      { kop: 'Schröpfen', p: ['Gläser oder Kunststoffglocken werden mit Unterdruck auf die Haut gesetzt. Zurück bleiben runde rote oder violette Flecken, die nach einigen Tagen bis zwei Wochen verschwinden.'] },
      { kop: 'Gua Sha', p: ['Mit einem glatten Stein oder Löffel wird über geölte Haut geschabt. Auch hier sind rote Streifen danach normal.'] },
      { kop: 'Shiatsu', p: ['Eine Druckmassage aus Japan. Sie bleiben bekleidet und liegen oft auf einer Matte am Boden.'] },
      { kop: 'Entspannungs- und Sportmassage', p: ['Eine Entspannungsmassage ist ruhig und sanft. Eine Sportmassage konzentriert sich auf stark beanspruchte Muskeln.'] },
      { kop: 'Wann Sie besser verzichten', lijst: ['bei Fieber oder einer Infektion;', 'auf Wunden, entzündeter Haut oder bei einer Thrombose;', 'bei Blutverdünnern: erst ärztlich abklären, vor allem bei Schröpfen und Gua Sha;', 'in der Schwangerschaft: wählen Sie jemanden mit Erfahrung und sprechen Sie mit Ihrer Hebamme.'] },
    ],
  },
];
export default de;
