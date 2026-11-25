// SOCIOLOGIE DE L’ÉDUCATION ET DE LA CULTURE — L2 SOCIO (licence de sociologie, 2e année).
// Matière `socio-education-culture`, classe « L2 socio ». Les trois titres de chapitres sont la clé en base :
// un titre modifié dans le cursus doit l’être ici à l’identique.
//
// CONVENTION DE LA MAISON : aucun bloc de code délimité par des accents graves (le validateur de
// seed-contenu.mjs les refuse), aucun signe dollar dans le cours.

const brut = {
  slug: 'socio-education-culture',
  nom: 'Sociologie de l’éducation et de la culture',

  titreMigration: 'SOCIOLOGIE DE L’ÉDUCATION ET DE LA CULTURE L2 SOCIO — ÉCOLE ET REPRODUCTION, PRATIQUES CULTURELLES, DÉVIANCE (3 chapitres)',

  motif: `Contenu de la matière socio-education-culture de la licence de sociologie,
deuxième année (classe « L2 socio »).

Trois chapitres : l’école et la reproduction sociale ; les pratiques culturelles ; la déviance
selon Becker. Chaque chapitre : une leçon rédigée au niveau L2, terminée par un cas pratique
résolu, et 12 questions.`,

  blocs: [
    {
      niveaux: ['L2 socio'],
      positionDepart: 1,
      chapitres: [
        // ---------------------------------------------------------------- 1
        {
          titre: 'L’école et la reproduction sociale',
          axe: 'Sociologie de l’éducation et de la culture — 2e année',
          lecon: {
            titre: 'Héritiers, deux réseaux, codes linguistiques, démocratisation et effets d’attentes',
            cours: `La **sociologie de l’éducation** étudie la place de l’école dans la société, ses effets sur les trajectoires et la manière dont elle traite les inégalités sociales. Au XXe siècle, l’idée dominante est celle d’une école méritocratique qui corrige les inégalités de naissance. Les travaux sociologiques des années 1960-1970 la remettent en cause.

## Le rapport Coleman et le poids de la famille
Le rapport **Coleman** (*Equality of Educational Opportunity*, 1966), commandé aux États-Unis, constate que les différences de résultats entre élèves dépendent davantage de leur milieu familial que des moyens des établissements. C’est un point de départ de la question « l’école fait-elle une différence ? ».

## Bourdieu et Passeron : reproduction
Dans *Les Héritiers* (1964) puis *La Reproduction* (1970), **Pierre Bourdieu** et **Jean-Claude Passeron** montrent que l’école valorise la culture des classes dominantes (« arbitraire culturel » présenté comme universel). Les enfants de familles cultivées possèdent déjà ce capital culturel : l’école le récompense comme un « don ». Les enfants des classes populaires sont éliminés, souvent de manière **différée** (ils restent longtemps dans le système mais dans des filières dévalorisées). L’**action pédagogique** impose cet arbitraire par une **violence symbolique**.

## Baudelot et Establet : les deux réseaux
**Christian Baudelot** et **Roger Establet**, dans *L’École capitaliste en France* (1971), soutiennent que l’école se divise en **deux réseaux** : primaire-professionnel (PP) pour les enfants du peuple, secondaire-supérieur (SS) pour les enfants de la bourgeoisie. L’école assurerait la reproduction des classes de manière plus nette encore. Cette thèse, produite à une époque où le collège unique n’existait pas (1975, réforme Haby), a été nuancée par la massification.

## Bowles et Gintis : le principe de correspondance
**Samuel Bowles** et **Herbert Gintis** (*Schooling in Capitalist America*, 1976) avancent un **principe de correspondance** : l’organisation scolaire (hiérarchie, discipline, notes comme récompenses extrinsèques) prépare à l’organisation du travail capitaliste.

## Les codes linguistiques de Bernstein
**Basil Bernstein** (1971) distingue le **code restreint** (langage implicite, lié au contexte, usuel dans le milieu populaire) et le **code élaboré** (langage explicite, abstrait, valorisé par l’école). L’école demande le second, ce qui avantage les élèves qui l’ont acquis hors de l’école. **Bernard Lahire**, dans *Culture écrite et inégalités scolaires* (1993), étudie ainsi le rapport à l’écrit comme variable familiale.

## La démocratisation : quantitative ou qualitative ?
Depuis les années 1950, la **massification** fait croître la durée des études. Mais s’agit-il d’une vraie **démocratisation** ? **Pierre Merle** (*La Démocratisation de l’enseignement*, 2002) parle de **démocratisation ségrégative** : l’accès s’élargit, mais les filières se hiérarchisent et les enfants des classes populaires se concentrent dans les moins valorisées. **Marie Duru-Bellat** (*Les Inégalités sociales à l’école*, 2002) analyse aussi le rôle de l’orientation et des attentes des familles.

Pour comparer les chances de réussite, on peut utiliser le **rapport de chances** (*odds ratio*) : rapport entre les cotes (proportion de réussite sur proportion d’échec) de deux groupes.

## Les effets d’attentes
**Robert Rosenthal** et **Lenore Jacobson** (*Pygmalion in the Classroom*, 1968) soutiennent que les attentes d’un enseignant influencent les performances d’élèves étiquetés comme prometteurs (**effet Pygmalion**) ; les résultats expérimentaux ont été discutés, mais l’idée a nourri les travaux sur les interactions scolaires. **François Dubet** (*L’École des chances*, 2004) distingue une égalité **des places** (réduire les écarts entre positions) d’une égalité **des chances** (concurrence équitable pour des places inégales).

| Auteur | Idée clé | Ouvrage |
|---|---|---|
| Bourdieu, Passeron | Arbitraire culturel, élimination différée | Les Héritiers (1964) |
| Baudelot, Establet | Deux réseaux de scolarisation | L’École capitaliste en France (1971) |
| Bowles, Gintis | Principe de correspondance | Schooling in Capitalist America (1976) |
| Bernstein | Codes restreint et élaboré | Class, Codes and Control (1971) |
| Merle | Démocratisation ségrégative | 2002 |

!> L’erreur classique : opposer Bourdieu et Boudon comme si l’un niait les inégalités. Les deux les constatent ; ils divergent sur l’explication (habitus et domination pour l’un, choix rationnels pour l’autre).

## Cas pratique
*Exemple fictif.* Dans une cohorte, 80 % des enfants de cadres obtiennent le baccalauréat général, contre 40 % des enfants d’ouvriers.

*Calcul.* Rapport des proportions : 80 / 40 = 2. Cote des enfants de cadres : 0,8 / 0,2 = 4. Cote des enfants d’ouvriers : 0,4 / 0,6 ≈ 0,67. Rapport de chances : 4 / 0,67 = 6.

*Lecture.* La proportion est deux fois plus élevée, mais le rapport de chances est de 6 : l’écart apparaît plus fort. Il faut préciser la mesure utilisée, car elle ne dit pas la même chose.`,
          },
          questions: [
            ['Quels auteurs publient Les Héritiers en 1964 ?', ['Bourdieu et Passeron', 'Baudelot et Establet', 'Bowles et Gintis', 'Rosenthal et Jacobson'], 0, 'Ils montrent le rôle du capital culturel dans la réussite universitaire.'],
            ['Quelle thèse défendent Baudelot et Establet dans L’École capitaliste en France (1971) ?', ['L’école comporte deux réseaux, PP et SS, selon l’origine sociale', 'L’école supprime les inégalités', 'Le mérite est le seul facteur', 'L’école est inutile'], 0, 'Ils décrivent deux réseaux de scolarisation reproduisant les classes.'],
            ['Qu’est-ce que le principe de correspondance de Bowles et Gintis ?', ['L’organisation scolaire prépare à l’organisation capitaliste du travail', 'Les diplômes correspondent aux emplois', 'Les notes correspondent aux capacités', 'La classe correspond à la famille'], 0, 'Hiérarchie, discipline et notes préparent à la division du travail.'],
            ['Que distingue Bernstein en 1971 ?', ['Code restreint et code élaboré', 'Capital et travail', 'Habitus et champ', 'Anomie et intégration'], 0, 'L’école valorise le code élaboré, explicite et abstrait.'],
            ['Qu’appelle-t-on démocratisation ségrégative ?', ['Un accès élargi, mais des filières hiérarchisées selon l’origine sociale', 'Une exclusion totale des classes populaires', 'La suppression de la sélection', 'Une école réservée aux élites'], 0, 'Pierre Merle l’analyse dans La Démocratisation de l’enseignement (2002).'],
            ['Que désigne l’effet Pygmalion ?', ['L’influence des attentes d’un enseignant sur les performances des élèves', 'La compétition entre élèves', 'L’effet de la taille des classes', 'L’influence de la télévision'], 0, 'Rosenthal et Jacobson l’ont popularisé en 1968.'],
            ['Que constate le rapport Coleman de 1966 ?', ['Le milieu familial pèse plus que les moyens des établissements sur les résultats', 'Les moyens des écoles expliquent tout', 'Les inégalités ont disparu', 'Les professeurs n’ont aucun effet'], 0, 'C’est un point de départ du débat sur l’effet de l’école.'],
            ['Quelle distinction Dubet propose-t-il dans L’École des chances (2004) ?', ['Égalité des places et égalité des chances', 'Égalité de droit et égalité de fait', 'Égalité des sexes et égalité des âges', 'Égalité des revenus et du patrimoine'], 0, 'Il oppose réduire les écarts entre positions à garantir une concurrence équitable.'],
            ['Un rapport de chances (odds ratio) compare…', ['Les cotes de réussite de deux groupes', 'Les moyennes de deux notes', 'Les effectifs de deux classes', 'Les salaires de deux emplois'], 0, 'La cote est le rapport entre la proportion de réussite et la proportion d’échec.'],
            ['Pour Bourdieu et Passeron, l’école neutralise les inégalités de capital culturel.', ['Vrai', 'Faux'], 1, 'Elle valorise la culture dominante et les reconduit.'],
            ['Dans l’exemple du cours (80 % contre 40 % de bacheliers généraux), quelle est la cote des enfants de cadres ?', ['4', '0,8', '2', '6'], 0, '0,8 divisé par 0,2 donne 4.'],
            ['Dans une cohorte, 60 % des enfants de A et 30 % des enfants de B réussissent. Quel est le rapport des proportions ?', ['2', '30', '0,5 en faveur de A', '3'], 0, '60 divisé par 30 donne 2.'],
          ],
        },

        // ---------------------------------------------------------------- 2
        {
          titre: 'Les pratiques culturelles',
          axe: 'Sociologie de l’éducation et de la culture — 2e année',
          lecon: {
            titre: 'Légitimité, omnivorisme, dissonances et démocratisation de la culture',
            cours: `La sociologie des **pratiques culturelles** étudie qui fréquente quoi (théâtre, musées, lecture, musique, télévision, internet) et ce que ces goûts disent de la société : hiérarchies sociales, légitimité, âge, genre, diplôme, territoire.

## Les enquêtes
L’enquête **Pratiques culturelles des Français**, menée par le ministère de la Culture depuis **1973** (renouvelée à intervalles de huit à dix ans), est la référence statistique. Elle montre à la fois la persistance de grandes différences de pratique selon le diplôme et la catégorie sociale, et des évolutions (déclin de la lecture de livres et de la presse imprimée, essor des écrans et du numérique).

## Bourdieu et la légitimité
Dans *La Distinction* (1979), **Pierre Bourdieu** soutient que les goûts sont des marqueurs de classe, organisés par une **hiérarchie des légitimités** : à la **culture légitime** (musique savante, grands musées, littérature consacrée), s’opposent la culture moyenne et la culture populaire. Le **goût de luxe** (liberté à l’égard de la nécessité) des classes dominantes, la **bonne volonté culturelle** des classes moyennes (aspiration à la culture légitime, avec un capital incomplet), le **goût de nécessité** des classes populaires. Consommer de la culture légitime procure des **profits de distinction**.

Cette lecture a été produite à partir d’enquêtes du début des années 1960 et de 1967-1968. Elle correspond à la France de l’époque et à un haut degré de légitimité de la culture savante.

## L’omnivorisme
**Richard Peterson** (1992, avec Albert Simkus puis Roger Kern en 1996) observe aux États-Unis que les groupes les plus élevés ne se contentent plus de goûts « snobs » exclusifs : ils sont **omnivores**, c’est-à-dire éclectiques, et mêlent culture savante et culture populaire. Le **capital culturel** prend alors la forme d’une capacité d’apprécier des formes variées. **Olivier Donnat** (*Les Français face à la culture : de l’exclusion à l’éclectisme*, 1994) observe une évolution comparable en France. **Philippe Coulangeon** (*Les Métamorphoses de la distinction*, 2011) discute la pertinence du modèle de Bourdieu aujourd’hui : la distinction se déplace de ce qu’on consomme à la manière de le consommer et à l’étendue du répertoire.

## Lahire et les dissonances culturelles
**Bernard Lahire**, dans *La Culture des individus* (2004), conteste l’homogénéité des goûts : un même individu a souvent des pratiques **dissonantes** (aimer l’opéra et la variété, lire des romans savants et regarder des émissions populaires). Le **profil culturel** est plus souvent mixte que « cohérent ». L’analyse doit descendre à l’échelle des individus et des contextes.

## Culture populaire et légitimité
**Richard Hoggart** (*La Culture du pauvre*, 1957) décrit la culture ouvrière britannique avec une attention ethnographique. **Claude Grignon** et **Jean-Claude Passeron** (*Le Savant et le populaire*, 1989) mettent en garde contre deux pièges : le **misérabilisme** (voir la culture populaire comme simple manque) et le **populisme** (la célébrer comme autonome et indépendante de la domination). **Thorstein Veblen** (*Théorie de la classe de loisir*, 1899) avait analysé la consommation ostentatoire comme moyen d’afficher son rang.

## Démocratisation culturelle
La politique de **démocratisation culturelle** (lancée dans les années 1960 avec André Malraux, ministre des Affaires culturelles) visait à rendre accessibles les œuvres au plus grand nombre. Les enquêtes montrent que l’accès a progressé en volume mais que les écarts selon le diplôme demeurent importants : le **capital culturel** et le **diplôme** restent les premiers facteurs. D’où des débats sur la **démocratie culturelle** (reconnaissance de toutes les pratiques).

| Auteur | Thèse | Ouvrage |
|---|---|---|
| Bourdieu | Goûts = marqueurs de classe, légitimité | La Distinction (1979) |
| Peterson | Élites omnivores | Articles 1992 et 1996 |
| Lahire | Dissonances individuelles | La Culture des individus (2004) |
| Coulangeon | Distinction déplacée | Les Métamorphoses de la distinction (2011) |

!> L’erreur classique : conclure que l’omnivorisme supprime la distinction. Il la transforme : ce qui distingue, c’est l’étendue du répertoire et la manière d’apprécier.

## Cas pratique
*Exemple fictif.* Dans une enquête, 30 % des cadres supérieurs sont allés au théâtre dans l’année, contre 6 % des ouvriers. Les cadres sont 20 % de l’échantillon et les ouvriers 25 %.

*Calcul.* Rapport des taux : 30 / 6 = 5. Écart : 30 − 6 = 24 points. Sur un échantillon de 1 000 personnes, 200 cadres dont 60 spectateurs, 250 ouvriers dont 15 spectateurs.

*Lecture.* Les cadres supérieurs fréquentent cinq fois plus le théâtre que les ouvriers. Ce résultat est compatible avec Bourdieu, mais il ne dit rien des pratiques non mesurées (musique, jeux vidéo), où Lahire nous invite à regarder les dissonances.`,
          },
          questions: [
            ['Quel ouvrage de 1979 analyse les goûts comme marqueurs de classe ?', ['La Distinction', 'La Culture des individus', 'Le Savant et le populaire', 'La Culture du pauvre'], 0, 'Bourdieu y étudie le jugement de goût.'],
            ['Qu’appelle-t-on omnivorisme culturel ?', ['Des goûts éclectiques mêlant culture savante et populaire, typiques des classes élevées', 'Un refus de toute culture', 'Une pratique unique et intense', 'Une alimentation variée'], 0, 'Peterson l’observe aux États-Unis dans les années 1990.'],
            ['Quel auteur publie La Culture des individus en 2004 ?', ['Bernard Lahire', 'Philippe Coulangeon', 'Olivier Donnat', 'Richard Hoggart'], 0, 'Il met en avant les dissonances culturelles individuelles.'],
            ['Que désigne le goût de nécessité chez Bourdieu ?', ['Le goût des classes populaires, ajusté à la contrainte', 'Le goût des classes dominantes pour le luxe', 'Un goût artistique d’avant-garde', 'Un goût d’enfant'], 0, 'Il s’oppose au goût de luxe des classes dominantes.'],
            ['Depuis quand l’enquête Pratiques culturelles des Français est-elle menée ?', ['1973', '1945', '1990', '2008'], 0, 'Elle est menée par le ministère de la Culture depuis 1973.'],
            ['Quels sont les deux pièges décrits par Grignon et Passeron ?', ['Le misérabilisme et le populisme', 'L’élitisme et l’égalitarisme', 'Le relativisme et le dogmatisme', 'Le cynisme et la naïveté'], 0, 'Le Savant et le populaire (1989) les critique.'],
            ['Quel auteur a décrit la consommation ostentatoire en 1899 ?', ['Thorstein Veblen', 'Pierre Bourdieu', 'Richard Peterson', 'Basil Bernstein'], 0, 'La Théorie de la classe de loisir en fait un moyen d’afficher son rang.'],
            ['Quelle idée résume la critique de Lahire à Bourdieu ?', ['Les individus ont des goûts souvent dissonants et non homogènes', 'Les goûts ne dépendent pas du tout de la société', 'Il n’y a pas de légitimité culturelle', 'La classe sociale est la seule variable'], 0, 'Le profil culturel individuel est souvent mixte.'],
            ['Dans l’exemple du cours (30 % contre 6 % de spectateurs), quel est le rapport des taux ?', ['5', '24', '0,2', '36'], 0, '30 divisé par 6 donne 5.'],
            ['Pour Coulangeon, la distinction culturelle a disparu avec l’omnivorisme.', ['Vrai', 'Faux'], 1, 'Elle se déplace vers l’étendue du répertoire et la manière de consommer.'],
            ['Un cadre qui adore l’opéra et la variété populaire illustre surtout…', ['Les dissonances culturelles (Lahire)', 'Le goût de nécessité', 'La misère culturelle', 'La bonne volonté culturelle'], 0, 'Un même individu cumule souvent des pratiques de légitimités différentes.'],
            ['Sur 1 000 enquêtés, 250 ouvriers dont 6 % sont allés au théâtre : combien de spectateurs ouvriers ?', ['15', '6', '60', '150'], 0, '250 multiplié par 0,06 donne 15.'],
          ],
        },

        // ---------------------------------------------------------------- 3
        {
          titre: 'La déviance : Becker',
          axe: 'Sociologie de l’éducation et de la culture — 2e année',
          lecon: {
            titre: 'Outsiders en détail : types de déviants, carrières, entrepreneurs de morale et débats',
            cours: `Ce chapitre approfondit la théorie de la déviance de **Howard Becker** (1928-2023), exposée dans *Outsiders* (1963 ; traduction française, 1985). L’idée centrale (la déviance comme résultat d’une réaction sociale) est connue ; on s’intéresse ici à la construction de l’argument, à ses outils et à ses discussions.

## Les théories concurrentes
Avant Becker, la déviance est expliquée de plusieurs façons :
| Courant | Idée | Auteur |
|---|---|---|
| Fonctionnaliste | Le crime est normal et peut être utile | Durkheim (1895) |
| Anomie | Écart entre buts culturels et moyens légitimes | Merton (1938) |
| Association différentielle | La déviance s’apprend dans les groupes | Sutherland (1939) |
| Sous-culture | Les groupes de jeunes forment des valeurs alternatives | Cohen (*Delinquent Boys*, 1955) |
| Contrôle social | Les liens sociaux retiennent de la déviance | Hirschi (1969) |

Becker les prolonge et les déplace : il ne cherche plus pourquoi certains individus transgressent, mais comment un acte devient **catégorisé** comme déviant.

## Quatre types de comportement
Becker croise deux critères : l’individu **enfreint ou non** la règle, et il est **perçu ou non** comme déviant.
| | Obéit à la règle | Enfreint la règle |
|---|---|---|
| Perçu comme déviant | Faussement accusé | Déviant pur |
| Non perçu comme déviant | Conforme | Déviant secret |

La déviance est donc une propriété de la **relation** entre un acte et les réactions des autres.

## Les carrières déviantes
Dans le chapitre sur le fumeur de marijuana (issu d’un article de 1953, « Becoming a Marihuana User »), Becker montre que l’usage se **apprend** en trois étapes : apprendre la technique, apprendre à percevoir les effets, apprendre à les trouver agréables. La motivation suit la pratique, au lieu de la précéder. Il étudie aussi les **musiciens de danse** de Chicago, dont les valeurs s’opposent à celles des « caves » (*squares*), le public non musicien.

La **carrière déviante** comporte des étapes : un acte initial (parfois non intentionnel), l’**étiquetage public**, puis l’entrée dans un **groupe déviant** organisé, qui donne des justifications et des techniques. **Edwin Lemert** (1951) avait distingué la **déviance primaire** (acte initial, souvent toléré ou rationalisé) et la **déviance secondaire** (réorganisation de l’identité en réponse à la réaction sociale).

## Les entrepreneurs de morale
Les règles sont créées par des **entrepreneurs de morale**, qui font campagne pour édicter une norme (les **créateurs de normes**) puis des **appliquants** qui la font respecter. Becker analyse le **Marihuana Tax Act** (1937) : le Bureau fédéral des stupéfiants, dirigé par Harry Anslinger, a contribué à faire adopter la loi, tout en y trouvant un intérêt d’organisation. **Joseph Gusfield** (*Symbolic Crusade*, 1963) avait étudié la prohibition américaine de l’alcool comme croisade symbolique de groupes protestants ruraux défendant leur statut.

## Les statistiques de la déviance
Un corollaire méthodologique : les **statistiques policières** mesurent aussi l’activité des institutions, non seulement celle des délinquants. **Aaron Cicourel** (*The Social Organization of Juvenile Justice*, 1968) montre que la police et les tribunaux construisent les catégories de délinquance selon le milieu des jeunes. On parle de **chiffre noir** pour les infractions non connues des autorités, mesurées par les **enquêtes de victimation**.

## Les critiques
- **Alvin Gouldner** (1968) reproche à Becker de prendre le parti des « sans-pouvoir » ; Becker répond dans « De quel côté sommes-nous ? » (1967) que prendre parti est inévitable et qu’il faut le dire.
- On reproche à la théorie de **sous-estimer les causes** de l’acte initial (motifs, contexte), et de ne pas expliquer les actes que tout le monde réprouve (violence grave).
- **Michel Foucault**, dans *Surveiller et punir* (1975), aborde la prison comme un dispositif de pouvoir : proche par l’attention aux institutions, mais d’inspiration différente.

!> L’erreur classique : croire que Becker nie la réalité des actes ou leur gravité. Il affirme que « déviant » est une catégorie appliquée par des agents, et qu’il faut étudier son application.

## Cas pratique
*Exemple fictif.* Dans un lycée, quatre élèves : A triche à l’examen et est surpris ; B triche et n’est pas surpris ; C n’a pas triché mais est accusé à tort ; D n’a pas triché et n’est pas inquiété.

*Classement.* A : déviant pur ; B : déviant secret ; C : faussement accusé ; D : conforme.

*Analyse.* Après sa sanction, A est surveillé, ses camarades le tiennent à distance : l’étiquette commence à structurer son identité (déviance secondaire de Lemert). Pour mesurer la triche réelle, les sanctions ne suffisent pas : il faudrait un questionnaire anonyme (le chiffre noir).`,
          },
          questions: [
            ['Quel auteur distingue déviance primaire et déviance secondaire ?', ['Edwin Lemert', 'Émile Durkheim', 'Robert Merton', 'Travis Hirschi'], 0, 'Lemert (1951) décrit la réorganisation de l’identité après la réaction sociale.'],
            ['Dans la typologie de Becker, qui est « faussement accusé » ?', ['Celui qui obéit à la règle mais est perçu comme déviant', 'Celui qui enfreint la règle sans être vu', 'Celui qui enfreint la règle et est vu', 'Celui qui obéit et n’est pas inquiété'], 0, 'C’est la case « obéit, perçu comme déviant ».'],
            ['Quel est le « déviant secret » ?', ['Celui qui enfreint la règle sans être perçu comme déviant', 'Celui qui obéit mais est accusé', 'Celui qui est condamné', 'Celui qui n’enfreint rien'], 0, 'Il enfreint sans que l’étiquette lui soit appliquée.'],
            ['Quelles sont les trois étapes de l’apprentissage de l’usage de la marijuana selon Becker ?', ['Apprendre la technique, percevoir les effets, les apprécier', 'S’informer, acheter, consommer', 'Résister, céder, abandonner', 'Observer, imiter, dealer'], 0, 'La motivation suit la pratique au lieu de la précéder.'],
            ['Qui sont les entrepreneurs de morale ?', ['Ceux qui font campagne pour créer ou faire appliquer une norme', 'Des chefs d’entreprise moralisateurs', 'Des juges de la Cour suprême', 'Des délinquants repentis'], 0, 'Ils interviennent dans la création des règles puis dans leur application.'],
            ['Quel texte législatif américain de 1937 Becker analyse-t-il ?', ['Le Marihuana Tax Act', 'Le Volstead Act', 'Le Civil Rights Act', 'Le Patriot Act'], 0, 'Il montre le rôle du Bureau fédéral des stupéfiants.'],
            ['Quelle théorie Hirschi propose-t-il en 1969 ?', ['La théorie du contrôle social par les liens', 'La théorie de l’étiquetage', 'La théorie de l’anomie', 'La théorie de l’association différentielle'], 0, 'Les liens sociaux retiennent les individus de la déviance.'],
            ['Que désigne le chiffre noir ?', ['Les infractions non connues des autorités', 'Le nombre de condamnés', 'Un taux de récidive', 'Le budget de la police'], 0, 'On l’approche par les enquêtes de victimation.'],
            ['Quel texte de 1967 Becker consacre-t-il à la question du parti pris du sociologue ?', ['« De quel côté sommes-nous ? »', 'L’Imagination sociologique', 'Le Suicide', 'La Distinction'], 0, 'Il y soutient qu’il est inévitable de prendre parti et qu’il faut le reconnaître.'],
            ['Pour Becker, la déviance est une qualité intrinsèque de l’acte.', ['Vrai', 'Faux'], 1, 'Elle résulte de l’application d’une règle et d’une étiquette par d’autres.'],
            ['Un élève triche et n’est jamais découvert. Dans la typologie de Becker, il est…', ['Déviant secret', 'Déviant pur', 'Faussement accusé', 'Conforme'], 0, 'Il enfreint la règle sans être perçu comme déviant.'],
            ['Une statistique de la délinquance mesure surtout…', ['Une activité mêlant comportements et traitement par les institutions', 'La proportion exacte d’actes commis', 'Le niveau moral d’une société', 'La seule activité des délinquants'], 0, 'Cicourel montre que police et justice construisent les catégories.'],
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
