// Français — CE2, lot A : la phrase, puis les noms et l’adjectif (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2), « Se repérer dans la phrase simple ». Au CE2 on dit
// « complément » sans distinguer COD et COI. Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce2-a.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE2 (A)',

  motif: 'Le primaire, lot CE2 : la phrase (sujet, verbe, compléments, types, formes, ponctuation), le nom, le déterminant et l’adjectif.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Sujet, verbe, compléments',
          axe: 'La phrase',
          fiche: {
            accroche: 'Une phrase se découpe en trois sortes de morceaux.',
            retenir: [
              'Le groupe sujet dit qui fait l’action : c’est… qui ?',
              'Le verbe dit ce qu’on fait. Il change avec le temps.',
              'Les compléments précisent : quoi, à qui, où, quand.',
            ],
            image: 'a toy train with a red engine and two colorful wagons on a small track',
          },
          lecon: {
            titre: 'Découpe ta phrase en morceaux',
            cours: `À la récré, Tom lance le ballon à Awa. Qui fait l’action ? Que fait-il ? À qui ? Une phrase se découpe en morceaux.

% phrase [Tom|sujet] [lance|verbe] [le ballon|complément] [à Awa|complément].

## Le groupe sujet
Il dit **qui fait l’action**. Pour le trouver, demande : c’est… qui ? Il peut avoir plusieurs mots.

= C’est Tom qui lance le ballon.

## Le verbe
Il dit **ce qu’on fait**. Il change quand le temps change : Tom lance, demain Tom lancera.

## Les compléments
Ils donnent des **précisions** : quoi, à qui, où, quand. En CE2, on les appelle tous compléments. On peut souvent les déplacer.

% phrase [Ce matin,|complément] [Lina|sujet] [mange|verbe] [à la cantine|complément].

!> Le sujet n’est pas toujours le premier mot. Dans « Ce matin, Lina mange », le sujet est Lina.

> Le sujet dit qui, le verbe dit ce qu’on fait, les compléments précisent.`,
          },
          questions: [
            ['Quel est le verbe ?\n% texte Inès mange une pomme.', ['mange', 'Inès', 'une pomme', 'pomme'], 0, 'Que fait Inès ? Elle mange. C’est le verbe.'],
            ['Quel est le groupe sujet ?\n% texte Le petit chat dort sur le canapé.', ['Le petit chat', 'Le petit', 'chat dort', 'le canapé'], 0, 'C’est le petit chat qui dort. Le sujet a trois mots.'],
            ['Le verbe change quand on change le temps.', ['Vrai', 'Faux'], 0, 'Oui ! Tom lance, puis Tom lancera.'],
            ['Quelle question aide à trouver le sujet ?', ['C’est… qui ?', 'C’est… où ?', 'C’est… quand ?', 'C’est… combien ?'], 0, 'On demande : c’est… qui ? Et on trouve le sujet.'],
            ['Quel groupe est un complément ?\nZoé range sa chambre.', ['sa chambre', 'Zoé', 'range', 'Zoé range'], 0, 'Sa chambre dit ce que Zoé range : c’est un complément.'],
            ['Le sujet est toujours un seul mot.', ['Vrai', 'Faux'], 1, 'Non ! Mon petit frère est un sujet de trois mots.'],
            ['Quel est le sujet ?\n% texte Demain, mes cousins viendront chez nous.', ['mes cousins', 'Demain', 'nous', 'chez nous'], 0, 'Qui est-ce qui viendra ? Mes cousins. Demain est un complément.'],
            ['Quel groupe dit où ça se passe ?\nSami joue au foot dans la cour.', ['dans la cour', 'au foot', 'Sami', 'joue'], 0, 'Dans la cour répond à la question où.'],
            ['Combien y a-t-il de compléments ?\nLéa offre une fleur à sa mère.', ['2', '1', '3', '0'], 0, 'Il y en a deux : une fleur, et à sa mère.'],
            ['Un complément peut dire où se passe l’action.', ['Vrai', 'Faux'], 0, 'Oui ! Comme dans la cour, à la maison.'],
            ['Dans quelle phrase le sujet a trois mots ?', ['Mon petit frère dort.', 'Mon frère dort bien.', 'Lina dort dans son lit.', 'Il dort.'], 0, 'Mon petit frère : trois mots pour dire qui dort.'],
            ['Dans « Lina chante fort. », le verbe est « fort ».', ['Vrai', 'Faux'], 1, 'Non ! Le verbe est chante. Fort est un complément.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les types de phrases',
          axe: 'La phrase',
          fiche: {
            accroche: 'Raconter, demander ou ordonner : trois types.',
            retenir: [
              'La phrase déclarative raconte : Il y a des gâteaux.',
              'La phrase interrogative pose une question : Tu en veux ?',
              'La phrase impérative donne un ordre : Prends-en un !',
            ],
            image: 'three round speech bubbles in a row, one with a dot, one with a question mark, one with an exclamation mark',
          },
          lecon: {
            titre: 'Raconter, demander, ordonner',
            cours: `Au goûter, Malo dit : « Il y a des gâteaux. » Puis il demande : « Tu en veux ? » Puis il propose : « Prends-en un ! » Trois phrases, trois buts.

% texte Il y a des gâteaux. / Tu en veux ? / Prends-en un !

## Raconter
La phrase **déclarative** donne une information. Elle finit par un point.

## Demander
La phrase **interrogative** pose une question. Elle finit par un point d’interrogation. Tu viens ? Est-ce que tu viens ? Viens-tu ? Où vas-tu ?

## Ordonner
La phrase **impérative** donne un ordre ou un conseil. Le verbe est au début, sans sujet.

= Range ta chambre !

!> Un ordre poli peut finir par un point : « Ferme la porte, s’il te plaît. » Il reste impératif.

> Déclarative : je raconte. Interrogative : je demande. Impérative : j’ordonne.`,
          },
          questions: [
            ['Quel est le type de cette phrase ?\n% texte Où est ton cartable ?', ['interrogative', 'déclarative', 'impérative', 'négative'], 0, 'Elle pose une question : elle est interrogative.'],
            ['Quelle phrase donne un ordre ?', ['Range tes jouets.', 'Tu ranges tes jouets ?', 'Il range ses jouets.', 'Ranges-tu tes jouets ?'], 0, 'Range tes jouets : on demande de faire quelque chose.'],
            ['Une phrase déclarative finit le plus souvent par un point.', ['Vrai', 'Faux'], 0, 'Oui ! Elle raconte ou elle informe, et elle finit par un point.'],
            ['Quelle phrase pose une question ?', ['Veux-tu du pain ?', 'Je veux du pain.', 'Prends du pain.', 'Il veut du pain.'], 0, 'Veux-tu du pain ? On attend une réponse.'],
            ['Quel est le type de cette phrase ?\n% texte Les enfants jouent dans le jardin.', ['déclarative', 'interrogative', 'impérative', 'négative'], 0, 'Elle raconte ce que font les enfants : elle est déclarative.'],
            ['Une phrase interrogative sert à donner un ordre.', ['Vrai', 'Faux'], 1, 'Non ! Elle pose une question. L’ordre, c’est l’impérative.'],
            ['Quelle phrase est interrogative ?', ['Pourquoi pleures-tu ?', 'Tu pleures depuis hier.', 'Pleure un bon coup.', 'Il pleure encore.'], 0, 'Pourquoi pleures-tu ? Elle pose une question.'],
            ['Quand part le train ___', ['?', '.', '!', ','], 0, 'Quand annonce une question : on met un point d’interrogation.', 'ce2-types-fin-question'],
            ['Quelle phrase est impérative ?', ['Ferme la porte.', 'Tu dois fermer la porte.', 'Il ferme la porte.', 'Tu fermes la porte ?'], 0, 'Ferme la porte : un ordre, avec le verbe en premier.'],
            ['Mets en question : « Tu aimes les fraises. »', ['Aimes-tu les fraises ?', 'Aimes-tu les fraises.', 'Tu aimes-tu les fraises ?', 'Tu aimes les fraises !'], 0, 'On met le verbe devant et on termine par un point d’interrogation.'],
            ['Dans « Mange ta soupe ! », il n’y a pas de sujet écrit.', ['Vrai', 'Faux'], 0, 'Oui ! Dans un ordre, on ne dit pas tu.'],
            ['« Viens vite ! » est une phrase déclarative.', ['Vrai', 'Faux'], 1, 'Non ! Elle donne un ordre : elle est impérative.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les formes de phrases',
          axe: 'La phrase',
          fiche: {
            accroche: 'Dire non, ou montrer une émotion !',
            retenir: [
              'La forme négative entoure le verbe : ne… pas.',
              'On dit aussi : ne… plus, ne… jamais, ne… rien.',
              'La forme exclamative montre une émotion : Quelle belle fête !',
            ],
            image: 'a cartoon balloon with a surprised face next to a red crossed circle sign',
          },
          lecon: {
            titre: 'Non, non ! Oh, super !',
            cours: `Yanis demande : « Tu aimes les épinards ? » Lina répond : « Non, je n’aime pas ça ! » Sa phrase dit non, et elle montre une émotion.

## La forme négative
Pour dire non, deux petits mots **entourent le verbe**.

% phrase [Sami|sujet] [ne|négation] [mange|verbe] [pas|négation] [de poisson|complément].

| On écrit | Ça veut dire |
| ne… pas | non |
| ne… plus | c’est fini |
| ne… jamais | pas une seule fois |
| ne… rien | aucune chose |

Devant une voyelle, ne devient **n’** : Lina n’aime pas ça.

## La forme exclamative
Elle montre la joie, la peur ou la surprise. Elle finit par un point d’exclamation.

= Quelle belle fête !

~ Lou ferme la porte. → Lou ne ferme pas la porte.

!> À l’oral, on oublie souvent ne. À l’écrit, on écrit les deux mots.

> Négative : ne… pas autour du verbe. Exclamative : une émotion et un point d’exclamation.`,
          },
          questions: [
            ['Quelle phrase est négative ?', ['Je ne chante pas.', 'Je chante bien.', 'Chante avec moi !', 'Chantes-tu ?'], 0, 'Ne et pas entourent le verbe : la phrase est négative.'],
            ['Quels mots entourent le verbe ?\n% texte Awa ne mange jamais de fruits.', ['ne… jamais', 'Awa… mange', 'mange… de', 'jamais… de'], 0, 'Ne et jamais entourent le verbe mange.'],
            ['Devant une voyelle, « ne » devient « n’ ».', ['Vrai', 'Faux'], 0, 'Oui ! On écrit : elle n’aime pas.'],
            ['Quelle phrase est exclamative ?', ['Quelle belle journée !', 'La journée est belle.', 'Où est la plage ?', 'Va à la plage.'], 0, 'Quelle belle journée ! montre une émotion.'],
            ['Zoé ___ aime pas le chocolat noir.', ['n’', 'ne', 'non', 'ni'], 0, 'Devant aime, ne devient n’ : elle n’aime pas.', 'ce2-formes-n-aime'],
            ['Dans une phrase négative, « ne » se met après le verbe.', ['Vrai', 'Faux'], 1, 'Non ! Ne et pas entourent le verbe : ne mange pas.'],
            ['Quelle phrase veut dire que la pluie est finie ?', ['Il ne pleut plus.', 'Il ne pleut jamais.', 'Il pleut encore.', 'Il pleut déjà.'], 0, 'Ne… plus, ça veut dire que c’est fini.'],
            ['Mets à la forme négative : « Nous avons faim. »', ['Nous n’avons pas faim.', 'Nous ne avons pas faim.', 'Nous avons pas faim.', 'Nous n’avons faim pas.'], 0, 'On entoure le verbe : n’avons pas. Ne devient n’ devant avons.'],
            ['Combien de mots forment la négation ?\n% texte Lina ne joue plus au foot.', ['2', '1', '3', '4'], 0, 'Il y a deux mots : ne et plus.'],
            ['« Comme je suis content ! » est une phrase exclamative.', ['Vrai', 'Faux'], 0, 'Oui ! Elle montre une émotion, avec un point d’exclamation.'],
            ['Quelle phrase est négative ET exclamative ?', ['Il ne faut pas pleurer !', 'Il faut pleurer !', 'Faut-il pleurer ?', 'Il ne faut pas pleurer.'], 0, 'Elle a ne… pas et un point d’exclamation.'],
            ['Une phrase exclamative finit toujours par un point.', ['Vrai', 'Faux'], 1, 'Non ! Elle finit par un point d’exclamation.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La ponctuation et le dialogue',
          axe: 'La phrase',
          fiche: {
            accroche: 'Un point, deux guillemets : on entend les personnages.',
            retenir: [
              'Une phrase commence par une majuscule et finit par . ? ou !',
              'Les guillemets « » entourent les paroles prononcées.',
              'Le deux-points : annonce les paroles.',
            ],
            image: 'two round speech bubbles facing each other, one blue and one yellow',
          },
          lecon: {
            titre: 'Fais parler tes personnages',
            cours: `À la récré, Noé crie : « J’ai gagné ! » Jade répond : « Bravo ! » Comment écrire ce que les gens disent ?

% texte Noé crie : « J’ai gagné ! » / Jade répond : « Bravo ! »

## Finir la phrase
Une phrase commence par une **majuscule**. Elle finit par un point, un point d’interrogation ou un point d’exclamation.

## Écrire les paroles
Les **guillemets** entourent ce que dit la personne. Avant les paroles, on met deux points. On appelle cela le discours direct.

## Le verbe de parole
Il dit comment on parle : dit, demande, répond, crie.

= Lou demande : « Tu viens ? »

!> Les guillemets entourent seulement les paroles prononcées. Dans « Lou dit qu’il pleut », il n’y en a pas.

> Majuscule au début, signe à la fin. Deux-points et guillemets pour les paroles.`,
          },
          questions: [
            ['Quel signe finit cette phrase ?\n% texte Où habites-tu', ['?', '.', '!', ','], 0, 'C’est une question : on met un point d’interrogation.'],
            ['Que met-on au début d’une phrase ?', ['une majuscule', 'un point', 'une virgule', 'un guillemet'], 0, 'Toute phrase commence par une majuscule.'],
            ['Les guillemets entourent les paroles de quelqu’un.', ['Vrai', 'Faux'], 0, 'Oui ! Ils montrent ce que la personne dit.'],
            ['Quelles sont les paroles d’Awa ?\n% texte Awa dit : « J’ai faim ! »', ['J’ai faim !', 'Awa dit', 'dit : J’ai', 'Awa dit : J’ai'], 0, 'Les paroles sont entre guillemets : J’ai faim !'],
            ['Lou dit ___ « Viens ! »', [':', ';', '.', '…'], 0, 'Avant les paroles, on met deux points.', 'ce2-ponct-deux-points'],
            ['On met un point d’interrogation après une phrase qui raconte.', ['Vrai', 'Faux'], 1, 'Non ! Il sert pour les questions. Une phrase qui raconte finit par un point.'],
            ['Quelle phrase est bien écrite ?', ['Tom dit : « Viens ! »', 'Tom dit : Viens !', 'Tom : dit « Viens ! »', '« Tom dit : Viens ! »'], 0, 'Les deux-points, puis les guillemets autour des paroles.'],
            ['Quel est le verbe de parole ?\n% texte Zoé répond : « Oui ! »', ['répond', 'Zoé', 'Oui', 'Zoé répond'], 0, 'Répond dit comment Zoé parle.'],
            ['Il manque quoi ? Lina dit : Bonjour !', ['des guillemets', 'des tirets', 'des parenthèses', 'des majuscules'], 0, 'Il faut des guillemets autour des paroles : « Bonjour ! »'],
            ['Dans un dialogue, un tiret montre qu’une autre personne parle.', ['Vrai', 'Faux'], 0, 'Oui ! À chaque tiret, c’est un autre personnage qui parle.'],
            ['Quelle phrase a les guillemets au bon endroit ?', ['Sami dit : « Je cours. »', 'Sami « dit : Je cours. »', '« Sami dit » : Je cours.', 'Sami dit : Je « cours. »'], 0, 'Seules les paroles de Sami sont entre guillemets.'],
            ['Dans « Léa dit qu’il pleut. », il faut des guillemets.', ['Vrai', 'Faux'], 1, 'Non ! Léa ne répète pas ses mots exacts, donc pas de guillemets.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Noms et déterminants',
          axe: 'Les mots',
          fiche: {
            accroche: 'Le nom marche rarement tout seul : il a un guide.',
            retenir: [
              'Le nom commun nomme une personne, un animal, une chose.',
              'Le nom propre prend une majuscule : Léa, Paris.',
              'Le déterminant se place devant le nom : le, une, mes, ces.',
            ],
            image: 'a small cartoon duck leading a bigger duck by a ribbon',
          },
          lecon: {
            titre: 'Le nom et son petit guide',
            cours: `La maîtresse écrit au tableau : « Lina a un chien. » Quels mots nomment quelqu’un ou quelque chose ? Et qui les accompagne ?

% phrase [Le|déterminant] [chat|nom commun] de [Lina|nom propre] dort.

## Le nom commun
Il nomme une **personne**, un **animal**, une **chose** ou une idée : un maître, une souris, la joie.

## Le nom propre
Il nomme une personne ou un lieu **unique**. Il commence par une **majuscule** : Awa, Marseille.

## Le déterminant
Il se place **devant le nom** : le, la, les, un, une, des, mon, ma, mes, ce, cette, ces. Il indique si le nom est masculin, féminin, singulier ou pluriel.

% phrase [Ces|déterminant] [billes|nom commun] sont à [Noé|nom propre].

!> Une ville a un nom propre : Lyon. Mais le mot ville est un nom commun, sans majuscule.

> Le nom commun, le nom propre, et le déterminant qui marche devant.`,
          },
          questions: [
            ['Quel mot est un nom propre ?', ['Marseille', 'ville', 'plage', 'rue'], 0, 'Marseille est le nom d’une seule ville : il prend une majuscule.'],
            ['Quel est le déterminant ?\n% texte une grosse tortue', ['une', 'grosse', 'tortue', 'une grosse'], 0, 'Une est devant le nom tortue : c’est le déterminant.'],
            ['Un nom propre commence toujours par une majuscule.', ['Vrai', 'Faux'], 0, 'Oui ! Comme Awa, Lyon ou la France.'],
            ['Quel mot est un nom commun ?', ['fromage', 'Lyon', 'Tom', 'courir'], 0, 'Un fromage est une chose. Lyon et Tom sont des noms propres.'],
            ['___ ballon de Noé est rouge.', ['Le', 'La', 'Les', 'Une'], 0, 'Ballon est masculin et singulier : on dit le ballon.', 'ce2-nom-le-ballon'],
            ['Le mot « chat » est un nom propre.', ['Vrai', 'Faux'], 1, 'Non ! Chat est un nom commun. Il n’a pas de majuscule.'],
            ['Combien y a-t-il de noms ?\n% texte Mon frère mange une pomme.', ['2', '1', '3', '4'], 0, 'Il y a deux noms : frère et pomme.'],
            ['Dans quelle phrase y a-t-il un nom propre ?', ['Sami va à Paris.', 'Le garçon va à l’école.', 'Le chien dort.', 'Ma sœur lit un livre.'], 0, 'Sami et Paris sont des noms propres.'],
            ['Dans « Ces fleurs sentent bon. », quel est le déterminant ?', ['Ces', 'fleurs', 'sentent', 'bon'], 0, 'Ces est devant le nom fleurs.'],
            ['Dans « la joie », le mot « joie » est un nom commun.', ['Vrai', 'Faux'], 0, 'Oui ! Un nom peut dire une émotion : la joie, la peur.'],
            ['Quelle phrase a les bonnes majuscules ?', ['Léa habite à Nantes.', 'léa habite à Nantes.', 'Léa habite à nantes.', 'Léa Habite à Nantes.'], 0, 'Léa et Nantes sont des noms propres. Habite est un verbe.'],
            ['Dans « Awa a des billes. », « des » est un nom commun.', ['Vrai', 'Faux'], 1, 'Non ! Des est un déterminant. Le nom commun est billes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’adjectif',
          axe: 'Les mots',
          fiche: {
            accroche: 'Le mot qui met de la couleur dans la phrase.',
            retenir: [
              'L’adjectif dit comment est le nom : un sac bleu.',
              'Il peut être avant ou après le nom : un petit chat noir.',
              'On peut l’enlever : la phrase reste juste, mais moins précise.',
            ],
            image: 'a paint palette with bright color blobs and a small brush',
          },
          lecon: {
            titre: 'Le mot qui met de la couleur',
            cours: `Inès cherche son sac. « Un sac ? » demande Tom. « Non, un grand sac bleu ! » Maintenant, on sait lequel.

% phrase [Une|déterminant] [petite|adjectif] [souris|nom] [grise|adjectif] dort.

## À quoi sert l’adjectif ?
Il dit **comment est** le nom : sa taille, sa couleur, son caractère. Il apporte une précision.

## Où se cache-t-il ?
Il se place **avant** le nom (un grand sac), **après** le nom (un sac bleu), ou après le verbe être.

% phrase [Le|déterminant] [ciel|nom] [est|verbe] [bleu|adjectif].

## Un truc pour le repérer
On peut l’enlever : la phrase reste correcte, mais elle dit moins de choses.

!> Courir dit une action : c’est un verbe. Chaud dit comment est le nom : c’est un adjectif.

> L’adjectif dit comment est la personne, l’animal ou la chose.`,
          },
          questions: [
            ['Quel est l’adjectif ?\n% texte un gâteau délicieux', ['délicieux', 'un', 'gâteau', 'un gâteau'], 0, 'Comment est le gâteau ? Il est délicieux.'],
            ['Quel mot est un adjectif ?', ['gentil', 'jardin', 'nager', 'mon'], 0, 'Gentil dit comment est quelqu’un : c’est un adjectif.'],
            ['Un adjectif dit comment est un nom.', ['Vrai', 'Faux'], 0, 'Oui ! Grand, bleu, doux sont des adjectifs.'],
            ['Quel est l’adjectif ?\n% texte La soupe est chaude.', ['chaude', 'soupe', 'est', 'La'], 0, 'Comment est la soupe ? Elle est chaude.'],
            ['Quel mot décrit le chien ? Le chien noir dort.', ['noir', 'dort', 'Le', 'chien'], 0, 'Noir dit comment est le chien : c’est un adjectif.'],
            ['Le mot « courir » est un adjectif.', ['Vrai', 'Faux'], 1, 'Non ! Courir est une action : c’est un verbe.'],
            ['Combien y a-t-il d’adjectifs ?\n% texte Mon petit frère porte un long manteau rouge.', ['3', '2', '4', '1'], 0, 'Il y en a trois : petit, long et rouge.'],
            ['Quelle phrase contient un adjectif ?', ['Le lapin blanc saute.', 'Le lapin saute.', 'Il saute vite.', 'Tom saute ici.'], 0, 'Blanc dit comment est le lapin.'],
            ['Quel mot peut-on enlever sans casser la phrase ? Le gentil facteur arrive.', ['gentil', 'facteur', 'arrive', 'Le'], 0, 'Le facteur arrive : la phrase reste juste. Gentil est un adjectif.'],
            ['Un adjectif peut se placer avant le nom.', ['Vrai', 'Faux'], 0, 'Oui ! On dit un grand arbre, avec l’adjectif devant.'],
            ['Quel adjectif est le contraire de « petit » ?', ['grand', 'rapide', 'léger', 'vieux'], 0, 'Le contraire de petit, c’est grand.'],
            ['Dans « Tom est content. », « content » est un verbe.', ['Vrai', 'Faux'], 1, 'Non ! Content dit comment est Tom : c’est un adjectif.'],
          ],
        },
      ],
    },
  ],
}
