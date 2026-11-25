// ADMINISTRATION ET ACTION PUBLIQUE — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-administration-publique`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-administration-publique',
  nom: 'Administration et action publique',

  titreMigration: 'ADMINISTRATION ET ACTION PUBLIQUE L2 AES — ORGANISATION ADMINISTRATIVE, COLLECTIVITÉS TERRITORIALES, FINANCES PUBLIQUES (3 chapitres)',

  motif: `Contenu de la matière aes-administration-publique de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : l’organisation administrative de la France ; les collectivités territoriales ; les
finances publiques. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’organisation administrative de la France',
          axe: 'Administration et action publique — 2e année',
          lecon: {
            titre: 'Centralisation, déconcentration, décentralisation et autorités indépendantes',
            cours: `L’**administration** est l’ensemble des services et organismes qui mettent en œuvre les décisions politiques et assurent les services publics. La France est un **État unitaire** à organisation **décentralisée** : depuis la révision constitutionnelle du 28 mars 2003, l’article 1er de la Constitution précise que son organisation est décentralisée.

## Trois techniques d’organisation
| Technique | Définition | Exemple |
| **Centralisation** | Toutes les décisions sont prises au sommet par l’État central | Ministère qui décide de tout |
| **Déconcentration** | Le pouvoir de décision est confié à des **agents de l’État** placés à l’échelon local, qui restent soumis au pouvoir hiérarchique | Le préfet |
| **Décentralisation** | Des compétences sont transférées à des **personnes publiques distinctes de l’État**, dotées d’organes élus et d’une autonomie, sous un simple contrôle | Commune, département, région |

La différence essentielle : la déconcentration est une affaire **interne à l’État** (la hiérarchie demeure) ; la décentralisation crée une **personne morale autonome**.

## L’administration de l’État
- **Administration centrale** : le **Premier ministre**, les **ministères** (avec leur cabinet, leur secrétaire général, leurs directions), les services rattachés.
- **Administration déconcentrée** : à l’échelon de la région et du département, les services de l’État sont placés sous l’autorité du **préfet**. Selon l’article 72 de la Constitution, le représentant de l’État dans les collectivités territoriales a la charge des **intérêts nationaux**, du **contrôle administratif** et du **respect des lois**. Le **préfet de région** coordonne les politiques de l’État dans la région ; le **préfet de département** est le dépositaire de l’autorité de l’État dans le département, il dirige les services déconcentrés, veille à l’ordre public et exerce le contrôle de légalité sur les actes des collectivités. La charte de la déconcentration (décret du 7 mai 2015) confie à l’échelon local le plus proche la plupart des décisions individuelles.

## L’administration décentralisée et les établissements publics
Les **collectivités territoriales** (communes, départements, régions) agissent par leurs propres organes. Les **établissements publics** sont des personnes publiques spécialisées dans une mission (hôpitaux, universités, agences, chambres de commerce) ; ils obéissent au **principe de spécialité** et sont soumis à une **tutelle** de l’État, jamais à un pouvoir hiérarchique. On distingue le **pouvoir hiérarchique** (le supérieur donne des ordres, annule ou réforme les décisions de son subordonné, même sans texte) et la **tutelle** (contrôle exceptionnel prévu par un texte, sur une personne juridiquement distincte).

## Les autorités administratives indépendantes
Ce sont des organismes de l’État qui agissent **sans recevoir d’instructions du Gouvernement** : régulation (**Autorité des marchés financiers**, Arcom pour l’audiovisuel), protection des libertés (**CNIL** pour les données personnelles), droits des citoyens (le **Défenseur des droits**, institution prévue à l’article 71-1 de la Constitution). Certaines, dotées de la personnalité morale, sont qualifiées d’**autorités publiques indépendantes**. Elles sont soumises au contrôle du juge administratif.

## Quelques repères
Le territoire métropolitain compte **treize régions**, auxquelles s’ajoutent cinq régions d’outre-mer, environ cent départements et près de **35 000 communes**, structurées en intercommunalités. Les juridictions administratives (tribunaux administratifs, cours administratives d’appel, **Conseil d’État**) contrôlent l’action de l’administration.

