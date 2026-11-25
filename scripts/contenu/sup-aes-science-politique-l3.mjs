// SOCIOLOGIE ET SCIENCE POLITIQUE — L3 AES (licence d’administration économique et sociale, 3e année).
// Matière `aes-science-politique`, classe « L3 aes ». Les trois titres de chapitres sont la clé en
// base : un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-science-politique',
  nom: 'Sociologie et science politique',

  titreMigration: 'SOCIOLOGIE ET SCIENCE POLITIQUE L3 AES — SOCIOLOGIE DU TRAVAIL, POLITIQUES PUBLIQUES, RELATIONS INTERNATIONALES (3 chapitres)',

  motif: `Contenu de la matière aes-science-politique de la licence AES,
troisième année (classe « L3 aes »).

Trois chapitres : la sociologie du travail ; les politiques publiques ; les relations internationales.
Chaque chapitre : une leçon rédigée au niveau L3, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L3 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La sociologie du travail',
          axe: 'Sociologie et science politique — 3e année',
          lecon: {
            titre: 'Organisation du travail, acteurs et transformations de l’emploi',
            cours: `La **sociologie du travail** étudie le travail comme rapport social : comment il s’organise, comment il structure les groupes, le pouvoir et les identités, et comment il se transforme.

## Les grands modèles d’organisation
| Modèle | Principes | Période |
| **Taylorisme** | **Organisation scientifique du travail** (Taylor, 1911) : division horizontale (tâches parcellisées) et verticale (séparation conception et exécution), chronométrage, recherche du « one best way », salaire au rendement | Début du XXe siècle |
| **Fordisme** | Chaîne de montage mobile (Ford, 1913), production de masse standardisée, hauts salaires (« five dollars day », 1914) qui permettent la **consommation de masse** | Années 1910 à 1970 |
| **Toyotisme** (ohnisme) | Production à la demande, **juste-à-temps**, **kanban**, qualité à la source, polyvalence des ouvriers | Années 1950 à aujourd’hui |

La crise du modèle fordiste (années 1970) a conduit à la **flexibilité** du travail : flexibilité quantitative (contrats courts, intérim) et fonctionnelle (polyvalence).

## Les grandes approches sociologiques
- **Durkheim** (*De la division du travail social*, 1893) : la division du travail crée une **solidarité organique** fondée sur la complémentarité ; ses dérèglements produisent l’**anomie**.
- **Marx** : le travail salarié est une relation d’exploitation et d’**aliénation**.
- **Weber** : l’organisation moderne est **bureaucratique** (règles écrites, hiérarchie, compétence).
- **Mayo** et l’école des **relations humaines** : les expériences de la Western Electric à Hawthorne (années 1920-1930) montrent que le groupe informel et l’attention portée aux travailleurs influencent la productivité (**effet Hawthorne**).
- **Crozier** (*Le Phénomène bureaucratique*, 1963) : le pouvoir vient du contrôle des **zones d’incertitude**. Avec Friedberg (*L’Acteur et le système*, 1977), il fonde l’**analyse stratégique**.
- **Sainsaulieu** : l’expérience du travail structure les **identités** (fusion, négociation, affinités, retrait).
- **Reynaud** : la **régulation conjointe** résulte de la rencontre entre règles de contrôle (direction) et règles autonomes (salariés).

## Emploi, chômage et relations professionnelles
Le **chômeur au sens du BIT** est une personne sans emploi, disponible dans les quinze jours et qui a effectué une recherche active. Le **taux de chômage** rapporte les chômeurs à la **population active**. La norme du **CDI** coexiste avec des formes particulières d’emploi (CDD, intérim, temps partiel, travail indépendant, plateformes). La Cour de cassation a requalifié en contrat de travail la relation d’un livreur avec une plateforme (arrêt du 28 novembre 2018) et celle d’un chauffeur avec une société de VTC (4 mars 2020). Le **taux de syndicalisation** en France est faible (de l’ordre de 10 %), mais la couverture des salariés par les conventions collectives est très large.

