// HISTOIRE ANCIENNE — L1 HISTOIRE (licence d’histoire, 1re année).
// Matière `hist-ancienne`, classe « L1 histoire ». Les quatre titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'hist-ancienne',
  nom: 'Histoire ancienne',

  titreMigration: 'HISTOIRE ANCIENNE L1 HISTOIRE — CITÉS GRECQUES, ATHÈNES, ROME RÉPUBLICAINE, SOURCES (4 chapitres)',

  motif: `Contenu de la matière hist-ancienne de la licence d’histoire,
première année (classe « L1 histoire »).

Quatre chapitres : le monde grec des cités ; Athènes et la démocratie au Ve siècle ;
Rome, de la royauté à la République ; les sources de l’histoire ancienne. Chaque chapitre :
une leçon rédigée au niveau L1, terminée par un cas pratique résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L1 histoire'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'Le monde grec des cités',
          axe: 'Histoire ancienne — 1re année',
          lecon: {
            titre: 'Des cités sans État grec : la polis et ses rivalités',
            cours: `Le monde grec n’a jamais formé un État unique. Il est une mosaïque de plusieurs centaines de **cités** (**poleis**), indépendantes, réparties autour de la mer Égée puis, par la colonisation, sur tout le pourtour de la Méditerranée et de la mer Noire. Ce qui les unit est culturel : une langue (avec ses dialectes), des sanctuaires communs (Delphes, Olympie), des jeux, des mythes partagés. Ce qui les sépare est politique : chaque cité a ses lois, son armée, ses fêtes.

## La polis : une communauté de citoyens
La polis associe un **centre urbain** (l’**asty**, souvent dominé par une acropole), un territoire agricole (la **chôra**) et surtout un **corps civique** : les citoyens, qui décident ensemble et combattent ensemble. Les femmes, les étrangers et les esclaves en sont exclus. Les cités sont de petite taille : la plupart comptent quelques milliers de citoyens ; Athènes, qui fait exception, en réunit plusieurs dizaines de milliers.

## Les grandes étapes
| Période | Repères | Traits majeurs |
| Époque archaïque | VIIIe-VIe siècle av. J.-C. | Naissance des cités, alphabet, colonisation, hoplites, tyrannies |
| Époque classique | Ve-IVe siècle av. J.-C. | Guerres médiques, hégémonies d’Athènes puis de Sparte et de Thèbes |
| Époque hellénistique | de 323 à 31 av. J.-C. | Royaumes issus de l’empire d’Alexandre |

## La colonisation
Du VIIIe au VIe siècle, des cités fondent des **apoikiai** (colonies de peuplement) : Cumes et Syracuse en Occident, Marseille (Massalia, vers 600 av. J.-C., fondée par des Phocéens), Byzance sur le Bosphore. Causes : manque de terres, tensions sociales, recherche de métaux et de blé. La colonie devient une cité indépendante de sa métropole, avec laquelle elle garde des liens religieux.

## La révolution hoplitique et les tyrannies
Le combat en **phalange**, fondé sur l’**hoplite** (fantassin lourdement armé qui paie lui-même son équipement), donne un poids politique à la classe moyenne des propriétaires. Dans plusieurs cités, un **tyran** prend le pouvoir en s’appuyant sur les mécontents (Pisistrate à Athènes au VIe siècle). Le mot ne porte pas, à l’origine, de jugement moral : il désigne un pouvoir personnel acquis hors des règles.

## Deux modèles : Athènes et Sparte
**Sparte** est une cité dirigée par deux rois, une assemblée d’Anciens (la **gérousia**) et cinq **éphores** élus chaque année. Les citoyens à part entière, les **Égaux** (homoioi), vivent de domaines cultivés par les **hilotes**, population asservie, tandis que les **périèques** sont des hommes libres sans droits politiques. Athènes développe au contraire la démocratie (chapitre suivant).

