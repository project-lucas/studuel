// DROIT DES AFFAIRES INTERNATIONALES — L3 LEA (licence de langues étrangères appliquées anglais-espagnol, 3e année).
// Matière `lea-droit-affaires`, classe « L3 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-droit-affaires',
  nom: 'Droit des affaires internationales',

  titreMigration: 'DROIT DES AFFAIRES INTERNATIONALES L3 LEA — DROIT DU COMMERCE INTERNATIONAL, CONTRATS INTERNATIONAUX ET INCOTERMS, DROIT DU TRAVAIL (3 chapitres)',

  motif: `Contenu de la matière lea-droit-affaires de la licence LEA anglais-espagnol,
troisième année (classe « L3 lea »).

Trois chapitres : le droit du commerce international ; les contrats internationaux et les Incoterms ;
le droit du travail. Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le droit du commerce international',
          axe: 'Droit des affaires internationales — 3e année',
          lecon: {
            titre: 'Sources, loi applicable, juridiction compétente, arbitrage et vente internationale',
            cours: `Le **droit du commerce international** (ou droit des affaires internationales) rassemble les règles qui gouvernent les opérations économiques dépassant les frontières : vente, transport, paiement, investissement, litiges. Il n’existe pas de code mondial unique : il résulte de la combinaison de sources nationales, européennes et internationales, et d’usages créés par les professionnels eux-mêmes.

## Les sources
- **Les conventions internationales** : par exemple la **Convention de Vienne** de 1980 sur la vente internationale de marchandises (CVIM), la **Convention de New York** de 1958 sur la reconnaissance et l’exécution des sentences arbitrales étrangères.
- **Le droit de l’Union européenne** : règlements directement applicables, comme **Rome I** (loi applicable aux obligations contractuelles) et **Bruxelles I bis** (compétence judiciaire et exécution des décisions en matière civile et commerciale).
- **Les lois nationales** : droit français, droit anglais, droit espagnol, etc.
- **Les usages et la *lex mercatoria*** : pratiques reconnues par les opérateurs (Incoterms, règles et usances uniformes de la Chambre de commerce internationale), principes d’**UNIDROIT** relatifs aux contrats du commerce international (principes non contraignants, qui servent de modèle ou de référence).
- **Le droit de l’OMC** : règles entre États (droits de douane, subventions, mesures antidumping), qui s’imposent aux États plus qu’aux entreprises.

## La loi applicable au contrat
Le principe, en droit européen, est la **liberté de choix** : les parties peuvent choisir la loi qui régit leur contrat (article 3 de Rome I). Ce choix est exprès ou résulte clairement des termes du contrat. À défaut de choix, le règlement prévoit des **critères de rattachement** : pour la vente de biens, la loi du pays de résidence habituelle du **vendeur** ; pour la prestation de services, celle du pays du **prestataire** ; pour la distribution, celle du pays du **distributeur**.
Des limites existent : les **lois de police** (règles d’application impérative, comme certaines règles de concurrence) et l’**ordre public** peuvent écarter la loi choisie. Pour les consommateurs et les salariés, des règles protègent la partie faible.

## La juridiction compétente
- Les parties peuvent insérer une **clause attributive de juridiction** désignant les tribunaux d’un État.
- À défaut, en Europe, Bruxelles I bis donne compétence aux tribunaux de l’État du **domicile du défendeur**, ou, en matière contractuelle, du lieu d’exécution de l’obligation (livraison des marchandises pour une vente, lieu de la prestation pour des services).
- Les décisions rendues dans un État de l’Union sont reconnues et exécutées dans les autres sans procédure spéciale d’autorisation.
- Hors de l’Union, il faut recourir à des conventions bilatérales ou aux règles nationales du pays où l’exécution est demandée.