## Santé, inégalités et genre
Le **modèle de Karasek** relie la santé à deux variables : la demande psychologique et la latitude décisionnelle ; une forte demande avec peu d’autonomie constitue le « **job strain** ». Les **risques psychosociaux** (stress, harcèlement, épuisement) sont reconnus comme des enjeux de prévention. Les inégalités entre femmes et hommes se lisent dans la **ségrégation horizontale** (concentration dans certains métiers) et **verticale** (le « plafond de verre » limite l’accès aux postes de direction).

> Retenir : du taylorisme au toyotisme, l’organisation du travail évolue, mais le travail reste un lieu de pouvoir, d’identité et d’inégalités.

!> L’erreur classique : voir dans le taylorisme et le fordisme le même modèle. Le taylorisme organise les tâches ; le fordisme y ajoute la chaîne de montage et la consommation de masse.

## Cas pratique
*Situation.* Une usine découpe la fabrication en gestes simples chronométrés, sépare le bureau des méthodes des ouvriers, verse une prime au rendement et constate un fort absentéisme.

*Analyse.* Les tâches parcellisées, la séparation conception et exécution, le chronométrage et la prime au rendement caractérisent le **taylorisme**. L’absentéisme peut s’interpréter par l’**aliénation** du travail, par le « travail en miettes » de Friedmann, ou par la faible latitude décisionnelle (modèle de Karasek). Une réponse inspirée de l’école des relations humaines ou du toyotisme enrichirait les tâches et consulterait les équipes.

*Conclusion.* L’usine applique le taylorisme et en subit les limites sociales.`,
          },
          questions: [
            ['Quel auteur est associé à l’organisation scientifique du travail (1911) ?', ['Taylor', 'Mayo', 'Crozier', 'Weber'], 0, 'Frederick Taylor a publié Les Principes de l’organisation scientifique du travail.'],
            ['Que désigne la division verticale du travail chez Taylor ?', ['La séparation entre conception et exécution', 'La découpe des tâches en gestes simples', 'La division entre usines', 'La séparation des salaires et des primes'], 0, 'Les tâches de conception reviennent au bureau des méthodes, l’exécution aux ouvriers.'],
            ['Quel élément est caractéristique du fordisme ?', ['La chaîne de montage mobile', 'Le juste-à-temps', 'Le télétravail', 'Le travail à la tâche à domicile'], 0, 'La chaîne de montage, introduite en 1913, permet la production de masse.'],
            ['Quelle idée soutient le toyotisme ?', ['Produire à la demande selon le juste-à-temps', 'Stocker massivement', 'Supprimer la qualité', 'Séparer strictement les tâches'], 0, 'Le kanban et le juste-à-temps limitent les stocks.'],
            ['Quel type de solidarité Durkheim associe-t-il à la division du travail moderne ?', ['La solidarité organique', 'La solidarité mécanique', 'La solidarité familiale', 'La solidarité religieuse'], 0, 'La complémentarité des fonctions crée une solidarité organique.'],
            ['Que désigne l’effet Hawthorne ?', ['L’influence de l’attention portée aux travailleurs sur leur productivité', 'La chute de la productivité due au bruit', 'La hausse des salaires', 'Une loi sur le temps de travail'], 0, 'Les expériences de la Western Electric ont mis en évidence l’importance des relations humaines.'],
            ['Selon Crozier, d’où vient le pouvoir dans une organisation ?', ['Du contrôle des zones d’incertitude', 'Du seul statut hiérarchique', 'Du nombre de diplômes', 'De l’ancienneté uniquement'], 0, 'Celui qui maîtrise une incertitude pertinente dispose d’un pouvoir.'],
            ['Quel auteur propose la régulation conjointe ?', ['Reynaud', 'Taylor', 'Marx', 'Karasek'], 0, 'Reynaud analyse la rencontre des règles de contrôle et des règles autonomes.'],
            ['Quels critères définissent un chômeur au sens du BIT ?', ['Sans emploi, disponible sous quinze jours, en recherche active', 'Inscrit à France Travail', 'Sans emploi depuis plus d’un an', 'Percevant une allocation'], 0, 'Les trois critères doivent être réunis.'],
            ['Il y a 3 millions de chômeurs pour 30 millions d’actifs. Quel est le taux de chômage ?', ['1 %', '3 %', '10 %', '90 %'], 2, '3 / 30 = 0,10, soit 10 %.'],
            ['Que décrit le « job strain » du modèle de Karasek ?', ['Une forte demande psychologique associée à une faible latitude décisionnelle', 'Une faible demande et une forte autonomie', 'Un salaire élevé', 'Un excès de formation'], 0, 'Cette combinaison est source de stress et de risques pour la santé.'],
            ['Que désigne le plafond de verre ?', ['Un obstacle invisible à l’accès des femmes aux postes de direction', 'Un plafond de salaire légal', 'La limite d’âge au travail', 'La hauteur des bâtiments d’usine'], 0, 'Il illustre la ségrégation verticale du marché du travail.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les politiques publiques',
          axe: 'Sociologie et science politique — 3e année',
          lecon: {
            titre: 'Cycle, mise en œuvre, instruments et évaluation',
            cours: `Une **politique publique** est, selon la formule de Meny et Thoenig, un programme d’action gouvernementale dans un secteur de la société ou un espace géographique. L’analyse des politiques publiques cherche à comprendre comment les problèmes sont posés, décidés, mis en œuvre et évalués.