## Les guerres médiques et leurs suites
Les cités d’Asie Mineure se révoltent contre la domination perse en 499. **Marathon** (490) voit la victoire des Athéniens sur le corps expéditionnaire de Darius. En 480 av. J.-C., Xerxès envahit la Grèce : résistance aux **Thermopyles**, victoire navale de **Salamine**, puis victoire terrestre de **Platées** en 479. En 478, Athènes prend la tête de la **ligue de Délos**, alliance maritime qui se transforme en empire athénien.

## La guerre du Péloponnèse
De 431 à 404 av. J.-C., Athènes et sa ligue affrontent Sparte et ses alliés. Athènes capitule en 404. La Grèce du IVe siècle connaît des hégémonies successives (Sparte, puis Thèbes après sa victoire de **Leuctres** en 371), jusqu’à la victoire de Philippe II de Macédoine à **Chéronée** en 338.

> Parler de « Grèce » est commode, mais il faut penser en pluriel : des cités rivales qui se reconnaissent pourtant comme grecques.

!> L’erreur classique : réduire la Grèce à Athènes. Athènes est une cité atypique, par sa taille, son empire et son régime ; la plupart des cités étaient des oligarchies ou des régimes aristocratiques.

## Cas pratique
*Sujet problématisé.* « Le monde grec des cités : unité ou division ? »

*Analyse.* Des facteurs d’unité existent : la langue, les sanctuaires panhelléniques, les jeux (les Jeux olympiques, dont la tradition place le début en 776 av. J.-C.), les mythes. Des facteurs de division s’y opposent : autonomie de chaque polis, rivalités pour l’hégémonie (ligue de Délos contre ligue du Péloponnèse), régimes différents, guerres incessantes. Face à l’ennemi perse en 480-479, l’unité demeure partielle : seule une minorité de cités combat les Perses.

*Conclusion.* Le monde grec est une civilisation commune sans unité politique ; c’est cette tension, plus que l’uniformité, qui le caractérise. Un plan en deux parties (ce qui unit, ce qui divise) s’impose, avec une nuance dans la conclusion.`,
          },
          questions: [
            ['Que désigne le mot polis ?', ['Une cité, communauté de citoyens avec son territoire', 'Un roi grec', 'Une flotte de guerre', 'Un sanctuaire panhellénique'], 0, 'La polis est la cité-État : un centre urbain, un territoire et un corps de citoyens.'],
            ['Quelle cité est fondée vers 600 av. J.-C. par des Phocéens ?', ['Syracuse', 'Marseille (Massalia)', 'Byzance', 'Cumes'], 1, 'Massalia est une colonie phocéenne, fondée vers 600 av. J.-C.'],
            ['Quel combattant est au cœur de la phalange ?', ['L’hoplite', 'Le hilote', 'Le stratège', 'L’éphore'], 0, 'L’hoplite est un fantassin lourdement armé, qui finance son équipement.'],
            ['À Sparte, qui sont les hilotes ?', ['Les deux rois', 'Les magistrats annuels', 'Une population asservie qui cultive les terres', 'Des marchands étrangers'], 2, 'Les hilotes travaillent la terre au profit des citoyens spartiates.'],
            ['Quelle bataille de 490 av. J.-C. voit les Athéniens vaincre les Perses ?', ['Salamine', 'Platées', 'Marathon', 'Leuctres'], 2, 'Marathon (490) est la première grande victoire grecque sur Darius.'],
            ['Quelle victoire navale de 480 av. J.-C. brise la flotte de Xerxès ?', ['Chéronée', 'Salamine', 'Délos', 'Aigos Potamos'], 1, 'Salamine est la victoire de la flotte grecque conduite par Thémistocle.'],
            ['La ligue de Délos, fondée en 478, a pour chef…', ['Sparte', 'Thèbes', 'Athènes', 'Corinthe'], 2, 'Athènes la dirige et en fait progressivement son empire.'],
            ['Quelles dates délimitent la guerre du Péloponnèse ?', ['490-479', '431-404', '371-338', '508-462'], 1, 'Elle oppose Athènes et Sparte de 431 à 404 av. J.-C.'],
            ['Les colonies grecques (apoikiai) restaient politiquement soumises à leur métropole.', ['Vrai', 'Faux'], 1, 'La colonie devenait une cité indépendante, liée à sa métropole par des liens religieux seulement.'],
            ['Quel événement de 338 av. J.-C. met fin à l’indépendance des cités grecques face à la Macédoine ?', ['La bataille de Leuctres', 'La bataille de Chéronée', 'La paix de Callias', 'La fondation de Byzance'], 1, 'À Chéronée, Philippe II bat Athènes et Thèbes.'],
            ['Quel terme désigne, à l’origine, un pouvoir personnel pris hors des règles, sans connotation morale ?', ['Oligarchie', 'Isonomie', 'Tyrannie', 'Éphorie'], 2, 'Le tyran est d’abord celui qui s’empare du pouvoir sans y avoir droit, ce qui n’implique pas toujours la cruauté.'],
            ['Pourquoi la coalition grecque de 480-479 ne prouve-t-elle pas l’unité politique de la Grèce ?', ['Toutes les cités y participent', 'Une partie seulement des cités combat les Perses', 'Sparte combat les Athéniens à cette date', 'Les Grecs n’ont pas de langue commune'], 1, 'Seule une minorité de cités rejoint la résistance : l’unité reste partielle.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Athènes et la démocratie au Ve siècle',
          axe: 'Histoire ancienne — 1re année',
          lecon: {
            titre: 'Le pouvoir du dèmos : institutions et limites de la démocratie athénienne',
            cours: `La **démocratie** (de **dèmos**, le peuple, et **kratos**, le pouvoir) est un régime où le corps des citoyens exerce directement le pouvoir. Athènes en fait au Ve siècle av. J.-C. un système cohérent, très différent de nos démocraties représentatives.

