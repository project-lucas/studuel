// DROIT PUBLIC ET PRIVÉ — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-droit`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-droit',
  nom: 'Droit public et privé',

  titreMigration: 'DROIT PUBLIC ET PRIVÉ L2 AES — OBLIGATIONS, DROIT ADMINISTRATIF, DROIT COMMERCIAL (3 chapitres)',

  motif: `Contenu de la matière aes-droit de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : le droit des obligations (contrat et responsabilité) ; le droit administratif ;
le droit commercial. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le droit des obligations',
          axe: 'Droit public et privé — 2e année',
          lecon: {
            titre: 'Contrat, inexécution et responsabilité civile',
            cours: `Une **obligation** est un lien de droit par lequel un créancier peut exiger d’un débiteur une prestation. Ses sources sont le **contrat**, la **responsabilité extracontractuelle**, les quasi-contrats et la loi. Depuis l’**ordonnance du 10 février 2016** (ratifiée par la loi du 20 avril 2018), le régime général est au Code civil, articles 1100 et suivants.

## La formation du contrat
Selon l’article 1101, le contrat est un accord de volontés destiné à créer, modifier, transmettre ou éteindre des obligations. L’article 1128 exige trois conditions de validité :
1. le **consentement** des parties ;
2. leur **capacité** de contracter ;
3. un **contenu licite et certain**.

Le consentement doit être exempt de **vices** :
| Vice | Définition | Texte |
| **Erreur** | Fausse représentation de la réalité portant sur une qualité essentielle de la prestation ou du cocontractant | Art. 1132 |
| **Dol** | Manœuvres, mensonge ou dissimulation intentionnelle d’une information déterminante | Art. 1137 |
| **Violence** | Contrainte qui inspire la crainte d’un mal considérable, y compris la violence économique (abus d’un état de dépendance) | Art. 1140 et 1143 |

La sanction est la **nullité relative**, qui ne peut être demandée que par la partie protégée, dans un délai de **cinq ans** (article 1144). La nullité absolue, qui protège l’intérêt général (contenu illicite), peut être invoquée par tout intéressé.

Les parties sont tenues de négocier, former et exécuter le contrat de **bonne foi** (article 1104, d’ordre public). Dans un **contrat d’adhésion** (conditions générales non négociables, article 1110), toute clause qui crée un déséquilibre significatif entre les droits et obligations est réputée non écrite (article 1171).

## Les effets du contrat
Le contrat légalement formé tient lieu de loi à ceux qui l’ont fait (article 1103, **force obligatoire**). Il ne produit d’effets qu’entre les parties : c’est l’**effet relatif**, sauf stipulation pour autrui. Le juge ne peut pas modifier le contrat, sauf en cas d’**imprévision** (article 1195) : si un changement de circonstances imprévisible rend l’exécution excessivement onéreuse, la partie peut demander une renégociation, puis, à défaut d’accord, saisir le juge pour adapter ou mettre fin au contrat.

## L’inexécution du contrat
L’article 1217 offre au créancier un éventail de sanctions, cumulables avec des dommages et intérêts :
- l’**exception d’inexécution** (article 1219) : suspendre sa propre prestation ;
- l’**exécution forcée en nature** (article 1221), sauf disproportion manifeste ;
- la **réduction du prix** (article 1223) ;
- la **résolution** (article 1224) : par clause résolutoire, notification du créancier après mise en demeure, ou décision du juge ;
- la **réparation** du préjudice (article 1231-1), à condition qu’il soit prévisible (article 1231-3).

## La responsabilité extracontractuelle
Trois conditions : un **fait générateur**, un **préjudice** et un **lien de causalité**.
- **Fait personnel** : toute faute oblige son auteur à réparer (article 1240) ; la négligence ou l’imprudence suffit (article 1241).
- **Fait des choses** : on est responsable des dommages causés par les choses que l’on a sous sa garde (article 1242, alinéa 1) ; la responsabilité est alors sans faute.
- **Fait d’autrui** : les parents répondent du dommage causé par leur enfant mineur qui habite avec eux (article 1242, alinéa 4) ; les commettants répondent de leurs préposés (alinéa 5).
- Les accidents de la circulation relèvent de la **loi Badinter du 5 juillet 1985**, qui protège les victimes.

L’action en responsabilité se prescrit en principe par **cinq ans** à compter de la révélation du dommage (article 2224).

