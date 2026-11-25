// ADMINISTRATION ET ACTION PUBLIQUE — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-administration-publique`, classe « L3 aes ». Les quatre titres de chapitres sont la
// clé en base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-administration-publique',
  nom: 'Administration et action publique',

  titreMigration: 'ADMINISTRATION ET ACTION PUBLIQUE L3 AES — FONCTION PUBLIQUE, NOTE DE SYNTHÈSE, POLITIQUES SOCIALES, SECTEUR SANITAIRE ET SOCIAL (4 chapitres)',

  motif: `Contenu de la matière aes-administration-publique de la licence AES,
troisième année (classe « L3 aes »).

Quatre chapitres : la fonction publique ; les concours administratifs et la note de synthèse ; les
politiques sociales ; le secteur sanitaire et social. Chaque chapitre : une leçon rédigée au niveau L3,
terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La fonction publique',
          axe: 'Administration et action publique — 3e année',
          lecon: {
            titre: 'Statut, carrière, droits, obligations et discipline',
            cours: `La **fonction publique** rassemble les agents qui travaillent pour l’État, les collectivités territoriales et les établissements hospitaliers, soit plus de cinq millions de personnes. Le droit applicable est aujourd’hui regroupé dans le **Code général de la fonction publique (CGFP)**, entré en vigueur le 1er mars 2022, qui reprend le **statut général** issu de la loi du 13 juillet 1983 (droits et obligations) et des lois statutaires de 1984 et 1986.

## Les trois versants
| Versant | Employeurs | Loi statutaire d’origine |
| **Fonction publique de l’État (FPE)** | Ministères, établissements publics de l’État | Loi du 11 janvier 1984 |
| **Fonction publique territoriale (FPT)** | Communes, départements, régions, intercommunalités | Loi du 26 janvier 1984 |
| **Fonction publique hospitalière (FPH)** | Hôpitaux publics, établissements médico-sociaux publics | Loi du 9 janvier 1986 |

## Le fonctionnaire et le contractuel
Le **fonctionnaire** est un agent nommé dans un emploi permanent et **titularisé dans un grade**. Il est dans une **situation statutaire et réglementaire** : ses droits et obligations découlent de la loi et des règlements, non d’un contrat. Les **agents contractuels** relèvent d’un contrat de droit public (CDD ou CDI) ; leur part dans les effectifs avoisine un cinquième. L’accès aux emplois se fait selon le principe d’**égal accès** (article 6 de la Déclaration de 1789), en règle générale par **concours**. Les emplois sont classés en **catégories A, B et C** (conception et direction, application, exécution).

## La carrière
Un principe structurant est la **séparation du grade et de l’emploi** : le fonctionnaire est titulaire de son grade, et l’emploi est la fonction qu’il occupe. La carrière comprend le recrutement, le **stage**, la **titularisation**, puis l’**avancement d’échelon** (ancienneté) et de **grade** (examen professionnel ou choix). Le fonctionnaire peut se trouver dans différentes **positions** : activité, **détachement**, **disponibilité**, congé parental, mise à disposition. La **rémunération** comprend le **traitement indiciaire** (indice majoré multiplié par la valeur du point d’indice), l’indemnité de résidence, le supplément familial et les primes. Elle est due après **service fait**.

## Les droits
Liberté d’opinion, **droit syndical**, **droit de grève** (dans le cadre des lois), droit à la **formation**, à la rémunération, à la **protection fonctionnelle** (protection contre les attaques ou menaces dans l’exercice des fonctions), participation à la détermination des règles collectives.

## Les obligations
Les agents exercent leurs fonctions avec **dignité, impartialité, intégrité et probité**, dans le respect du principe de **laïcité** et de **neutralité**. S’y ajoutent :
- le **secret professionnel** et la **discrétion professionnelle** ;
- l’**obéissance hiérarchique**, sauf ordre **manifestement illégal et de nature à compromettre gravement un intérêt public** ;
- le **devoir de réserve**, d’origine jurisprudentielle, dont l’intensité varie selon le rang et les fonctions ;
- l’obligation d’**information du public**.