## L’arbitrage international
L’**arbitrage** est un mode privé de règlement des litiges : un ou plusieurs arbitres, choisis par les parties, rendent une **sentence** obligatoire.
- Il repose sur une **convention d’arbitrage**, le plus souvent une **clause compromissoire** insérée dans le contrat et visant les litiges futurs ; un **compromis** est conclu après la naissance du litige.
- **Avantages** : neutralité (pas de tribunal national), confidentialité, spécialisation des arbitres, choix de la langue, exécution facilitée par la **Convention de New York** (plus de cent soixante États parties).
- **Institutions** : la **Cour internationale d’arbitrage** de la Chambre de commerce internationale (CCI, Paris), la London Court of International Arbitration (LCIA), et pour les différends entre un investisseur et un État, le **CIRDI** (Washington, 1965).
- **Inconvénients** : coût, voies de recours limitées.
- On peut aussi recourir à la **médiation** ou à la **conciliation**, qui laissent aux parties la maîtrise de la solution.

## La vente internationale : la Convention de Vienne
La CVIM s’applique à une **vente de marchandises** entre parties ayant leur établissement dans des **États contractants différents**, ou lorsque les règles de droit international privé mènent à la loi d’un État contractant. Elle exclut les ventes aux consommateurs, les ventes de services, de valeurs mobilières, de navires et d’électricité. Les parties peuvent **l’écarter** expressément. Principes :
- **Formation** : l’**offre** doit être suffisamment précise ; l’**acceptation** doit y répondre sans la modifier substantiellement.
- **Obligations du vendeur** : livrer des marchandises **conformes**, transférer les documents, garantir l’absence de droit de tiers.
- **Obligations de l’acheteur** : payer le prix, prendre livraison, **examiner** les marchandises dans un bref délai et dénoncer le défaut dans un délai raisonnable.
- **Inexécution** : l’**avertissement** de non-conformité, la **réduction du prix**, les **dommages-intérêts**, la **résolution** du contrat en cas d’inexécution essentielle.

## Les moyens de paiement et de sécurisation
Le **virement**, la **remise documentaire**, le **crédit documentaire** (engagement d’une banque à payer le vendeur contre remise de documents conformes ; règles de la CCI), la **garantie bancaire à première demande**. Le crédit documentaire est considéré comme le plus sûr pour le vendeur, mais aussi le plus coûteux.

## Cas pratique
*Situation.* Une société française vend des machines à une société espagnole. Le contrat ne dit rien de la loi applicable ni du tribunal. Un litige naît sur la conformité des machines. Quelle loi, quel tribunal ?

*Corrigé.* La France et l’Espagne sont toutes deux parties à la Convention de Vienne, qui s’applique de plein droit à ce contrat de vente de marchandises, sauf exclusion. Pour les questions qu’elle ne règle pas, Rome I désigne, à défaut de choix, la loi du pays du vendeur, c’est-à-dire la loi française. Pour la compétence, Bruxelles I bis permet au demandeur d’agir devant les tribunaux du domicile du défendeur ou du lieu de livraison. Pour éviter ces incertitudes, il aurait fallu insérer une clause de loi applicable et une clause attributive de juridiction ou d’arbitrage.