## Les étapes de la construction
- **Solon (archonte en 594)** : abolit l’esclavage pour dettes, répartit les citoyens en classes censitaires selon leur fortune ; il pose les bases d’un accès aux charges selon la richesse et non plus la seule naissance.
- **Pisistrate** et ses fils (tyrannie, VIe siècle) : le pouvoir personnel, mais le cadre des institutions subsiste.
- **Clisthène (508-507)** : réorganise la cité en **dèmes**, regroupés en **dix tribus** qui mêlent les régions ; il crée une **boulè de 500** membres et passe, selon la tradition, pour l’inventeur de l’**ostracisme**.
- **Éphialtès (462)** : retire à l’Aréopage l’essentiel de ses pouvoirs politiques.
- **Périclès** (stratège réélu presque sans interruption jusqu’à sa mort en 429) : instaure une indemnité, le **misthos**, pour les fonctions publiques, qui permet aux citoyens modestes d’y participer.

## Les institutions
| Institution | Composition | Rôle |
| **Ecclésia** | Tous les citoyens, réunis sur la colline de la Pnyx | Vote les lois et décrets, la guerre et la paix |
| **Boulè** | 500 membres (50 par tribu), tirés au sort pour un an | Prépare les affaires de l’Ecclésia, contrôle l’administration |
| **Héliée** | 6 000 jurés tirés au sort | Tribunal populaire |
| **Stratèges** | 10, élus pour un an, rééligibles | Commandement militaire et influence politique |
| **Archontes** | 9, désormais tirés au sort | Fonctions surtout religieuses et judiciaires |

Deux principes dominent : l’**isonomie** (égalité devant la loi) et le **tirage au sort**, jugé démocratique, alors que l’élection est jugée plus aristocratique. Les stratèges, élus, échappent à la règle, car la guerre demande de la compétence.

## Qui est citoyen ?
Après la loi de 451 attribuée à Périclès, il faut être né de **père et de mère athéniens**. Sont exclus de la citoyenneté : les **femmes** (qui ont un statut civil mais aucun droit politique), les **métèques** (étrangers résidents, soumis à l’impôt et au service militaire), et les **esclaves**. Les citoyens sont de l’ordre de quelques dizaines de milliers de personnes, minorité de la population totale.