## La discipline
Tout manquement aux obligations est une **faute** passible de sanctions, réparties en quatre groupes :
| Groupe | Sanctions |
| **1er** | Avertissement, blâme, exclusion temporaire de fonctions de trois jours au plus |
| **2e** | Radiation du tableau d’avancement, abaissement d’échelon, exclusion de quatre à quinze jours |
| **3e** | Rétrogradation, exclusion de seize jours à deux ans |
| **4e** | Mise à la retraite d’office, **révocation** |

Les sanctions du 1er groupe peuvent être prononcées sans avis du conseil de discipline ; les autres supposent sa consultation. La sanction doit être **proportionnée** à la faute, et l’agent bénéficie de droits de la défense (communication du dossier).

> Retenir : un fonctionnaire est titulaire de son grade selon une situation statutaire ; ses droits sont garantis, ses obligations de neutralité et de probité sont strictes.

!> L’erreur classique : croire qu’un fonctionnaire est titulaire de son emploi. Il est titulaire de son grade, et peut être affecté à un autre emploi.

## Cas pratique
*Situation.* Un agent territorial de catégorie B critique très vivement sa hiérarchie sur un réseau social, en termes injurieux, en nommant sa direction.

*Analyse.* L’agent a manqué à son devoir de réserve et à l’obligation de dignité. Sa liberté d’opinion est protégée, mais l’expression doit rester mesurée à l’égard de la hiérarchie. La sanction doit être proportionnée : un avertissement ou un blâme (1er groupe) est envisageable, une exclusion de plus de trois jours ou toute sanction plus lourde exigerait la consultation du conseil de discipline.

*Conclusion.* L’agent peut être sanctionné disciplinairement, de façon proportionnée à la gravité des propos.`,
          },
          questions: [
            ['Quels sont les trois versants de la fonction publique ?', ['État, territoriale, hospitalière', 'Nationale, privée, associative', 'Civile, militaire, judiciaire', 'Centrale, régionale, européenne'], 0, 'Fonction publique de l’État, territoriale et hospitalière.'],
            ['Quelle loi du 13 juillet 1983 fonde le statut général des fonctionnaires ?', ['La loi sur les droits et obligations des fonctionnaires', 'La loi Defferre', 'La loi NOTRe', 'La loi Hamon'], 0, 'C’est le titre I du statut général, dit loi Le Pors.'],
            ['Quel code regroupe le droit de la fonction publique depuis le 1er mars 2022 ?', ['Le Code général de la fonction publique', 'Le Code du travail', 'Le Code civil', 'Le Code de la commande publique'], 0, 'Le CGFP codifie le statut général.'],
            ['Quelle est la nature de la situation du fonctionnaire ?', ['Statutaire et réglementaire', 'Contractuelle de droit privé', 'Conventionnelle exclusivement', 'Libérale'], 0, 'Ses droits et obligations viennent de la loi et des règlements.'],
            ['Que signifie la séparation du grade et de l’emploi ?', ['Le fonctionnaire est titulaire de son grade, non de son emploi', 'Le fonctionnaire choisit librement son emploi', 'Le grade dépend uniquement de l’emploi', 'L’emploi est garanti à vie'], 0, 'L’administration peut affecter le fonctionnaire à un autre emploi de son grade.'],
            ['Quelle situation correspond à une période hors de son administration d’origine avec maintien dans le corps ?', ['Le détachement', 'La titularisation', 'Le stage', 'La révocation'], 0, 'Le fonctionnaire est placé hors de son corps d’origine tout en continuant à y avancer.'],
            ['Que comprend le traitement indiciaire ?', ['L’indice majoré multiplié par la valeur du point d’indice', 'Les primes uniquement', 'L’indemnité de résidence seulement', 'Le supplément familial seul'], 0, 'C’est la base de la rémunération du fonctionnaire.'],
            ['Dans quel cas un fonctionnaire peut-il refuser d’obéir à un ordre ?', ['Lorsqu’il est manifestement illégal et de nature à compromettre gravement un intérêt public', 'Quand il lui déplaît', 'Chaque fois qu’il est écrit', 'Jamais'], 0, 'C’est la limite à l’obéissance hiérarchique.'],
            ['Qu’est-ce que la protection fonctionnelle ?', ['La protection de l’agent contre les attaques et menaces liées à ses fonctions', 'Une assurance vie', 'Une prime de fin de carrière', 'Une garantie d’emploi à vie'], 0, 'La collectivité protège l’agent et répare le préjudice subi.'],
            ['Quelle est la sanction du 1er groupe ?', ['Le blâme', 'La rétrogradation', 'La révocation', 'La mise à la retraite d’office'], 0, 'L’avertissement, le blâme et une courte exclusion composent le 1er groupe.'],
            ['Quelle sanction appartient au 4e groupe ?', ['La révocation', 'Le blâme', 'L’abaissement d’échelon', 'L’avertissement'], 0, 'La mise à la retraite d’office et la révocation sont les sanctions les plus lourdes.'],
            ['D’où vient le devoir de réserve ?', ['De la jurisprudence', 'D’un règlement intérieur seulement', 'De la Constitution uniquement', 'D’un contrat'], 0, 'Il est d’origine jurisprudentielle, son intensité dépend des fonctions.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les concours administratifs : la note de synthèse',
          axe: 'Administration et action publique — 3e année',
          lecon: {
            titre: 'Méthode et pièges de la note de synthèse',
            cours: `Le **concours** est la voie normale d’accès à la fonction publique, en application du principe d’égal accès aux emplois publics. Il comprend des **épreuves écrites d’admissibilité** et des **épreuves orales d’admission**. Les concours se déclinent en **concours externe** (titulaires d’un diplôme), **interne** (agents publics ayant une ancienneté) et **troisième concours** (expérience professionnelle ou associative du secteur privé). Pour les catégories A et B, l’épreuve écrite phare est souvent la **note de synthèse**.

