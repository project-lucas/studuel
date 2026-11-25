// DROIT DES AFFAIRES INTERNATIONALES — L2 LEA (licence LEA anglais-espagnol, 2e année).
// Matière `lea-droit-affaires`, classe « L2 lea ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'lea-droit-affaires',
  nom: 'Droit des affaires internationales',

  titreMigration: 'DROIT DES AFFAIRES INTERNATIONALES L2 LEA — DROIT COMMERCIAL, DROIT DES SOCIÉTÉS, DROIT DE L’UNION EUROPÉENNE (3 chapitres)',

  motif: `Contenu de la matière lea-droit-affaires de la licence LEA anglais-espagnol,
deuxième année (classe « L2 lea »).

Trois chapitres : le droit commercial ; le droit des sociétés ; le droit de l’Union européenne.
Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 lea'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le droit commercial',
          axe: 'Droit des affaires internationales — 2e année',
          lecon: {
            titre: 'Actes de commerce, commerçant, fonds de commerce, bail et difficultés des entreprises',
            cours: `Le **droit commercial** est la branche du droit privé qui régit les actes de commerce, les commerçants et les rapports entre entreprises. Il est fondé sur la **rapidité**, la **sécurité** des transactions et le **crédit**. Il est codifié dans le **Code de commerce**.

## Les actes de commerce
L’article L110-1 du Code de commerce énumère les actes de commerce, qui se rangent en trois catégories :
- **par nature** : l’achat de biens pour les revendre, l’intermédiation, les opérations de banque, de transport, de change, de location de meubles ;
- **par la forme** : la **lettre de change**, les sociétés commerciales (SA, SARL, SAS…) quel que soit leur objet ;
- **par accessoire** : l’acte civil d’un commerçant fait pour les besoins de son commerce.
L’**acte mixte** (commercial pour l’un, civil pour l’autre) a des conséquences : le non-commerçant peut choisir de poursuivre le commerçant devant le tribunal civil ou le tribunal de commerce, alors que le commerçant ne peut poursuivre le non-commerçant que devant le tribunal civil.

## Le commerçant
Selon l’article L121-1, sont commerçants ceux qui **exercent des actes de commerce et en font leur profession habituelle**. Le commerçant :
- est **immatriculé au registre du commerce et des sociétés (RCS)** ;
- tient une **comptabilité** ;
- est soumis à des obligations de **publicité** ;
- peut exercer en **entreprise individuelle** (depuis 2022, un patrimoine professionnel est séparé du patrimoine personnel) ou en société ;
- bénéficie de la **liberté de la preuve** : en matière commerciale, tous les moyens de preuve sont admis (L110-3), alors que le droit civil exige un écrit au-delà d’un certain montant.
La **prescription** de droit commun entre commerçants est de **cinq ans**.

## Le fonds de commerce
C’est un **bien meuble incorporel** qui regroupe les éléments permettant d’attirer et de conserver une clientèle.
| Éléments | Exemples |
| Obligatoire | la **clientèle** (et l’achalandage) |
| Incorporels | nom commercial, enseigne, droit au bail, marques, brevets |
| Corporels | matériel, outillage, stock |
Le fonds peut être **vendu**, **donné en location-gérance** ou **nanti**. La vente est soumise à des mentions obligatoires et à une publicité.

## Le bail commercial
Il protège le commerçant locataire de locaux : durée minimale de **neuf ans** (« bail 3-6-9 », avec faculté de résiliation du locataire à l’issue de chaque période triennale), **droit au renouvellement** et, à défaut, **indemnité d’éviction** si le bailleur refuse sans motif grave. Le **bail dérogatoire** permet une durée courte, de trois ans au plus.

## Les difficultés des entreprises
| Procédure | Principe |
| Prévention | **mandat ad hoc** et **conciliation**, confidentielles, avant la cessation des paiements ou, pour la conciliation, moins de 45 jours après |
| **Sauvegarde** | pour le débiteur qui rencontre des difficultés mais n’est pas en cessation des paiements |
| **Redressement judiciaire** | cessation des paiements, plan de continuation ou de cession |
| **Liquidation judiciaire** | si le redressement est manifestement impossible, vente des actifs et paiement des créanciers |
La **cessation des paiements** est l’impossibilité de faire face au passif exigible avec l’actif disponible.

## La concurrence
Le principe est la **liberté du commerce et de l’industrie**. La **concurrence déloyale** (dénigrement, confusion, parasitisme) est sanctionnée par la responsabilité civile ; la **clause de non-concurrence** n’est valable que si elle est limitée dans le temps et l’espace.