> Retenir : déconcentrer, c’est déléguer au sein de l’État ; décentraliser, c’est donner l’autonomie à une personne publique élue.

!> L’erreur classique : présenter le préfet comme un élu local. Le préfet est nommé par décret du Président de la République en Conseil des ministres : il représente l’État, non la collectivité.

## Cas pratique
*Situation.* Une région décide seule de l’organisation de ses transports régionaux de voyageurs ; dans le même temps, le préfet de département délivre une autorisation administrative relevant d’un ministère, sur délégation de décision.

*Analyse.* Dans le premier cas, la **région** exerce une compétence qui lui est transférée : c’est de la **décentralisation**. Dans le second cas, le préfet agit pour le compte de l’**État** à l’échelon local : c’est de la **déconcentration**. Le préfet reste soumis au pouvoir hiérarchique des ministres ; la région n’est pas subordonnée à l’État.

*Conclusion.* La nature de l’autorité (agent de l’État ou collectivité élue) permet de distinguer déconcentration et décentralisation.`,
          },
          questions: [
            ['Quelle est l’organisation de la France selon l’article 1er de la Constitution depuis 2003 ?', ['Centralisée', 'Fédérale', 'Décentralisée', 'Confédérale'], 2, 'La révision du 28 mars 2003 précise que l’organisation de la République est décentralisée.'],
            ['La déconcentration consiste à…', ['Confier un pouvoir de décision à des agents de l’État situés à l’échelon local', 'Transférer des compétences à des collectivités élues', 'Supprimer l’État', 'Privatiser les services publics'], 0, 'Elle reste interne à l’État : le pouvoir hiérarchique subsiste.'],
            ['La décentralisation consiste à…', ['Transférer des compétences à des personnes publiques distinctes de l’État', 'Donner plus de pouvoir au préfet', 'Concentrer les décisions à Paris', 'Créer un syndicat'], 0, 'La collectivité décentralisée a une personnalité propre, des organes élus et une autonomie.'],
            ['Qui représente l’État dans le département ?', ['Le maire', 'Le préfet', 'Le président du conseil départemental', 'Le recteur'], 1, 'Le préfet de département est le représentant de l’État.'],
            ['Quel texte constitutionnel définit la mission du représentant de l’État dans les collectivités ?', ['L’article 72', 'L’article 16', 'L’article 49', 'L’article 89'], 0, 'L’article 72 évoque les intérêts nationaux, le contrôle administratif et le respect des lois.'],
            ['Qui nomme le préfet ?', ['Le conseil départemental', 'Le Président de la République par décret en Conseil des ministres', 'Les électeurs', 'Le maire du chef-lieu'], 1, 'Le préfet est un fonctionnaire nommé par décret du Président de la République.'],
            ['Quel contrôle s’exerce sur un établissement public ?', ['La tutelle', 'Le pouvoir hiérarchique', 'La censure parlementaire', 'Aucun contrôle'], 0, 'Un établissement public est une personne distincte : il est soumis à une tutelle, prévue par les textes.'],
            ['Qu’est-ce que le pouvoir hiérarchique ?', ['Le pouvoir du supérieur de donner des ordres et de réformer les décisions de ses subordonnés', 'Un contrôle exceptionnel sur une personne autonome', 'Le pouvoir du juge', 'Le pouvoir d’un électeur'], 0, 'Il existe sans texte et s’exerce au sein d’une même personne publique.'],
            ['Quelle autorité protège les données personnelles ?', ['La CNIL', 'L’AMF', 'Le Conseil d’État', 'La Cour des comptes'], 0, 'La Commission nationale de l’informatique et des libertés est une autorité administrative indépendante.'],
            ['Quelle institution est prévue à l’article 71-1 de la Constitution ?', ['Le Défenseur des droits', 'Le Médiateur de la monnaie', 'Le Haut Conseil de la population', 'Le Conseil de l’Europe'], 0, 'Le Défenseur des droits veille au respect des droits et libertés.'],
            ['Quel principe régit les établissements publics ?', ['Le principe de spécialité', 'Le principe de libre disposition de tous les biens', 'Le principe de compétence générale', 'Le principe de gratuité'], 0, 'Un établissement public ne peut agir que dans le cadre de sa mission.'],
            ['Combien de régions comptait la France métropolitaine après la réforme de 2015 ?', ['Treize', 'Vingt-deux', 'Vingt-sept', 'Cinq'], 0, 'La loi du 16 janvier 2015 a ramené le nombre de régions métropolitaines de vingt-deux à treize.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les collectivités territoriales',
          axe: 'Administration et action publique — 2e année',
          lecon: {
            titre: 'Communes, départements, régions, intercommunalité et libre administration',
            cours: `Les **collectivités territoriales** sont des personnes publiques distinctes de l’État, qui gèrent leurs propres affaires par des assemblées élues. L’article 72 de la Constitution cite les **communes**, les **départements**, les **régions**, les collectivités à **statut particulier** (Corse, Métropole de Lyon, Ville de Paris…) et les collectivités d’**outre-mer** (article 74).