## Ce qu’est la note de synthèse
La **note de synthèse** est un document court, rédigé **à partir d’un dossier documentaire** remis aux candidats (articles, rapports, textes juridiques, graphiques), qui présente de façon **objective, structurée et neutre** les informations essentielles sur une question. Elle se distingue d’autres exercices :
| Exercice | Matière | Place de l’avis personnel |
| **Dissertation** | Connaissances personnelles et réflexion | Oui (argumentation) |
| **Résumé** | Un seul texte, dans l’ordre | Non |
| **Compte rendu** | Un texte ou une réunion, restitués fidèlement | Non |
| **Note de synthèse** | **Plusieurs documents** réorganisés par thèmes | **Non** |

## Les règles de fond
- **Aucun avis personnel** ni jugement ; la neutralité est absolue.
- **Aucune connaissance extérieure** au dossier : on ne cite que ce que contiennent les documents.
- **Reformulation** : pas de citations littérales ni de copier-coller.
- **Exhaustivité et hiérarchisation** : toutes les idées importantes du dossier doivent apparaître, les idées secondaires peuvent être omises.
- **Neutralité et exactitude** : respecter la pensée des auteurs.
- **Respect de la longueur** imposée par le sujet (souvent quatre pages) : un dépassement est sanctionné.

## La méthode, étape par étape
1. **Lire la commande** : qui écrit (le rédacteur), à qui (le destinataire), sur quoi, et avec quelle contrainte.
2. **Parcourir le dossier**, puis **lire activement** chaque document en repérant les idées essentielles, les faits, les chiffres et les positions.
3. **Dégager la problématique**, qui résume le dossier en une question.
4. **Construire le plan** : regrouper les idées de **plusieurs documents** par thèmes, en deux ou trois parties. Un plan **thématique** est attendu ; on évite le plan « document par document » et le plan purement chronologique.
5. **Rédiger** : une **introduction** (amorce, présentation du sujet, problématique, annonce du plan), un **développement** en parties et sous-parties, et, selon les consignes, une courte conclusion sans opinion.
6. **Relire** : orthographe, syntaxe, longueur.

## L’écriture
Style **neutre**, à la troisième personne, au **présent de l’indicatif** ; phrases courtes et précises ; connecteurs logiques (en effet, toutefois, ainsi). Chaque idée est suivie de la **référence au document** d’où elle vient, entre parenthèses (doc. 2, doc. 4). Il faut hiérarchiser les informations : l’idée principale d’abord, puis les éléments qui la précisent.

