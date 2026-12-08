// Français — CM1, lot D : le vocabulaire, l’orthographe et la lecture (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm1-d.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM1 (D)',

  motif: 'Le primaire, lot CM1 : synonymes et contraires, familles de mots, mots à plusieurs sens, orthographe, compréhension de texte.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 19,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Synonymes et contraires',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Dire pareil, ou dire l’inverse, avec d’autres mots.',
            retenir: [
              'Un synonyme a un sens proche : minuscule, tout petit.',
              'Un contraire a un sens opposé : lourd, léger.',
              'Un préfixe peut donner un contraire : possible, impossible.',
            ],
            image: 'two small wooden arrows lying on a table, one pointing left and one pointing right, on a white background',
          },
          lecon: {
            titre: 'Dire pareil, dire l’inverse',
            cours: `Tom dit : « Ce gâteau est **délicieux** ! » Sa sœur répond : « Oui, il est **excellent** ! » Ils ont choisi deux mots différents pour dire presque la même chose.

## Les synonymes
Des **synonymes** sont des mots de sens proche. On les échange pour éviter de répéter le même mot.
| Mot | Synonyme |
| rapide | vif |
| se dépêcher | se presser |
| minuscule | tout petit |

% phrase [Tom|sujet] [trouve|verbe] [ce gâteau délicieux|COD].

## Les contraires
Des **contraires** ont des sens opposés.
| Mot | Contraire |
| lourd | léger |
| large | étroit |
| accepter | refuser |

## Un préfixe qui change le sens
Un préfixe peut fabriquer un contraire : possible, **im**possible ; faire, **dé**faire.

!> Un synonyme garde le sens, pas toujours la force : « grand » et « immense » ne disent pas la même chose.

> Pour choisir, je lis la phrase : un synonyme garde le même sens, un contraire dit l’inverse.`,
          },
          questions: [
            ['Quel est le contraire de « rapide » ?', ['lent', 'vite', 'pressé', 'léger'], 0, 'Rapide et lent ont des sens opposés.'],
            ['Quel verbe est un synonyme de « se dépêcher » ?', ['se presser', 'se reposer', 'se promener', 'se cacher'], 0, 'Se dépêcher et se presser veulent dire à peu près la même chose.'],
            ['« Fort » et « faible » ont des sens contraires.', ['Vrai', 'Faux'], 0, 'Fort et faible s’opposent : ce sont des contraires.'],
            ['Le sac de Tom est lourd, mais celui de Lou est ___.', ['léger', 'pesant', 'lourd', 'gros'], 0, 'Le contraire de lourd est léger. « Pesant » est un synonyme de lourd.', 'cm1-contraire-leger'],
            ['Quel est le contraire de « arriver » ?', ['partir', 'venir', 'rester', 'entrer'], 0, 'On arrive quelque part, ou on en part : arriver et partir s’opposent.'],
            ['Quel mot est un synonyme de « minuscule » ?', ['tout petit', 'gigantesque', 'étroit', 'léger'], 0, 'Minuscule et tout petit ont un sens proche.'],
            ['Quel mot a un sens proche de « dangereux » ?', ['risqué', 'rare', 'lourd', 'sûr'], 0, 'Dangereux et risqué disent qu’il y a un danger. « Sûr » est son contraire.'],
            ['Quel est le contraire de « accepter » ?', ['refuser', 'demander', 'proposer', 'attendre'], 0, 'Accepter, c’est dire oui. Refuser, c’est dire non.'],
            ['« Rare » et « fréquent » sont des synonymes.', ['Vrai', 'Faux'], 1, 'Rare veut dire « qu’on voit peu », fréquent « qu’on voit souvent » : ce sont des contraires.'],
            ['Quel verbe a un sens proche de « adorer » dans « Tom adore les pâtes » ?', ['apprécier', 'détester', 'éviter', 'préparer'], 0, 'Tom aime beaucoup les pâtes : « apprécier » est le plus proche.'],
            ['La route est large ; le sentier est ___.', ['étroit', 'long', 'ouvert', 'facile'], 0, 'Large et étroit sont des contraires.', 'cm1-contraire-etroit'],
            ['Quel couple n’est PAS formé de contraires ?', ['gentil / aimable', 'joyeux / triste', 'plein / vide', 'lourd / léger'], 0, 'Gentil et aimable sont des synonymes. Les trois autres couples s’opposent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Familles de mots',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Un mot en cache d’autres : jardin, jardinier…',
            retenir: [
              'Les mots d’une famille ont le même radical : jardin, jardiner.',
              'Le préfixe se place devant : re-lire, dé-couvrir.',
              'Le suffixe se place derrière : jardin-ier, pêch-eur.',
            ],
            image: 'a small wooden watering can next to a tiny clay flowerpot with a green sprout, on a white background',
          },
          lecon: {
            titre: 'Des mots qui se ressemblent',
            cours: `Au jardin, Lou regarde le jardinier arroser les fleurs. Dans sa famille de mots, il y a aussi le jardinage et jardiner. Tous ces mots viennent de **jardin** !

## Une famille de mots
Des mots d’une même **famille** ont le même **radical** et un sens qui se rapproche.

% famille jardin : jardinier ; jardiner ; jardinage

## Le préfixe se met devant
Il s’ajoute avant le radical et change le sens.
| Préfixe | Sens | Exemple |
| re- | de nouveau | relire |
| dé- | le contraire | découvrir |
| in- | le contraire | inconnu |

## Le suffixe se met derrière
Il s’ajoute après le radical et crée un nouveau mot.

= jardin + ier = jardinier (la personne)
= pêch + eur = pêcheur
= jardin + age = jardinage (l’action)

!> Deux mots qui commencent pareil ne sont pas toujours de la même famille : chat et chapeau.

> Pour trouver une famille, je cherche le radical, puis j’ajoute un préfixe ou un suffixe.`,
          },
          questions: [
            ['Quel mot est de la famille de « fleur » ?', ['fleuriste', 'flèche', 'flaque', 'floue'], 0, 'Fleuriste parle de fleurs : fleur + -iste.'],
            ['« Jardiner » est de la famille de « jardin ».', ['Vrai', 'Faux'], 0, 'Jardiner, c’est travailler dans un jardin : même radical.'],
            ['Quel est le préfixe de « relire » ?', ['re-', '-ire', 'rel-', 'li-'], 0, 'Re- se place devant « lire » et veut dire « de nouveau ».'],
            ['Quel mot est le contraire de « connu » ?', ['inconnu', 'déconnu', 'reconnu', 'surconnu'], 0, 'Le préfixe in- donne le contraire : inconnu.'],
            ['Un ___ travaille dans un jardin.', ['jardinier', 'jardinage', 'jardiner', 'jardinière'], 0, 'Un jardinier est une personne. Jardinage est l’action, jardiner le verbe.', 'cm1-famille-jardinier'],
            ['Quel est le radical de « jardinage » ?', ['jardin', 'jardina', 'age', 'jardinag'], 0, 'On enlève le suffixe -age : il reste « jardin ».'],
            ['Quel mot n’est PAS de la famille de « chant » ?', ['chandail', 'chanteur', 'chanson', 'chanter'], 0, 'Un chandail est un pull : rien à voir avec le chant.'],
            ['Que veut dire le préfixe « dé- » dans « déplacer » ?', ['le contraire de placer', 'placer de nouveau', 'placer très bien', 'placer vite'], 0, 'Dé- donne le contraire : déplacer, c’est enlever de sa place.'],
            ['« Chat » et « chapeau » sont de la même famille.', ['Vrai', 'Faux'], 1, 'Ils commencent pareil, mais n’ont pas le même sens de base.'],
            ['Quel mot est formé avec le suffixe -eur ?', ['coureur', 'couleur', 'heure', 'peur'], 0, 'Coureur = cour(ir) + -eur. Dans couleur, heure et peur, -eur fait partie du mot.'],
            ['Quel est le contraire de « patient » ?', ['impatient', 'dépatient', 'repatient', 'inpatient'], 0, 'Devant p, le préfixe in- devient im- : impatient.'],
            ['Le contraire de « couvrir » est ___.', ['découvrir', 'recouvrir', 'incouvrir', 'rouvrir'], 0, 'Dé- donne le contraire. Recouvrir veut dire couvrir de nouveau.', 'cm1-famille-decouvrir'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les mots à plusieurs sens',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'Un même mot, deux sens : la phrase décide.',
            retenir: [
              'Beaucoup de mots ont plusieurs sens : glace, feuille, pied.',
              'Le dictionnaire donne chaque sens avec un numéro.',
              'C’est la phrase qui montre le bon sens.',
            ],
            image: 'a small open dictionary with a wooden bookmark, on a white background',
          },
          lecon: {
            titre: 'Un mot, deux sens',
            cours: `Lina mange une **glace** à la vanille. Awa, elle, se regarde dans la **glace** de l’entrée. Le mot est le même, mais elles ne parlent pas de la même chose !

## Un mot, plusieurs sens
Beaucoup de mots ont **plusieurs sens**.
| Mot | Un sens | Un autre sens |
| feuille | d’un arbre | de papier |
| pied | du corps | d’une table |
| bouchon | d’une bouteille | de voitures |

## Dans le dictionnaire
Chaque sens a son numéro.

1. feuille : partie d’un arbre
2. feuille : morceau de papier

## La phrase aide
Pour choisir le bon sens, on lit toute la phrase.

% phrase [La glace|sujet] [fond|verbe] [au soleil|CC].

Une glace qui fond, ce n’est pas un miroir !

## Un mot qui fait une image
Un mot peut aussi faire une image : « Léo est une vraie tortue » veut dire qu’il est très lent. C’est le sens **figuré**.

!> Ne prends pas le premier sens qui te vient : lis la phrase entière.

> Un mot peut avoir plusieurs sens : je cherche celui que la phrase demande.`,
          },
          questions: [
            ['Dans « Lina lèche une glace à la fraise », « glace » désigne…', ['un dessert', 'un miroir', 'une vitre', 'du verglas'], 0, 'On lèche une glace à la fraise : c’est un dessert.'],
            ['« Pied » peut désigner une partie du corps ou le bas d’une table.', ['Vrai', 'Faux'], 0, 'On dit le pied de l’enfant et le pied de la table : deux sens.'],
            ['Dans « Tom range sa feuille dans son classeur », « feuille » désigne…', ['un morceau de papier', 'une partie d’un arbre', 'un légume', 'un pétale'], 0, 'On range une feuille dans un classeur : c’est du papier.'],
            ['Chacun joue à son ___.', ['tour', 'four', 'jour', 'cour'], 0, 'À son tour : quand c’est son moment de jouer.', 'cm1-sens-tour'],
            ['Dans quelle phrase « glace » veut dire « miroir » ?', ['Awa se regarde dans la glace.', 'Je mange une glace.', 'La glace fond.', 'Il y a de la glace sur le lac.'], 0, 'On se regarde dans un miroir, donc dans une glace.'],
            ['Où trouve-t-on les différents sens d’un mot ?', ['dans un dictionnaire', 'dans un atlas', 'dans un horaire', 'dans une recette'], 0, 'Le dictionnaire donne chaque sens, souvent numéroté.'],
            ['Dans « Le pied de la lampe est cassé », « pied » veut dire…', ['le support', 'la jambe', 'le bas du corps', 'une pantoufle'], 0, 'Une lampe n’a pas de jambe : son pied est ce qui la tient debout.'],
            ['Dans « Léo est une vraie tortue », Léo est un animal.', ['Vrai', 'Faux'], 1, 'C’est une image : Léo est très lent, comme une tortue.'],
            ['Dans « Tom taille la mine de son crayon », « mine » désigne…', ['la partie qui écrit', 'un trou dans la terre', 'l’air du visage', 'un explosif'], 0, 'On taille un crayon : la mine est sa pointe qui écrit.'],
            ['Dans quelle phrase « avocat » désigne-t-il un fruit ?', ['Lou mange un avocat.', 'L’avocat plaide au tribunal.', 'L’avocat défend Tom.', 'Un avocat parle au juge.'], 0, 'On mange un fruit. Les autres phrases parlent d’un métier.'],
            ['Dans « Il y a un bouchon sur la route », « bouchon » désigne…', ['des voitures arrêtées en file', 'ce qui ferme une bouteille', 'un petit bois', 'un jeu de cartes'], 0, 'Sur une route, un bouchon, ce sont des voitures qui n’avancent plus.'],
            ['Dans quelle phrase « tour » désigne-t-il un bâtiment ?', ['Nous montons dans la tour.', 'C’est mon tour.', 'Il fait un tour de vélo.', 'Elle fait un tour de magie.'], 0, 'On monte dans une tour : c’est un bâtiment haut.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’orthographe des mots',
          axe: 'Le vocabulaire et l’orthographe',
          fiche: {
            accroche: 'a ou à ? et ou est ? On teste avec un autre mot.',
            retenir: [
              'a = avait ; à ne se remplace pas. Est = était ; et = et puis.',
              'On = il ; ont = avaient. Son = mon ; sont = étaient.',
              'Une lettre muette se trouve avec le féminin : petit, petite.',
            ],
            image: 'a pencil with a small eraser and a notebook with a ribbon, on a white background',
          },
          lecon: {
            titre: 'Les mots qui se prononcent pareil',
            cours: `Lou a un chien. Il va à la piscine avec Tom et Awa. Dans cette phrase, a et à, et et est se disent pareil ! Pour choisir, on essaie un mot de remplacement.

## a ou à ?
Si on peut dire **avait**, on écrit **a** : c’est le verbe avoir. Sinon, c’est **à**.

= Lou a un chien (avait). Il va à la piscine.

## et ou est ?
Si on peut dire **était**, on écrit **est**. Si on peut dire **et puis**, on écrit **et**.

= Tom et Awa sont là. Le chien est gentil.

## on, ont, son, sont
| Mot | On essaie | Exemple |
| on | il | on chante |
| ont | avaient | elles ont un chat |
| son | mon | son sac |
| sont | étaient | elles sont là |

## La lettre muette
À la fin d’un mot, une lettre ne s’entend pas toujours. Pour la trouver, on pense au **féminin**.

% mot peti(t) ; froi(d)

= petit → petite ; froid → froide

!> « Il a » ne s’écrit jamais « il à » : après il, elle ou on, c’est le verbe avoir.

> Je teste le mot de remplacement : si la phrase reste juste, j’ai trouvé la bonne écriture.`,
          },
          questions: [
            ['Zoé ___ un vélo rouge.', ['a', 'à', 'as', 'ah'], 0, '« Zoé avait un vélo » marche : c’est le verbe avoir, donc « a ».', 'cm1-orthographe-a-velo'],
            ['Dans « Tom est content », on peut dire « Tom était content ».', ['Vrai', 'Faux'], 0, '« Était » marche : on écrit « est », du verbe être.'],
            ['Quelle phrase est bien écrite ?', ['Lina va à la piscine.', 'Lina va a la piscine.', 'Lina vas à la piscine.', 'Lina à à la piscine.'], 0, 'Rien ne remplace « à la piscine » : on écrit « à ».'],
            ['Par quel mot teste-t-on « sont » ?', ['étaient', 'avaient', 'mon', 'il'], 0, '« Ils étaient gais » marche : on écrit « sont ».'],
            ['Quelle est la lettre muette de « petit » ?', ['t', 'p', 'i', 'e'], 0, 'Petit se termine par un t que l’on n’entend pas.'],
            ['Comment trouver la lettre muette de « grand » ?', ['On pense à « grande »', 'On compte les syllabes', 'On cherche un synonyme', 'On le lit à voix haute'], 0, 'Au féminin, « grande » fait entendre le d.'],
            ['Sami ___ Tom jouent au ballon.', ['et', 'est', 'es', 'ai'], 0, '« Sami et puis Tom » marche : on écrit « et ».', 'cm1-orthographe-et-tom'],
            ['Laquelle de ces phrases est juste ?', ['On a mangé des crêpes.', 'Ont a mangé des crêpes.', 'On à mangé des crêpes.', 'Ont à mangé des crêpes.'], 0, '« Il a mangé » marche pour les deux mots : « on » puis « a ».'],
            ['« Mes amis son venus » est bien écrit.', ['Vrai', 'Faux'], 1, '« Mes amis étaient venus » marche : on écrit « sont ».'],
            ['Quelle phrase écrit bien « son » ?', ['Lou range son cartable.', 'Lou range sont cartable.', 'Lou range sons cartable.', 'Lou range sonc cartable.'], 0, '« Mon cartable » marche : on écrit « son ».'],
            ['Dans quelle phrase « est » et « à » sont-ils bien écrits ?', ['Awa est à la bibliothèque.', 'Awa et à la bibliothèque.', 'Awa est a la bibliothèque.', 'Awa et a la bibliothèque.'], 0, '« Était » marche pour « est ». Rien ne remplace « à la bibliothèque ».'],
            ['Quel mot s’écrit avec un d muet à la fin ?', ['froid', 'nuit', 'chat', 'lit'], 0, 'Froid : on entend le d au féminin, froide.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comprendre un texte',
          axe: 'La lecture',
          fiche: {
            accroche: 'Lire, c’est aussi comprendre ce qui n’est pas écrit.',
            retenir: [
              'Je cherche qui, quoi, où, quand et pourquoi.',
              'Un pronom (il, elle, lui) remplace un nom déjà cité.',
              'Un indice du texte montre ce qu’un personnage ressent.',
            ],
            image: 'an open book with a small magnifying glass resting on the page, on a white background',
          },
          lecon: {
            titre: 'Lire entre les lignes',
            cours: `Un texte dit des choses, et il en laisse deviner d’autres. Lis d’abord ce petit récit.

## Un petit récit
Samedi matin, Inès entre dans la boulangerie avec une pièce de deux euros. Devant elle, un petit garçon regarde les gâteaux, le nez collé à la vitre. Il compte ses pièces, soupire, puis recompte. « Il m’en manque une », murmure-t-il.

Inès hésite un instant. Puis elle pose sa pièce sur le comptoir et dit à la boulangère : « Pour lui, s’il vous plaît. » Le garçon rougit et sourit.

Inès, elle, sort sans acheter de gâteau, mais elle marche plus légèrement qu’en arrivant. Dehors, elle chantonne même un peu. Un peu plus loin, elle se retourne : le garçon sort, un petit sac à la main.

## Ce que dit le texte
Qui ? Inès et un garçon. Où ? Dans une boulangerie. Quand ? Samedi matin. Ces réponses sont écrites.

## Ce que le texte ne dit pas
Pourquoi Inès donne-t-elle sa pièce ? Personne ne l’explique. On le devine avec des **indices**.

~ Il compte ses pièces → Il lui en manque une → Inès l’aide

% phrase [Inès|sujet] [pose|verbe] [sa pièce|COD] [sur le comptoir|CC].

## Qui est « il » ?
Un **pronom** remplace un nom déjà cité. Dans « Il compte ses pièces », « il » est le petit garçon.

!> Ne réponds pas avec ce que tu imagines : appuie-toi sur les mots du texte.

> Je lis avec attention, je cherche des indices, puis je choisis la réponse que le texte permet.`,
          },
          questions: [
            ['« Zoé range sa trousse et son cahier, puis ferme son sac. La cloche sonne. » Où est Zoé ?', ['À l’école', 'À la piscine', 'Au marché', 'Au cinéma'], 0, 'La trousse, le cahier et la cloche mènent à l’école.'],
            ['« Malo tend la main à Yanis, tombé dans la cour. Il l’aide à se relever. » Qui aide l’autre ?', ['Malo', 'Yanis', 'La cour', 'Un maître'], 0, '« Il » est celui qui tend la main : Malo. Yanis est celui qui est tombé.'],
            ['« Lina sonne trois fois. Personne ne répond. Elle repart, les épaules basses. » Lina espérait trouver quelqu’un.', ['Vrai', 'Faux'], 0, 'Elle sonne trois fois puis repart, les épaules basses : elle est déçue.'],
            ['« Il tombait des cordes. Awa ouvrit son parapluie et sauta dans une flaque. » Quel temps fait-il ?', ['Il pleut très fort', 'Il neige', 'Il y a du vent', 'Il fait très chaud'], 0, 'Avec le parapluie et la flaque, « des cordes » veut dire une pluie très forte.'],
            ['« Je n’ai plus faim, dit Tom en repoussant son assiette. Mais garde-moi le dessert ! » Que veut Tom ?', ['Manger le dessert plus tard', 'Ne pas avoir de dessert', 'Reprendre de la viande', 'Quitter la table pour jouer'], 0, 'Il demande qu’on lui garde le dessert : il le mangera après.'],
            ['« Léo regarde la pendule, tapote la table, puis se lève en soupirant. » Que ressent Léo ?', ['De l’impatience', 'De la joie', 'De la peur', 'De la tristesse'], 0, 'Il regarde l’heure, tapote et soupire : il trouve que cela dure trop longtemps.'],
            ['Inès tend son cahier à Lou : « Tiens, il est à toi, tu l’avais oublié ! » Qui avait oublié le cahier ?', ['Lou', 'Inès', 'La maîtresse', 'Personne'], 0, 'Inès parle à Lou, donc « tu », c’est Lou : Lou avait oublié son cahier.'],
            ['« Le sol brillait, les assiettes étaient rangées. Papa entra et sourit. » Que s’est-il passé avant ?', ['On a fait le ménage', 'On a cassé une assiette', 'On a mangé dehors', 'On a dormi'], 0, 'Sol brillant, assiettes rangées : quelqu’un a fait le ménage avant l’arrivée de Papa.'],
            ['« Dans le noir, Sami entend un craquement. Il retient son souffle et serre la main de sa sœur. » Sami n’a pas peur.', ['Vrai', 'Faux'], 1, 'Il retient son souffle et serre la main de sa sœur : il a peur.'],
            ['« Le chien aboie et tourne en rond devant la porte. Tom prend son manteau. » Que va faire Tom ?', ['Sortir le chien', 'Donner à manger au chien', 'Laver le chien', 'Coucher le chien'], 0, 'Le chien attend devant la porte et Tom prend son manteau : ils vont sortir.'],
            ['« Le cirque est arrivé hier. Ce matin, des affiches colorées couvrent les murs du village. » Pourquoi ces affiches ?', ['Pour annoncer le spectacle', 'Pour vendre des maisons', 'Pour fêter la rentrée', 'Pour chercher un chien'], 0, 'Le cirque vient d’arriver : les affiches annoncent son spectacle.'],
            ['« Nour sort un pull de son sac et le tend à sa sœur, qui frissonne. » Pourquoi Nour tend-elle un pull ?', ['Sa sœur a froid', 'Sa sœur a faim', 'Sa sœur est fâchée', 'Sa sœur a perdu son sac'], 0, 'Frissonner, c’est trembler de froid : Nour lui donne de quoi se couvrir.'],
          ],
        },
      ],
    },
  ],
}