## Le cycle d’une politique publique
Le modèle séquentiel (Lasswell, Jones) découpe l’action en étapes :
1. **identification du problème et mise sur l’agenda** ;
2. **formulation et décision** ;
3. **mise en œuvre** ;
4. **évaluation**, qui peut conduire à ajuster ou à arrêter la politique.

Ce schéma est une simplification : les étapes se chevauchent et s’entremêlent.

## La mise sur l’agenda
Pour John Kingdon, une question accède à l’agenda quand trois courants se rejoignent : le courant des **problèmes**, celui des **solutions** et celui de la **politique** (climat, élections, rapports de force). Cette rencontre s’opère dans une **fenêtre d’opportunité**, que saisissent des **entrepreneurs de politique publique**. Le **modèle de la poubelle** (Cohen, March et Olsen) souligne le caractère souvent contingent des décisions. Sabatier insiste sur les **coalitions de cause** qui s’affrontent autour des idées.

## La mise en œuvre
Pressman et Wildavsky (1973) ont montré que la mise en œuvre est un processus à part entière, souvent source d’écarts. Deux approches s’opposent :
| Approche | Idée |
| **Top-down** | Les objectifs fixés au sommet sont appliqués par les échelons inférieurs ; on mesure l’écart |
| **Bottom-up** | Les agents de terrain, par leurs pratiques, façonnent la politique : les « **bureaucrates de guichet** » de Lipsky (1980) disposent d’un pouvoir discrétionnaire |

## Les instruments d’action publique
Lascoumes et Le Galès (2004) définissent l’instrument comme un dispositif technique et social organisant les rapports entre la puissance publique et les destinataires. On distingue les instruments **législatifs et réglementaires**, **économiques et fiscaux** (taxes, subventions), **conventionnels et incitatifs** (contrats, labels), et **informatifs et communicationnels** (campagnes de prévention).

## Les acteurs : décentralisation et gouvernance
La **décentralisation** transfère des compétences à des collectivités locales dotées de l’autonomie : lois Defferre de 1982-1983, révision constitutionnelle du 28 mars 2003 (« l’organisation décentralisée de la République »), lois MAPTAM (2014) et **NOTRe** (7 août 2015, qui renforce la région dans le développement économique). On parle de **gouvernance multiniveaux** : Union européenne, État, régions, départements, intercommunalités, communes, mais aussi entreprises, associations et experts coproduisent l’action publique.