> Retenir : contrat valable = consentement libre, capacité, contenu licite ; l’inexécution ouvre une palette de sanctions graduées.

!> L’erreur classique : demander la nullité pour une simple erreur sur la valeur. L’erreur sur la seule valeur n’est pas une cause de nullité (article 1136).

## Cas pratique
*Situation.* Paul achète un véhicule d’occasion. Le vendeur lui a affirmé qu’il n’avait jamais été accidenté, alors qu’il savait que la voiture avait subi un choc grave.

*Analyse.* Le vendeur a menti sur une information déterminante pour le consentement de l’acheteur, avec l’intention de le tromper : c’est un **dol** (article 1137). Le consentement de Paul est vicié. Il peut demander la **nullité relative** du contrat dans un délai de cinq ans à compter de la découverte du dol, avec restitution du prix, et des dommages et intérêts.

*Conclusion.* Le dol est sanctionné par la nullité du contrat, et la victime peut en outre être indemnisée.`,
          },
          questions: [
            ['Quelles sont les conditions de validité du contrat selon l’article 1128 du Code civil ?', ['Le consentement, la capacité et un contenu licite et certain', 'L’écrit, un notaire et deux témoins', 'Un prix, une chose et un délai', 'L’accord du juge et celui d’un huissier'], 0, 'L’article 1128 retient trois conditions : consentement, capacité, contenu licite et certain.'],
            ['Quel est le délai de l’action en nullité relative d’un contrat selon l’article 1144 ?', ['Un mois', 'Un an', 'Cinq ans', 'Trente ans'], 2, 'L’action en nullité relative se prescrit par cinq ans à compter de la découverte du vice.'],
            ['Un vendeur dissimule intentionnellement un défaut grave que l’acheteur n’aurait pas toléré. De quel vice du consentement s’agit-il ?', ['L’erreur', 'Le dol', 'La violence', 'La lésion'], 1, 'La dissimulation intentionnelle d’une information déterminante constitue un dol (article 1137).'],
            ['Que dit l’article 1103 du Code civil ?', ['Le contrat légalement formé tient lieu de loi à ceux qui l’ont fait', 'Le juge peut toujours réviser le contrat', 'Le contrat n’engage que les majeurs', 'Le contrat oral est nul'], 0, 'C’est le principe de la force obligatoire du contrat.'],
            ['Qui peut demander la nullité relative d’un contrat ?', ['Toute personne intéressée', 'Seulement la partie que la loi entend protéger', 'Uniquement le ministère public', 'Seulement le notaire'], 1, 'La nullité relative protège un intérêt privé : seule la partie protégée peut l’invoquer.'],
            ['Qu’est-ce que l’exception d’inexécution (article 1219) ?', ['Le droit de suspendre sa prestation tant que l’autre n’exécute pas la sienne', 'La résolution automatique du contrat', 'Une cause de nullité', 'Une peine pénale'], 0, 'Une partie peut refuser d’exécuter son obligation si l’autre n’exécute pas la sienne et si l’inexécution est suffisamment grave.'],
            ['Le caractère imprévisible d’un bouleversement des circonstances rendant l’exécution excessivement onéreuse relève de…', ['La force majeure', 'L’imprévision (article 1195)', 'Le dol', 'L’exception d’inexécution'], 1, 'L’article 1195 organise la renégociation puis l’éventuelle intervention du juge en cas d’imprévision.'],
            ['Un enfant mineur vivant chez ses parents casse la vitrine d’un voisin. Sur quel texte le voisin peut-il se fonder contre les parents ?', ['L’article 1242, alinéa 4', 'L’article 1128', 'L’article 1195', 'L’article 1144'], 0, 'Les parents exerçant l’autorité parentale répondent du dommage causé par leur enfant mineur habitant avec eux.'],
            ['L’erreur sur la seule valeur de la prestation est une cause de nullité du contrat.', ['Vrai', 'Faux'], 1, 'L’article 1136 écarte la nullité lorsque l’erreur ne porte que sur la valeur.'],
            ['Dans un contrat d’adhésion, une clause créant un déséquilibre significatif est…', ['Réputée non écrite', 'Toujours valable', 'Sanctionnée par une amende pénale', 'Transformée en clause pénale'], 0, 'L’article 1171 la répute non écrite, sans annuler le reste du contrat.'],
            ['Quelles sont les conditions de la responsabilité civile extracontractuelle ?', ['Un fait générateur, un préjudice et un lien de causalité', 'Une faute lourde et un écrit', 'Un contrat et un préjudice', 'Un jugement pénal préalable'], 0, 'Ces trois éléments doivent être réunis pour engager la responsabilité.'],
            ['Quel est le délai de prescription de droit commun des actions personnelles (article 2224) ?', ['Deux ans', 'Cinq ans', 'Dix ans', 'Trente ans'], 1, 'Le délai de droit commun est de cinq ans à compter du jour où le titulaire a connu les faits lui permettant d’agir.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Le droit administratif',
          axe: 'Droit public et privé — 2e année',
          lecon: {
            titre: 'Service public, actes administratifs et responsabilité de l’administration',
            cours: `Le **droit administratif** est le droit applicable à l’administration : son organisation, son action et ses rapports avec les administrés. Il s’est construit par la jurisprudence du Conseil d’État, à partir de l’**arrêt Blanco** (Tribunal des conflits, 1873), qui affirme que la responsabilité de l’État pour les dommages causés par le service public obéit à des règles spéciales et relève du juge administratif.

