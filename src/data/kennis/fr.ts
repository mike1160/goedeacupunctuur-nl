import type { Artikel } from './nl';

const NCCIH: [string, string] = ['NCCIH : Acupuncture, effectiveness and safety (en anglais)', 'https://www.nccih.nih.gov/health/acupuncture'];

const fr: Artikel[] = [
  {
    id: 'wat-is-acupunctuur', slug: 'qu-est-ce-que-l-acupuncture', titel: "Qu'est-ce que l'acupuncture ?", kort: "D'où elle vient et l'idée qui la sous-tend.",
    seo: "L'acupuncture est un soin de la médecine traditionnelle chinoise avec de fines aiguilles posées en des points précis. Qi, méridiens et regard moderne.",
    delen: [
      { kop: 'En bref', p: ["En acupuncture, le praticien pose de très fines aiguilles dans la peau, en des points précis du corps. Cette méthode fait partie de la médecine traditionnelle chinoise et est décrite depuis plus de deux mille ans."] },
      { kop: "L'idée chinoise : qi et méridiens", p: ["Selon la médecine chinoise, l'énergie vitale, le qi, circule dans le corps par des voies appelées méridiens. Un déséquilibre provoquerait des troubles. En piquant des points le long d'un méridien, l'acupuncteur cherche à rétablir l'équilibre.", "Le qi et les méridiens sont des notions issues d'une tradition. Leur existence physique n'est pas démontrée."] },
      { kop: 'Le regard moderne', p: ["Les chercheurs étudient surtout l'effet de la piqûre sur les nerfs, les muscles et le traitement de la douleur dans le cerveau. L'attention, le repos et les attentes jouent sans doute aussi un rôle. On ne sait pas dans quelle proportion."] },
      { kop: 'Différentes formes', lijst: ['Acupuncture corporelle : des aiguilles réparties sur le corps.', "Auriculothérapie : de petites aiguilles ou graines sur l'oreille.", 'Électro-acupuncture : un faible courant entre deux aiguilles.', "Moxibustion : un point est chauffé avec de l'armoise qui se consume.", 'Acupuncture japonaise : aiguilles souvent plus fines et piqûre plus légère.'] },
    ], bronnen: [NCCIH],
  },
  {
    id: 'hoe-verloopt-een-behandeling', slug: 'deroulement-d-une-seance', titel: 'Comment se déroule une séance ?', kort: 'Du premier entretien à la sensation d’après.',
    seo: "Que se passe-t-il chez l'acupuncteur ? Le premier entretien, la pose des aiguilles et la suite. Avec des conseils pour vous préparer.",
    delen: [
      { kop: 'Le premier entretien', p: ['La première séance commence par un entretien sur vos symptômes, vos antécédents, vos médicaments, votre sommeil et votre mode de vie. Beaucoup de praticiens prennent aussi le pouls et regardent la langue, comme le veut la médecine chinoise. Comptez une heure ou plus.'] },
      { kop: 'Les aiguilles', p: ['Vous êtes généralement allongé. Les aiguilles restent souvent en place vingt à trente minutes. Vous pouvez sentir une petite piqûre, puis une lourdeur, une chaleur ou un picotement. Les aiguilles doivent être stériles et sont jetées après un seul usage.'] },
      { kop: 'Après la séance', p: ['Certaines personnes se sentent détendues, d’autres fatiguées ou un peu étourdies. Relevez-vous doucement et attendez avant de conduire si vous ne vous sentez pas bien. Un petit bleu est possible.'] },
      { kop: 'Comment vous préparer', lijst: ['Mangez quelque chose de léger, ne venez pas à jeun.', 'Portez des vêtements confortables, faciles à remonter.', 'Apportez la liste de vos médicaments.', 'Notez vos questions et votre objectif.', "Convenez du nombre de séances après lequel vous ferez le point ensemble."] },
    ],
  },
  {
    id: 'wat-zegt-onderzoek', slug: 'que-dit-la-recherche', titel: "Que dit la recherche sur l'acupuncture ?", kort: 'Là où il y a des indices et là où le doute demeure.',
    seo: "L'acupuncture est-elle efficace ? Un aperçu honnête des études sur le mal de dos et la migraine, avec les sources.",
    delen: [
      { kop: 'La réponse honnête', p: ["Pour certaines douleurs, des indices montrent que l'acupuncture soulage. L'écart avec un soin simulé est souvent faible dans les études. Pour beaucoup d'autres troubles, il manque de bonnes recherches pour conclure."] },
      { kop: 'Lombalgie chronique', p: ["Une grande revue Cochrane de 2020 a examiné 33 études et plus de 8 000 participants. Juste après le traitement, les personnes soignées par acupuncture avaient moins mal que celles sans traitement. Par rapport à une acupuncture simulée, la différence était trop petite pour changer beaucoup le quotidien."] },
      { kop: 'Migraine', p: ["Selon une revue Cochrane de 2016, l'acupuncture peut réduire le nombre de crises de migraine. Là aussi, l'écart avec l'acupuncture simulée était faible."] },
      { kop: 'Pourquoi est-ce difficile à étudier ?', p: ["Il est difficile de fabriquer une fausse aiguille. Une légère piqûre à un endroit quelconque peut aussi avoir un effet. Et le praticien sait toujours s'il pique vraiment. Les conclusions divergent donc."] },
      { kop: 'Et pour vous ?', p: ["Voyez l'acupuncture comme un complément, pas comme un remplacement des soins de votre médecin. Fixez un objectif et arrêtez si vous ne sentez rien après quelques séances. Méfiez-vous de quiconque promet la guérison, surtout en cas de maladie grave."] },
    ], bronnen: [['Cochrane : acupuncture et lombalgie chronique (2020)', 'https://pubmed.ncbi.nlm.nih.gov/33306198/'], ['Cochrane : acupuncture pour prévenir la migraine (2016)', 'https://pubmed.ncbi.nlm.nih.gov/27351677/'], NCCIH],
  },
  {
    id: 'is-acupunctuur-veilig', slug: 'acupuncture-securite', titel: "L'acupuncture est-elle sûre ?", kort: 'Effets indésirables et situations qui demandent de la prudence.',
    seo: "Quels sont les effets indésirables de l'acupuncture et quand faut-il être prudent ? Grossesse, anticoagulants, pacemaker et hygiène.",
    delen: [
      { kop: 'Ce qui arrive plus souvent', p: ['Un bleu, une goutte de sang, un point sensible ou de la fatigue. Cela passe en général rapidement.'] },
      { kop: 'Ce qui est rare', p: ["Les complications graves sont rares, mais elles existent. Par exemple une infection due à des aiguilles non stériles, ou un pneumothorax après une piqûre trop profonde au thorax. Une bonne formation et des aiguilles stériles à usage unique réduisent nettement ce risque."] },
      { kop: "Parlez-en d'abord à votre médecin si vous", lijst: ["êtes enceinte ou pourriez l'être ;", 'prenez des anticoagulants ou avez un trouble de la coagulation ;', 'portez un pacemaker ou un autre implant, surtout pour l’électro-acupuncture ;', 'avez une immunité affaiblie ou suivez un traitement contre un cancer ;', 'êtes épileptique ou vous évanouissez facilement ;', 'portez une valve cardiaque artificielle.'] },
      { kop: 'Appelez tout de suite un médecin en cas de', lijst: ['essoufflement ou douleur à la poitrine après une séance ;', 'point de piqûre rouge, chaud ou gonflé, ou de fièvre ;', "paralysie, confusion ou douleur violente et soudaine. En cas d'urgence, appelez le 112."] },
    ], bronnen: [NCCIH],
  },
  {
    id: 'vergoeding-acupunctuur', slug: 'remboursement-comparaison', titel: 'Remboursement en Belgique, aux Pays-Bas et en Allemagne', kort: 'Les trois pays comparés et ce qu’il faut vérifier.',
    seo: "L'acupuncture est-elle remboursée ? Comparez la Belgique, les Pays-Bas et l'Allemagne : mutualité, assurance complémentaire et caisse légale.",
    delen: [
      { kop: 'Les trois pays comparés', p: ['Les règles varient beaucoup. Voici les grandes lignes, fin décembre 2026.'], tabel: { kop: ['', 'Belgique', 'Pays-Bas', 'Allemagne'], rijen: [
        ['Assurance obligatoire', "Ne rembourse pas l'acupuncture en tant que telle", 'Ne rembourse rien', 'Rembourse en cas de lombalgie chronique ou d’arthrose du genou'],
        ['En complément', 'Certaines mutualités, souvent autour de 10 € par séance', 'Souvent, généralement 25 à 65 € par jour', 'Parfois, via un avantage volontaire ou une assurance complémentaire'],
        ['Plafond', 'Souvent 50 à 120 € par an', 'Environ 100 à 1 000 € par an selon le contrat', 'En général 10 séances en 6 semaines'],
        ['Praticien', 'Varie selon la mutualité', "Membre d'une association reconnue par l'assureur", 'Médecin disposant d’une autorisation'],
      ] } },
      { kop: 'En savoir plus par pays', lijst: ['[Remboursement en Belgique](/kennis/vergoeding-belgie)', '[Remboursement aux Pays-Bas](/kennis/vergoeding-nederland)', '[Remboursement en Allemagne](/kennis/vergoeding-duitsland)'] },
      { kop: 'Se faire soigner à l’étranger', p: ["Vous envisagez un cabinet dans un autre pays ? Demandez d'abord à votre mutualité ou assureur si les frais à l'étranger sont remboursés. Demandez une confirmation écrite et les mentions qui doivent figurer sur la facture."] },
      { kop: 'Combien coûte une séance ?', p: ["Chaque cabinet fixe ses prix. Le premier rendez-vous est souvent plus cher que les suivants. Demandez le tarif avant de prendre rendez-vous."] },
    ],
  },
  {
    id: 'vergoeding-nederland', slug: 'remboursement-pays-bas', titel: "L'acupuncture et l'assurance santé aux Pays-Bas", kort: 'Formules complémentaires 2027, franchise et factures.',
    seo: "Acupuncture aux Pays-Bas : pas de remboursement par l'assurance de base, mais par de nombreuses complémentaires. Exemples pour 2027.",
    delen: [
      { kop: "Pas dans l'assurance de base", p: ["L'assurance de base néerlandaise ne rembourse pas l'acupuncture. Beaucoup d'assurances complémentaires en remboursent une partie, sous le nom « alternatieve geneeswijzen »."] },
      { kop: 'Exemples pour 2027', p: ["Ces montants viennent de l'aperçu de Zorgwijzer. Le plafond vaut souvent pour toutes les médecines alternatives réunies. Le remboursement tourne généralement autour de 40 € par jour."], tabel: { kop: ['Assureur et formule', 'Maximum par an'], rijen: [['ONVZ Startfit', '100 €'], ['ONVZ Topfit', '1 000 €'], ['Zilveren Kruis 2 sterren', '250 €'], ['Zilveren Kruis 3 sterren', '450 €'], ['VGZ Beter', '300 €'], ['VGZ Best', '500 €'], ['CZ Plus', '350 €'], ['CZ Top', '550 €'], ['Menzis ExtraVerzorgd 2', '300 €'], ['Menzis ExtraVerzorgd 3', '500 €'], ['Univé Beter', '200 €'], ['Univé Best', '300 €']] } },
      { kop: 'Franchise', p: ["La franchise obligatoire (eigen risico) ne concerne que l'assurance de base. Un remboursement de la complémentaire n'y touche pas."] },
      { kop: 'Un praticien reconnu', p: ["L'assureur ne paie que si le praticien est membre d'une association qu'il reconnaît, par exemple NVA, NAAV, Zhong, NBCG Yi ou WAVAN. La liste varie selon l'assureur.", 'VGZ, Univé et, dès 2027, ONVZ ne paient que chez les praticiens qu’ils ont eux-mêmes désignés.'] },
      { kop: 'Vous êtes assuré en Belgique ?', p: ["Ces formules ne s'appliquent pas à vous. Demandez à votre mutualité si elle intervient pour une séance aux Pays-Bas."] },
    ], bronnen: [["Zorgwijzer : remboursement de l'acupuncture (en néerlandais)", 'https://www.zorgwijzer.nl/vergoeding/acupunctuur']],
  },
  {
    id: 'vergoeding-belgie', slug: 'remboursement-belgique', titel: "L'acupuncture et votre mutualité en Belgique", kort: 'Quelles mutualités interviennent encore en 2026 et 2027.',
    seo: "Remboursement de l'acupuncture en Belgique : que paient Partenamut, MC, Helan, Solidaris et la Mutualité Libérale ? Avec les changements de 2027.",
    delen: [
      { kop: "Pas dans l'assurance obligatoire", p: ["L'assurance obligatoire ne rembourse pas l'acupuncture en tant que telle. Une mutualité peut toutefois intervenir via ses avantages complémentaires. Cela varie selon la mutualité et parfois selon la région."] },
      { kop: 'Aperçu par mutualité', p: ['Voici ce que nous avons trouvé fin décembre 2026. Vérifiez toujours auprès de votre mutualité, car beaucoup de choses changent.'], tabel: { kop: ['Mutualité', 'Remboursement'], rijen: [['Partenamut', "10 € par séance au maximum et 120 € par an, toutes thérapies alternatives confondues"], ['MC (francophone)', "Jusqu'à 15 € par séance et 75 € par an"], ['Mutualité Libérale', '10 € par séance, 5 séances par an au maximum. Peut varier selon la région'], ['Helan', '12 € par séance, 6 séances par an au maximum. Prend fin le 1er janvier 2027'], ['Vlaams & Neutraal Ziekenfonds', 'Environ 50 € par an pour toutes les médecines alternatives'], ['Solidaris (Flandre)', 'Supprimé depuis le 1er juillet 2026'], ['CM (Flandre)', 'Pas de remboursement standard']] } },
      { kop: 'Et Solidaris en Wallonie et à Bruxelles ?', p: ["Nous n'avons pas trouvé de montant fiable. Demandez-le directement à votre mutualité."] },
      { kop: 'Pourquoi tant de changements ?', p: ["En mai 2026, le ministre Vandenbroucke a proposé que les mutualités n'offrent plus que des avantages dont le lien avec la santé ou le bien-être est démontré. L'acupuncture ne semble pas en faire partie. Helan cite cette réforme pour expliquer sa décision."] },
      { kop: 'Conditions pour votre acupuncteur', p: ["Il doit souvent être médecin ou membre d'une association reconnue. Partenamut cite par exemple la Belgian Acupunctors Federation (BAF), l'ABADIC et l'EUFOM."] },
      { kop: 'Comment demander le remboursement', lijst: ['Demandez le bon formulaire à votre mutualité.', 'Faites-le remplir par le praticien ou demandez une facture détaillée.', "Envoyez-le par l'application, le site ou une agence.", 'Respectez le délai. Chez Helan, il est de deux ans après la séance.'] },
      { kop: 'Combien coûte une séance ?', p: ['Comptez environ 35 à 70 €. La première consultation peut coûter plus cher.'] },
    ], bronnen: [['Partenamut : thérapies alternatives', 'https://www.partenamut.be/fr/remboursements-avantages/paramedical-et-autres-therapies/therapies-alternatives'], ['MC : acupuncture', 'https://www.mc.be/fr/avantages-remboursements/acupuncture'], ['Mutualité Libérale : acupuncture', 'https://www.lm-ml.be/fr/avantages-et-services/remboursement-acupuncture'], ['Helan (en anglais)', 'https://www.helan.be/en/our-offer/health-insurance/benefits-and-reimbursements/osteophaty-acupuncture-chiropractic/'], ['VRT NWS : réforme des mutualités (en néerlandais)', 'https://www.vrt.be/vrtnws/nl/2026/05/19/vandenbroucke-wil-hervormen-homeopathie-of-skivakantie-alleen-b/']],
  },
  {
    id: 'vergoeding-duitsland', slug: 'remboursement-allemagne', titel: "L'acupuncture et la Krankenkasse en Allemagne", kort: "Quand l'assurance légale paie et quand elle ne paie pas.",
    seo: "Remboursement de l'acupuncture en Allemagne : la caisse légale paie en cas de lombalgie chronique et d'arthrose du genou. Les conditions.",
    delen: [
      { kop: "Deux cas sont prévus par l'assurance légale", p: ["Les caisses légales (gesetzliche Krankenkassen) paient l'acupuncture en cas de douleurs chroniques du bas du dos ou d'arthrose du genou. Les douleurs doivent durer depuis au moins six mois."] },
      { kop: 'Conditions', lijst: ['Un médecin disposant d’une autorisation réalise le traitement.', "En général, jusqu'à 10 séances en 6 semaines.", 'Exceptionnellement, 15 séances en 12 semaines.', 'Une nouvelle série est possible au plus tôt après 12 mois.'] },
      { kop: 'Chez un Heilpraktiker', p: ['Vous payez vous-même les séances chez un Heilpraktiker. Une assurance privée ou complémentaire en rembourse parfois une partie.'] },
      { kop: 'Autres troubles', p: ["L'assurance légale ne paie normalement pas. Certaines caisses accordent un avantage volontaire ou un bonus. Demandez une confirmation écrite."] },
      { kop: 'Qui peut pratiquer ?', p: ["En Allemagne, une personne qui soigne des maladies sans être médecin a besoin d'une autorisation de Heilpraktiker. Cela vaut aussi pour l'acupuncture."] },
    ], bronnen: [['Verbraucherzentrale (en allemand)', 'https://www.verbraucherzentrale.de/node/12462'], ['betanet (en allemand)', 'https://www.betanet.de/akupunktur-bei-chronischem-schmerz.html'], ['Heilpraktikergesetz, § 1 (en allemand)', 'https://www.gesetze-im-internet.de/heilprg/__1.html']],
  },
  {
    id: 'acupuncturist-kiezen', slug: 'choisir-un-acupuncteur', titel: 'Comment choisir un acupuncteur ?', kort: 'Les questions à poser et les signaux d’alerte.',
    seo: "À quoi faire attention pour choisir un acupuncteur ? Formation, association professionnelle, tarifs et signaux d'alerte.",
    delen: [
      { kop: 'À demander avant de prendre rendez-vous', lijst: ['Quelle formation avez-vous suivie ?', 'De quelle association professionnelle êtes-vous membre ?', 'Avez-vous l’expérience de mon type de problème ?', 'Combien coûte une séance et combien en faudra-t-il ?', 'Utilisez-vous des aiguilles stériles à usage unique ?', 'Remplissez-vous le formulaire de ma mutualité ?'] },
      { kop: 'Médecin ou non ?', p: ["Certains acupuncteurs sont médecins ou kinésithérapeutes, d'autres non. En Belgique, l'acupuncture est citée dans la loi du 29 avril 1999 sur les pratiques non conventionnelles. Demandez le diplôme et l'affiliation, par exemple à la Belgian Acupunctors Federation (BAF).", "Aux Pays-Bas, le titre n'est pas protégé. En Allemagne, un praticien qui n'est pas médecin doit avoir une autorisation de Heilpraktiker."] },
      { kop: 'Partez si quelqu’un', lijst: ['promet ou garantit la guérison ;', "vous dit d'arrêter vos médicaments ou un traitement à l'hôpital ;", 'vous déconseille de voir votre médecin ;', "vous presse de payer beaucoup de séances d'avance ;", 'reste vague sur le prix ou la formation.'] },
    ], bronnen: [['Médecins acupuncteurs en Belgique (ABMA)', 'https://www.acupuncture.be/']],
  },
  {
    id: 'tuina-cupping-en-massage', slug: 'tuina-ventouses-massage', titel: 'Tuina, ventouses, gua sha et massage', kort: 'Les autres soins que vous trouverez dans ce guide.',
    seo: 'Quelle différence entre tuina, ventouses, gua sha, shiatsu et massage relaxant ? Une courte explication par soin, avec les précautions.',
    delen: [
      { kop: 'Tuina', p: ["Massage chinois fait de pressions, pincements, roulements et effleurages. Souvent plus appuyé qu'un massage relaxant et fréquemment associé à l'acupuncture."] },
      { kop: 'Ventouses', p: ['Des cloches de verre ou de plastique sont posées sous vide sur la peau. Elles laissent des marques rondes, rouges ou violettes, qui disparaissent en quelques jours à deux semaines.'] },
      { kop: 'Gua sha', p: ['Le praticien racle la peau huilée avec une pierre lisse ou une cuillère. Des traces rouges sont normales après la séance.'] },
      { kop: 'Shiatsu', p: ['Un massage japonais par pressions. Vous restez habillé, souvent sur un tapis au sol.'] },
      { kop: 'Massage relaxant et massage sportif', p: ['Le massage relaxant est calme et doux. Le massage sportif vise les muscles très sollicités.'] },
      { kop: 'Quand vaut-il mieux éviter ?', lijst: ["en cas de fièvre ou d'infection ;", 'sur une plaie, une peau enflammée ou en cas de thrombose ;', "sous anticoagulants : demandez d'abord un avis médical, surtout pour les ventouses et le gua sha ;", 'pendant la grossesse : choisissez une personne expérimentée et parlez-en à votre sage-femme.'] },
    ],
  },
];
export default fr;