## L’ostracisme
Chaque année, l’assemblée pouvait décider de tenir un vote : si au moins 6 000 voix se portaient sur des noms inscrits sur des tessons (**ostraka**), celui qui en avait le plus était exilé pour **dix ans**, sans perte de ses biens. C’est un moyen de désamorcer les rivalités.

## Forces et limites
L’Athènes de Périclès a un rayonnement considérable : théâtre, philosophie, Parthénon. Mais la démocratie repose sur l’exclusion d’une large partie des habitants et sur la domination exercée sur l’empire. Elle connaît des ruptures : les oligarchies de 411 et de 404-403 (régime des Trente), vite renversées. La démocratie est rétablie en 403.

> La démocratie athénienne est directe, participative et exclusive : tous les citoyens gouvernent, mais le corps des citoyens est restreint.

!> L’erreur classique : dire qu’à Athènes « tout le monde vote ». Femmes, métèques et esclaves sont exclus ; et la démocratie directe n’a pas de représentants élus, hors les stratèges.

## Cas pratique
*Document.* L’oraison funèbre prononcée par Périclès en 431 en l’honneur des premiers morts de la guerre est rapportée par l’historien Thucydide (livre II). Précaution de méthode : le texte est une reconstruction de Thucydide, qui précise lui-même qu’il en a rendu le sens général.

*Analyse.* Le texte célèbre un régime où le pouvoir appartient au plus grand nombre, où chacun est égal devant la loi et où le mérite compte. C’est un discours d’éloge, prononcé dans une circonstance précise, à destination de citoyens.

*Conclusion.* Le document informe sur l’image que la démocratie athénienne veut donner d’elle-même. Il faut le confronter aux limites du régime (exclusion des femmes, esclavage, domination de l’empire) pour éviter un commentaire naïf.`,
          },
          questions: [
            ['Que signifie le mot démocratie ?', ['Le pouvoir des riches', 'Le pouvoir du peuple', 'Le pouvoir d’un seul', 'Le pouvoir des prêtres'], 1, 'Dèmos désigne le peuple et kratos le pouvoir.'],
            ['Quel réformateur organise Athènes en dèmes et en dix tribus vers 508-507 ?', ['Solon', 'Clisthène', 'Éphialtès', 'Périclès'], 1, 'Clisthène brise les anciennes solidarités régionales et crée la boulè de 500 membres.'],
            ['Combien de membres compte la boulè athénienne ?', ['100', '300', '500', '6 000'], 2, 'Cinquante membres par tribu, soit 500, tirés au sort pour un an.'],
            ['Où se réunit habituellement l’Ecclésia ?', ['Sur l’Acropole', 'Sur la colline de la Pnyx', 'À Delphes', 'Au Pirée'], 1, 'L’assemblée du peuple siège sur la Pnyx.'],
            ['Quel est le rôle du misthos instauré sous Périclès ?', ['Un impôt sur les métèques', 'Une indemnité pour l’exercice de fonctions publiques', 'Une taxe sur le blé', 'Un tribut des alliés'], 1, 'Il permet aux citoyens pauvres de siéger sans perdre leurs revenus.'],
            ['Quelle magistrature est élue, et non tirée au sort ?', ['La boulè', 'Les juges de l’Héliée', 'Les stratèges', 'Les jurés'], 2, 'On élit les stratèges, car la guerre demande de la compétence.'],
            ['Qui est exclu de la citoyenneté athénienne ?', ['Les fils de père et de mère athéniens', 'Les métèques, les femmes et les esclaves', 'Les artisans', 'Les paysans de l’Attique'], 1, 'La citoyenneté est réservée aux hommes adultes nés de père et de mère athéniens.'],
            ['Que vise l’ostracisme ?', ['Sanctionner un crime de sang', 'Exiler pour dix ans un citoyen jugé trop puissant', 'Condamner à mort les traîtres', 'Confisquer les biens d’un étranger'], 1, 'Il exile dix ans sans confiscation des biens, pour désamorcer les rivalités.'],
            ['La démocratie athénienne est une démocratie représentative.', ['Vrai', 'Faux'], 1, 'Elle est directe : les citoyens votent eux-mêmes en assemblée, hors stratèges élus.'],
            ['Quel régime oligarchique est renversé en 403 ?', ['Les Trente', 'Les Dix', 'Les Cinq Cents', 'Les Éphores'], 0, 'Le régime des Trente tombe, et la démocratie est rétablie en 403.'],
            ['Pourquoi l’oraison funèbre de Périclès doit-elle être maniée avec précaution ?', ['Elle est inventée par Hérodote', 'Elle est rapportée par Thucydide, qui en reconstruit le sens', 'Elle date de l’époque romaine', 'Elle a été gravée sur pierre'], 1, 'Thucydide la rédige et en donne le sens général : ce n’est pas un procès-verbal.'],
            ['Quel organe tribunal populaire compte 6 000 jurés tirés au sort ?', ['L’Aréopage', 'L’Héliée', 'La gérousia', 'La boulè'], 1, 'L’Héliée est le grand tribunal populaire d’Athènes.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Rome : de la royauté à la République',
          axe: 'Histoire ancienne — 1re année',
          lecon: {
            titre: 'De Romulus à Zama : naissance et expansion de la res publica',
            cours: `Rome naît sur les collines du Latium, au bord du Tibre. La tradition fixe sa fondation à **753 av. J.-C.** par **Romulus** : il s’agit d’une date légendaire, que l’archéologie corrige en partie (occupation de sites dès le IXe-VIIIe siècle). L’historien distingue toujours la tradition et ce que les sources permettent d’établir.