*Bilan.* Un bon contrat international règle expressément la loi applicable, le juge ou l’arbitre compétent et le paiement ; à défaut, ce sont les règles européennes et internationales qui comblent le silence.`,
          },
          questions: [
            ['Quelle convention de 1980 régit la vente internationale de marchandises ?', ['La Convention de Vienne', 'La Convention de Genève', 'La Convention de Paris', 'La Convention de La Haye'], 0, 'La Convention de Vienne (CVIM).'],
            ['Quel règlement européen détermine la loi applicable aux obligations contractuelles ?', ['Rome I', 'Bruxelles I bis', 'Dublin', 'Schengen'], 0, 'Rome I désigne la loi applicable aux contrats.'],
            ['Quel règlement européen traite de la compétence judiciaire en matière civile et commerciale ?', ['Bruxelles I bis', 'Rome I', 'Rome II uniquement', 'Maastricht'], 0, 'Bruxelles I bis fixe les règles de compétence et d’exécution des décisions.'],
            ['À défaut de choix, la loi applicable à une vente de biens est en principe celle du pays…', ['du vendeur', 'de l’acheteur', 'du transporteur', 'de l’assureur'], 0, 'Rome I désigne la loi de la résidence habituelle du vendeur.'],
            ['Quelle clause désigne un tribunal compétent ?', ['Une clause attributive de juridiction', 'Une clause pénale', 'Une clause de réserve de propriété', 'Une clause de non-concurrence'], 0, 'Elle choisit les juridictions d’un État.'],
            ['Une clause compromissoire est…', ['Une clause renvoyant à l’arbitrage les litiges futurs', 'Une clause de prix', 'Une clause de confidentialité uniquement', 'Une clause de force majeure'], 0, 'Elle prévoit l’arbitrage pour les différends à naître.'],
            ['Quelle convention facilite l’exécution des sentences arbitrales étrangères ?', ['La Convention de New York de 1958', 'La Convention de Vienne de 1980', 'La Convention de Rome', 'La Convention de Varsovie'], 0, 'La Convention de New York permet de faire reconnaître les sentences à l’étranger.'],
            ['Que désigne le CIRDI ?', ['Le centre de règlement des différends entre investisseurs et États', 'Une banque', 'Une organisation douanière', 'Un tribunal de commerce'], 0, 'Le CIRDI siège à Washington.'],
            ['La CVIM s’applique à…', ['la vente de marchandises entre États contractants différents', 'la vente d’immeubles', 'la vente aux consommateurs', 'la vente d’électricité'], 0, 'La Convention de Vienne vise les ventes commerciales internationales de marchandises.'],
            ['Les parties peuvent-elles écarter la CVIM ?', ['Oui, expressément', 'Non, jamais', 'Oui, mais seulement pour une durée limitée', 'Seulement avec l’accord de l’État'], 0, 'Elle est supplétive de volonté.'],
            ['Quel avantage a l’arbitrage ?', ['Confidentialité et neutralité', 'Gratuité totale', 'Voies de recours illimitées', 'Absence de règles'], 0, 'La procédure est privée et les arbitres sont choisis par les parties.'],
            ['Quel moyen de paiement est un engagement d’une banque contre remise de documents conformes ?', ['Le crédit documentaire', 'Le chèque', 'Le virement simple', 'Le paiement en espèces'], 0, 'Le crédit documentaire sécurise le vendeur.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les contrats internationaux et les Incoterms',
          axe: 'Droit des affaires internationales — 3e année',
          lecon: {
            titre: 'Contrat de vente internationale, clauses essentielles et règles Incoterms 2020',
            cours: `Un **contrat international** est un contrat dont les éléments (parties, lieu d’exécution, marchandises, paiement) dépassent les frontières d’un seul État. Il doit être rédigé avec plus de soin qu’un contrat interne, car ni la loi applicable ni le juge n’y sont évidents. Les **Incoterms** (*International Commercial Terms*), publiés par la Chambre de commerce internationale (CCI), en sont l’élément le plus connu : ils répartissent entre vendeur et acheteur les tâches, les coûts et les risques liés à la livraison.

## Les clauses essentielles d’un contrat de vente internationale
| Clause | Contenu |
| parties et objet | identité, adresse, marchandises, quantité, qualité |
| prix et monnaie | prix unitaire ou total, devise, révision éventuelle |
| livraison | Incoterm, lieu, date, délai |
| paiement | mode (crédit documentaire, virement), échéance |
| transfert des risques et de propriété | moment précis ; réserve de propriété |
| garanties | conformité, durée, limites |
| force majeure | événements imprévisibles et insurmontables, effets (suspension, résolution) |
| clause pénale | indemnité forfaitaire en cas de retard ou inexécution |
| propriété intellectuelle | marques, brevets, licences |
| loi applicable | choix exprès |
| règlement des litiges | tribunal ou arbitrage, langue, lieu |
| langue du contrat | version qui fait foi |
| confidentialité et durée | durée, reconduction, résiliation |

## Les Incoterms 2020
Les Incoterms ont été créés en 1936 et révisés régulièrement ; la version en vigueur est **Incoterms 2020**, applicable depuis le 1er janvier 2020. Ils comportent **onze règles**, réparties en deux groupes.