## L’évaluation
La **LOLF** (loi organique relative aux lois de finances, 2001, appliquée à partir de 2006) a organisé le budget de l’État en **missions, programmes et actions**, avec des indicateurs de performance. Depuis la révision constitutionnelle de 2008, le Parlement **évalue les politiques publiques** (article 24 de la Constitution), assisté par la Cour des comptes (article 47-2). Les critères d’évaluation usuels sont la **pertinence**, la **cohérence**, l’**efficacité** (objectifs atteints), l’**efficience** (résultats rapportés aux moyens) et l’**impact**.

> Retenir : une politique publique naît d’une mise à l’agenda, se transforme en œuvre sur le terrain et s’évalue selon des critères d’efficacité et d’efficience.

!> L’erreur classique : confondre efficacité et efficience. L’efficacité compare les résultats aux objectifs ; l’efficience compare les résultats aux moyens engagés.

## Cas pratique
*Situation.* Un programme d’insertion doté de 2 millions d’euros visait 1 000 bénéficiaires ; 800 personnes ont été accompagnées.

*Analyse.* Efficacité : 800 / 1 000 = **80 %** de l’objectif. Efficience : coût par bénéficiaire = 2 000 000 / 800 = **2 500 euros**, contre 2 000 euros prévus. L’écart appelle une analyse : des coûts mal estimés, ou une mise en œuvre plus difficile sur le terrain (approche bottom-up).

*Conclusion.* L’objectif est atteint à 80 % pour un coût unitaire de 2 500 euros.`,
          },
          questions: [
            ['Qui définit une politique publique comme un programme d’action gouvernementale dans un secteur ou un espace géographique ?', ['Meny et Thoenig', 'Pressman et Wildavsky', 'Lipsky', 'Kingdon'], 0, 'C’est la définition classique de Meny et Thoenig.'],
            ['Quelle est la première étape du cycle d’une politique publique ?', ['Identification du problème et mise sur l’agenda', 'Évaluation', 'Mise en œuvre', 'Abrogation'], 0, 'Un problème doit d’abord être reconnu et inscrit à l’agenda.'],
            ['Quels sont les trois courants de Kingdon ?', ['Problèmes, solutions, politique', 'Droit, économie, société', 'Budget, impôt, dette', 'Local, national, européen'], 0, 'Leur rencontre ouvre une fenêtre d’opportunité.'],
            ['Que désigne la fenêtre d’opportunité ?', ['Le moment où les trois courants se rejoignent et permettent une décision', 'Une réunion annuelle du Parlement', 'Un guichet administratif', 'Une aide financière'], 0, 'Les entrepreneurs de politique publique la saisissent.'],
            ['Quels auteurs ont étudié l’écart entre objectifs et mise en œuvre en 1973 ?', ['Pressman et Wildavsky', 'Lascoumes et Le Galès', 'Cohen et March', 'Crozier et Friedberg'], 0, 'Leur ouvrage Implementation a fondé l’étude de la mise en œuvre.'],
            ['Que désignent les bureaucrates de guichet de Lipsky ?', ['Les agents de terrain qui disposent d’un pouvoir discrétionnaire', 'Les ministres', 'Les juges', 'Les préfets uniquement'], 0, 'Leurs pratiques façonnent concrètement la politique publique.'],
            ['Une subvention ou une taxe est un instrument…', ['Économique et fiscal', 'Informatif', 'Conventionnel', 'Judiciaire'], 0, 'Elle agit sur les comportements par les prix.'],
            ['Quel texte renforce la région dans le développement économique en 2015 ?', ['La loi NOTRe', 'La loi Defferre', 'La loi Badinter', 'La loi Hamon'], 0, 'La loi du 7 août 2015 portant nouvelle organisation territoriale de la République.'],
            ['Que structure la LOLF ?', ['Le budget de l’État en missions, programmes et actions', 'Le code électoral', 'Le droit du travail', 'La fonction publique territoriale'], 0, 'Elle introduit la logique de performance dans le budget.'],
            ['Qu’exprime l’efficience ?', ['Le rapport entre les résultats et les moyens engagés', 'Le seul respect de la loi', 'Le nombre d’agents', 'La popularité du programme'], 0, 'Elle se distingue de l’efficacité, qui compare aux objectifs.'],
            ['Un programme visait 500 bénéficiaires et en a touché 400. Quelle est l’efficacité ?', ['40 %', '80 %', '125 %', '400 %'], 1, '400 / 500 = 0,80, soit 80 % de l’objectif.'],
            ['Un programme de 1 200 000 euros a accompagné 600 personnes. Quel est le coût par bénéficiaire ?', ['720 euros', '2 000 euros', '600 euros', '20 000 euros'], 1, '1 200 000 / 600 = 2 000 euros.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les relations internationales',
          axe: 'Sociologie et science politique — 3e année',
          lecon: {
            titre: 'Théories, acteurs, organisations et sécurité internationale',
            cours: `Les **relations internationales** étudient les interactions entre acteurs au-delà des frontières nationales : États, organisations internationales, entreprises multinationales, ONG, mouvements transnationaux. L’ordre international moderne repose sur la **souveraineté** des États, dont la tradition rattache l’origine aux **traités de Westphalie** de 1648.