## Les critères d’évaluation
Les jurys évaluent la **compréhension du dossier**, la **qualité du plan**, la **concision**, le **respect des consignes** (longueur, forme) et l’**expression écrite**, orthographe comprise.

> Retenir : la note de synthèse réorganise plusieurs documents par thèmes, de façon neutre, sans connaissances ni avis personnels.

!> L’erreur classique : résumer les documents l’un après l’autre. Le jury attend un plan thématique qui croise les documents.

## Cas pratique
*Situation.* Un dossier de quatre documents porte sur le télétravail dans la fonction publique : une circulaire (doc. 1) fixe un cadre, une étude (doc. 2) souligne les gains de productivité, un article (doc. 3) alerte sur l’isolement des agents, un rapport (doc. 4) évoque des problèmes d’équipement.

*Analyse.* La **problématique** est : comment concilier les avantages du télétravail et ses limites dans l’administration ? Plan thématique : **I. Un mode d’organisation encadré, source de bénéfices** (doc. 1, doc. 2) ; **II. Des limites et des conditions de réussite** (doc. 3, doc. 4). Chaque partie croise les documents. Aucune opinion n’est exprimée sur l’opportunité du télétravail.

*Conclusion.* Un plan en deux parties thématiques, fondé sur les documents, répond à la commande.`,
          },
          questions: [
            ['Quelle voie d’accès à la fonction publique est la règle générale ?', ['Le concours', 'Le recrutement sur dossier privé', 'Le tirage au sort', 'La cooptation'], 0, 'Le concours applique le principe d’égal accès aux emplois publics.'],
            ['Quel concours est réservé aux agents publics justifiant d’une ancienneté ?', ['Le concours interne', 'Le concours externe', 'Le troisième concours', 'Aucun'], 0, 'Le concours interne est ouvert aux agents publics.'],
            ['Sur quoi repose une note de synthèse ?', ['Un dossier documentaire', 'Les connaissances personnelles du candidat', 'Un entretien oral', 'Un seul texte littéraire'], 0, 'Elle est rédigée uniquement à partir du dossier fourni.'],
            ['Quelle est la différence essentielle entre note de synthèse et résumé ?', ['La synthèse réorganise plusieurs documents par thèmes', 'La synthèse est plus longue', 'La synthèse donne un avis', 'Il n’y a aucune différence'], 0, 'Le résumé suit un seul texte dans son ordre.'],
            ['Une note de synthèse doit contenir…', ['Aucun avis personnel', 'Une opinion argumentée', 'Les connaissances du candidat', 'Des citations longues'], 0, 'La neutralité est absolue.'],
            ['Un candidat ajoute des informations qu’il connaît mais qui ne figurent pas dans le dossier. Quel est le défaut ?', ['Il utilise des connaissances extérieures au dossier', 'Il respecte la consigne', 'Il enrichit l’exhaustivité', 'Il améliore l’objectivité'], 0, 'On ne peut utiliser que le contenu des documents.'],
            ['Quel plan est déconseillé en note de synthèse ?', ['Un plan document par document', 'Un plan thématique', 'Un plan en deux parties', 'Un plan problématisé'], 0, 'Le jury attend un croisement des documents par thèmes.'],
            ['Quel temps est usuel pour rédiger une note de synthèse ?', ['Le présent de l’indicatif', 'Le futur antérieur', 'Le passé simple', 'Le subjonctif imparfait'], 0, 'Un style neutre au présent est de règle.'],
            ['Quelle personne grammaticale doit-on employer ?', ['La troisième personne', 'La première personne', 'La deuxième personne', 'Indifféremment toutes'], 0, 'On évite « je » : la note est neutre.'],
            ['À quoi sert la référence (doc. 3) après une idée ?', ['À indiquer le document d’origine', 'À citer une loi', 'À donner une opinion', 'À numéroter les pages'], 0, 'Elle permet au jury de vérifier la fidélité au dossier.'],
            ['Que doit contenir l’introduction ?', ['Amorce, présentation du sujet, problématique et annonce du plan', 'Un avis sur le sujet', 'La conclusion', 'Des citations à la suite'], 0, 'L’introduction cadre le sujet et annonce la démarche.'],
            ['Que risque un candidat qui dépasse la longueur imposée ?', ['Une pénalité', 'Un bonus', 'Rien', 'Une dispense d’oral'], 0, 'Le respect de la longueur est un critère d’évaluation.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les politiques sociales',
          axe: 'Administration et action publique — 3e année',
          lecon: {
            titre: 'Protection sociale, prestations et lutte contre la pauvreté',
            cours: `Les **politiques sociales** regroupent les dispositifs par lesquels la collectivité protège les personnes contre les risques de la vie (maladie, vieillesse, chômage, charges de famille) et lutte contre la pauvreté et l’exclusion.