**Règles pour tous modes de transport**
- **EXW** (*Ex Works*, départ usine) : le vendeur met la marchandise à disposition dans ses locaux ; l’acheteur supporte presque tout.
- **FCA** (*Free Carrier*, franco transporteur) : le vendeur remet la marchandise au transporteur choisi par l’acheteur, au lieu convenu.
- **CPT** (*Carriage Paid To*, port payé jusqu’à) : le vendeur paie le transport jusqu’à destination, mais le risque est transféré à la remise au premier transporteur.
- **CIP** (*Carriage and Insurance Paid To*) : comme CPT, plus une assurance payée par le vendeur ; en 2020, la couverture par défaut est maximale (clauses A, « tous risques »).
- **DAP** (*Delivered At Place*) : le vendeur livre à destination, marchandise prête au déchargement.
- **DPU** (*Delivered at Place Unloaded*) : comme DAP, mais le vendeur décharge ; DPU remplace DAT depuis 2020.
- **DDP** (*Delivered Duty Paid*, rendu droits acquittés) : le vendeur assume tous les coûts et formalités, y compris les droits d’importation ; c’est la règle la plus lourde pour lui.

**Règles pour le transport maritime et fluvial**
- **FAS** (*Free Alongside Ship*) : le vendeur livre le long du navire.
- **FOB** (*Free On Board*) : le vendeur livre la marchandise à bord du navire au port d’embarquement ; le risque est transféré à ce moment.
- **CFR** (*Cost and Freight*) : le vendeur paie le fret jusqu’au port de destination ; le risque passe à l’embarquement.
- **CIF** (*Cost, Insurance and Freight*) : comme CFR, plus une assurance (couverture minimale clauses C) payée par le vendeur.

## Comment les lire
- Un Incoterm est toujours suivi d’un **lieu nommé** et de la **version** : *FOB Le Havre, Incoterms 2020*.
- Plus la lettre initiale avance (E, F, C, D), plus la charge du vendeur augmente : **E** (départ), **F** (transport principal non payé par le vendeur), **C** (transport principal payé par le vendeur), **D** (arrivée).
- **Distinguer coûts et risques** : avec CIF, le vendeur paie fret et assurance jusqu’à destination, mais le risque est transféré à l’acheteur dès l’embarquement. C’est un point d’examen classique.

## Ce que les Incoterms ne règlent pas
Ils **ne** règlent **ni** le transfert de propriété, **ni** le prix, **ni** les conditions de paiement, **ni** la loi applicable, **ni** les sanctions en cas d’inexécution. Il faut donc les compléter par des clauses.

## Exemple chiffré : la répartition des coûts
Un exportateur vend des marchandises 20 000 euros départ usine. Le fret maritime coûte 1 500 euros, l’assurance 200 euros, les droits d’importation 1 800 euros.
- **EXW** : l’acheteur paie transport, assurance et droits.
- **CIF** : le prix du vendeur inclut fret et assurance, donc 20 000 + 1 500 + 200 = 21 700 euros (avant marge éventuelle) ; l’acheteur paie les droits d’importation.
- **DDP** : le prix inclut aussi les droits : 21 700 + 1 800 = 23 500 euros.

## Cas pratique
*Situation.* Un vendeur de Marseille vend du vin à un acheteur de Shanghai en **CIF Shanghai**. Le navire coule en Méditerranée après avoir quitté le port. Qui supporte la perte ?

*Corrigé.* Avec CIF, le risque passe à l’acheteur au moment du chargement à bord. La perte lui incombe, mais il peut se retourner contre l’assureur, puisque le vendeur a souscrit l’assurance à son profit. Le vendeur a rempli son obligation en livrant à bord et en fournissant les documents. L’acheteur doit donc payer le prix et réclamer l’indemnité à l’assureur.