## Les grandes théories
| Courant | Idées clés | Auteurs |
| **Réalisme** | Le système est **anarchique** (pas d’autorité supérieure aux États) ; les États recherchent la puissance et la sécurité | Morgenthau (1948) ; Waltz (néoréalisme, 1979) |
| **Libéralisme** | La coopération est possible par les institutions, l’**interdépendance complexe** et la **paix démocratique** | Kant (1795), Keohane, Nye |
| **Constructivisme** | Les identités et les normes comptent ; « l’anarchie est ce que les États en font » | Wendt (1992) |
| **École anglaise** | Les États forment une « société internationale » avec des règles | Bull |
| **Approches critiques** | Le système économique mondial crée des dépendances | Wallerstein (système-monde) |

Le **dilemme de sécurité** (Herz) illustre le réalisme : l’effort d’un État pour se protéger inquiète ses voisins, qui s’arment à leur tour.

## Les structures du système
- **Bipolarité** : de 1947 à 1991, la guerre froide oppose États-Unis et Union soviétique.
- **Unipolarité** puis **multipolarité** : après la disparition de l’URSS (décembre 1991), la puissance des États-Unis domine avant l’affirmation d’autres pôles (Chine, Inde, Union européenne).

## Les organisations internationales
**L’ONU**, créée par la Charte de San Francisco du 26 juin 1945, compte 193 États membres. L’**Assemblée générale** réunit tous les membres (une voix par État). Le **Conseil de sécurité** a la responsabilité principale du maintien de la paix : 15 membres, dont **cinq permanents** (États-Unis, Russie, Chine, France, Royaume-Uni) disposant du **droit de veto**, et dix membres non permanents élus pour deux ans. Une résolution de fond est adoptée avec **neuf voix au moins** sur quinze, sans veto d’un membre permanent ; une abstention n’est pas un veto.

D’autres organisations jouent un rôle majeur : l’**OTAN** (1949, dont l’article 5 organise la défense collective), le **FMI** et la **Banque mondiale** (accords de Bretton Woods, 1944), l’**OMC** (1995, qui succède au GATT de 1947) et les groupes informels comme le **G20**.

## Le droit international
Ses sources sont énumérées à l’article 38 du statut de la **Cour internationale de justice (CIJ)** : conventions, coutume internationale, principes généraux du droit. La CIJ, siégeant à La Haye, juge les différends **entre États** ; la **Cour pénale internationale (CPI)**, créée par le **statut de Rome** (1998, entré en vigueur en 2002), juge des **individus** pour génocide, crimes contre l’humanité, crimes de guerre et crime d’agression.

## Sécurité et armement
La dissuasion nucléaire a stabilisé l’affrontement bipolaire (« équilibre de la terreur »). Le **traité de non-prolifération** (TNP, ouvert à signature en 1968, en vigueur en 1970) vise à limiter l’accès à l’arme nucléaire. Les menaces actuelles incluent le terrorisme, la cybersécurité, les conflits régionaux et les enjeux climatiques.

> Retenir : les théories divergent sur la possibilité de la coopération, mais l’ONU, le droit international et les organisations économiques structurent aujourd’hui la vie internationale.

