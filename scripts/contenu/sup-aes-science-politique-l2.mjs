// SOCIOLOGIE ET SCIENCE POLITIQUE — L2 AES (licence d’administration économique et sociale, 2e année).
// Matière `aes-science-politique`, classe « L2 aes ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse).

const brut = {
  slug: 'aes-science-politique',
  nom: 'Sociologie et science politique',

  titreMigration: 'SOCIOLOGIE ET SCIENCE POLITIQUE L2 AES — ORGANISATIONS, VIE POLITIQUE FRANÇAISE, ENJEUX SOCIAUX (3 chapitres)',

  motif: `Contenu de la matière aes-science-politique de la licence AES,
deuxième année (classe « L2 aes »).

Trois chapitres : la sociologie des organisations ; la vie politique française ; les grands enjeux
sociaux contemporains. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 aes'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'La sociologie des organisations',
          axe: 'Sociologie et science politique — 2e année',
          lecon: {
            titre: 'De l’organisation scientifique du travail à l’analyse stratégique',
            cours: `La **sociologie des organisations** étudie la manière dont les organisations (entreprises, administrations, associations) coordonnent l’action de leurs membres, répartissent le pouvoir et gèrent les conflits. Elle s’est construite en réaction aux modèles classiques.

## Les écoles classiques
| Auteur | Idée centrale |
| **Frederick Taylor** (1911) | **Organisation scientifique du travail** : division horizontale (parcellisation des tâches) et verticale (séparation conception et exécution), chronométrage, salaire au rendement. Il y a « une meilleure façon » de faire chaque tâche |
| **Henri Fayol** (1916) | Fonctions de l’administration : **prévoir, organiser, commander, coordonner, contrôler** ; unité de commandement, hiérarchie |
| **Max Weber** | **Bureaucratie** comme forme de domination **légale-rationnelle** : règles écrites, hiérarchie, spécialisation, compétences, impersonnalité |
| **Henry Ford** | **Fordisme** : travail à la chaîne, production de masse, hauts salaires pour créer un marché (modèle T, 1908) |

Ces modèles considèrent l’individu comme un facteur de production motivé par le salaire. Leur limite : l’oubli des relations humaines.

## L’école des relations humaines
**Elton Mayo** mène à la Western Electric (usine de Hawthorne, 1927-1932) des expériences qui montrent que la productivité dépend aussi de l’**attention portée aux salariés**, des groupes informels et du sentiment d’appartenance, et pas seulement des conditions matérielles. L’organisation est aussi un **système social**.

## La rationalité limitée
**Herbert Simon** et **James March** soutiennent que l’individu n’optimise pas : sa **rationalité est limitée** par l’information dont il dispose et ses capacités. Il choisit une solution **satisfaisante** plutôt qu’optimale.

## L’approche contingente
Pour **Burns et Stalker** puis **Lawrence et Lorsch**, il n’existe pas de structure idéale : l’organisation doit s’adapter à son **environnement**. Dans un environnement stable, la structure **mécaniste** (rigide) convient ; dans un environnement instable, la structure **organique** (souple, décentralisée). **Henry Mintzberg** distingue cinq configurations (structure simple, bureaucratie mécaniste, bureaucratie professionnelle, forme divisionnalisée, adhocratie).

## L’analyse stratégique
**Michel Crozier** (*Le phénomène bureaucratique*, 1963) montre que, dans une organisation, les acteurs conservent une **marge de liberté**. Celui qui contrôle une **zone d’incertitude** (compétence, information, relation avec l’environnement, règle) dispose d’un **pouvoir**. Avec **Erhard Friedberg** (*L’acteur et le système*, 1977), il établit que l’acteur est **stratégique** : il poursuit des objectifs, mais à l’intérieur de contraintes organisationnelles. L’organisation est un **système d’action concret** où le pouvoir est une relation d’échange.

## Les évolutions contemporaines
Le **toyotisme** (Taiichi Ohno) remplace la production de masse par le **juste-à-temps**, la qualité totale et la polyvalence ; les **organisations en réseau** et le travail à distance modifient les hiérarchies.

> Retenir : chaque modèle répond à une question différente : comment produire (Taylor), comment administrer (Fayol), comment légitimer l’autorité (Weber), comment motiver (Mayo), comment les acteurs jouent leurs marges (Crozier).

!> L’erreur classique : réduire la bureaucratie de Weber à un défaut. Pour Weber, c’est une forme d’organisation efficace et impersonnelle ; c’est Crozier qui en étudie les **dysfonctionnements**.

## Cas pratique
*Situation.* Dans une usine, seuls deux techniciens de maintenance savent réparer une machine essentielle ; ils refusent de documenter leur méthode, et la direction dépend d’eux pour chaque panne.

*Analyse.* Selon Crozier, ces techniciens contrôlent une **zone d’incertitude** (la compétence rare et non formalisée). Cette maîtrise leur donne un **pouvoir** de négociation dans l’organisation, même sans position hiérarchique. La direction peut le réduire en formalisant le savoir (procédures écrites, formation) ou en le partageant.

*Conclusion.* Le pouvoir dans une organisation ne vient pas seulement de la hiérarchie : il vient aussi de la maîtrise de ce dont les autres dépendent.`,
          },
          questions: [
            ['Quelle idée caractérise l’organisation scientifique du travail de Taylor ?', ['La séparation de la conception et de l’exécution et la parcellisation des tâches', 'La suppression de toute hiérarchie', 'L’autogestion complète', 'Le travail à distance'], 0, 'Taylor cherche « la meilleure façon » de faire chaque tâche, chronométrée et décomposée.'],
            ['Quelles sont les cinq fonctions de l’administration selon Fayol ?', ['Prévoir, organiser, commander, coordonner, contrôler', 'Produire, vendre, acheter, stocker, livrer', 'Planifier, motiver, former, recruter, licencier', 'Prêter, épargner, investir, taxer, rembourser'], 0, 'C’est la liste des fonctions administratives donnée par Fayol en 1916.'],
            ['Quel type de domination caractérise la bureaucratie selon Weber ?', ['Traditionnelle', 'Charismatique', 'Légale-rationnelle', 'Militaire'], 2, 'La bureaucratie repose sur des règles impersonnelles légitimées par la loi.'],
            ['Que montrent les expériences de Hawthorne dirigées par Mayo ?', ['Que l’attention portée aux salariés et les relations de groupe influencent la productivité', 'Que le salaire est le seul facteur de productivité', 'Que le chronométrage suffit', 'Que le travail en équipe est inutile'], 0, 'La dimension sociale et informelle de l’organisation joue un rôle décisif.'],
            ['Que signifie la rationalité limitée d’Herbert Simon ?', ['L’individu choisit une solution satisfaisante faute d’information et de capacités illimitées', 'L’individu ne choisit jamais', 'L’individu est parfaitement informé', 'Les décisions sont toujours irrationnelles'], 0, 'Les décideurs se contentent d’une solution suffisamment bonne.'],
            ['Dans un environnement instable, quelle structure convient le mieux selon Burns et Stalker ?', ['Mécaniste', 'Organique', 'Bureaucratique pure', 'Aucune structure'], 1, 'La structure organique, souple et décentralisée, s’adapte mieux au changement.'],
            ['Qui a écrit Le phénomène bureaucratique (1963) ?', ['Michel Crozier', 'Max Weber', 'Henri Fayol', 'Pierre Bourdieu'], 0, 'Crozier y analyse les dysfonctionnements de la bureaucratie.'],
            ['Qu’appelle-t-on zone d’incertitude chez Crozier ?', ['Un domaine dont la maîtrise donne du pouvoir à celui qui le contrôle', 'Une zone géographique de l’usine', 'Un risque financier', 'Une erreur de gestion'], 0, 'Celui qui contrôle ce dont les autres dépendent dispose d’un pouvoir.'],
            ['Quel ouvrage de Crozier et Friedberg date de 1977 ?', ['L’acteur et le système', 'La distinction', 'Le suicide', 'Économie et société'], 0, 'C’est un texte fondateur de l’analyse stratégique des organisations.'],
            ['Le fordisme repose sur…', ['La chaîne de montage et la production de masse', 'Le juste-à-temps', 'L’artisanat', 'Le travail à domicile'], 0, 'Ford associe standardisation, chaîne et hauts salaires.'],
            ['Le toyotisme est associé…', ['Au juste-à-temps et à la qualité totale', 'À la chaîne de montage rigide', 'Au travail forcé', 'Au chronométrage taylorien exclusif'], 0, 'Taiichi Ohno a conçu un système flexible de production à flux tendus.'],
            ['La bureaucratie de Weber est une forme d’organisation…', ['Fondée sur des règles impersonnelles, une hiérarchie et des compétences', 'Fondée sur le charisme d’un chef', 'Sans règle écrite', 'Fondée sur la coutume uniquement'], 0, 'Elle se caractérise par la rationalité, la hiérarchie et l’impersonnalité.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'La vie politique française',
          axe: 'Sociologie et science politique — 2e année',
          lecon: {
            titre: 'Modes de scrutin, partis, participation et cohabitation',
            cours: `La **vie politique française** s’organise autour des élections, des partis et des institutions de la Ve République. Comprendre les **modes de scrutin** est essentiel : ils déterminent la représentation et façonnent le paysage partisan.

## Les principaux modes de scrutin
| Élection | Mode de scrutin |
| **Présidentielle** | Scrutin **uninominal majoritaire à deux tours** au suffrage universel direct : élu au premier tour si la **majorité absolue des suffrages exprimés** est atteinte ; sinon second tour entre les deux candidats arrivés en tête |
| **Législatives** | Scrutin **uninominal majoritaire à deux tours** dans 577 circonscriptions |
| **Sénatoriales** | Suffrage **indirect** par des grands électeurs ; scrutin majoritaire ou proportionnel selon le département |
| **Européennes** | **Proportionnel de liste**, dans une circonscription nationale unique depuis 2019, avec seuil de 5 % des suffrages exprimés |
| **Municipales** (1 000 habitants et plus) | **Scrutin de liste à deux tours** avec **prime majoritaire** (la moitié des sièges à la liste gagnante, le reste à la proportionnelle) |
| **Régionales** | Scrutin de liste proportionnel à deux tours avec prime majoritaire |

### Les règles des législatives
Au premier tour, un candidat est élu s’il obtient la **majorité absolue des suffrages exprimés** et au moins **25 % des électeurs inscrits**. Pour se maintenir au second tour, il faut avoir obtenu au moins **12,5 % des inscrits**. Au second tour, la majorité relative suffit.

Le scrutin majoritaire favorise les grands partis et la formation de majorités nettes ; la proportionnelle reflète plus fidèlement les courants d’opinion mais fragmente les assemblées.

## Les partis et le système partisan
Un **parti politique** est une organisation durable qui cherche à conquérir le pouvoir et à l’exercer. La Constitution (article 4) leur reconnaît le droit de concourir à l’expression du suffrage. Depuis la Ve République, la vie politique a longtemps été organisée par un clivage **droite-gauche** (**bipolarisation**), puis recomposée en profondeur (montée de partis protestataires, tripartition, effritement des grands partis traditionnels).

Le **financement des partis** est encadré par des lois de 1988, 1990 et 1995 : financement public lié aux résultats électoraux et à la représentation parlementaire, plafonnement des dons, interdiction des dons de personnes morales ; un contrôle est exercé par la Commission nationale des comptes de campagne et des financements politiques.

## La participation et l’abstention
L’**abstention** a progressé aux élections locales et législatives, notamment chez les jeunes et les catégories modestes ; le vote est aussi influencé par l’âge, le diplôme, le territoire, l’intérêt pour la politique. La **parité** a été introduite par la loi du 6 juin 2000, qui impose l’alternance homme-femme sur les listes, et le **cumul des mandats** a été restreint par les lois organiques de 2014, appliquées depuis 2017 : un parlementaire ne peut plus exercer de fonction exécutive locale.

## Quinquennat et cohabitation
Depuis la révision de 2000 et l’**inversion du calendrier électoral** (2001), l’élection présidentielle précède les législatives, ce qui tend à donner au Président une majorité à l’Assemblée. Les **cohabitations** (1986-1988, 1993-1995, 1997-2002) ont opposé un Président à une majorité parlementaire de bord différent. Depuis 2022 et la dissolution de 2024, l’Assemblée est sans majorité absolue pour un seul camp, ce qui oblige à des compromis.

> Retenir : le mode de scrutin n’est jamais neutre : il influence le nombre de partis, la durée des majorités et l’écart entre voix et sièges.

!> L’erreur classique : confondre majorité absolue et majorité relative. La majorité absolue exige plus de la moitié des suffrages exprimés ; la majorité relative suffit pour arriver en tête.

## Cas pratique
*Situation.* Dans une circonscription de 20 000 inscrits, il y a 10 000 suffrages exprimés au premier tour des législatives : A obtient 4 800 voix, B 3 000, C 1 600, D 600.

*Analyse.* A a 48 % des exprimés : pas de majorité absolue, donc personne n’est élu. Le seuil de maintien est de 12,5 % des inscrits, soit 2 500 voix : seuls A et B se maintiennent ; C (1 600) et D (600) sont éliminés. Si A avait obtenu 5 200 voix (52 % des exprimés, soit 26 % des inscrits), il aurait été élu au premier tour, car il aurait franchi les deux seuils.

*Conclusion.* Au premier tour, il faut à la fois la majorité absolue des exprimés et 25 % des inscrits.`,
          },
          questions: [
            ['Quel est le mode de scrutin de l’élection présidentielle ?', ['Proportionnel de liste', 'Uninominal majoritaire à deux tours', 'Indirect par grands électeurs', 'À un seul tour'], 1, 'Un second tour a lieu entre les deux premiers si personne n’a la majorité absolue.'],
            ['Un candidat à la présidentielle est élu au premier tour s’il obtient…', ['La majorité relative', 'La majorité absolue des suffrages exprimés', '25 % des inscrits', 'Les deux tiers des voix'], 1, 'Il faut plus de la moitié des suffrages exprimés.'],
            ['Pour être élu dès le premier tour des législatives, il faut la majorité absolue des exprimés et…', ['10 % des inscrits', '25 % des inscrits', '50 % des inscrits', 'Aucune autre condition'], 1, 'La règle impose au moins 25 % des électeurs inscrits.'],
            ['Quel est le seuil pour se maintenir au second tour des législatives ?', ['5 % des exprimés', '10 % des exprimés', '12,5 % des inscrits', '25 % des inscrits'], 2, 'Il faut avoir obtenu au moins 12,5 % des électeurs inscrits.'],
            ['Dans une circonscription de 20 000 inscrits, quel nombre minimal de voix faut-il pour se maintenir au second tour ?', ['1 250', '2 500', '5 000', '10 000'], 1, '12,5 % de 20 000 = 2 500 voix.'],
            ['Les élections européennes se déroulent…', ['Au scrutin proportionnel de liste', 'Au scrutin uninominal à deux tours', 'Au suffrage indirect', 'Par tirage au sort'], 0, 'Depuis 2019, une circonscription nationale unique et un seuil de 5 %.'],
            ['Quel est le principe de la prime majoritaire aux municipales ?', ['La liste gagnante reçoit la moitié des sièges avant la répartition proportionnelle du reste', 'La liste gagnante reçoit tous les sièges', 'Chaque liste reçoit le même nombre de sièges', 'Le maire est tiré au sort'], 0, 'La prime assure une majorité stable au conseil municipal.'],
            ['Comment sont élus les sénateurs ?', ['Au suffrage universel direct', 'Au suffrage indirect par des grands électeurs', 'Par le Président de la République', 'Par l’Assemblée nationale'], 1, 'Les grands électeurs (élus locaux) désignent les sénateurs.'],
            ['La loi du 6 juin 2000 concerne…', ['La parité sur les listes électorales', 'Le financement des partis', 'Le quinquennat', 'Le référendum d’initiative partagée'], 0, 'Elle a imposé l’alternance de candidats de chaque sexe sur les listes.'],
            ['Qu’est-ce que la cohabitation ?', ['Un Président et un Premier ministre issus d’une majorité de bord politique opposé', 'Un gouvernement d’union nationale', 'Un partage du pouvoir entre l’Assemblée et le Sénat', 'Une alliance entre deux partis'], 0, 'La France a connu trois cohabitations : 1986, 1993 et 1997.'],
            ['Quel effet a eu l’inversion du calendrier électoral à partir de 2001 ?', ['L’élection présidentielle précède les législatives', 'Les législatives précèdent la présidentielle', 'Les deux élections ont lieu le même jour', 'Le Sénat est élu avant l’Assemblée'], 0, 'Cette inversion tend à donner au Président une majorité parlementaire.'],
            ['Le scrutin majoritaire tend à…', ['Favoriser les grands partis et des majorités nettes', 'Garantir une représentation exacte des voix', 'Supprimer les partis', 'Multiplier les partis'], 0, 'Il produit souvent un écart entre le nombre de voix et le nombre de sièges.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'Les grands enjeux sociaux contemporains',
          axe: 'Sociologie et science politique — 2e année',
          lecon: {
            titre: 'Inégalités, pauvreté, vieillissement, genre, numérique et logement',
            cours: `Les sociétés contemporaines affrontent des enjeux qui obligent les politiques publiques à évoluer. Savoir les **mesurer** et les **expliquer** est une compétence essentielle pour le futur cadre de l’administration, de l’entreprise ou du secteur social.

## Les inégalités et la pauvreté
- **Inégalités de revenus** : mesurées par le **rapport interdécile** D9 ÷ D1 (le revenu au-dessus duquel se situent les 10 % les plus aisés divisé par celui en dessous duquel se situent les 10 % les plus modestes) et par le **coefficient de Gini**, compris entre 0 (égalité parfaite) et 1 (inégalité maximale).
- **Pauvreté monétaire** : en France et en Europe, on est pauvre quand le niveau de vie est inférieur à **60 % du niveau de vie médian**. Elle diffère de la **pauvreté en conditions de vie** (privations matérielles) et de la **grande pauvreté**.
- Les **inégalités de patrimoine** sont plus fortes que celles des revenus ; les inégalités **scolaires** et **territoriales** se cumulent.

## Le vieillissement
La part des **65 ans et plus** augmente en raison de l’allongement de l’espérance de vie et de la baisse de la natalité. Conséquences : financement des **retraites** et de la **dépendance**, besoins de santé, évolution du marché du travail. L’**âge légal de départ en retraite** est un enjeu politique majeur.

## L’égalité entre les femmes et les hommes
Les écarts persistent : écart de salaire (en partie lié à la durée du travail, aux métiers et à la carrière), **plafond de verre**, partage inégal des tâches domestiques. Le droit agit : **index de l’égalité professionnelle** (loi du 5 septembre 2018), **loi Rixain** du 24 décembre 2021 (quotas de femmes dans les postes de direction), loi de 2014 pour l’égalité réelle entre les femmes et les hommes.

## Les discriminations et l’intégration
Les **discriminations** (origine, sexe, handicap, âge, lieu de résidence) sont interdites par la loi, notamment par le Code pénal (article 225-1) ; leur mesure passe par les enquêtes et les testings. L’**intégration** désigne un processus d’appartenance à la société, par l’école, le travail, le logement et la citoyenneté.

## Le numérique
La **fracture numérique** a plusieurs dimensions : accès aux équipements, compétences, usages. L’**illectronisme** (difficulté à utiliser les outils numériques) exclut certains publics de services dématérialisés. Le numérique transforme aussi le travail (plateformes, télétravail) et la protection des données (RGPD, 2018).

## Le logement et les territoires
La **loi SRU** (2000) impose à certaines communes un quota de logements sociaux (20 % puis 25 % depuis 2013). La loi **DALO** (2007) crée un **droit au logement opposable**. La **ségrégation spatiale** et l’éloignement entre résidence et emploi aggravent les inégalités.

## Environnement et transition
La **transition écologique** soulève un enjeu de justice : qui paie, qui est protégé, quels emplois évoluent. Le concept de **développement durable** associe efficacité économique, équité sociale et préservation de l’environnement.

> Retenir : un enjeu social se définit par un constat chiffré, des causes multiples et des réponses publiques qui se discutent.

!> L’erreur classique : confondre taux de pauvreté monétaire et nombre de personnes sans domicile. Le premier est un indicateur statistique relatif ; le second décrit une situation de mal-logement extrême.

## Cas pratique
*Situation.* Dans un pays, le niveau de vie médian est de 2 000 euros par mois ; le premier décile (D1) est de 1 000 euros et le neuvième (D9) de 4 000 euros. Une personne dispose de 1 150 euros.

*Analyse.*
- Seuil de pauvreté à 60 % = 2 000 × 0,60 = 1 200 euros : la personne (1 150) est **sous le seuil**.
- Rapport interdécile D9 ÷ D1 = 4 000 ÷ 1 000 = 4 : les plus aisés ont un niveau de vie au moins quatre fois plus élevé que les plus modestes.

*Conclusion.* La pauvreté monétaire est un indicateur relatif : elle dépend de la médiane et non d’un montant absolu.`,
          },
          questions: [
            ['Quel est le seuil de pauvreté monétaire utilisé en France et en Europe ?', ['40 % du niveau de vie médian', '60 % du niveau de vie médian', '60 % du niveau de vie moyen', '100 % du SMIC'], 1, 'Le seuil est de 60 % du niveau de vie médian.'],
            ['Le niveau de vie médian est de 2 000 euros. Quel est le seuil de pauvreté à 60 % ?', ['1 000 euros', '1 200 euros', '1 400 euros', '1 600 euros'], 1, '2 000 × 0,60 = 1 200 euros.'],
            ['Que mesure le rapport interdécile D9 ÷ D1 ?', ['L’écart entre le niveau de vie des plus aisés et des plus modestes', 'Le taux de chômage', 'La croissance du PIB', 'Le taux d’épargne'], 0, 'Il compare le seuil des 10 % les plus aisés à celui des 10 % les plus modestes.'],
            ['D1 = 1 000 euros et D9 = 4 000 euros. Quel est le rapport interdécile ?', ['3', '4', '5', '0,25'], 1, '4 000 ÷ 1 000 = 4.'],
            ['Le coefficient de Gini est compris entre…', ['0 et 1', '0 et 100 %', '−1 et 1', '1 et 10'], 0, '0 correspond à l’égalité parfaite et 1 à l’inégalité maximale.'],
            ['Que désigne l’illectronisme ?', ['La difficulté à utiliser les outils numériques', 'Une panne d’électricité', 'Une loi sur les données', 'L’interdiction d’Internet'], 0, 'C’est une forme d’exclusion liée au numérique.'],
            ['Que prévoit la loi SRU de 2000 ?', ['Un quota de logements sociaux dans certaines communes', 'La suppression des loyers', 'Un impôt sur le patrimoine', 'La gratuité du logement étudiant'], 0, 'Elle impose un seuil de logements sociaux pour certaines communes (20 % puis 25 % depuis 2013).'],
            ['Que crée la loi DALO de 2007 ?', ['Un droit au logement opposable', 'Un droit de vote local', 'Une nouvelle taxe d’habitation', 'Une aide au permis de conduire'], 0, 'Le droit au logement devient opposable à l’État dans les conditions prévues par la loi.'],
            ['Que vise la loi Rixain du 24 décembre 2021 ?', ['Des quotas de femmes dans les postes de direction des grandes entreprises', 'La retraite à 60 ans', 'La gratuité des crèches', 'La réforme de l’assurance chômage'], 0, 'Elle fixe des objectifs de représentation des femmes parmi les cadres dirigeants.'],
            ['Le plafond de verre désigne…', ['Les obstacles invisibles freinant l’accès des femmes aux postes élevés', 'Une limite de température', 'Un plafond de salaire légal', 'Une règle de construction'], 0, 'Ces freins sont culturels et organisationnels, sans interdiction formelle.'],
            ['La pauvreté monétaire est un indicateur…', ['Relatif, calculé par rapport à la médiane', 'Absolu, identique partout', 'Sans lien avec les revenus', 'Fondé sur le patrimoine uniquement'], 0, 'Le seuil évolue avec le niveau de vie médian du pays.'],
            ['Le développement durable associe…', ['Efficacité économique, équité sociale et préservation de l’environnement', 'Croissance et profit uniquement', 'Décroissance et pauvreté', 'Protection des frontières'], 0, 'Ces trois dimensions sont indissociables dans la définition du développement durable.'],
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