## Deux logiques historiques
| Modèle | Origine | Principes |
| **Bismarckien** (assurance sociale) | Allemagne, années 1880 | Cotisations des travailleurs, droits liés à l’activité professionnelle, gestion par les partenaires sociaux |
| **Beveridgien** (solidarité nationale) | Rapport Beveridge, 1942 | Couverture universelle, financement par l’impôt, prestations forfaitaires |

La France a bâti son système sur les **ordonnances d’octobre 1945** (Sécurité sociale, Pierre Laroque), d’inspiration bismarckienne, qu’elle a progressivement élargi vers l’universalité (couverture maladie, **CSG** depuis 1991).

## La sécurité sociale
Elle comprend cinq **branches** : maladie, accidents du travail et maladies professionnelles, famille, vieillesse (retraites) et **autonomie** (créée en 2020). Le financement repose sur les **cotisations sociales**, la **CSG** et des impôts et taxes affectés. Depuis la révision constitutionnelle de 1996, le Parlement vote chaque année une **loi de financement de la sécurité sociale (LFSS)**, distincte du budget de l’État. La retraite est organisée en **répartition** : les cotisations des actifs financent les pensions des retraités.

## Prestations contributives et non contributives
- Les prestations **contributives** (assurance) sont liées aux cotisations : pensions de retraite, indemnités journalières, allocation chômage.
- Les prestations **non contributives** (solidarité) répondent à des besoins sous condition de ressources : **RSA** (2009, il remplace le RMI de 1988), **prime d’activité** (2016), **AAH** (allocation aux adultes handicapés), **ASPA** (minimum vieillesse), aides au logement (**APL**, 1977). Le **droit au logement opposable** (loi DALO du 5 mars 2007) permet de saisir une commission puis le tribunal administratif.

Les **allocations familiales** sont versées à partir du deuxième enfant, et la **prestation d’accueil du jeune enfant (PAJE)** aide à la garde. En matière de santé, la **protection universelle maladie** (2016) garantit à toute personne résidente un droit à la prise en charge, et la **complémentaire santé solidaire** (2019) aide les personnes modestes. La loi du 18 décembre 2023 pour le plein emploi a créé **France Travail**, qui accompagne notamment les bénéficiaires du RSA.

## Mesurer la pauvreté
La pauvreté monétaire se mesure par rapport au **niveau de vie médian** : un ménage est pauvre si son niveau de vie est inférieur à **60 %** de la médiane. Le **niveau de vie** est le revenu disponible divisé par le nombre d’**unités de consommation (UC)**, selon l’échelle de l’OCDE modifiée : **1 UC** pour le premier adulte, **0,5** pour chaque autre personne de 14 ans et plus, **0,3** pour chaque enfant de moins de 14 ans. En France, le taux de pauvreté monétaire avoisine 15 %.

## Débats et enjeux
Arbitrage entre **universalité** et **ciblage**, risque de **non-recours** aux droits, effets de seuil, incitation à l’emploi, vieillissement de la population et soutenabilité du financement, rôle de l’**insertion** (accompagnement) à côté du versement.

> Retenir : la protection sociale combine assurance (cotisations) et solidarité (minima sous condition de ressources) ; la pauvreté monétaire se mesure à 60 % du niveau de vie médian.