## Le service public
Un **service public** est une activité d’intérêt général assurée ou contrôlée par une personne publique. Il obéit aux **lois de Rolland** :
| Principe | Contenu |
| **Continuité** | Le service ne doit pas être interrompu (principe à valeur constitutionnelle) |
| **Égalité** | Les usagers placés dans la même situation sont traités de la même manière |
| **Mutabilité** | Le service s’adapte aux besoins et à l’évolution de l’intérêt général |

On distingue les services publics **administratifs** (police, enseignement) et **industriels et commerciaux** (transports, énergie), ces derniers relevant largement du droit privé.

## L’acte administratif unilatéral
C’est une décision par laquelle l’administration modifie l’ordonnancement juridique sans le consentement de l’intéressé. On distingue :
- l’acte **réglementaire** (de portée générale : un arrêté du maire sur le stationnement) ;
- l’acte **individuel** (visant une personne : une nomination, un permis de construire).

Les actes non réglementaires doivent être motivés dans les cas prévus par le Code des relations entre le public et l’administration (CRPA). Le **silence gardé deux mois** par l’administration sur une demande vaut en principe **décision d’acceptation** (article L. 231-1 du CRPA), sauf exceptions.

## La légalité et son contrôle
Un acte administratif doit respecter la hiérarchie des normes. Le juge sanctionne :
1. la **légalité externe** : incompétence de l’auteur, vice de forme, vice de procédure ;
2. la **légalité interne** : violation de la loi, erreur de droit ou de fait, **détournement de pouvoir**.

Le **recours pour excès de pouvoir** vise l’annulation de l’acte. Le délai est de **deux mois** à compter de la publication ou de la notification (article R. 421-1 du Code de justice administrative). Le juge peut aussi être saisi en urgence : le **référé-suspension** (article L. 521-1) suppose une urgence et un doute sérieux sur la légalité de la décision ; le **référé-liberté** (article L. 521-2) protège une liberté fondamentale, avec une décision sous quarante-huit heures.

## La police administrative
La police administrative **prévient** les atteintes à l’ordre public (ordre, sécurité, tranquillité et salubrité publiques) ; la police judiciaire constate les infractions et en recherche les auteurs. Le maire exerce la police générale dans la commune (article L. 2212-2 du Code général des collectivités territoriales). Selon l’**arrêt Benjamin** (Conseil d’État, 1933), une mesure de police doit être **nécessaire et proportionnée** : la liberté est la règle, la restriction de police l’exception.

## La responsabilité de l’administration
- **Pour faute** : une faute du service public, simple ou, pour certaines activités délicates, qualifiée de lourde, engage la responsabilité si elle cause un préjudice.
- **Sans faute** : fondée sur le **risque** ou la **rupture de l’égalité devant les charges publiques** (un dommage anormal et spécial causé par un ouvrage ou une décision licite).

## Les contrats administratifs
Un contrat est administratif si l’une des parties est une personne publique et s’il a pour objet l’exécution du service public ou contient une clause exorbitante du droit commun. Les marchés publics sont régis par le **Code de la commande publique** (2019), qui impose publicité et mise en concurrence.

> Retenir : l’administration agit par décisions unilatérales soumises au principe de légalité, et le juge administratif en contrôle le respect.

!> L’erreur classique : croire que tout acte de l’administration est administratif et relève du juge administratif. Un service public industriel et commercial agit souvent en droit privé.