## Les principes constitutionnels
- **Libre administration** (article 72, alinéa 3) : elles s’administrent librement par des conseils élus, dans les conditions prévues par la loi.
- **Subsidiarité** : les décisions sont prises à l’échelon le mieux à même de les exercer.
- **Aucune tutelle d’une collectivité sur une autre** (article 72, alinéa 5).
- **Autonomie financière** (article 72-2) : elles disposent de ressources propres, dont une part déterminante pour chaque catégorie.
- Le **contrôle de légalité** est exercé a posteriori par le **préfet**, qui peut déférer un acte illégal au tribunal administratif (**déféré préfectoral**) ; il n’y a plus de tutelle a priori depuis la loi du 2 mars 1982.

## Les étapes de la décentralisation
| Date | Texte | Apport |
| 1982-1983 | Lois Defferre | **Acte I** : suppression de la tutelle a priori du préfet, transfert de compétences, région collectivité territoriale |
| 2003 | Révision constitutionnelle du 28 mars | **Acte II** : organisation décentralisée, référendum local, autonomie financière |
| 2014-2015 | Lois MAPTAM (2014), du 16 janvier 2015 (regroupement des régions) et NOTRe (7 août 2015) | Métropoles, treize régions métropolitaines, **suppression de la clause générale de compétence** pour les départements et les régions, région chef de file du développement économique |
| 2022 | Loi 3DS (21 février 2022) | Différenciation, décentralisation, déconcentration, simplification |

## Les trois niveaux
| Collectivité | Organe délibérant | Exécutif | Compétences principales |
| **Commune** | Conseil municipal | **Maire**, élu par le conseil municipal | État civil, urbanisme (PLU), écoles maternelles et primaires, voirie communale, police municipale |
| **Département** | Conseil départemental (élu par canton, scrutin binominal) | Président du conseil départemental | **Action sociale** (RSA, protection de l’enfance, autonomie), **collèges**, voirie départementale |
| **Région** | Conseil régional | Président du conseil régional | **Lycées**, développement économique, formation professionnelle, transports régionaux, aménagement du territoire |

Le maire a une **double qualité** : il est l’exécutif de la commune et l’agent de l’État pour certaines fonctions (état civil, police judiciaire). Seule la **commune** conserve la clause générale de compétence.

## L’intercommunalité
Pour mutualiser leurs moyens, les communes se regroupent en **établissements publics de coopération intercommunale** (EPCI) à **fiscalité propre** : communautés de communes, communautés d’agglomération, communautés urbaines, **métropoles**. Les conseillers communautaires sont élus en même temps que les conseillers municipaux, par fléchage. Les EPCI exercent des compétences transférées (déchets, transports urbains, développement économique, eau et assainissement).

## Les ressources
Impôts locaux (taxe foncière, cotisation foncière des entreprises, parts de TVA depuis la suppression de la taxe d’habitation sur les résidences principales), **dotations de l’État** (dotation globale de fonctionnement), emprunts, produits des services. Le budget local doit être voté en **équilibre réel**, et les collectivités ne peuvent emprunter que pour investir.