!> L’erreur classique : diviser le revenu du ménage par le nombre de personnes. Il faut diviser par les unités de consommation.

## Cas pratique
*Situation.* Le niveau de vie médian est de 2 000 euros par mois. Un couple avec deux enfants de moins de 14 ans dispose de 3 150 euros de revenu disponible. Un parent isolé avec un enfant de moins de 14 ans dispose de 1 430 euros.

*Analyse.* Seuil de pauvreté : 60 % × 2 000 = **1 200 euros**. Couple : UC = 1 + 0,5 + 0,3 + 0,3 = 2,1 ; niveau de vie = 3 150 / 2,1 = **1 500 euros**, supérieur au seuil. Parent isolé : UC = 1 + 0,3 = 1,3 ; niveau de vie = 1 430 / 1,3 = **1 100 euros**, inférieur au seuil.

*Conclusion.* Le couple n’est pas pauvre ; le parent isolé est en situation de pauvreté monétaire.`,
          },
          questions: [
            ['Quelle logique caractérise le modèle bismarckien ?', ['L’assurance sociale financée par cotisations', 'La couverture financée uniquement par l’impôt', 'L’absence de protection sociale', 'La charité privée'], 0, 'Les droits sont liés à l’activité professionnelle.'],
            ['Quel rapport de 1942 a inspiré le modèle de solidarité universelle ?', ['Le rapport Beveridge', 'Le rapport Laroque', 'Le rapport Brundtland', 'Le rapport Stiglitz'], 0, 'Beveridge défend une couverture universelle financée par l’impôt.'],
            ['Quand la Sécurité sociale a-t-elle été organisée en France ?', ['Par les ordonnances d’octobre 1945', 'En 1789', 'En 1958 seulement', 'En 2001'], 0, 'Les ordonnances de 1945 ont fondé le système.'],
            ['Quelle branche a été créée en 2020 ?', ['L’autonomie', 'La famille', 'La maladie', 'La vieillesse'], 0, 'Cinquième branche, consacrée à la perte d’autonomie.'],
            ['Que vote le Parlement chaque année pour la sécurité sociale ?', ['La loi de financement de la sécurité sociale', 'Le budget de l’État uniquement', 'Le code de la mutualité', 'Une loi de finances rectificative obligatoire'], 0, 'La LFSS existe depuis la révision constitutionnelle de 1996.'],
            ['Comment fonctionne la retraite en répartition ?', ['Les cotisations des actifs financent les pensions des retraités', 'Chacun finance sa propre pension', 'L’État place l’épargne en bourse', 'Les retraités financent les actifs'], 0, 'C’est un système fondé sur la solidarité entre générations.'],
            ['Le RSA est une prestation…', ['Non contributive, sous condition de ressources', 'Contributive', 'Sans condition', 'Réservée aux retraités'], 0, 'Il relève de la solidarité et remplace le RMI.'],
            ['Que permet la loi DALO du 5 mars 2007 ?', ['Un droit au logement opposable', 'Un permis de construire', 'Un plafonnement des loyers', 'Une aide à la création d’entreprise'], 0, 'Elle permet de saisir une commission puis le tribunal administratif.'],
            ['À quel seuil se situe la pauvreté monétaire ?', ['60 % du niveau de vie médian', '50 % du SMIC', '30 % du revenu moyen', '100 % de la médiane'], 0, 'Un ménage est pauvre si son niveau de vie est inférieur à ce seuil.'],
            ['Combien d’unités de consommation compte un couple avec deux enfants de moins de 14 ans ?', ['2,1', '3', '4', '2,6'], 0, '1 + 0,5 + 0,3 + 0,3 = 2,1.'],
            ['Un ménage de 2,1 UC dispose de 2 940 euros. Quel est son niveau de vie ?', ['1 400 euros', '2 940 euros', '980 euros', '6 174 euros'], 0, '2 940 / 2,1 = 1 400 euros.'],
            ['Le niveau de vie médian est de 1 800 euros. Quel est le seuil de pauvreté à 60 % ?', ['1 080 euros', '900 euros', '1 200 euros', '1 440 euros'], 0, '0,6 × 1 800 = 1 080 euros.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Le secteur sanitaire et social',
          axe: 'Administration et action publique — 3e année',
          lecon: {
            titre: 'Acteurs, établissements, droits des usagers et protection de l’enfance',
            cours: `Le **secteur sanitaire et social** regroupe les structures de santé et celles de l’**action sociale et médico-sociale** (accompagnement des personnes âgées, handicapées, en difficulté sociale, protection de l’enfance). Son droit est largement codifié dans le **Code de l’action sociale et des familles (CASF)** et le Code de la santé publique.