*Bilan.* Un Incoterm répartit tâches, coûts et risques ; il se cite avec un lieu et une version, et ne remplace pas un contrat complet.`,
          },
          questions: [
            ['Qui publie les Incoterms ?', ['La Chambre de commerce internationale', 'L’OMC', 'La Banque mondiale', 'L’ONU'], 0, 'Les Incoterms sont publiés par la CCI.'],
            ['Combien de règles comportent les Incoterms 2020 ?', ['Onze', 'Treize', 'Sept', 'Vingt'], 0, 'Sept règles pour tous modes, quatre pour le maritime et fluvial.'],
            ['Quelle règle est la plus contraignante pour le vendeur ?', ['EXW', 'FCA', 'DDP', 'FOB'], 2, 'Avec DDP, il supporte tous les coûts, y compris les droits d’importation.'],
            ['Quelle règle correspond au départ usine ?', ['EXW', 'DAP', 'CIF', 'FAS'], 0, 'EXW : le vendeur met la marchandise à disposition dans ses locaux.'],
            ['Quel Incoterm de 2020 a remplacé DAT ?', ['DPU', 'DDP', 'DAP', 'CPT'], 0, 'DPU (Delivered at Place Unloaded).'],
            ['Avec FOB, le risque est transféré…', ['à l’embarquement à bord du navire', 'à l’arrivée au port de destination', 'à l’usine du vendeur', 'après les formalités douanières d’import'], 0, 'Le risque passe quand la marchandise est à bord au port d’embarquement.'],
            ['CIF signifie…', ['Cost, Insurance and Freight', 'Customs, Import and Freight', 'Carriage Included Fee', 'Cost In France'], 0, 'Coût, assurance et fret.'],
            ['Avec CIF, qui souscrit l’assurance ?', ['Le vendeur', 'L’acheteur', 'Le transporteur', 'La douane'], 0, 'Le vendeur paie fret et assurance jusqu’à destination.'],
            ['Les Incoterms règlent-ils le transfert de propriété ?', ['Non', 'Oui, toujours', 'Oui, pour FOB uniquement', 'Oui, pour DDP uniquement'], 0, 'Ils ne traitent ni la propriété, ni le prix, ni le paiement.'],
            ['Comment cite-t-on correctement un Incoterm ?', ['FOB Le Havre, Incoterms 2020', 'FOB seul', 'Incoterms FOB', 'Havre FOB'], 0, 'Règle, lieu nommé et version.'],
            ['Quelle règle ne convient pas à un transport par route ou par avion ?', ['FOB', 'FCA', 'CPT', 'DAP'], 0, 'FOB, FAS, CFR et CIF sont réservés au transport maritime et fluvial.'],
            ['Que couvre la clause de force majeure ?', ['Les événements imprévisibles et insurmontables', 'Les retards volontaires', 'Les baisses de prix', 'Les erreurs de facturation'], 0, 'Elle prévoit les effets d’un événement extérieur imprévisible et irrésistible.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le droit du travail',
          axe: 'Droit des affaires internationales — 3e année',
          lecon: {
            titre: 'Contrat de travail, rupture, représentation du personnel et mobilité internationale',
            cours: `Le **droit du travail** régit les relations entre employeurs et salariés. Pour un diplômé de LEA, il intervient à deux titres : dans une entreprise française, comme règle de gestion des ressources humaines ; dans une entreprise internationale, comme question de **loi applicable**, de **détachement** et de **protection sociale** des salariés mobiles.

## Les sources du droit du travail français
- La **Constitution** et les textes internationaux (conventions de l’Organisation internationale du travail, droit de l’Union).
- Le **Code du travail**.
- Les **conventions collectives** négociées par branche et les **accords d’entreprise**.
- Le **contrat de travail**.
- Le **principe de faveur** : à niveau égal, la règle la plus favorable au salarié s’applique, sauf exceptions où la loi laisse l’accord d’entreprise prévaloir.

## Le contrat de travail
Un contrat de travail suppose : une **prestation de travail**, une **rémunération**, un **lien de subordination** (le salarié travaille sous l’autorité de l’employeur, qui donne des ordres, contrôle, sanctionne).
- **CDI** (contrat à durée indéterminée) : forme normale de la relation de travail.
- **CDD** (contrat à durée déterminée) : exception, justifiée par un motif précis (remplacement d’un salarié, accroissement temporaire d’activité, emploi saisonnier) ; sa durée totale est en principe limitée à dix-huit mois, renouvellements compris.
- **Travail temporaire** (intérim), **temps partiel**, **apprentissage**, **contrat de professionnalisation**.
- **Période d’essai** : permet d’évaluer le salarié ; sa durée varie selon la catégorie.
- La **durée légale** du travail est de **35 heures** par semaine ; les heures supplémentaires sont majorées.
- Le **salaire minimum** (SMIC) fixe un plancher.