> Retenir : chaque niveau a ses compétences ; la libre administration s’exerce dans le cadre de la loi et sous le contrôle du juge.

!> L’erreur classique : croire que le préfet peut annuler lui-même une délibération. Il ne peut que la déférer au tribunal administratif, qui prononce l’annulation.

## Cas pratique
*Situation.* Un conseil municipal adopte une délibération manifestement contraire à la loi. D’autre part, une famille veut savoir quelle collectivité finance la construction d’un lycée, d’un collège et d’une école primaire.

*Analyse.* Le préfet, saisi par le contrôle de légalité, peut **déférer** la délibération au tribunal administratif, dans un délai de deux mois ; le juge l’annulera si elle est illégale. Pour les constructions : le **lycée** relève de la **région**, le **collège** du **département**, l’**école primaire** de la **commune**.

*Conclusion.* Le contrôle est a posteriori ; chaque niveau d’enseignement correspond à une collectivité.`,
          },
          questions: [
            ['Quel principe de l’article 72 permet aux collectivités de s’administrer par des conseils élus ?', ['La libre administration', 'La tutelle préfectorale', 'La hiérarchie', 'La centralisation'], 0, 'C’est le principe de libre administration des collectivités territoriales.'],
            ['Que signifie l’absence de tutelle d’une collectivité sur une autre ?', ['Une collectivité ne peut imposer sa volonté à une autre', 'Aucune collectivité n’a de budget', 'L’État n’exerce aucun contrôle', 'Les communes sont indépendantes de la loi'], 0, 'L’article 72, alinéa 5, interdit toute tutelle d’une collectivité sur une autre.'],
            ['Quel contrôle le préfet exerce-t-il sur les actes des collectivités ?', ['Un contrôle de légalité a posteriori', 'Un contrôle d’opportunité a priori', 'Un contrôle hiérarchique', 'Aucun contrôle'], 0, 'Il peut les déférer au tribunal administratif s’ils sont illégaux.'],
            ['Quelles lois de 1982-1983 ont lancé l’acte I de la décentralisation ?', ['Les lois Defferre', 'Les lois Auroux', 'Les lois Veil', 'Les lois Debré'], 0, 'Elles ont supprimé la tutelle a priori du préfet et transféré des compétences.'],
            ['Quelle loi de 2015 a supprimé la clause générale de compétence pour les départements et les régions ?', ['La loi NOTRe', 'La loi SRU', 'La loi Macron', 'La loi Travail'], 0, 'La loi NOTRe du 7 août 2015 renforce les régions et précise les compétences.'],
            ['Qui élit le maire ?', ['Les électeurs directement', 'Le conseil municipal', 'Le préfet', 'Le président de la République'], 1, 'Le maire est élu par les conseillers municipaux.'],
            ['Quelle collectivité est compétente pour les lycées ?', ['La commune', 'Le département', 'La région', 'L’État'], 2, 'Les régions ont la charge de la construction et de l’entretien des lycées.'],
            ['Quelle collectivité est compétente pour les collèges ?', ['La commune', 'Le département', 'La région', 'L’intercommunalité'], 1, 'Les départements gèrent les collèges.'],
            ['Quelle collectivité gère principalement l’action sociale (RSA, protection de l’enfance) ?', ['Le département', 'La région', 'La commune uniquement', 'Aucune'], 0, 'L’action sociale est la compétence centrale du département.'],
            ['Un conseil municipal vote une délibération illégale. Que peut faire le préfet ?', ['La déférer au tribunal administratif', 'L’annuler lui-même', 'La modifier', 'La publier sans contrôle'], 0, 'Le préfet saisit le juge administratif, qui seul prononce l’annulation.'],
            ['Que désigne le sigle EPCI ?', ['Établissement public de coopération intercommunale', 'Entreprise publique de commerce international', 'Établissement privé de communication institutionnelle', 'Élection présidentielle des conseils intercommunaux'], 0, 'C’est la structure de regroupement de communes à fiscalité propre.'],
            ['Dans quelles conditions une collectivité peut-elle emprunter ?', ['Pour financer des investissements, son budget étant en équilibre réel', 'Sans limite pour payer ses dépenses courantes', 'Seulement avec l’accord du Parlement', 'Jamais'], 0, 'L’emprunt ne peut financer que l’investissement et le budget local doit être équilibré en fonctionnement.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les finances publiques',
          axe: 'Administration et action publique — 2e année',
          lecon: {
            titre: 'Budget de l’État, LOLF, procédure budgétaire, déficit et dette',
            cours: `Les **finances publiques** étudient les ressources et les dépenses des **administrations publiques** (APU). Au sens de la comptabilité nationale, celles-ci regroupent trois sous-secteurs : l’**État** et ses organismes divers d’administration centrale (ODAC), les **administrations publiques locales** (collectivités, EPCI), les **administrations de sécurité sociale** (régimes de retraite, d’assurance maladie, Unédic).