## La royauté
Selon la tradition, sept rois se succèdent, dont plusieurs d’origine étrusque (les Tarquins). Le dernier, **Tarquin le Superbe**, est chassé en **509 av. J.-C.** : date traditionnelle de la naissance de la **République**. La monarchie est alors honnie : Rome refuse un pouvoir personnel permanent.

## Les institutions républicaines
| Institution | Rôle |
| **Consuls** (2) | Magistrats suprêmes, élus pour un an, collégiaux, détenant l’imperium |
| **Sénat** | Assemblée d’anciens magistrats : conseille, contrôle les finances, dirige la politique étrangère |
| **Comices** | Assemblées du peuple qui votent les lois et élisent les magistrats |
| **Tribuns de la plèbe** | Protègent les plébéiens, disposent du droit de veto |
| **Dictateur** | Nommé pour six mois en cas de crise grave |

Le **cursus honorum** est la succession des charges : questure, édilité, préture, consulat, la censure étant un sommet. La **collégialité**, l’**annalité** (durée d’un an) et la responsabilité devant le peuple limitent les risques de pouvoir personnel.

## Patriciens et plébéiens
Les **patriciens**, membres de familles anciennes, détiennent d’abord le monopole des magistratures et des sacerdoces. Les **plébéiens** s’organisent et obtiennent par étapes :
- la création des **tribuns de la plèbe** après la sécession de 494 ;
- la **loi des XII Tables** (vers 451-450), première mise par écrit du droit romain ;
- les **lois liciniennes-sextiennes** (367) ouvrant le consulat aux plébéiens ;
- la **loi Hortensia** (287) qui donne aux décisions de l’assemblée de la plèbe force de loi pour tous.

Autour de ces ordres s’établit un réseau de dépendance, la **clientèle** : le client apporte son soutien à son patron, qui le protège.

## La conquête de l’Italie et de la Méditerranée
Rome soumet le Latium, puis l’Italie centrale et méridionale : guerres **samnites**, victoire sur **Pyrrhus** à Bénévent (275). Elle s’en tient à une politique de **colonies** et d’**alliances** inégales avec les peuples italiens.

Les **guerres puniques** l’opposent à Carthage :
- première guerre (264-241) : Rome devient puissance navale et acquiert la Sicile ;
- deuxième guerre (218-201) : Hannibal franchit les Alpes, remporte **Cannes** (216), mais est vaincu par Scipion à **Zama** (202) ;
- troisième guerre (149-146) : Carthage est détruite en 146, la même année que Corinthe.

À partir de là, Rome domine la Méditerranée occidentale et s’engage en Orient.