## Cas pratique
*Consigne.* Madame Lopez achète un fonds de commerce de boulangerie. Quels éléments vérifier, et quelle protection a-t-elle comme locataire ?

*Corrigé commenté.* Elle doit vérifier la **clientèle** (chiffre d’affaires des trois derniers exercices), le **droit au bail** (durée restante, loyer), les stocks et le matériel, l’absence de **nantissement** ou de dettes publiées, ainsi que les mentions obligatoires de l’acte de vente. Comme locataire commerçante, elle bénéficie du **statut des baux commerciaux** : durée d’au moins neuf ans, droit au renouvellement et, en cas de refus non justifié, indemnité d’éviction. Elle doit s’immatriculer au RCS.

*Bilan.* Savoir qualifier un acte de commerce, distinguer le commerçant de l’entreprise, connaître les éléments du fonds et les grandes procédures de difficulté.`,
          },
          questions: [
            ['Dans quel code trouve-t-on la liste des actes de commerce ?', ['Code civil', 'Code de commerce', 'Code pénal', 'Code du travail'], 1, 'L’article L110-1 du Code de commerce énumère les actes de commerce.'],
            ['La lettre de change est un acte de commerce…', ['par nature', 'par la forme', 'par accessoire', 'jamais'], 1, 'Elle est commerciale par sa forme, quelle que soit la personne qui l’émet.'],
            ['Qui est commerçant selon l’article L121-1 ?', ['Toute personne qui achète un bien', 'Celui qui exerce des actes de commerce comme profession habituelle', 'Tout salarié d’un magasin', 'Toute société civile'], 1, 'Il faut des actes de commerce faits à titre de profession habituelle.'],
            ['En matière commerciale, la preuve est…', ['toujours écrite', 'libre', 'impossible', 'réservée aux notaires'], 1, 'La liberté de la preuve est un principe du droit commercial.'],
            ['Quel élément est indispensable à un fonds de commerce ?', ['La clientèle', 'Un immeuble en pleine propriété', 'Un brevet', 'Un salarié'], 0, 'Sans clientèle, il n’y a pas de fonds de commerce.'],
            ['La durée minimale d’un bail commercial est de…', ['un an', 'trois ans', 'neuf ans', 'vingt ans'], 2, 'Le bail commercial dure au moins neuf ans, avec faculté de résiliation triennale pour le locataire.'],
            ['Que désigne l’indemnité d’éviction ?', ['Une somme versée au locataire commerçant qui n’obtient pas le renouvellement sans motif grave', 'Une amende de police', 'Un impôt local', 'Une prime du bailleur'], 0, 'Elle compense la perte du fonds due au refus de renouvellement.'],
            ['Qu’est-ce que la cessation des paiements ?', ['L’impossibilité de payer le passif exigible avec l’actif disponible', 'La fermeture volontaire', 'Une pause de livraison', 'Un retard de salaire'], 0, 'C’est le critère d’ouverture du redressement ou de la liquidation judiciaire.'],
            ['Quelle procédure convient à une entreprise en difficulté sans cessation des paiements ?', ['La sauvegarde', 'La liquidation judiciaire', 'Le redressement judiciaire', 'La radiation du RCS'], 0, 'La sauvegarde est ouverte avant la cessation des paiements.'],
            ['Quelle est la prescription de droit commun entre commerçants ?', ['Un an', 'Cinq ans', 'Trente ans', 'Dix jours'], 1, 'L’article L110-4 prévoit cinq ans.'],
            ['La clause de non-concurrence est valable si…', ['elle est limitée dans le temps et dans l’espace', 'elle est perpétuelle', 'elle est orale seulement', 'elle interdit toute activité'], 0, 'La liberté du commerce impose de limiter ces clauses.'],
            ['Le dénigrement d’un concurrent relève…', ['de la concurrence déloyale', 'de la liberté du commerce', 'du droit fiscal', 'du droit des sociétés'], 0, 'Dénigrement, confusion et parasitisme sont des actes de concurrence déloyale.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le droit des sociétés',
          axe: 'Droit des affaires internationales — 2e année',
          lecon: {
            titre: 'Constituer, diriger et choisir une société : SARL, SAS, SA',
            cours: `Le **droit des sociétés** organise les entreprises exercées à plusieurs ou sous forme de personne morale. Il repose sur le Code civil (articles 1832 et suivants) et le Code de commerce.