## Les lois financières
- **Loi de finances initiale (LFI)** : autorise les recettes et dépenses de l’État pour l’année.
- **Lois de finances rectificatives** : modifient le budget en cours d’année.
- **Loi de règlement** : constate les résultats de l’année écoulée.
- **Loi de financement de la sécurité sociale** (LFSS) : vote le cadre de la Sécurité sociale.
- **Lois de programmation des finances publiques** : trajectoire pluriannuelle.

La **LOLF**, loi organique du **1er août 2001** (pleinement applicable depuis 2006), organise le budget par **missions**, **programmes** et **actions**, avec des **objectifs** et des **indicateurs de performance** : la logique de **résultats** remplace celle des moyens.

## Les principes budgétaires
| Principe | Contenu |
| **Annualité** | Le budget est voté pour un an |
| **Unité** | Toutes les recettes et dépenses figurent dans un document unique |
| **Universalité** | Aucune compensation entre recettes et dépenses : le budget est présenté en brut |
| **Spécialité** | Les crédits sont affectés à des missions précises |
| **Sincérité** | Les prévisions doivent être réalistes |

## La procédure budgétaire
Le Gouvernement prépare le projet de loi de finances et le dépose à l’Assemblée nationale au plus tard le **premier mardi d’octobre**. Selon l’article 47 de la Constitution, l’Assemblée nationale dispose de **quarante jours** en première lecture, le Sénat de **quinze jours** ; si le Parlement ne s’est pas prononcé dans un délai de **soixante-dix jours**, le Gouvernement peut mettre en vigueur le projet par **ordonnance**. Le **Conseil constitutionnel** peut être saisi avant la promulgation. La **Cour des comptes** contrôle l’exécution et assiste le Parlement et le Gouvernement.

La règle de **séparation des ordonnateurs et des comptables** (décret GBCP du 7 novembre 2012) distingue celui qui **décide** la dépense (le ministre, le maire) et celui qui la **paie** et la contrôle (le comptable public).

## Les grands agrégats
- **Prélèvements obligatoires** : impôts et cotisations sociales obligatoires ; le **taux de prélèvements obligatoires** est leur montant rapporté au PIB.
- **Solde budgétaire** = recettes − dépenses ; un solde négatif est un **déficit**.
- **Déficit public** et **dette publique** au sens de Maastricht, rapportés au PIB (seuils de référence : 3 % et 60 %).
- Recettes principales de l’État : **TVA**, impôt sur le revenu, impôt sur les sociétés. Les cotisations sociales financent la Sécurité sociale.
- **Dépenses** : fonctionnement, personnel, interventions (aides), investissement, charge de la dette.

> Retenir : l’État propose, le Parlement autorise ; le budget se vote chaque année selon les principes de la LOLF.

!> L’erreur classique : confondre déficit et dette. Le déficit est un flux annuel (recettes moins dépenses) ; la dette est un stock cumulé des déficits passés non remboursés.

## Cas pratique
*Situation.* Dans un pays fictif, les dépenses publiques sont de 400 milliards d’euros et les recettes de 340 milliards ; le PIB est de 2 500 milliards ; la dette publique atteint 1 500 milliards.