## Une République aristocratique
L’élite sénatoriale gouverne : la **nobilitas** monopolise de fait le consulat. Le régime repose sur un équilibre que Polybe, historien grec du IIe siècle av. J.-C., décrit comme une **constitution mixte** (monarchie, aristocratie, démocratie combinées).

> La République romaine se définit par la peur du pouvoir d’un seul : annalité et collégialité en sont les garde-fous.

!> L’erreur classique : confondre la date légendaire de 753 avec une date établie, ou faire de la République une démocratie. Elle est largement aristocratique.

## Cas pratique
*Sujet.* « Comment la plèbe obtient-elle l’égalité politique à Rome (Ve-IIIe siècle av. J.-C.) ? »

*Analyse.* Un plan chronologique et thématique : (1) la lutte pour la protection (tribuns, 494) et pour le droit écrit (XII Tables) ; (2) la conquête des magistratures (lois liciniennes-sextiennes en 367) ; (3) l’égalité complète des décisions (loi Hortensia en 287).

*Conclusion.* L’égalité juridique est réelle, mais une nouvelle élite patricio-plébéienne, la nobilitas, accapare le pouvoir : l’égalité politique reste limitée par la richesse et la clientèle.`,
          },
          questions: [
            ['Quelle date la tradition donne-t-elle à la fondation de Rome ?', ['753 av. J.-C.', '509 av. J.-C.', '264 av. J.-C.', '146 av. J.-C.'], 0, 'La fondation par Romulus est datée de 753 : date légendaire, non établie.'],
            ['Quel événement marque, selon la tradition, le début de la République ?', ['La mort de César', 'Le renvoi de Tarquin le Superbe en 509', 'La bataille de Zama', 'La loi Hortensia'], 1, 'La chute du dernier roi en 509 av. J.-C. ouvre la République.'],
            ['Combien de consuls sont élus chaque année ?', ['Un', 'Deux', 'Trois', 'Dix'], 1, 'Les consuls sont deux, élus pour un an : collégialité et annalité.'],
            ['Quel rôle ont les tribuns de la plèbe ?', ['Commander les légions', 'Protéger les plébéiens et opposer leur veto', 'Rédiger les lois', 'Présider le Sénat'], 1, 'Leur personne est inviolable et leur veto peut bloquer une mesure.'],
            ['Que représente la loi des XII Tables ?', ['La première mise par écrit du droit romain', 'Le partage des terres conquises', 'La création du consulat', 'L’abolition de l’esclavage'], 0, 'Vers 451-450, le droit est publié pour être connu de tous.'],
            ['Quelle mesure de 367 av. J.-C. ouvre le consulat aux plébéiens ?', ['La loi Hortensia', 'Les lois liciniennes-sextiennes', 'La loi Gabinia', 'Les lois agraires des Gracques'], 1, 'Elles prévoient qu’un des deux consuls peut être plébéien.'],
            ['Quelle bataille de 202 av. J.-C. met fin à la deuxième guerre punique ?', ['Cannes', 'Pydna', 'Zama', 'Actium'], 2, 'Scipion y bat Hannibal.'],
            ['En quelle année Carthage est-elle détruite ?', ['264 av. J.-C.', '202 av. J.-C.', '146 av. J.-C.', '31 av. J.-C.'], 2, 'La troisième guerre punique s’achève en 146 par la destruction de Carthage.'],
            ['La dictature romaine est une magistrature exceptionnelle limitée à six mois.', ['Vrai', 'Faux'], 0, 'Le dictateur est nommé en cas de crise grave et doit déposer son pouvoir au terme.'],
            ['Quel historien grec décrit la République romaine comme une constitution mixte ?', ['Hérodote', 'Polybe', 'Thucydide', 'Plutarque'], 1, 'Polybe, au IIe siècle av. J.-C., analyse l’équilibre entre consuls, Sénat et peuple.'],
            ['Que désigne le cursus honorum ?', ['La liste des consuls', 'L’ordre de succession des charges publiques', 'Le recensement des citoyens', 'Un code de lois'], 1, 'Questure, édilité, préture, consulat : l’ordre de progression des magistratures.'],
            ['Pourquoi la date de 753 n’est-elle pas utilisable comme un fait établi ?', ['Elle vient d’une tradition légendaire, corrigée par l’archéologie', 'Elle est contestée par la Grèce', 'Elle est postérieure à Auguste', 'Elle date la chute de Troie'], 0, 'Les sources littéraires tardives datent la fondation selon un récit légendaire.'],
          ],
        },

        // ---------------------------------------------------------------- 4
        {
          titre: 'Les sources de l’histoire ancienne',
          axe: 'Histoire ancienne — 1re année',
          lecon: {
            titre: 'Textes, pierres, monnaies : comment connaît-on l’Antiquité ?',
            cours: `L’historien de l’Antiquité travaille sur des sources **rares, lacunaires et souvent tardives**. Il doit croiser des documents de nature différente et savoir ce que chacun peut dire. La **critique des sources** est le fondement du métier.