## La rupture du contrat
- **Démission** : décision du salarié.
- **Licenciement** : décision de l’employeur, qui doit avoir une **cause réelle et sérieuse** : motif **personnel** (faute, insuffisance professionnelle, inaptitude) ou motif **économique** (difficultés, mutations technologiques, sauvegarde de la compétitivité). Il suit une procédure : convocation à un entretien préalable, notification motivée, respect d’un préavis.
- **Rupture conventionnelle** : rupture d’un commun accord, homologuée par l’administration, ouvrant droit à indemnité.
- **Prise d’acte**, **résiliation judiciaire**, **retraite**.
- Le salarié licencié sans cause réelle et sérieuse peut saisir le **conseil de prud’hommes**, juridiction composée de représentants des employeurs et des salariés.

## La représentation du personnel
Dans les entreprises d’une certaine taille, un **comité social et économique** (CSE) est élu : il représente les salariés, est informé et consulté sur les décisions économiques de l’entreprise. Les **syndicats** désignent des délégués et négocient les accords.

## Les entreprises anglo-saxonnes : comparaison
Aux États-Unis prévaut le principe de l’**emploi à volonté** (*employment at will*) : l’employeur peut en principe rompre le contrat sans motif. Le Royaume-Uni protège le salarié contre le **licenciement abusif** (*unfair dismissal*) après une certaine ancienneté. En Espagne, le droit du travail est écrit dans un **Statut des travailleurs**, avec des contrats à durée indéterminée et déterminée, et une forte part de négociation collective. Ces différences doivent être connues avant d’embaucher à l’étranger.

## Le travail à l’international
- **Loi applicable au contrat de travail** (article 8 de Rome I) : les parties peuvent choisir la loi, mais ce choix ne peut priver le salarié de la **protection des dispositions impératives** de la loi qui s’appliquerait à défaut. À défaut de choix, la loi applicable est celle du pays où le salarié accomplit **habituellement** son travail.
- **Compétence** : Bruxelles I bis permet au salarié d’agir devant les tribunaux du pays où il travaille habituellement, alors que l’employeur ne peut l’attaquer que devant les tribunaux de l’État où le salarié est domicilié.
- **Détachement** : un employeur envoie temporairement un salarié dans un autre État de l’Union pour fournir un service. Le salarié reste lié à l’employeur d’origine, mais bénéficie d’un **noyau dur** de règles du pays d’accueil (rémunération, durée du travail, congés, santé et sécurité), selon la directive européenne sur le détachement, révisée en 2018.
- **Expatriation** : le salarié s’installe durablement à l’étranger, avec un nouveau contrat ou un avenant, ce qui entraîne des questions de fiscalité, de sécurité sociale, de logement.
- **Sécurité sociale** : en Europe, le règlement de coordination n° 883/2004 prévoit en principe que le salarié relève d’un **seul** régime de sécurité sociale ; pour un détachement, un certificat (formulaire **A1**) atteste le maintien de l’affiliation dans le pays d’origine pour une durée limitée.

## Cas pratique
*Situation.* Une société française envoie une ingénieure à Madrid pour six mois afin de former une équipe. Quelles règles ?

*Corrigé.* Il s’agit d’un détachement dans l’Union. L’ingénieure reste salariée de l’entreprise française et conserve en principe son affiliation à la sécurité sociale française, ce qui est attesté par un formulaire A1. Elle bénéficie des règles espagnoles minimales de rémunération, de durée du travail, de congés et de sécurité. L’employeur doit déclarer le détachement selon les procédures du pays d’accueil. Si la mission devenait durable, il faudrait examiner un avenant d’expatriation.