## Le contrat de société
Selon l’article 1832 du Code civil, la société est instituée par **deux ou plusieurs personnes** (ou une seule dans les cas prévus par la loi) qui conviennent d’**affecter à une entreprise commune des biens ou leur industrie** en vue de **partager le bénéfice** ou de profiter de l’**économie** qui pourra en résulter. Les associés **contribuent aux pertes**. Les éléments constitutifs sont donc :
- les **apports** : en numéraire, en nature (biens) ou en industrie (savoir-faire, travail) ;
- la **participation aux bénéfices et aux pertes** ;
- l’**affectio societatis**, la volonté de collaborer à égalité à un projet commun.
La société acquiert la **personnalité morale** à compter de son **immatriculation au RCS** : elle a un nom, un siège, un patrimoine, une capacité d’agir en justice.

## Les principales formes
| Forme | Associés | Capital | Responsabilité | Dirigeant |
| **SARL** | 1 à 100 | libre (un euro suffit) | limitée aux apports | gérant |
| **EURL** | 1 associé | libre | limitée aux apports | gérant |
| **SAS / SASU** | 2 ou plus / un | libre | limitée aux apports | président, statuts très libres |
| **SA** | 2 au moins (7 si cotée) | au moins 37 000 euros | limitée aux apports | conseil d’administration ou directoire |
| **SNC** | 2 au moins, tous commerçants | libre | **indéfinie et solidaire** | gérants |
| **Société civile** | 2 au moins | libre | indéfinie, non solidaire | gérant |
Le choix dépend du projet : la **SARL** est simple et très répandue pour les petites entreprises ; la **SAS** est flexible et appréciée pour les levées de fonds ; la **SA** convient aux grandes entreprises et à l’appel public à l’épargne.

## Le fonctionnement
- Les **associés** prennent les décisions collectives en **assemblées** : l’assemblée générale **ordinaire** approuve les comptes et décide de l’affectation du résultat ; l’assemblée **extraordinaire** modifie les statuts, avec une majorité renforcée (en général les deux tiers).
- Le **dirigeant** engage la société envers les tiers et peut voir sa responsabilité civile engagée pour faute de gestion. Dans une procédure collective, il peut être condamné à combler le passif (action en comblement).
- Les **dividendes** sont la part de bénéfice distribuée aux associés après constitution des réserves obligatoires.
- Le **commissaire aux comptes** certifie les comptes dans les sociétés qui dépassent certains seuils.
- L’**abus de biens sociaux** est une infraction pénale : le dirigeant ne doit pas utiliser les biens de la société à des fins personnelles.

## La vie de la société
**Cession de parts ou d’actions**, **augmentation ou réduction de capital**, **transformation**, **fusion**, **dissolution** et **liquidation** sont les grandes opérations. Des **pactes d’associés** peuvent organiser la sortie (clause d’agrément, droit de préemption, clause de sortie conjointe).

## Cas pratique
*Consigne.* Deux associés, Léa et Karim, veulent créer une start-up et accueillir plus tard des investisseurs. Quelle forme conseiller ?

*Corrigé commenté.* La **SAS** est la plus adaptée : capital libre, liberté d’organiser les pouvoirs par les statuts, possibilité d’émettre facilement des actions de catégories différentes et d’inclure des clauses de sortie ou d’agrément. La responsabilité des associés est limitée à leurs apports. La **SARL** serait plus rigide pour l’entrée d’investisseurs ; la **SNC** exposerait indéfiniment les associés ; la **SA** serait trop lourde au démarrage. Il faudra rédiger des statuts précis et, au besoin, un pacte d’associés.