!> L’erreur classique : croire que l’Assemblée générale de l’ONU peut imposer des sanctions obligatoires. Ses résolutions sont des recommandations ; le Conseil de sécurité adopte les décisions obligatoires.

## Cas pratique
*Situation.* Un projet de résolution du Conseil de sécurité recueille 11 voix pour, 3 abstentions et 1 voix contre, celle de la Chine, membre permanent.

*Analyse.* Il y a plus de neuf voix pour, mais une résolution de fond requiert l’absence de veto d’un membre permanent. La voix contre de la Chine vaut **veto** : le projet n’est pas adopté. Si la Chine s’était abstenue, il aurait été adopté (11 voix, aucun veto).

*Conclusion.* Le projet est rejeté du fait du veto chinois.`,
          },
          questions: [
            ['Quelle est la thèse centrale du réalisme ?', ['Le système international est anarchique et les États recherchent puissance et sécurité', 'Les institutions assurent la paix perpétuelle', 'Les normes construisent seules la réalité', 'Les États n’existent pas'], 0, 'Morgenthau et Waltz insistent sur la structure anarchique du système.'],
            ['Qui a écrit « L’anarchie est ce que les États en font » ?', ['Wendt', 'Waltz', 'Kant', 'Morgenthau'], 0, 'Wendt est le chef de file du constructivisme.'],
            ['Quel auteur est associé à la paix démocratique, dès 1795 ?', ['Kant', 'Hobbes', 'Machiavel', 'Marx'], 0, 'Le Projet de paix perpétuelle de Kant défend des républiques engagées dans la paix.'],
            ['Que désigne le dilemme de sécurité ?', ['L’effort de défense d’un État qui inquiète les autres et nourrit la course aux armements', 'Un conflit entre deux alliés', 'Un impôt de défense', 'L’obligation d’être neutre'], 0, 'Il illustre l’engrenage de la défiance entre États.'],
            ['Quelle période correspond à la bipolarité ?', ['1947-1991', '1914-1918', '1648-1789', '2001-2020'], 0, 'La guerre froide oppose les États-Unis et l’URSS.'],
            ['Quand la Charte des Nations unies a-t-elle été signée à San Francisco ?', ['26 juin 1945', '11 novembre 1918', '14 juillet 1789', '1er janvier 1995'], 0, 'La Charte fonde l’ONU.'],
            ['Combien de membres permanents compte le Conseil de sécurité ?', ['Trois', 'Cinq', 'Dix', 'Quinze'], 1, 'États-Unis, Russie, Chine, France, Royaume-Uni.'],
            ['Combien de voix faut-il au minimum pour adopter une résolution de fond du Conseil de sécurité (sans veto) ?', ['Cinq', 'Huit', 'Neuf', 'Douze'], 2, 'Neuf voix sur quinze, sans veto d’un membre permanent.'],
            ['Un membre permanent s’abstient lors du vote. Que se passe-t-il ?', ['Cela n’empêche pas l’adoption si neuf voix sont réunies', 'C’est un veto', 'Le vote est annulé', 'Le vote doit être recommencé'], 0, 'Seule une voix contre vaut veto.'],
            ['Quelle organisation succède au GATT en 1995 ?', ['L’OMC', 'Le FMI', 'L’OTAN', 'La Banque mondiale'], 0, 'L’Organisation mondiale du commerce a remplacé le GATT.'],
            ['Quelle juridiction juge les différends entre États ?', ['La Cour internationale de justice', 'La Cour pénale internationale', 'La Cour de cassation', 'La Cour des comptes'], 0, 'La CIJ est l’organe judiciaire principal de l’ONU.'],
            ['Quels crimes relèvent de la compétence de la Cour pénale internationale ?', ['Génocide, crimes contre l’humanité, crimes de guerre, crime d’agression', 'Les délits fiscaux', 'Les litiges commerciaux', 'Les différends de frontière'], 0, 'Le statut de Rome de 1998 énumère ces crimes.'],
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
