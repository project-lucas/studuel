// Sciences et technologie — CM2, lot A : matière et mouvements, fossiles, séismes (08/12/2026).
// Sommaire : docs/CADRAGE-PRIMAIRE.md §8. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/sciences-cm2-a.mjs

export default {
  slug: 'sciences-technologie',
  nom: 'Sciences et technologie',

  titreMigration: 'SCIENCES CM2 (A)',

  motif: 'Le primaire, lot CM2 : changements d’état, vitesse, système solaire, circuit, fossiles, séismes et volcans.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les changements d’état de l’eau',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Glace, eau, vapeur : c’est toujours de l’eau !',
            retenir: [
              'L’eau existe à l’état solide, liquide ou gazeux.',
              'Elle gèle à 0 °C et bout à 100 °C.',
              'Pendant un changement d’état, la masse ne change pas.',
            ],
            image: 'an ice cube melting into a small puddle of water with a little steam above',
          },
          lecon: {
            titre: 'L’eau change de costume',
            cours: `Samedi, Yanis oublie une bouteille d’eau pleine au congélateur. Le soir, surprise : la bouteille a éclaté ! Que s’est-il passé ?

## Trois états
- **solide** : la glace, la neige, la grêle ;
- **liquide** : la pluie, la mer, les gouttes du brouillard ;
- **gazeux** : la vapeur d’eau, **invisible**, dans l’air.

## Passer d’un état à l’autre
| De… | à… | Cela s’appelle |
| solide | liquide | la fusion |
| liquide | solide | la solidification |
| liquide | gaz | la vaporisation |
| gaz | liquide | la liquéfaction |

## Deux températures à connaître
La glace fond à **0 °C**. L’eau bout à **100 °C**. Tant que l’eau bout, sa température ne monte plus : c’est un **palier**.

% courbe 0 min=20 ; 2 min=45 ; 4 min=70 ; 6 min=100 ; 8 min=100 ; 10 min=100

## La masse, oui ; le volume, non
Un glaçon de 20 g donne 20 g d’eau : la masse **se conserve**. Mais en gelant, l’eau prend **plus de place**. Voilà pourquoi la bouteille a éclaté !

% image glacon ; goutte

!> La buée sur la vitre n’est pas de la vapeur : ce sont de minuscules gouttes d’eau liquide.

> L’eau gèle à 0 °C et bout à 100 °C. Sa masse ne change pas.`,
          },
          questions: [
            ['À quelle température l’eau pure gèle-t-elle ?', ['0 °C', '10 °C', '−10 °C', '100 °C'], 0, 'L’eau devient de la glace à 0 °C.'],
            ['La vapeur d’eau est invisible.', ['Vrai', 'Faux'], 0, 'C’est un gaz, mélangé à l’air. Ce qu’on voit au-dessus d’une casserole, ce sont des gouttelettes.'],
            ['Un glaçon fond au soleil. Comment s’appelle ce changement ?', ['la fusion', 'la solidification', 'la vaporisation', 'la liquéfaction'], 0, 'Passer de solide à liquide, c’est la fusion.'],
            ['Dans quel état est l’eau d’un grêlon ?', ['solide', 'liquide', 'gazeux', 'mélangé'], 0, 'Un grêlon est une boule de glace : c’est solide.'],
            ['Quand l’eau bout, elle se change en glace.', ['Vrai', 'Faux'], 1, 'Elle se change en vapeur d’eau : c’est la vaporisation.'],
            ['L’eau bout à ___ °C.', ['100', '0', '50', '1 000'], 0, 'À 100 °C, de grosses bulles de vapeur montent : l’eau bout.', 'cm2-sciences-eau-bout'],
            ['Un glaçon de 30 g fond entièrement. Quelle masse d’eau obtient-on ?', ['30 g', '27 g', '33 g', '15 g'], 0, 'La masse se conserve : 30 g de glace donnent 30 g d’eau.'],
            ['Pourquoi ne faut-il pas mettre une bouteille d’eau pleine au congélateur ?', ['L’eau gelée prend plus de place', 'L’eau gelée devient plus lourde', 'L’eau gelée prend moins de place', 'L’eau gelée colle à la bouteille'], 0, 'En gelant, l’eau augmente de volume : elle peut faire éclater la bouteille.'],
            ['On chauffe de l’eau. À partir de quand bout-elle ?\n% courbe 0 min=20 ; 2 min=60 ; 4 min=100 ; 6 min=100 ; 8 min=100', ['4 min', '2 min', '6 min', '8 min'], 0, 'À 4 minutes, la température atteint 100 °C puis reste sur un palier.'],
            ['D’où vient la buée sur la vitre froide de la salle de bains ?', ['De la vapeur devenue liquide', 'De l’eau qui traverse la vitre', 'De la glace en train de fondre', 'De la fumée de l’eau chaude'], 0, 'La vapeur de l’air touche la vitre froide et redevient liquide : c’est la liquéfaction.'],
            ['Si on continue de chauffer de l’eau qui bout, elle passe à 150 °C.', ['Vrai', 'Faux'], 1, 'Pendant l’ébullition, sa température reste à 100 °C : c’est un palier.'],
            ['Le linge mouillé sèche même par 20 °C.', ['Vrai', 'Faux'], 0, 'L’eau s’évapore peu à peu dans l’air, sans avoir besoin de bouillir.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La vitesse et les mouvements',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Qui est le plus rapide : le vélo ou le train ?',
            retenir: [
              'La vitesse dit quelle distance on parcourt en un temps donné.',
              '60 km/h : on parcourt 60 km en une heure.',
              'Un mouvement peut être régulier, accéléré ou ralenti.',
            ],
            image: 'a stopwatch next to a small racing bicycle',
          },
          lecon: {
            titre: 'Plus vite que le vent',
            cours: `Dimanche, Awa et Malo font la course à vélo. Awa parcourt 12 km en une heure. Malo, 15 km en une heure. Qui va le plus vite ? Malo : dans le **même temps**, il va plus loin.

## Qu’est-ce que la vitesse ?
La **vitesse** dit quelle distance on parcourt en un temps donné. 15 km en une heure, cela s’écrit **15 km/h** et se lit « quinze kilomètres par heure ».
= vitesse = distance ÷ durée

% diagramme À pied=5 ; Vélo=15 ; Voiture en ville=50 ; Cheval au galop=60

Ces vitesses sont en km/h.

## Calculer
Un bus roule à 50 km/h. En 2 heures, il parcourt 2 × 50 = **100 km**. En une demi-heure, il parcourt 50 ÷ 2 = **25 km**.

## Trois sortes de mouvements
- **régulier** : la vitesse ne change pas, comme sur un escalier roulant ;
- **accéléré** : on va de plus en plus vite, comme une luge qui descend ;
- **ralenti** : on va de moins en moins vite, comme un vélo qui freine.

% courbe 0 s=0 ; 1 s=10 ; 2 s=20 ; 3 s=20 ; 4 s=20 ; 5 s=0

Ce vélo accélère, roule à 20 km/h, puis freine.

!> Pour comparer deux vitesses, il faut la même durée, ou la même distance.

> La vitesse, c’est la distance parcourue en un temps donné, souvent en km/h.`,
          },
          questions: [
            ['Une voiture roule à 80 km/h. Quelle distance parcourt-elle en une heure ?', ['80 km', '8 km', '40 km', '160 km'], 0, '80 km/h veut dire 80 kilomètres en une heure.'],
            ['Une luge qui descend de plus en plus vite a un mouvement accéléré.', ['Vrai', 'Faux'], 0, 'Sa vitesse augmente : le mouvement est accéléré.'],
            ['Que mesure-t-on en km/h ?', ['une vitesse', 'une distance', 'une durée', 'une masse'], 0, 'Les kilomètres par heure mesurent la vitesse.'],
            ['Qui va le plus vite ?\n% diagramme Lapin=40 ; Chien=35 ; Renard=50 ; Chat=45', ['le renard', 'le lapin', 'le chien', 'le chat'], 0, 'La barre du renard est la plus haute : 50 km/h.'],
            ['Un vélo qui freine a un mouvement régulier.', ['Vrai', 'Faux'], 1, 'Il va de moins en moins vite : son mouvement est ralenti.'],
            ['Pour calculer une vitesse, on divise la distance par la ___.', ['durée', 'masse', 'hauteur', 'largeur'], 0, 'Vitesse = distance ÷ durée.', 'cm2-sciences-vitesse-duree'],
            ['Un train roule à 100 km/h pendant 3 heures. Quelle distance parcourt-il ?', ['300 km', '103 km', '33 km', '30 km'], 0, '100 km chaque heure : 3 × 100 = 300 km.'],
            ['Jade marche 8 km en 2 heures. Quelle est sa vitesse ?', ['4 km/h', '16 km/h', '8 km/h', '10 km/h'], 0, '8 ÷ 2 = 4 : elle parcourt 4 km en une heure.'],
            ['Tom et Lou courent 100 m. Tom met 18 s, Lou met 20 s. Qui est le plus rapide ?', ['Tom', 'Lou', 'ils vont aussi vite', 'on ne peut pas savoir'], 0, 'Pour la même distance, le plus rapide est celui qui met le moins de temps.'],
            ['Que fait cette voiture entre 2 s et 4 s ?\n% courbe 0 s=0 ; 1 s=15 ; 2 s=30 ; 3 s=30 ; 4 s=30 ; 5 s=10', ['Elle garde la même vitesse', 'Elle accélère doucement', 'Elle freine doucement', 'Elle est arrêtée'], 0, 'La courbe est plate à 30 km/h : le mouvement est régulier.'],
            ['Une voiture à 60 km/h parcourt 30 km en une demi-heure.', ['Vrai', 'Faux'], 0, 'Une demi-heure est la moitié d’une heure : 60 ÷ 2 = 30 km.'],
            ['Deux amis qui courent une heure vont forcément à la même vitesse.', ['Vrai', 'Faux'], 1, 'Tout dépend de la distance parcourue pendant cette heure.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le système solaire',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Huit planètes dansent autour du Soleil.',
            retenir: [
              'Le Soleil est une étoile. Huit planètes tournent autour.',
              'La Terre tourne sur elle-même en 24 heures : le jour et la nuit.',
              'Elle fait le tour du Soleil en un an environ.',
            ],
            image: 'a small sun with eight little planets on rings around it',
          },
          lecon: {
            titre: 'Le grand manège du Soleil',
            cours: `Une nuit d’été, Lina regarde le ciel avec son papi. « Cette étoile très brillante ? C’est Vénus, une planète ! » Une planète ne fabrique pas de lumière : elle renvoie celle du Soleil.

## Le Soleil au centre
Le **Soleil** est une **étoile** : une énorme boule de gaz très chaude, qui fabrique sa lumière. **Huit planètes** tournent autour de lui.
~ Mercure → Vénus → Terre → Mars → Jupiter → Saturne → Uranus → Neptune

% planche systeme-solaire

Les quatre premières sont petites et **rocheuses**. Les quatre dernières sont **géantes** et faites surtout de gaz ou de glaces.

## La Terre tourne deux fois
- **sur elle-même**, en **24 heures** : c’est le jour et la nuit ;
- **autour du Soleil**, en **365 jours** environ : c’est l’année.

% planche saisons

La Terre est **penchée**. Voilà pourquoi il y a des saisons.

## Plus loin, plus long
Plus une planète est loin du Soleil, plus son tour est long et plus il y fait froid.

% diagramme Terre=1 ; Mars=2 ; Jupiter=12 ; Saturne=29

La durée d’un tour, en années de chez nous.

!> S’il fait chaud en été, ce n’est pas parce que la Terre est plus près du Soleil ! C’est parce qu’elle est penchée.

> Le Soleil est une étoile. Huit planètes tournent autour de lui.`,
          },
          questions: [
            ['Combien de planètes tournent autour du Soleil ?', ['8', '7', '9', '12'], 0, 'De Mercure à Neptune, elles sont huit.'],
            ['Le Soleil est une étoile.', ['Vrai', 'Faux'], 0, 'C’est une étoile : il fabrique sa propre lumière.'],
            ['Quelle planète est la plus proche du Soleil ?', ['Mercure', 'Mars', 'Vénus', 'Neptune'], 0, 'L’ordre commence par Mercure, puis Vénus, la Terre et Mars.'],
            ['En combien de temps la Terre tourne-t-elle sur elle-même ?', ['24 heures', '7 jours', '12 heures', '365 jours'], 0, 'Un tour sur elle-même dure 24 heures : un jour et une nuit.'],
            ['Une planète fabrique sa propre lumière.', ['Vrai', 'Faux'], 1, 'Elle renvoie la lumière de son étoile, le Soleil.'],
            ['La plus grosse planète du système solaire est ___.', ['Jupiter', 'Saturne', 'la Terre', 'Mars'], 0, 'Jupiter est la plus grosse : plus de 1 000 Terres y tiendraient !', 'cm2-sciences-jupiter'],
            ['Pourquoi y a-t-il des saisons ?', ['La Terre est penchée', 'La Terre s’éloigne du Soleil', 'Le Soleil chauffe moins l’hiver', 'La Lune cache le Soleil'], 0, 'L’axe de la Terre est penché : le Soleil ne nous éclaire pas pareil toute l’année.'],
            ['Entre quelles planètes se trouve la Terre ?', ['Vénus et Mars', 'Mercure et Vénus', 'Mars et Jupiter', 'Jupiter et Saturne'], 0, 'Mercure, Vénus, Terre, Mars : la Terre est la troisième.'],
            ['Voici la durée d’un tour du Soleil, en années. Quelle planète est la plus loin ?\n% diagramme Mars=2 ; Jupiter=12 ; Saturne=29 ; Terre=1', ['Saturne', 'Jupiter', 'Mars', 'Terre'], 0, 'Plus une planète est loin, plus son tour est long : ici, c’est Saturne.'],
            ['Il fait nuit en France. Que se passe-t-il ?', ['La France tourne le dos au Soleil', 'Le Soleil est passé sous la mer', 'La Lune est passée devant le Soleil', 'Le Soleil s’est éteint'], 0, 'En tournant sur elle-même, la Terre a mis la France du côté sans lumière.'],
            ['Neptune met moins de temps que la Terre à faire le tour du Soleil.', ['Vrai', 'Faux'], 1, 'Neptune est très loin : son tour dure environ 165 ans !'],
            ['Mars est une planète rocheuse, comme la Terre.', ['Vrai', 'Faux'], 0, 'Mercure, Vénus, la Terre et Mars sont rocheuses.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le circuit électrique',
          axe: 'Matière et mouvements',
          fiche: {
            accroche: 'Une pile, des fils, une lampe : et la lumière fut !',
            retenir: [
              'Le courant ne circule que si le circuit est fermé.',
              'Les métaux conduisent le courant ; le plastique l’isole.',
              'Les prises de la maison sont dangereuses : on n’y touche pas.',
            ],
            image: 'a battery connected by two wires to a glowing light bulb',
          },
          lecon: {
            titre: 'Suis le courant',
            cours: `Panne de courant chez Noé ! Vite, la lampe de poche. Clic : rien. Il ouvre le boîtier : une pile est à l’envers. Il la retourne… clic, lumière ! Le courant a besoin d’un chemin bien fait.

## Un circuit fermé
Une **pile**, des **fils**, une **lampe**, un **interrupteur** : c’est un circuit. Le courant circule si le chemin fait une **boucle fermée**, d’une borne de la pile à l’autre.

% circuit fermé

Si l’interrupteur est ouvert, la boucle est coupée : la lampe s’éteint.

% circuit ouvert

## Conducteur ou isolant ?
- Un **conducteur** laisse passer le courant : le cuivre, le fer, l’aluminium… et l’eau du robinet.
- Un **isolant** le bloque : le plastique, le bois sec, le verre, l’air.
Les fils sont en cuivre, entourés de plastique.

## Une boucle ou deux ?
**En série**, les lampes sont sur la même boucle : si l’une grille, tout s’éteint. **En dérivation**, chaque lampe a sa boucle : les autres restent allumées. À la maison, tout est en dérivation.

!> Danger ! Une pile de 4,5 volts ne fait pas mal. Une prise de 230 volts peut tuer. Jamais d’appareil électrique près de l’eau.

> Le courant circule dans une boucle fermée, faite de conducteurs.`,
          },
          questions: [
            ['La lampe de ce circuit peut-elle s’allumer ?\n% circuit ouvert', ['Non, le circuit est ouvert', 'Oui, le circuit est ouvert', 'Non, il n’y a pas de pile', 'Oui, la pile est chargée'], 0, 'L’interrupteur est ouvert : la boucle est coupée, le courant ne passe pas.'],
            ['Le plastique est un isolant.', ['Vrai', 'Faux'], 0, 'Il ne laisse pas passer le courant : on en entoure les fils.'],
            ['Quel matériau laisse passer le courant ?', ['le cuivre', 'le verre', 'le bois sec', 'le plastique'], 0, 'Le cuivre est un métal, et les métaux sont conducteurs.'],
            ['À quoi sert l’interrupteur ?', ['À ouvrir ou fermer le circuit', 'À fabriquer le courant', 'À recharger la pile', 'À colorer la lumière'], 0, 'Il coupe la boucle ou la referme.'],
            ['On peut faire ses expériences sur une prise de la maison.', ['Vrai', 'Faux'], 1, 'Jamais ! Ses 230 volts peuvent tuer. On utilise une pile.'],
            ['Dans un circuit, c’est la ___ qui fournit le courant.', ['pile', 'lampe', 'boucle', 'borne'], 0, 'La pile est le générateur : elle fournit le courant.', 'cm2-sciences-circuit-pile'],
            ['Dans une guirlande en série, une lampe grille. Que se passe-t-il ?', ['Tout s’éteint', 'Seule cette lampe s’éteint', 'Les autres brillent plus', 'Une lampe sur deux s’éteint'], 0, 'Il n’y a qu’une boucle : elle est coupée pour toutes les lampes.'],
            ['Sami remplace un bout de fil par un objet. Avec lequel la lampe brille-t-elle encore ?', ['une clé en fer', 'une règle en plastique', 'un crayon en bois', 'un bouchon en liège'], 0, 'Le fer est un métal : il conduit le courant.'],
            ['Dans la maison, on éteint la cuisine et le salon reste allumé. Les lampes sont…', ['en dérivation', 'en série', 'en court-circuit', 'sur la même boucle'], 0, 'Chaque lampe a sa propre boucle : c’est la dérivation.'],
            ['Pourquoi ne faut-il pas toucher un sèche-cheveux les mains mouillées ?', ['L’eau conduit le courant', 'L’eau use la pile', 'L’eau bloque le courant', 'L’eau éteint le moteur'], 0, 'L’eau du robinet conduit le courant : on risque l’électrocution.'],
            ['Une lampe, une pile et un seul fil suffisent toujours à faire une boucle.', ['Vrai', 'Faux'], 1, 'Il faut un chemin aller et un chemin retour entre les deux bornes de la pile.'],
            ['Quand on ferme l’interrupteur, le courant peut circuler.', ['Vrai', 'Faux'], 0, 'Fermer l’interrupteur ferme la boucle : la lampe s’allume.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les fossiles et l’évolution',
          axe: 'Le vivant',
          fiche: {
            accroche: 'Des dinosaures… aux oiseaux du jardin !',
            retenir: [
              'Un fossile est la trace d’un être vivant, conservée dans la roche.',
              'Les espèces changent au fil du temps : c’est l’évolution.',
              'Les êtres vivants sont tous parents, de près ou de loin.',
            ],
            image: 'a spiral ammonite fossil in a piece of grey rock',
          },
          lecon: {
            titre: 'Les archives de la Terre',
            cours: `En Normandie, sur la plage, Zoé trouve un caillou en spirale. « Une ammonite ! dit le guide. Cet animal vivait dans la mer, au temps des dinosaures. »

## Comment naît un fossile ?
Un **fossile** est la trace d’un être vivant très ancien, conservée dans la roche : un os, une coquille, une empreinte de pas.
~ l’animal meurt → la boue le recouvre → la boue devient roche → on le découvre

Plus une couche de roche est **profonde**, plus elle est **ancienne**.

## La longue histoire de la vie
% frise Il y a plus de 3 milliards d’années = les premiers êtres vivants ; Il y a 230 millions d’années = les premiers dinosaures ; Il y a 66 millions d’années = la disparition des dinosaures ; Il y a 300 000 ans = les premiers humains comme nous

## L’évolution
Les êtres vivants **changent** au fil des générations : c’est l’**évolution**. Dans une espèce, chacun est un peu différent. Ceux qui sont les mieux adaptés à leur milieu vivent plus longtemps et ont plus de petits. Leurs caractères se répandent.

## Tous cousins
Les êtres vivants ont des **ancêtres communs**. Les oiseaux descendent de petits dinosaures à plumes !

% image canard ; poule

!> L’humain ne descend pas du chimpanzé. Ce sont deux cousins : ils ont un ancêtre commun, disparu depuis longtemps.

> Les fossiles montrent que les espèces changent : c’est l’évolution.`,
          },
          questions: [
            ['Qu’est-ce qu’un fossile ?', ['La trace d’un être vivant ancien', 'Un caillou venu de l’espace', 'Une pierre taillée par l’homme', 'Un animal qui dort sous terre'], 0, 'C’est un reste ou une empreinte, conservé dans la roche.'],
            ['Les dinosaures ont vécu avant les humains.', ['Vrai', 'Faux'], 0, 'Ils ont disparu il y a 66 millions d’années, bien avant nous.'],
            ['Où trouve-t-on le plus souvent des fossiles ?', ['dans la roche', 'dans les arbres', 'dans les nuages', 'dans la lave'], 0, 'La boue qui a recouvert l’animal est devenue de la roche.'],
            ['Quel animal d’aujourd’hui descend des dinosaures ?\n% image canard ; chien ; lapin ; poisson', ['A', 'B', 'C', 'D'], 0, 'Le canard est un oiseau, et les oiseaux descendent de petits dinosaures.'],
            ['Les espèces n’ont jamais changé depuis le début de la vie.', ['Vrai', 'Faux'], 1, 'Elles changent au fil du temps : c’est l’évolution.'],
            ['Le changement des espèces au fil du temps s’appelle l’___.', ['évolution', 'évaporation', 'élevage', 'écosystème'], 0, 'Les espèces évoluent de génération en génération.', 'cm2-sciences-evolution'],
            ['Deux fossiles sont dans deux couches de roche. Lequel est le plus ancien ?', ['celui de la couche du bas', 'celui de la couche du haut', 'le plus gros des deux', 'le plus abîmé des deux'], 0, 'Les couches se déposent l’une sur l’autre : la plus profonde est la plus ancienne.'],
            ['Dans quel ordre sont-ils apparus ?', ['dinosaures, oiseaux, humains', 'humains, dinosaures, oiseaux', 'oiseaux, dinosaures, humains', 'dinosaures, humains, oiseaux'], 0, 'Les oiseaux descendent des dinosaures, et les humains sont arrivés bien plus tard.'],
            ['On trouve des coquilles marines fossiles en haut d’une montagne. Qu’en conclure ?', ['Il y avait la mer, autrefois', 'Des oiseaux les ont apportées', 'Elles poussent dans la roche', 'La montagne est très jeune'], 0, 'La roche s’est formée au fond de la mer, puis elle a été soulevée.'],
            ['L’humain et le chimpanzé ont un ancêtre commun.', ['Vrai', 'Faux'], 0, 'Ce sont des cousins : aucun ne descend de l’autre.'],
            ['Dans la neige, quels lapins ont le plus de chances de survivre ?', ['les lapins blancs', 'les lapins noirs', 'les lapins bruns', 'les lapins roux'], 0, 'Le renard les voit moins : ils sont mieux adaptés à ce milieu.'],
            ['Tout animal qui meurt devient un fossile.', ['Vrai', 'Faux'], 1, 'C’est très rare : presque toujours, le corps est mangé ou se décompose.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Séismes et volcans',
          axe: 'La Terre',
          fiche: {
            accroche: 'Sous nos pieds, la Terre bouge !',
            retenir: [
              'Le dessus de la Terre est fait de plaques qui bougent lentement.',
              'Un séisme : des roches cassent et le sol tremble.',
              'Un volcan laisse sortir du magma, qui devient de la lave.',
            ],
            image: 'a small volcano with red lava flowing down its side',
          },
          lecon: {
            titre: 'Quand la Terre gronde',
            cours: `À La Réunion, Malo part voir le Piton de la Fournaise. De loin, il voit couler une rivière rouge. « C’est de la lave, dit son oncle. Elle est à plus de 1 000 °C ! »

## Des plaques qui bougent
La surface de la Terre est comme un puzzle : de grandes **plaques** de roche. Elles bougent de quelques **centimètres par an**. C’est à leurs bords que se trouvent la plupart des séismes et des volcans, surtout autour de l’océan Pacifique.

% carte monde-oceans

## Les séismes
Deux plaques se poussent. Les roches résistent, puis **cassent** d’un coup : le sol tremble. C’est un **séisme**. Sous la mer, il peut créer une vague géante, un **tsunami**.

## Les volcans
Dans les profondeurs, de la roche fond : c’est le **magma**. Quand il sort, on l’appelle la **lave**.

% planche volcan

| Éruption effusive | Éruption explosive |
| la lave coule | le volcan explose |
| lave fluide | lave épaisse |
| Piton de la Fournaise | montagne Pelée |

## Se protéger
On surveille les volcans jour et nuit. On construit des maisons qui résistent. Pendant un séisme : **sous une table**, loin des fenêtres.

!> On sait où les séismes risquent d’arriver, mais personne ne sait dire **quand**.

> Les plaques de la Terre bougent : cela cause les séismes et beaucoup de volcans.`,
          },
          questions: [
            ['Que se passe-t-il pendant un séisme ?', ['le sol tremble', 'il pleut très fort', 'le vent se lève', 'la mer gèle'], 0, 'Des roches cassent en profondeur : le sol tremble.'],
            ['La roche fondue qui sort d’un volcan s’appelle la lave.', ['Vrai', 'Faux'], 0, 'Sous terre, c’est le magma. Dehors, c’est la lave.'],
            ['Comment s’appelle la vague géante causée par un séisme sous la mer ?', ['un tsunami', 'une marée', 'un cyclone', 'un tourbillon'], 0, 'Un tsunami peut inonder les côtes.'],
            ['Pendant un séisme, en classe, que faut-il faire ?', ['se mettre sous une table', 'se coller à la fenêtre', 'prendre l’ascenseur', 'grimper sur une armoire'], 0, 'La table protège des objets qui tombent.'],
            ['Les plaques de la Terre avancent de plusieurs kilomètres par jour.', ['Vrai', 'Faux'], 1, 'Elles bougent de quelques centimètres par an, à peu près comme tes ongles poussent.'],
            ['Sous la terre, la roche fondue s’appelle le ___.', ['magma', 'tsunami', 'cratère', 'séisme'], 0, 'Le magma devient de la lave quand il sort du volcan.', 'cm2-sciences-magma'],
            ['Autour de quel océan trouve-t-on le plus de séismes et de volcans ?\n% carte monde-oceans', ['l’océan Pacifique', 'l’océan Atlantique', 'l’océan Indien', 'l’océan Arctique'], 0, 'On appelle ce tour du Pacifique la « ceinture de feu ».'],
            ['Un volcan laisse couler une lave très fluide, sans exploser. Son éruption est…', ['effusive', 'explosive', 'éteinte', 'sous-marine'], 0, 'La lave coule : c’est une éruption effusive, comme au Piton de la Fournaise.'],
            ['On peut prévoir le jour et l’heure d’un séisme.', ['Vrai', 'Faux'], 1, 'On connaît les zones à risque, mais pas le moment.'],
            ['Pourquoi la lave épaisse est-elle la plus dangereuse ?', ['Elle bouche le volcan, qui explose', 'Elle coule plus vite qu’une voiture', 'Elle est plus chaude que les autres', 'Elle fait trembler toute la Terre'], 0, 'Elle bloque les gaz : la pression monte, et le volcan finit par exploser.'],
            ['Un volcan qui dort depuis cent ans peut se réveiller.', ['Vrai', 'Faux'], 0, 'Oui, c’est pourquoi on continue de le surveiller.'],
            ['Dans une région à séismes, quelle maison est la plus sûre ?', ['une maison qui plie sans casser', 'une maison en vieilles pierres', 'une maison sur le sable', 'une maison très haute et fine'], 0, 'Les maisons parasismiques bougent un peu sans s’écrouler.'],
          ],
        },
      ],
    },
  ],
}