*Analyse.*
- Déficit = 340 − 400 = −60 milliards, soit 60 ÷ 2 500 × 100 = **2,4 % du PIB** (inférieur au seuil de 3 %).
- Dette = 1 500 ÷ 2 500 × 100 = **60 % du PIB** (au seuil de référence).

*Conclusion.* Le déficit respecte le critère de 3 % et la dette atteint le critère de 60 %, mais pas au-delà : le déficit de l’année ajoute 60 milliards à la dette.`,
          },
          questions: [
            ['Quels sont les ensembles qui composent les administrations publiques ?', ['L’État, les administrations locales et les administrations de sécurité sociale', 'Les entreprises, les banques et les assurances', 'Les syndicats et les partis', 'Les ménages et les associations'], 0, 'Ce sont les trois grands sous-secteurs des APU, avec les organismes divers d’administration centrale rattachés à l’État.'],
            ['Quelle loi organique de 2001 a refondé la procédure budgétaire ?', ['La LOLF', 'La LFSS', 'La loi NOTRe', 'La loi Macron'], 0, 'La loi organique relative aux lois de finances du 1er août 2001.'],
            ['Comment la LOLF organise-t-elle le budget de l’État ?', ['En missions, programmes et actions', 'En régions et départements', 'En ministères uniquement', 'En communes'], 0, 'Chaque programme a des objectifs et des indicateurs de performance.'],
            ['Que dit le principe d’annualité ?', ['Le budget est voté pour un an', 'Le budget dure cinq ans', 'Le budget ne peut jamais changer', 'Le budget est voté tous les deux ans'], 0, 'L’autorisation parlementaire vaut pour une année civile.'],
            ['Que signifie le principe d’universalité ?', ['Aucune compensation entre recettes et dépenses', 'Le budget est identique pour tous les États', 'Tous les citoyens paient le même impôt', 'Le budget est secret'], 0, 'Recettes et dépenses sont inscrites pour leur montant total, sans compensation.'],
            ['À quelle date au plus tard le projet de loi de finances est-il déposé à l’Assemblée nationale ?', ['Le premier mardi d’octobre', 'Le 14 juillet', 'Le 1er janvier', 'Le 31 décembre'], 0, 'La LOLF prévoit un dépôt au plus tard le premier mardi d’octobre.'],
            ['Quel est le délai maximal de l’article 47 de la Constitution avant mise en vigueur par ordonnance ?', ['Quarante jours', 'Soixante-dix jours', 'Cent jours', 'Un an'], 1, 'Si le Parlement ne s’est pas prononcé en soixante-dix jours, le projet peut entrer en vigueur par ordonnance.'],
            ['Quelle institution contrôle l’exécution du budget et assiste le Parlement ?', ['La Cour des comptes', 'Le Tribunal des conflits', 'La Banque centrale européenne', 'La Cour de cassation'], 0, 'La Cour des comptes assiste le Parlement et le Gouvernement dans le contrôle de l’exécution.'],
            ['Que sépare le principe de séparation des ordonnateurs et des comptables ?', ['Celui qui décide la dépense et celui qui la paie et la contrôle', 'Les recettes et les dépenses', 'L’État et les collectivités', 'Le Parlement et le Gouvernement'], 0, 'Le comptable public vérifie la régularité avant de payer.'],
            ['Les recettes d’un État sont de 340 milliards et ses dépenses de 400 milliards. Quel est le solde ?', ['Un excédent de 60 milliards', 'Un déficit de 60 milliards', 'Un déficit de 740 milliards', 'Un solde nul'], 1, '340 − 400 = −60 milliards.'],
            ['Avec un déficit de 60 milliards d’euros et un PIB de 2 500 milliards, quel est le déficit en pourcentage du PIB ?', ['2,4 %', '3 %', '4,2 %', '24 %'], 0, '60 ÷ 2 500 × 100 = 2,4 %.'],
            ['Quelle est la différence entre déficit et dette ?', ['Le déficit est un flux annuel, la dette un stock cumulé', 'Ils sont synonymes', 'La dette est un flux, le déficit un stock', 'Le déficit concerne seulement les entreprises'], 0, 'Les déficits successifs s’additionnent dans la dette.'],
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