## Les acteurs institutionnels
| Acteur | Rôle |
| **État** | Santé publique, pilotage par les **agences régionales de santé (ARS)**, créées par la loi HPST du 21 juillet 2009 |
| **Départements** | Chefs de file de l’action sociale : **aide sociale à l’enfance (ASE)**, **protection maternelle et infantile (PMI)**, **allocation personnalisée d’autonomie (APA)**, **prestation de compensation du handicap (PCH)**, financement du RSA |
| **Communes** | **Centres communaux d’action sociale (CCAS)**, obligatoires sauf dans les communes de moins de 1 500 habitants |
| **Organismes de sécurité sociale** | Caisse nationale d’assurance maladie, caisses d’allocations familiales |
| **Associations et fondations** | Gestion d’une grande partie des établissements médico-sociaux |

Les **groupements hospitaliers de territoire (GHT)**, institués en 2016, mutualisent les moyens des hôpitaux publics. Les hôpitaux sont financés notamment par la **tarification à l’activité (T2A)**.

## Les établissements et services
Quelques exemples : **EHPAD** (personnes âgées dépendantes), **IME** (instituts médico-éducatifs pour enfants handicapés), **ESAT** (établissements et services d’aide par le travail), **MECS** (maisons d’enfants à caractère social), **CHRS** (centres d’hébergement et de réinsertion sociale). Leur création suppose une **autorisation** délivrée par l’ARS et/ou le président du conseil départemental, souvent à la suite d’un **appel à projets**. Leur qualité est évaluée par la **Haute Autorité de santé (HAS)** selon un référentiel national.

## Les droits des usagers (loi du 2 janvier 2002)
La loi rénovant l’action sociale et médico-sociale place l’usager au centre : respect de la **dignité**, de l’intimité, **libre choix** entre prestations, **consentement éclairé**, accès à l’information, participation à son projet. Les outils sont :
- le **livret d’accueil** et la **charte des droits et libertés** ;
- le **contrat de séjour** ou le document individuel de prise en charge ;
- le **règlement de fonctionnement** ;
- le **conseil de la vie sociale (CVS)** ;
- le **projet d’établissement**.

## Le handicap
La loi du 11 février 2005 pose l’**égalité des droits et des chances** et la **compensation** du handicap. Les **maisons départementales des personnes handicapées (MDPH)** accueillent et orientent. Les employeurs d’au moins vingt salariés ont une **obligation d’emploi de 6 %** de travailleurs handicapés.

## La protection de l’enfance
La loi du 5 mars 2007 réforme la protection de l’enfance et confie au **président du conseil départemental** le recueil des **informations préoccupantes** par la **cellule de recueil (CRIP)**. Deux voies existent : la **protection administrative** (avec l’accord des parents) et la **protection judiciaire** (le juge des enfants ordonne une mesure d’**assistance éducative**, sur le fondement de l’article 375 du Code civil, lorsque la santé, la sécurité ou la moralité d’un mineur sont en danger). En cas de danger grave et immédiat, le **procureur de la République** est saisi.

## Les professionnels et le secret
Assistants de service social, éducateurs spécialisés, conseillers en économie sociale familiale, infirmiers, médecins. Le **secret professionnel** est puni d’**un an d’emprisonnement et de 15 000 euros d’amende** (article 226-13 du Code pénal), sauf dérogation légale : l’article 226-14 autorise notamment le signalement de maltraitances sur mineurs.

> Retenir : le département est le chef de file de l’action sociale, l’ARS pilote la santé, et la loi de 2002 place l’usager au centre.

