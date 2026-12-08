// Mathématiques — CM2, lot C : aires, angles, durées, perpendiculaires et parallèles, figures, constructions (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/maths-cm2-c.mjs

export default {
  slug: 'maths',
  nom: 'Maths',

  titreMigration: 'MATHS CM2 (C)',

  motif: 'Le primaire, lot CM2 : grandeurs et mesures, géométrie plane.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 18,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les aires',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Combien de carreaux pour couvrir le sol ?',
            retenir: [
              'L’aire, c’est la place occupée par une surface.',
              'Aire d’un rectangle = longueur × largeur, en cm², dm² ou m².',
              '1 dm² = 100 cm² et 1 m² = 100 dm².',
            ],
            image: 'a small floor covered with square tiles in two colors',
          },
          lecon: {
            titre: 'Couvrir une surface de carreaux',
            cours: `Pour carreler la salle de classe, le carreleur doit savoir combien de carreaux couvrent le sol. Cette place s’appelle l’**aire**.

## Compter des carreaux
L’aire d’une figure, c’est la place qu’elle occupe. On peut la mesurer en comptant des carreaux tous identiques.

% grille 5x3 : a1-e3

Ici, il y a 3 rangées de 5 carreaux : 5 × 3 = 15 carreaux.

## Les unités d’aire
On mesure une aire avec un carré de référence.
- le **cm²** (centimètre carré) est un carré de 1 cm de côté ;
- le **dm²** est un carré de 10 cm de côté ;
- le **m²** est un carré de 1 m de côté.

= 1 dm² = 100 cm²

= 1 m² = 100 dm²

## Aire d’un rectangle et d’un carré
L’aire d’un rectangle, c’est sa longueur multipliée par sa largeur.

% forme rectangle : 6 cm, 4 cm

= 6 × 4 = 24 cm²

Un carré est un rectangle dont les côtés sont égaux. Pour un carré de 5 cm de côté : 5 × 5 = 25 cm².

!> Ne confonds pas aire et périmètre ! Le périmètre est la longueur du tour : 6 + 4 + 6 + 4 = 20 cm. L’aire, elle, s’écrit en cm².

> L’aire d’un rectangle, c’est longueur × largeur, et on écrit l’unité carrée.`,
          },
          questions: [
            ['Quelle est l’aire d’un rectangle de 8 cm sur 3 cm ?', ['24 cm²', '22 cm²', '11 cm²', '24 cm'], 0, '8 × 3 = 24. Une aire s’écrit en cm², pas en cm.'],
            ['Un carré a 6 cm de côté. Quelle est son aire ?', ['36 cm²', '24 cm²', '12 cm²', '36 cm'], 0, 'Aire du carré = côté × côté : 6 × 6 = 36 cm².'],
            ['L’aire d’un carré de 4 cm de côté est 16 cm².', ['Vrai', 'Faux'], 0, '4 × 4 = 16 cm².'],
            ['1 m² = 10 dm²', ['Vrai', 'Faux'], 1, 'Un m² est un carré de 10 dm sur 10 dm : 10 × 10 = 100 dm².'],
            ['Quelle est l’aire de cette figure, en carreaux ?\n% grille 5x4 : a1-e1 a2-b3', ['9 carreaux', '8 carreaux', '10 carreaux', '13 carreaux'], 0, 'En bas 5 carreaux, au-dessus 4 carreaux : 5 + 4 = 9.'],
            ['Combien de cm² y a-t-il dans 1 dm² ?', ['100 cm²', '10 cm²', '1 000 cm²', '1 cm²'], 0, '1 dm² est un carré de 10 cm sur 10 cm : 10 × 10 = 100 cm².'],
            ['Quelle est l’aire de ce jardin ?\n% forme rectangle : 9 m, 5 m', ['45 m²', '28 m²', '14 m²', '45 m'], 0, '9 × 5 = 45. L’aire s’écrit en m² : 45 m².'],
            ['Combien de dalles de 1 m² faut-il pour couvrir une terrasse de 6 m sur 4 m ?', ['24', '20', '10', '12'], 0, 'L’aire est 6 × 4 = 24 m². Il faut donc 24 dalles de 1 m².'],
            ['3 m² = ? dm²', ['300 dm²', '30 dm²', '3 000 dm²', '3 dm²'], 0, '1 m² = 100 dm², donc 3 m² = 3 × 100 = 300 dm².'],
            ['Combien de carreaux de plus la figure violette a-t-elle que la jaune ?\n% grille 6x4 : a1-c3 / e2-f4', ['3 carreaux', '6 carreaux', '9 carreaux', '15 carreaux'], 0, 'Violette : 3 × 3 = 9. Jaune : 2 × 3 = 6. Différence : 9 − 6 = 3.'],
            ['Deux rectangles de même périmètre ont toujours la même aire.', ['Vrai', 'Faux'], 1, '6 × 2 et 4 × 4 ont un tour de 16 cm, mais leurs aires font 12 cm² et 16 cm².'],
            ['Un carré de 10 cm de côté a une aire de 1 dm².', ['Vrai', 'Faux'], 0, '10 × 10 = 100 cm², et 100 cm² = 1 dm².'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les angles',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Droit, aigu, obtus : trois coins à connaître.',
            retenir: [
              'Un angle a deux côtés et un sommet ; l’angle droit mesure 90°.',
              'Aigu : plus petit que l’angle droit. Obtus : plus grand.',
              'On additionne des angles côte à côte ; on plie un angle en deux.',
            ],
            image: 'a wooden set square resting on a sheet of paper',
          },
          lecon: {
            titre: 'Des coins à comparer',
            cours: `Quand tu ouvres un livre, ses pages forment un coin. Ce coin s’appelle un **angle**.

## Le vocabulaire
Un angle est formé de deux **côtés** qui partent du même point, le **sommet**. On le nomme avec trois lettres, le sommet au milieu : dans l’angle ABC, le sommet est B.

## Trois sortes d’angles
Le coin de l’équerre est un **angle droit**. Il mesure **90°**. On s’en sert pour comparer.
- un angle **aigu** est plus petit qu’un angle droit ;
- un angle **obtus** est plus grand qu’un angle droit.

% angle 40 ; 90 ; 130

Ici, A est aigu, B est droit et C est obtus.

## Ajouter, doubler, couper en deux
Si on colle deux angles côte à côte, on additionne leurs mesures.

= 30° + 40° = 70°

En pliant un angle droit en deux, on obtient deux angles égaux.

= 90° ÷ 2 = 45°

% angle 45 ; 45

!> La longueur des côtés ne change pas l’angle. Un dessin avec de très longs côtés peut avoir un petit angle.

> Un angle droit mesure 90°. Aigu : plus petit. Obtus : plus grand.`,
          },
          questions: [
            ['Quelle est la mesure d’un angle droit ?', ['90°', '100°', '180°', '45°'], 0, 'Un angle droit mesure toujours 90°. C’est le coin de l’équerre.'],
            ['Dans l’angle EFG, quel point est le sommet ?', ['F', 'E', 'G', 'EG'], 0, 'Le sommet est la lettre du milieu : F.'],
            ['Un angle est plus grand quand ses côtés sont plus longs.', ['Vrai', 'Faux'], 1, 'Seule l’ouverture compte. Des côtés plus longs ne changent pas l’angle.'],
            ['Un angle de 60° est un angle aigu.', ['Vrai', 'Faux'], 0, '60° est plus petit que 90° : c’est un angle aigu.'],
            ['Cet angle est-il aigu, droit ou obtus ?\n% angle 130', ['Obtus', 'Aigu', 'Droit', 'Plus petit que 90°'], 0, 'Il est plus ouvert qu’un angle droit : il est obtus.'],
            ['Combien de ces angles sont aigus ?\n% angle 30 ; 60 ; 120', ['2', '1', '3', '0'], 0, 'Les angles A et B sont plus petits qu’un angle droit. C est obtus.'],
            ['Deux angles de 30° et 40° sont collés côte à côte. Quelle est la mesure de l’angle obtenu ?', ['70°', '10°', '80°', '60°'], 0, 'On additionne : 30° + 40° = 70°.'],
            ['On plie un angle droit en deux. Quelle est la mesure de chaque angle obtenu ?', ['45°', '180°', '30°', '60°'], 0, 'On partage 90° en deux : 90° ÷ 2 = 45°.'],
            ['On colle 4 angles de 20° côte à côte. Quelle est la mesure de l’angle obtenu ?', ['80°', '24°', '5°', '90°'], 0, '4 × 20° = 80°.'],
            ['Combien d’angles obtus voit-on ?\n% angle 120 ; 50 ; 150', ['2', '1', '3', '0'], 0, '120° et 150° sont plus grands que 90° : deux angles obtus.'],
            ['Un angle droit mesure 100°.', ['Vrai', 'Faux'], 1, 'Un angle droit mesure 90°, pas 100°.'],
            ['Deux angles de 45° collés côte à côte forment un angle droit.', ['Vrai', 'Faux'], 0, '45° + 45° = 90°. C’est un angle droit.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les durées',
          axe: 'Grandeurs et mesures',
          fiche: {
            accroche: 'Heures, minutes, secondes : on compte de 60 en 60.',
            retenir: [
              '1 h = 60 min et 1 min = 60 s.',
              'Pour une durée, j’avance par étapes jusqu’à l’heure pleine.',
              'Il n’y a jamais 60 minutes ou plus dans une heure écrite.',
            ],
            image: 'a round alarm clock with two bells on a bedside table',
          },
          lecon: {
            titre: 'Compter le temps de 60 en 60',
            cours: `Le film commence à 14 h 15 et se termine à 15 h 50. Combien de temps dure-t-il ? Pour répondre, il faut bien connaître les unités de **durée**.

## Heures, minutes, secondes
= 1 h = 60 min

= 1 min = 60 s

Ici, on compte de 60 en 60, pas de 10 en 10. Pour passer des heures aux minutes : 2 h 30 min = 120 min + 30 min = 150 min.

## Lire l’heure
Sur l’horloge, la petite aiguille donne les heures et la grande donne les minutes.

% horloge 14:15 ; 15:50

## Calculer une durée
On avance par étapes, jusqu’à une heure pleine.

~ 14 h 15 → 15 h 00 → 15 h 50

% schema 95 : 45 ; 50

= 45 min + 50 min = 95 min = 1 h 35 min

Le film dure **1 h 35 min**.

!> Il n’existe pas d’heure avec 75 minutes ! 75 min = 1 h 15 min. Il ne faut pas compter par 100.

> 1 h = 60 min et 1 min = 60 s. Pour une durée, j’avance jusqu’à l’heure pleine, puis je continue.`,
          },
          questions: [
            ['Combien de minutes y a-t-il dans une heure ?', ['60 min', '100 min', '30 min', '24 min'], 0, 'Une heure dure 60 minutes.'],
            ['120 secondes, c’est combien de minutes ?', ['2 min', '1 min 20 s', '12 min', '20 min'], 0, '60 s = 1 min, donc 120 s = 2 min.'],
            ['Une minute dure 60 secondes.', ['Vrai', 'Faux'], 0, '1 min = 60 s.'],
            ['2 h 30 min = 230 min', ['Vrai', 'Faux'], 1, '2 h = 120 min, puis 120 + 30 = 150 min.'],
            ['Quelle heure marque cette horloge ?\n% horloge 4:45', ['4 h 45', '5 h 45', '9 h 20', '4 h 15'], 0, 'La grande aiguille est sur le 9 : 45 min. La petite est après le 4.'],
            ['3 h, c’est combien de minutes ?', ['180 min', '300 min', '130 min', '120 min'], 0, '3 × 60 = 180 min.'],
            ['Un trajet commence à 8 h 20 et finit à 9 h 05. Quelle est sa durée ?', ['45 min', '85 min', '1 h 15 min', '55 min'], 0, 'De 8 h 20 à 9 h : 40 min. Puis 5 min : 45 min.'],
            ['Combien de temps s’est écoulé de l’horloge A à l’horloge B ?\n% horloge 8:15 ; 8:55', ['40 min', '50 min', '1 h 40 min', '45 min'], 0, 'De 8 h 15 à 8 h 55 : 55 − 15 = 40 minutes.'],
            ['Un film de 1 h 45 min commence à 20 h 30. À quelle heure finit-il ?', ['22 h 15', '21 h 75', '21 h 15', '22 h 45'], 0, '20 h 30 + 1 h = 21 h 30, puis + 45 min = 22 h 15.'],
            ['Une chanson dure 3 min 20 s. Combien de secondes cela fait-il ?', ['200 s', '320 s', '80 s', '260 s'], 0, '3 × 60 = 180 s, puis 180 + 20 = 200 s.'],
            ['On peut écrire une durée de 1 h 90 min.', ['Vrai', 'Faux'], 1, '1 h 90 min = 2 h 30 min. Il y a au plus 59 min dans une durée écrite.'],
            ['Deux heures et quart, c’est 2 h 15 min.', ['Vrai', 'Faux'], 0, 'Un quart d’heure = 15 min. Deux heures et quart = 2 h 15 min.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Perpendiculaires et parallèles',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Des droites qui se croisent à angle droit, ou jamais.',
            retenir: [
              'Perpendiculaires : elles se coupent en formant un angle droit.',
              'Parallèles : elles ne se coupent jamais, l’écart reste le même.',
              'L’équerre sert à vérifier un angle droit.',
            ],
            image: 'a pair of railway tracks stretching away on a green field',
          },
          lecon: {
            titre: 'Des droites qui se croisent ou pas',
            cours: `Dans une ville, les rues d’un quartier vont dans la même direction sans jamais se rejoindre. D’autres se croisent en formant un coin carré. Les droites aussi ont des positions particulières.

## Les droites perpendiculaires
Deux droites sont **perpendiculaires** quand elles se coupent en formant un **angle droit**. On le vérifie avec l’**équerre** et on le code avec un petit carré.

## Les droites parallèles
Deux droites sont **parallèles** quand elles ne se coupent jamais. L’écart entre elles est toujours le même.

% droites parallèles ; perpendiculaires ; sécantes

Le dessin A montre des droites parallèles, le B des droites perpendiculaires, le C des droites qui se croisent sans angle droit.

## Dans les figures
Un rectangle a ses côtés opposés parallèles, et ses côtés voisins perpendiculaires.

% forme rectangle

## Les tracer
- Pour une perpendiculaire : on pose un côté de l’équerre sur la droite et on trace le long de l’autre côté.
- Pour une parallèle : on glisse l’équerre le long d’une règle.

!> Deux droites qui se croisent ne sont pas toujours perpendiculaires : il faut un angle droit.

> Perpendiculaires : elles se coupent à angle droit. Parallèles : elles ne se coupent jamais.`,
          },
          questions: [
            ['Quel instrument permet de vérifier qu’un angle est droit ?', ['L’équerre', 'Le compas', 'La règle graduée', 'Le rapporteur'], 0, 'Le coin de l’équerre est un angle droit : on le pose sur l’angle.'],
            ['Deux droites qui se coupent en formant un angle droit sont…', ['perpendiculaires', 'parallèles', 'symétriques', 'aiguës'], 0, 'Se couper à angle droit, c’est être perpendiculaires.'],
            ['Deux droites parallèles se coupent en un point.', ['Vrai', 'Faux'], 1, 'Des droites parallèles ne se coupent jamais.'],
            ['Un carré a ses côtés opposés parallèles.', ['Vrai', 'Faux'], 0, 'Les côtés opposés d’un carré sont parallèles.'],
            ['Quelles droites sont parallèles ?\n% droites sécantes ; parallèles ; perpendiculaires', ['B', 'A', 'C', 'A et C'], 0, 'Les droites B ne se coupent jamais, l’écart reste le même.'],
            ['Dans un rectangle, deux côtés qui se suivent sont…', ['perpendiculaires', 'parallèles', 'de longueurs égales', 'confondus'], 0, 'Deux côtés voisins d’un rectangle forment un angle droit.'],
            ['Que signifie le petit carré dessiné à l’endroit où deux droites se croisent ?', ['Un angle droit', 'Un angle aigu', 'Deux droites égales', 'Un point milieu'], 0, 'Ce petit carré est le codage de l’angle droit.'],
            ['Dans un rectangle ABCD, combien de côtés sont perpendiculaires au côté AB ?', ['2', '1', '3', '4'], 0, 'AD et BC forment chacun un angle droit avec AB.'],
            ['Quelle phrase décrit des droites parallèles ?', ['Elles ne se coupent jamais', 'Elles se coupent en un point', 'Elles forment un angle droit', 'Elles ont la même longueur'], 0, 'Des droites parallèles ne se rencontrent jamais.'],
            ['Combien de paires de côtés parallèles a ce trapèze ?\n% forme trapèze nu', ['1', '0', '2', '4'], 0, 'Seuls le haut et le bas sont parallèles : une seule paire.'],
            ['Deux droites perpendiculaires sont toujours sécantes.', ['Vrai', 'Faux'], 0, 'Elles se coupent bien : c’est même en un point, à angle droit.'],
            ['Des rails de train sont un bon exemple de droites perpendiculaires.', ['Vrai', 'Faux'], 1, 'Les rails gardent le même écart : ils sont parallèles.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Triangles et quadrilatères',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Chaque figure se reconnaît à ses côtés et ses angles.',
            retenir: [
              'Triangle : rectangle, isocèle (2 côtés égaux), équilatéral (3).',
              'Carré, rectangle, losange et trapèze ont quatre côtés.',
              'Un carré est aussi un rectangle et un losange.',
            ],
            image: 'a wooden board with colorful triangles and squares cut out',
          },
          lecon: {
            titre: 'Reconnaître les figures',
            cours: `Un panneau de signalisation, un cerf-volant, une feuille de papier : les figures sont partout. Les connaître, c’est savoir ce qui les distingue.

## Les triangles
Un **triangle** a trois côtés.
- le **triangle rectangle** a un angle droit ;
- le **triangle isocèle** a deux côtés de même longueur ;
- le **triangle équilatéral** a trois côtés de même longueur.

% forme triangle rectangle ; triangle isocèle ; triangle équilatéral

Les petits traits sur les côtés montrent les longueurs égales.

## Les quadrilatères
Un **quadrilatère** a quatre côtés.
- le **carré** : quatre côtés égaux et quatre angles droits ;
- le **rectangle** : quatre angles droits ;
- le **losange** : quatre côtés égaux ;
- le **trapèze** : une paire de côtés parallèles.

% forme carré ; rectangle ; losange ; trapèze

## Plus de côtés
Le **pentagone** a 5 côtés et l’**hexagone** en a 6.

!> Un carré est aussi un rectangle (il a quatre angles droits) et un losange (il a quatre côtés égaux).

> Je reconnais une figure à ses côtés égaux ou parallèles et à ses angles droits.`,
          },
          questions: [
            ['Combien de côtés a un pentagone ?', ['5', '6', '4', '8'], 0, 'Penta- veut dire cinq : un pentagone a 5 côtés.'],
            ['Combien d’angles droits a un rectangle ?', ['4', '2', '1', '3'], 0, 'Un rectangle a quatre angles droits.'],
            ['Un triangle équilatéral a trois côtés de même longueur.', ['Vrai', 'Faux'], 0, 'C’est sa définition : trois côtés égaux.'],
            ['Un losange a toujours quatre angles droits.', ['Vrai', 'Faux'], 1, 'Il a quatre côtés égaux. Ses angles ne sont droits que si c’est un carré.'],
            ['Comment s’appelle ce triangle ?\n% forme triangle rectangle', ['Un triangle rectangle', 'Un triangle isocèle', 'Un triangle équilatéral', 'Un quadrilatère'], 0, 'Il a un angle droit : c’est un triangle rectangle.'],
            ['Quelle figure a quatre côtés égaux, sans avoir forcément d’angle droit ?', ['Le losange', 'Le rectangle', 'Le trapèze', 'Le pentagone'], 0, 'Le losange a quatre côtés égaux, mais pas forcément des angles droits.'],
            ['Un triangle a deux côtés de 5 cm et un côté de 3 cm. Quel est ce triangle ?', ['Un triangle isocèle', 'Un triangle équilatéral', 'Un triangle rectangle', 'Un quadrilatère'], 0, 'Deux côtés égaux : c’est un triangle isocèle.'],
            ['Quelle figure a une seule paire de côtés parallèles ?', ['Le trapèze', 'Le losange', 'Le rectangle', 'Le carré'], 0, 'Le losange, le rectangle et le carré en ont deux paires. Le trapèze, une.'],
            ['Comment s’appelle cette figure ?\n% forme losange', ['Un losange', 'Un rectangle', 'Un carré', 'Un trapèze'], 0, 'Elle a quatre côtés égaux, sans angle droit : c’est un losange.'],
            ['Un triangle équilatéral a un côté de 6 cm. Quel est son périmètre ?', ['18 cm', '12 cm', '36 cm', '6 cm'], 0, 'Ses trois côtés mesurent 6 cm : 6 × 3 = 18 cm.'],
            ['Tout carré est un rectangle.', ['Vrai', 'Faux'], 0, 'Un carré a quatre angles droits : c’est un rectangle particulier.'],
            ['Un trapèze a toujours quatre côtés égaux.', ['Vrai', 'Faux'], 1, 'Un trapèze a une paire de côtés parallèles. Ses côtés n’ont pas tous la même longueur.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les programmes de construction',
          axe: 'Géométrie',
          fiche: {
            accroche: 'Écris les ordres : ton ami dessinera la même figure !',
            retenir: [
              'Un programme de construction : des ordres précis, dans l’ordre.',
              'Règle graduée, équerre et compas : chaque outil a son rôle.',
              'Le diamètre d’un cercle vaut deux fois son rayon.',
            ],
            image: 'a compass, a ruler and a set square lying on graph paper',
          },
          lecon: {
            titre: 'Écrire pour faire dessiner',
            cours: `Pour que ton ami dessine exactement la même figure que toi sans la voir, il faut lui écrire un **programme de construction** : des instructions précises, dans le bon ordre.

## Les outils
- la **règle graduée** pour mesurer et tracer un segment ;
- l’**équerre** pour tracer un angle droit ;
- le **compas** pour tracer un cercle.

% regle 6

Cette instruction se lit : « Trace un segment [AB] de 6 cm. »

## Un exemple : le rectangle
1. Trace le segment [AB] de 6 cm.
2. En A, trace une perpendiculaire à (AB) avec l’équerre.
3. Place D sur cette perpendiculaire, à 4 cm de A.
4. Trace les deux autres côtés, en gardant les angles droits.

% forme rectangle : 6 cm, 4 cm

## Le cercle
Un cercle est l’ensemble des points situés à la même distance de son centre. Cette distance est le **rayon**. Le **diamètre** vaut deux fois le rayon.

% forme cercle : rayon 3 cm

= diamètre = 2 × 3 = 6 cm

!> L’ordre compte, et il faut tout préciser : le centre, le rayon, la longueur. « Trace un cercle » ne suffit pas.

> Un bon programme de construction : des ordres précis, dans l’ordre, avec le bon instrument.`,
          },
          questions: [
            ['Quel instrument sert à tracer un cercle ?', ['Le compas', 'L’équerre', 'La règle graduée', 'Le rapporteur'], 0, 'Le compas trace un cercle : on pique son centre et on le fait tourner.'],
            ['Quel instrument permet de tracer un angle droit ?', ['L’équerre', 'Le compas', 'Les ciseaux', 'La règle seule'], 0, 'L’équerre a un coin droit : on trace le long de son côté.'],
            ['Le rayon d’un cercle est la distance entre son centre et un de ses points.', ['Vrai', 'Faux'], 0, 'Tous les points du cercle sont à la même distance du centre : le rayon.'],
            ['Le diamètre d’un cercle de rayon 4 cm mesure 4 cm.', ['Vrai', 'Faux'], 1, 'Le diamètre vaut deux rayons : 2 × 4 = 8 cm.'],
            ['Quel est le diamètre de ce cercle ?\n% forme cercle : rayon 3 cm', ['6 cm', '3 cm', '9 cm', '1,5 cm'], 0, 'Le diamètre est le double du rayon : 3 × 2 = 6 cm.'],
            ['Léa écarte son compas de 4 cm. Quel cercle trace-t-elle ?', ['Un cercle de rayon 4 cm', 'Un cercle de diamètre 4 cm', 'Un cercle de rayon 8 cm', 'Un cercle de diamètre 2 cm'], 0, 'L’écartement du compas est le rayon : 4 cm.'],
            ['Quelle est la longueur du segment rouge ?\n% regle 2 5,5', ['3,5 cm', '5,5 cm', '7,5 cm', '3 cm'], 0, 'Il va de 2 à 5,5 : 5,5 − 2 = 3,5 cm.'],
            ['Quelle instruction est la plus précise ?', ['Trace le cercle de centre O et de rayon 3 cm', 'Trace un cercle qui passe près du point O', 'Trace un grand cercle autour du point O', 'Trace un cercle avec ton compas, bien rond'], 0, 'Il faut donner le centre et le rayon, sinon le cercle peut varier.'],
            ['On trace [AB] de 6 cm, puis [AC] de 4 cm perpendiculaire à [AB] en A, puis [BC]. Quelle figure obtient-on ?', ['Un triangle rectangle', 'Un rectangle', 'Un triangle équilatéral', 'Un carré'], 0, 'Il y a un angle droit en A et trois côtés : c’est un triangle rectangle.'],
            ['Quel est le rayon de ce cercle ?\n% forme cercle : diamètre 10 cm', ['5 cm', '20 cm', '10 cm', '2 cm'], 0, 'Le rayon est la moitié du diamètre : 10 ÷ 2 = 5 cm.'],
            ['Pour tracer un cercle de rayon 3 cm, on écarte les pointes du compas de 3 cm.', ['Vrai', 'Faux'], 0, 'L’écartement du compas est égal au rayon.'],
            ['Dans un programme de construction, l’ordre des instructions n’a pas d’importance.', ['Vrai', 'Faux'], 1, 'On ne peut pas placer un point avant d’avoir tracé la droite où il se trouve.'],
          ],
        },
      ],
    },
  ],
}