## Les grandes familles de sources
| Type | Exemples | Ce qu’elles apportent |
| **Littéraires** | Hérodote, Thucydide, Polybe, Tite-Live, Plutarque | Récits, discours, points de vue d’auteurs |
| **Épigraphiques** | Inscriptions sur pierre ou bronze : décrets, lois, épitaphes | Documents officiels et vie quotidienne |
| **Papyrologiques** | Papyrus d’Égypte : contrats, lettres, comptes | La vie administrative et privée |
| **Numismatiques** | Monnaies | Économie, pouvoirs émetteurs, images de propagande |
| **Archéologiques** | Ruines, objets, céramiques, ossements | Habitat, techniques, échanges |
| **Iconographiques** | Peintures, reliefs, vases | Représentations, pratiques religieuses |

## Les auteurs : connaître leur situation
- **Hérodote** (Ve siècle av. J.-C.) raconte les guerres médiques et enquête (historia signifie « enquête ») ; on lui reproche des récits invraisemblables, mais il distingue ce qu’il a vu de ce qu’il rapporte.
- **Thucydide** (mort vers 400) écrit la guerre du Péloponnèse dont il est contemporain ; il a été stratège et exilé après l’échec d’Amphipolis (424).
- **Polybe** (IIe siècle av. J.-C.), Grec otage à Rome, cherche à expliquer l’essor de la puissance romaine.
- **Tite-Live**, qui écrit sous Auguste, rédige une histoire de Rome « depuis la fondation de la Ville » : il travaille sur des sources parfois légendaires pour les premiers siècles.
- **Plutarque** (Ier-IIe siècle apr. J.-C.), auteur des **Vies parallèles**, veut dégager des portraits moraux plus que reconstituer un déroulé.

## L’épigraphie
Les **inscriptions** sont des sources de première main, gravées à l’époque. Un décret athénien, une loi romaine, une épitaphe donnent des informations sans filtre d’historien. Mais elles sont conservées par hasard, souvent fragmentaires, et doivent être restituées, datées, interprétées.

## L’archéologie et les sciences d’appui
La **stratigraphie** (les couches se superposent, les plus profondes sont les plus anciennes), la **typologie** de la céramique, la **dendrochronologie** (datation par les cernes du bois) et la **datation au carbone 14** permettent de situer des vestiges. L’**archéologie** apporte ce que les textes taisent : habitat, alimentation, échanges.

## La critique des sources : les questions à poser
1. **Qui** est l’auteur, quelle est sa situation sociale et politique ?
2. **Quand** écrit-il, par rapport aux faits ?
3. **Pour qui** et pour quoi (propagande, éloge, enquête, leçon morale) ?
4. **Comment** sait-il ce qu’il raconte (témoin, source orale, écrit) ?
5. Quelles **autres sources** confirment ou contredisent ?

> Une source n’est ni vraie ni fausse : elle renseigne sur ce qu’elle dit, et sur celui qui le dit.

!> L’erreur classique : traiter un récit tardif comme un témoignage direct. Tite-Live écrit sept siècles après la fondation légendaire de Rome ; ses récits des origines sont des traditions à interroger.