!> L’erreur classique : confondre information préoccupante et signalement judiciaire. La première est adressée à la CRIP du département ; le second est adressé au procureur en cas de danger grave et immédiat.

## Cas pratique
*Situation.* Une enseignante constate qu’un élève de huit ans arrive souvent sans repas, avec des traces suspectes et se plaint de violences à la maison.

*Analyse.* Le danger pour l’enfant doit être porté à la connaissance du département : elle adresse une **information préoccupante** à la CRIP. Si les faits révèlent un danger grave et immédiat (violences avérées), elle peut saisir directement le **procureur de la République** : le secret professionnel ne lui est pas opposable pour signaler une maltraitance (article 226-14). La protection se mettra en place par la voie administrative si les parents y consentent, sinon par le juge des enfants.

*Conclusion.* Information préoccupante à la CRIP, signalement au procureur en cas de danger grave et immédiat.`,
          },
          questions: [
            ['Quel code rassemble l’essentiel du droit de l’action sociale ?', ['Le Code de l’action sociale et des familles', 'Le Code de commerce', 'Le Code rural', 'Le Code électoral'], 0, 'Le CASF codifie l’action sociale et médico-sociale.'],
            ['Quelle loi a créé les agences régionales de santé ?', ['La loi HPST du 21 juillet 2009', 'La loi de 1901', 'La loi Badinter', 'La loi NOTRe'], 0, 'Les ARS ont été installées en 2010.'],
            ['Quel acteur est chef de file de l’action sociale ?', ['Le département', 'La commune', 'La région', 'L’intercommunalité'], 0, 'Le département pilote ASE, PMI, APA et PCH.'],
            ['Que gère le département parmi ces prestations ?', ['L’APA', 'L’assurance maladie', 'Les retraites de base', 'L’allocation chômage'], 0, 'L’allocation personnalisée d’autonomie est de la compétence du département.'],
            ['Que désigne un EHPAD ?', ['Un établissement d’hébergement pour personnes âgées dépendantes', 'Un centre de formation', 'Un hôpital psychiatrique', 'Une crèche'], 0, 'C’est un établissement médico-social.'],
            ['Quelle loi du 2 janvier 2002 place l’usager au centre de l’action sociale ?', ['La loi rénovant l’action sociale et médico-sociale', 'La loi HPST', 'La loi DALO', 'La loi Hamon'], 0, 'Elle crée notamment le livret d’accueil et le conseil de la vie sociale.'],
            ['Quel outil permet la participation des usagers dans un établissement ?', ['Le conseil de la vie sociale', 'Le tribunal administratif', 'Le conseil de discipline', 'Le comité d’entreprise'], 0, 'Le CVS associe usagers et familles.'],
            ['Quelle loi de 2005 pose l’égalité des droits et des chances des personnes handicapées ?', ['La loi du 11 février 2005', 'La loi du 5 mars 2007', 'La loi du 2 janvier 2002', 'La loi du 21 juillet 2009'], 0, 'Elle crée aussi les MDPH.'],
            ['Quelle est la part d’emploi obligatoire de travailleurs handicapés pour les employeurs d’au moins vingt salariés ?', ['2 %', '6 %', '15 %', '25 %'], 1, 'L’obligation d’emploi est de 6 % de l’effectif.'],
            ['Quelle cellule recueille les informations préoccupantes concernant un enfant ?', ['La CRIP', 'Le CCAS', 'Le CSE', 'La MDPH'], 0, 'La cellule de recueil des informations préoccupantes dépend du président du conseil départemental.'],
            ['Quel juge ordonne une mesure d’assistance éducative ?', ['Le juge des enfants', 'Le juge administratif', 'Le juge d’instruction', 'Le juge aux affaires familiales uniquement'], 0, 'Il intervient sur le fondement de l’article 375 du Code civil.'],
            ['Quelle sanction pénale vise la violation du secret professionnel (article 226-13) ?', ['Un an d’emprisonnement et 15 000 euros d’amende', 'Six mois et 1 500 euros', 'Cinq ans et 375 000 euros', 'Aucune sanction'], 0, 'L’article 226-14 prévoit toutefois des dérogations, notamment pour signaler des maltraitances sur mineurs.'],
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