## Cas pratique
*Situation.* Un maire interdit par arrêté, un dimanche, la tenue d’un marché de plein air déclaré depuis des mois, sans motif lié à la sécurité. Le commerçant Léo souhaite réagir.

*Analyse.* L’arrêté est une mesure de police administrative. Elle doit être nécessaire et proportionnée (arrêt Benjamin) : ici, aucun risque d’ordre public ne la justifie. Léo peut former un recours pour excès de pouvoir dans les deux mois, et, si l’urgence le justifie, demander une suspension en référé (article L. 521-1).

*Conclusion.* Une restriction de liberté sans motif d’ordre public est illégale et peut être annulée.`,
          },
          questions: [
            ['Quel arrêt de 1873 est considéré comme l’acte de naissance du droit administratif ?', ['L’arrêt Blanco', 'L’arrêt Benjamin', 'L’arrêt Nicolo', 'L’arrêt Jacques Vabre'], 0, 'L’arrêt Blanco du Tribunal des conflits fonde la spécificité du droit administratif.'],
            ['Quels sont les trois principes classiques du service public, dits lois de Rolland ?', ['Continuité, égalité, mutabilité', 'Liberté, sécurité, propriété', 'Rentabilité, concurrence, publicité', 'Gratuité, neutralité, anonymat'], 0, 'Les lois de Rolland sont la continuité, l’égalité et la mutabilité (adaptabilité).'],
            ['Un arrêté du maire réglementant le stationnement dans toute la commune est un acte…', ['Individuel', 'Réglementaire', 'Contractuel', 'Judiciaire'], 1, 'Il est de portée générale : c’est un acte réglementaire.'],
            ['Quel est le délai du recours pour excès de pouvoir contre une décision régulièrement notifiée ?', ['Quinze jours', 'Deux mois', 'Six mois', 'Cinq ans'], 1, 'Le délai de droit commun est de deux mois (article R. 421-1 du Code de justice administrative).'],
            ['L’incompétence de l’auteur de l’acte relève de la…', ['Légalité externe', 'Légalité interne', 'Responsabilité sans faute', 'Police judiciaire'], 0, 'L’incompétence, le vice de forme et le vice de procédure sont des illégalités externes.'],
            ['Le détournement de pouvoir est une cause d’illégalité…', ['Externe', 'Interne', 'De procédure', 'Sans conséquence'], 1, 'L’administration utilise son pouvoir dans un but autre que celui pour lequel il lui a été donné : illégalité interne.'],
            ['Sauf exception, le silence gardé pendant deux mois par l’administration sur une demande vaut…', ['Rejet', 'Acceptation', 'Renvoi au juge', 'Ajournement'], 1, 'L’article L. 231-1 du CRPA pose le principe du silence valant acceptation.'],
            ['Qu’exige l’arrêt Benjamin (1933) d’une mesure de police administrative ?', ['Qu’elle soit nécessaire et proportionnée', 'Qu’elle soit approuvée par le Parlement', 'Qu’elle soit publiée au Journal officiel', 'Qu’elle soit décidée par le juge'], 0, 'La liberté est la règle : la mesure de police doit être adaptée et proportionnée au risque.'],
            ['Quelle est la condition spécifique du référé-suspension (article L. 521-1) ?', ['Une urgence et un doute sérieux sur la légalité', 'Une faute pénale de l’administration', 'Un accord du préfet', 'L’intervention d’un notaire'], 0, 'Le juge suspend la décision si l’urgence le justifie et si un moyen crée un doute sérieux sur sa légalité.'],
            ['La police administrative a pour objet…', ['De constater les infractions et d’en rechercher les auteurs', 'De prévenir les atteintes à l’ordre public', 'De juger les contraventions', 'D’exécuter les peines'], 1, 'La police judiciaire intervient après l’infraction ; la police administrative agit de façon préventive.'],
            ['Un dommage anormal et spécial causé par un ouvrage public licite relève de la responsabilité…', ['Pour faute lourde', 'Sans faute fondée sur la rupture de l’égalité devant les charges publiques', 'Pénale du maire', 'Du juge judiciaire uniquement'], 1, 'La charge doit être supportée par la collectivité : c’est une responsabilité sans faute.'],
            ['Quel texte régit les marchés publics depuis 2019 ?', ['Le Code de la commande publique', 'Le Code de commerce', 'Le Code rural', 'Le Code de la consommation'], 0, 'Le Code de la commande publique est entré en vigueur le 1er avril 2019.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Le droit commercial',
          axe: 'Droit public et privé — 2e année',
          lecon: {
            titre: 'Commerçant, fonds de commerce, bail commercial et entreprises en difficulté',
            cours: `Le **droit commercial** régit les actes de commerce, les commerçants, leurs biens professionnels et leurs difficultés. Il est surtout codifié dans le **Code de commerce**.