## Cas pratique
*Situation.* On dispose d’un récit littéraire de la bataille de Salamine (480) et de décrets athéniens gravés sur pierre au IVe siècle qui s’y réfèrent.

*Analyse.* Le récit, rédigé après les événements, offre du détail mais reflète la mémoire athénienne. L’inscription est un document d’archive, mais d’une époque postérieure aux faits : sa fiabilité sur la bataille elle-même est discutable, sa valeur est grande sur la mémoire civique. Il faut croiser avec l’archéologie (fouilles sous-marines, épaves) et les récits non athéniens.

*Conclusion.* La reconstruction passe par la confrontation des sources : aucune ne suffit seule, et c’est le croisement qui produit un récit solide, avec ses incertitudes dites.`,
          },
          questions: [
            ['Que signifie le mot grec historia chez Hérodote ?', ['Récit légendaire', 'Enquête', 'Prière', 'Loi'], 1, 'Historia désigne d’abord une enquête.'],
            ['Quel auteur est contemporain de la guerre du Péloponnèse dont il écrit l’histoire ?', ['Tite-Live', 'Thucydide', 'Plutarque', 'Polybe'], 1, 'Thucydide en est le témoin et l’acteur.'],
            ['Quel auteur écrit sous Auguste une histoire de Rome depuis sa fondation ?', ['Polybe', 'Hérodote', 'Tite-Live', 'Xénophon'], 2, 'Tite-Live rédige Ab Urbe condita sous Auguste.'],
            ['Que désigne l’épigraphie ?', ['L’étude des monnaies', 'L’étude des inscriptions', 'L’étude des papyrus', 'L’étude des plantes'], 1, 'Elle étudie les inscriptions gravées sur pierre, bronze et autres supports.'],
            ['Quelle science étudie les monnaies anciennes ?', ['La numismatique', 'La papyrologie', 'La dendrochronologie', 'La typologie'], 0, 'La numismatique étudie monnaies et médailles.'],
            ['Que permet la stratigraphie ?', ['Lire les inscriptions', 'Dater des couches de fouille selon leur superposition', 'Traduire les textes grecs', 'Dater uniquement le bois'], 1, 'Les couches les plus profondes sont, en principe, les plus anciennes.'],
            ['Pourquoi Plutarque est-il à manier avec précaution ?', ['Il écrit des siècles après et cherche des portraits moraux', 'Il est contemporain de tous les faits', 'Il n’écrit qu’en latin', 'Il invente tous ses sujets'], 0, 'Ses Vies sont tardives et destinées à instruire par l’exemple.'],
            ['Une inscription est une source de première main si elle est gravée à l’époque des faits.', ['Vrai', 'Faux'], 0, 'Elle est un document produit à l’époque, mais sa conservation est aléatoire.'],
            ['Quelle question n’est pas centrale en critique externe et interne d’une source ?', ['Qui en est l’auteur ?', 'Quand a-t-elle été produite ?', 'Pour quel public ?', 'Combien coûte son impression moderne ?'], 3, 'La critique interroge auteur, date, public et fiabilité, pas le prix d’une édition.'],
            ['Quelle méthode date le bois par l’étude de ses cernes ?', ['La dendrochronologie', 'La typologie', 'La stratigraphie', 'La papyrologie'], 0, 'Les cernes d’arbres forment des séries comparables et datables.'],
            ['Quel avantage principal des papyrus d’Égypte ?', ['Ils transmettent des documents du quotidien : contrats, lettres, comptes', 'Ils racontent les guerres médiques', 'Ils décrivent la Rome royale', 'Ils sont tous littéraires'], 0, 'Le climat sec de l’Égypte les conserve, ce qui donne accès à la vie administrative et privée.'],
            ['Un récit rédigé plusieurs siècles après les faits est…', ['Plus fiable qu’un témoin', 'Une source à croiser et à interroger, notamment sur ses propres sources', 'Toujours faux', 'Sans intérêt'], 1, 'Un récit tardif n’est pas écarté mais confronté à d’autres sources.'],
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