*Bilan.* Le droit du travail repose sur le contrat, la protection du salarié et la négociation collective ; à l’international, il faut déterminer la loi applicable, le régime de détachement et la sécurité sociale compétente.`,
          },
          questions: [
            ['Quel critère distingue le contrat de travail ?', ['Le lien de subordination', 'La nationalité', 'Le lieu de signature', 'La langue du contrat'], 0, 'Le salarié travaille sous l’autorité de l’employeur.'],
            ['Quelle est la durée légale du travail en France par semaine ?', ['35 heures', '39 heures', '32 heures', '45 heures'], 0, 'La durée légale est de 35 heures hebdomadaires.'],
            ['Quelle forme est la règle de la relation de travail en France ?', ['Le CDI', 'Le CDD', 'L’intérim', 'Le stage'], 0, 'Le contrat à durée indéterminée est la forme normale.'],
            ['Quel motif est exigé pour un licenciement ?', ['Une cause réelle et sérieuse', 'Aucun motif', 'La seule volonté de l’employeur', 'Une décision du syndicat'], 0, 'Le licenciement doit reposer sur une cause réelle et sérieuse.'],
            ['Qu’est-ce que la rupture conventionnelle ?', ['Une rupture d’un commun accord, homologuée', 'Un licenciement économique', 'Une démission sans accord', 'Une sanction'], 0, 'Employeur et salarié conviennent de rompre, avec homologation administrative.'],
            ['Quelle juridiction juge les litiges individuels du travail en France ?', ['Le conseil de prud’hommes', 'Le tribunal de commerce', 'Le Conseil d’État', 'La Cour des comptes'], 0, 'Le conseil de prud’hommes est composé de représentants des employeurs et des salariés.'],
            ['Que signifie « employment at will » ?', ['L’employeur peut en principe rompre sans motif', 'Le salarié a un contrat à vie', 'Le salarié choisit son salaire', 'Le contrat est toujours écrit'], 0, 'Principe américain de l’emploi à volonté.'],
            ['À défaut de choix, quelle loi régit le contrat de travail en droit européen ?', ['La loi du pays où le salarié travaille habituellement', 'La loi du siège de la banque', 'La loi du pays de l’actionnaire', 'La loi choisie par le salarié seul'], 0, 'C’est la loi du lieu habituel d’exécution du travail.'],
            ['Que signifie le détachement ?', ['Un salarié envoyé temporairement à l’étranger pour son employeur', 'Un licenciement', 'Une démission', 'Un départ à la retraite'], 0, 'Le salarié reste lié à son employeur d’origine.'],
            ['Quel formulaire atteste l’affiliation à la sécurité sociale d’origine lors d’un détachement ?', ['Le formulaire A1', 'Le formulaire B2', 'Le formulaire C3', 'Le formulaire Z9'], 0, 'Le certificat A1 atteste de la législation de sécurité sociale applicable.'],
            ['Qu’est-ce que le CSE ?', ['Le comité social et économique', 'Le centre de service européen', 'La caisse sociale d’entreprise', 'Le conseil des sociétés étrangères'], 0, 'Instance de représentation du personnel.'],
            ['La durée maximale d’un CDD, renouvellements compris, est en principe de…', ['dix-huit mois', 'trois ans', 'cinq ans', 'six mois'], 0, 'Dix-huit mois est la durée maximale de principe.'],
          ],
        },
      ],
    },
  ],
}

// Fait tourner la place de la bonne réponse (QCM à 4 options) pour qu’elle ne soit
// pas toujours au même rang. Recopiée telle quelle de sup-droit-civil-l1.mjs.
const melange = (module) => ({
  ...module,
  blocs: module.blocs.map((bloc) => ({
    ...bloc,
    chapitres: bloc.chapitres.map((ch, c) => ({
      ...ch,
      questions: ch.questions.map(([texte, options, bonne, explication, cle], j) => {
        if (options.length !== 4) return [texte, options, bonne, explication, cle].filter((x) => x !== undefined)
        const decalage = (j * 3 + c) % 4
        const tourne = options.map((_, i) => options[(i - decalage + 4) % 4])
        const q = [texte, tourne, (bonne + decalage) % 4, explication]
        if (cle !== undefined) q.push(cle)
        return q
      }),
    })),
  })),
})

export default melange(brut)