## Les actes de commerce et le commerçant
L’article L. 110-1 énumère les **actes de commerce** : achat de biens pour les revendre, opérations de banque, de change, de courtage, entreprises de manufacture, de transport, etc. On distingue :
- les actes de commerce **par nature** (l’achat pour revendre) ;
- les actes de commerce **par la forme** (la lettre de change, les sociétés commerciales par leur forme) ;
- les actes **accessoires**, faits pour les besoins d’un commerce.

Selon l’article L. 121-1, sont **commerçants** ceux qui exercent des actes de commerce et en font leur **profession habituelle**. Le commerçant doit être immatriculé au **registre du commerce et des sociétés** (RCS) et tenir une comptabilité. Depuis la loi du 14 février 2022, l’entrepreneur individuel bénéficie d’un **statut unique** avec un patrimoine professionnel séparé de son patrimoine personnel.

En matière commerciale, la **preuve est libre** entre commerçants (article L. 110-3), et la prescription est de **cinq ans** (article L. 110-4).

## Le fonds de commerce
Le **fonds de commerce** est un bien meuble incorporel qui rassemble les éléments permettant d’attirer et de conserver une clientèle :
| Élément | Exemples |
| **Clientèle et achalandage** | Élément essentiel, sans lui pas de fonds |
| **Droit au bail** | Droit de rester dans les locaux |
| **Éléments incorporels** | Nom commercial, enseigne, marques, brevets |
| **Éléments corporels** | Matériel, mobilier, marchandises |

La **vente du fonds** obéit à un formalisme protecteur : acte écrit contenant des mentions obligatoires (chiffre d’affaires et résultats des trois derniers exercices, bail), enregistrement, publicité dans un journal d’annonces légales et au BODACC ; les créanciers du vendeur disposent d’un délai pour **former opposition** sur le prix.

## Le bail commercial
Le **statut des baux commerciaux** (articles L. 145-1 et suivants) protège la propriété commerciale du locataire :
- **durée minimale de neuf ans** (article L. 145-4) ; le locataire peut résilier à l’expiration de chaque **période triennale** ;
- **droit au renouvellement** : à l’expiration du bail, le bailleur qui refuse de renouveler doit en principe verser une **indemnité d’éviction** (article L. 145-14), sauf motif grave et légitime ;
- le loyer renouvelé est en principe **plafonné** par la variation de l’indice des loyers commerciaux.

## Les entreprises en difficulté
Les procédures collectives sont régies par le livre VI du Code de commerce :
| Procédure | Condition | But |
| **Sauvegarde** (L. 620-1) | Difficultés, mais **pas de cessation des paiements** | Permettre la poursuite de l’activité et l’apurement du passif |
| **Redressement judiciaire** (L. 631-1) | **Cessation des paiements** | Poursuivre l’activité, maintenir l’emploi, apurer le passif |
| **Liquidation judiciaire** (L. 640-1) | Cessation des paiements et redressement **manifestement impossible** | Réaliser les actifs et payer les créanciers |

La **cessation des paiements** est l’impossibilité de faire face au passif exigible avec l’actif disponible. Le débiteur doit demander l’ouverture d’une procédure dans les **quarante-cinq jours** (article L. 631-4). Le tribunal ouvre une **période d’observation** (six mois, renouvelable), nomme un administrateur judiciaire et un mandataire judiciaire, puis adopte un plan de redressement ou prononce la liquidation. Dès le jugement d’ouverture, les créanciers doivent **déclarer leurs créances** et les poursuites individuelles sont suspendues.

> Retenir : le commerçant bénéficie d’une preuve libre et d’un statut protecteur pour son bail ; l’entreprise en difficulté relève d’une procédure choisie selon l’existence d’une cessation des paiements.

!> L’erreur classique : ouvrir une sauvegarde pour une entreprise déjà en cessation des paiements. La sauvegarde est réservée aux entreprises qui ne sont pas encore en cessation des paiements.