*Bilan.* Savoir identifier les éléments du contrat de société, comparer les formes principales et connaître les règles de fonctionnement et de responsabilité.`,
          },
          questions: [
            ['À quel moment la société acquiert-elle la personnalité morale ?', ['À la signature des statuts', 'À l’immatriculation au RCS', 'À la première vente', 'Au premier bilan'], 1, 'La personnalité morale naît de l’immatriculation au RCS.'],
            ['Quel élément n’est pas obligatoire dans le contrat de société ?', ['Les apports', 'La participation aux pertes', 'Un capital minimum de 37 000 euros', 'La volonté de s’associer'], 2, 'Ce capital minimum ne concerne que la SA.'],
            ['Quelle est la responsabilité des associés d’une SARL ?', ['Illimitée', 'Limitée aux apports', 'Solidaire et indéfinie', 'Inexistante'], 1, 'Dans une SARL, la perte maximale est le montant des apports.'],
            ['Quelle forme impose la qualité de commerçant à tous les associés ?', ['SNC', 'SARL', 'SAS', 'SA'], 0, 'Dans la société en nom collectif, tous les associés sont commerçants et indéfiniment responsables.'],
            ['Quel est le nombre maximal d’associés d’une SARL ?', ['10', '50', '100', 'illimité'], 2, 'Une SARL compte au plus 100 associés.'],
            ['Quel est le capital minimum légal d’une SA ?', ['1 euro', '1 000 euros', '37 000 euros', '100 000 euros'], 2, 'La SA exige un capital d’au moins 37 000 euros.'],
            ['Quelle forme offre la plus grande liberté statutaire ?', ['La SAS', 'La SA', 'La SNC', 'La société civile'], 0, 'La SAS laisse aux statuts la majeure partie de l’organisation.'],
            ['Que désigne l’affectio societatis ?', ['La volonté de collaborer à un projet commun', 'Une taxe', 'Un apport en nature', 'Le siège social'], 0, 'C’est l’intention de s’associer sur un pied d’égalité.'],
            ['Qui approuve les comptes de la société ?', ['L’assemblée générale ordinaire', 'Le greffier', 'L’inspecteur du travail', 'Le conseil de prud’hommes'], 0, 'L’AGO approuve les comptes et décide de l’affectation du résultat.'],
            ['Quelle assemblée modifie les statuts ?', ['L’assemblée extraordinaire', 'L’assemblée ordinaire seule', 'Le gérant seul', 'Le commissaire aux comptes'], 0, 'La modification des statuts relève d’une majorité renforcée.'],
            ['L’abus de biens sociaux consiste à…', ['utiliser les biens de la société à des fins personnelles contraires à son intérêt', 'distribuer des dividendes légaux', 'augmenter le capital', 'changer de siège'], 0, 'C’est une infraction pénale du dirigeant.'],
            ['Un apport en industrie est…', ['un apport de travail ou de savoir-faire', 'un apport d’immeuble', 'un apport d’argent', 'un emprunt'], 0, 'L’apport en industrie met à disposition un savoir-faire ou du travail.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le droit de l’Union européenne',
          axe: 'Droit des affaires internationales — 2e année',
          lecon: {
            titre: 'Sources, institutions, libertés de circulation et concurrence',
            cours: `Le **droit de l’Union européenne** (UE) est un ordre juridique propre, intégré aux droits nationaux. Il s’applique directement aux États membres, aux entreprises et aux particuliers, et organise le **marché unique**.

## Les sources
| Niveau | Contenu |
| **Droit primaire** | traités (traité de Rome 1957, Maastricht 1992, Lisbonne 2009) : **TUE** et **TFUE**, **Charte des droits fondamentaux** |
| **Droit dérivé** | actes pris par les institutions |
| **Principes jurisprudentiels** | dégagés par la Cour de justice |
Dans le droit dérivé :
- le **règlement** est obligatoire dans tous ses éléments et **directement applicable** dans chaque État ;
- la **directive** fixe des objectifs et doit être **transposée** par chaque État dans un délai ;
- la **décision** est obligatoire pour ses destinataires ;
- les **recommandations et avis** ne sont pas contraignants.

## Les principes essentiels
- **Effet direct** (arrêt Van Gend en Loos, 1963) : les particuliers peuvent invoquer le droit de l’Union devant leurs juges nationaux.
- **Primauté** (arrêt Costa contre ENEL, 1964) : le droit de l’Union l’emporte sur le droit national contraire.
- **Subsidiarité** : l’Union n’agit que si l’objectif est mieux atteint à son niveau. **Proportionnalité** : l’action ne doit pas dépasser ce qui est nécessaire.
- **Reconnaissance mutuelle** (arrêt Cassis de Dijon, 1979) : un produit légalement commercialisé dans un État peut l’être dans les autres, sauf raison impérieuse.

## Les institutions
| Institution | Rôle |
| **Commission européenne** | propose les lois, veille à l’application des traités (« gardienne des traités »), exécute le budget |
| **Parlement européen** | élu au suffrage universel, colégislateur et pouvoir budgétaire |
| **Conseil de l’Union européenne** | représente les gouvernements, colégislateur |
| **Conseil européen** | chefs d’État et de gouvernement, donne l’impulsion politique |
| **Cour de justice de l’Union européenne** (Luxembourg) | assure le respect du droit, répond aux questions préjudicielles |
| **Banque centrale européenne** (Francfort) | politique monétaire de la zone euro |
La **procédure législative ordinaire** : la Commission propose, le Parlement et le Conseil adoptent ensemble.

## Le marché intérieur
Quatre libertés : circulation des **marchandises**, des **personnes**, des **services** et des **capitaux**. Les droits de douane et les restrictions quantitatives sont interdits entre États membres, ainsi que les mesures d’effet équivalent.

## Le droit de la concurrence
- **Article 101 TFUE** : interdit les **ententes** (accords de prix, répartition de marchés).
- **Article 102 TFUE** : interdit l’**abus de position dominante**.
- **Article 107 TFUE** : encadre les **aides d’État**, en principe interdites si elles faussent la concurrence.
- Le contrôle des **concentrations** est confié à la Commission.

## Le contentieux
Le **recours en manquement** vise un État qui ne respecte pas le droit de l’Union. Le **renvoi préjudiciel** (article 267 TFUE) permet à un juge national d’interroger la Cour sur l’interprétation du droit de l’Union.

## Cas pratique
*Consigne.* Une entreprise française veut vendre en Espagne un fromage légalement fabriqué en France. L’Espagne en interdit la vente au motif d’une teneur en matière grasse différente de ses normes. Quel raisonnement juridique ?

*Corrigé commenté.* La mesure espagnole est une **mesure d’effet équivalent à une restriction quantitative**, contraire à la **libre circulation des marchandises** (article 34 TFUE). Selon le principe de **reconnaissance mutuelle** (Cassis de Dijon), un produit légalement fabriqué et commercialisé dans un État peut l’être dans un autre, sauf **raison impérieuse d’intérêt général** (santé, protection du consommateur) et si la mesure est **proportionnée**. L’Espagne devra prouver la nécessité et la proportionnalité. À défaut, l’entreprise peut invoquer le droit de l’Union devant le juge national, qui peut interroger la CJUE par un renvoi préjudiciel.

*Bilan.* Distinguer règlement et directive, retenir effet direct et primauté, et situer le rôle de chaque institution.`,
          },
          questions: [
            ['Quel acte du droit dérivé est directement applicable dans tous les États membres ?', ['Le règlement', 'La directive', 'La recommandation', 'L’avis'], 0, 'Le règlement s’applique sans transposition.'],
            ['Qu’est-ce que la transposition ?', ['L’intégration d’une directive dans le droit national', 'La traduction d’un traité', 'La suspension d’un règlement', 'La saisine de la Cour'], 0, 'Chaque État adopte des mesures pour atteindre le résultat de la directive.'],
            ['Que consacre l’arrêt Costa contre ENEL (1964) ?', ['La primauté du droit de l’Union', 'L’effet direct', 'La reconnaissance mutuelle', 'La liberté des capitaux'], 0, 'Le droit de l’Union l’emporte sur le droit national contraire.'],
            ['Que consacre l’arrêt Van Gend en Loos (1963) ?', ['L’effet direct', 'La subsidiarité', 'L’euro', 'Le droit d’asile'], 0, 'Les particuliers peuvent invoquer le droit de l’Union.'],
            ['Quel arrêt consacre la reconnaissance mutuelle ?', ['Cassis de Dijon', 'Costa contre ENEL', 'Van Gend en Loos', 'Maastricht'], 0, 'L’arrêt Cassis de Dijon (1979) fonde ce principe.'],
            ['Qui propose les actes législatifs de l’Union ?', ['La Commission européenne', 'Le Conseil européen', 'La BCE', 'La Cour des comptes'], 0, 'La Commission a le monopole de l’initiative législative en règle générale.'],
            ['Où siège la Cour de justice de l’Union européenne ?', ['À Luxembourg', 'À Bruxelles', 'À Strasbourg', 'À Paris'], 0, 'La CJUE siège à Luxembourg.'],
            ['Quel article du TFUE interdit les ententes ?', ['L’article 101', 'L’article 102', 'L’article 107', 'L’article 267'], 0, 'L’article 101 interdit les ententes restrictives de concurrence.'],
            ['Quel article du TFUE interdit l’abus de position dominante ?', ['L’article 102', 'L’article 101', 'L’article 34', 'L’article 258'], 0, 'L’article 102 vise l’abus de position dominante.'],
            ['Que permet le renvoi préjudiciel ?', ['Au juge national d’interroger la Cour sur l’interprétation du droit de l’Union', 'À l’État de poursuivre un autre État', 'Au Parlement de dissoudre la Commission', 'À la BCE de fixer les prix'], 0, 'L’article 267 TFUE organise ce dialogue entre juges.'],
            ['Quelles sont les quatre libertés du marché intérieur ?', ['Marchandises, personnes, services, capitaux', 'Santé, éducation, justice, défense', 'Impôts, douanes, salaires, retraites', 'Monnaie, armée, police, culture'], 0, 'C’est le socle du marché intérieur.'],
            ['La subsidiarité signifie que l’Union agit…', ['seulement si l’objectif est mieux atteint à son niveau', 'toujours à la place des États', 'jamais dans l’économie', 'uniquement dans la défense'], 0, 'L’Union n’intervient que si les États ne peuvent atteindre seuls l’objectif.'],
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