## Cas pratique
*Situation.* Mme Roux, boulangère, loue ses locaux par un bail commercial de neuf ans. À l’échéance, le bailleur refuse le renouvellement, sans invoquer de manquement de sa part.

*Analyse.* Le statut des baux commerciaux protège la locataire : en l’absence de motif grave et légitime, le refus de renouvellement oblige le bailleur à verser une **indemnité d’éviction** couvrant la valeur du fonds perdu. Mme Roux peut rester dans les lieux jusqu’au paiement de l’indemnité.

*Conclusion.* Le droit au renouvellement ou, à défaut, l’indemnité d’éviction protège la propriété commerciale.`,
          },
          questions: [
            ['Selon l’article L. 121-1 du Code de commerce, qui est commerçant ?', ['Celui qui exerce des actes de commerce et en fait sa profession habituelle', 'Toute personne qui a acheté un jour pour revendre', 'Tout salarié d’une entreprise', 'Toute association déclarée'], 0, 'Il faut accomplir des actes de commerce et en faire sa profession habituelle.'],
            ['L’achat de marchandises pour les revendre est un acte de commerce…', ['Par la forme', 'Par nature', 'Accessoire uniquement', 'Civil'], 1, 'L’article L. 110-1 vise l’achat de biens meubles pour les revendre.'],
            ['Entre commerçants, la preuve des actes de commerce est…', ['Libre', 'Toujours écrite devant notaire', 'Impossible', 'Réservée à l’huissier'], 0, 'L’article L. 110-3 pose le principe de la liberté de la preuve en matière commerciale.'],
            ['Quelle est la durée de prescription des obligations entre commerçants (article L. 110-4) ?', ['Un an', 'Cinq ans', 'Dix ans', 'Trente ans'], 1, 'Les obligations nées à l’occasion de leur commerce entre commerçants se prescrivent par cinq ans.'],
            ['Quel élément est indispensable à l’existence d’un fonds de commerce ?', ['Le matériel', 'La clientèle', 'L’enseigne', 'Le stock'], 1, 'La clientèle est l’élément essentiel : sans elle, il n’y a pas de fonds.'],
            ['Quelle est la durée minimale d’un bail commercial (article L. 145-4) ?', ['Un an', 'Trois ans', 'Neuf ans', 'Vingt ans'], 2, 'Le bail commercial dure au moins neuf ans, avec résiliation triennale possible pour le locataire.'],
            ['Un bailleur refuse sans motif grave de renouveler un bail commercial. Que doit-il en principe verser au locataire ?', ['Une indemnité d’éviction', 'Une amende civile', 'Les loyers à venir', 'Rien'], 0, 'L’article L. 145-14 prévoit une indemnité d’éviction en cas de refus de renouvellement non justifié.'],
            ['Que désigne la cessation des paiements ?', ['L’impossibilité de faire face au passif exigible avec l’actif disponible', 'Le retard d’un seul paiement', 'La fermeture annuelle de l’entreprise', 'Un bénéfice insuffisant'], 0, 'C’est la condition d’ouverture du redressement ou de la liquidation judiciaire.'],
            ['Une entreprise en difficulté, mais qui n’est pas en cessation des paiements, peut bénéficier de…', ['La procédure de sauvegarde', 'La liquidation judiciaire', 'Le redressement judiciaire exclusivement', 'Aucune procédure'], 0, 'La sauvegarde est ouverte avant la cessation des paiements, pour anticiper les difficultés.'],
            ['Dans quel délai le débiteur doit-il demander l’ouverture d’une procédure après la cessation des paiements ?', ['Huit jours', 'Quarante-cinq jours', 'Six mois', 'Deux ans'], 1, 'L’article L. 631-4 impose une déclaration dans les quarante-cinq jours.'],
            ['La liquidation judiciaire est prononcée lorsque…', ['L’entreprise est en cessation des paiements et son redressement est manifestement impossible', 'Le dirigeant prend sa retraite', 'Le bail arrive à échéance', 'Les associés le souhaitent simplement'], 0, 'Elle vise à réaliser l’actif et à payer les créanciers (article L. 640-1).'],
            ['Depuis la loi du 14 février 2022, l’entrepreneur individuel a…', ['Un statut unique avec patrimoine professionnel séparé du patrimoine personnel', 'Une société obligatoire', 'Un patrimoine unique et indivisible', 'Aucune obligation d’immatriculation'], 0, 'Le statut unique protège le patrimoine personnel de l’entrepreneur.'],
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
