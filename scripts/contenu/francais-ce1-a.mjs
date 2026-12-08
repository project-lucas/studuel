// Français — CE1, lot A : la phrase et les mots (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2). Au CE1 aussi, Marcel lit à voix haute : en-tête
// de francais-cp-a.mjs (ce qu'il ne lit pas) et docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce1-a.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE1 (A)',

  motif: 'Le primaire, lot CE1 : la phrase et ses groupes, les types de phrases, les classes de mots.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'La phrase et ses groupes',
          axe: 'La phrase',
          fiche: {
            accroche: 'Qui ? Fait quoi ? Une phrase se découpe !',
            retenir: ['Le sujet dit de qui on parle : le chat.', 'Le verbe dit ce qu’il fait : mange.', 'Le complément donne des détails : une souris.'],
            image: 'a toy train with three colorful wagons, purple, red and green',
          },
          lecon: {
            titre: 'Découpe la phrase en morceaux',
            cours: `Une phrase, c’est comme un petit train. Chaque wagon a son rôle.

% phrase [Le chat|sujet] [mange|verbe] [une souris|complément].

## Le sujet
Il dit **de qui on parle**. Pose la question : qui est-ce qui mange ?

= C’est le chat qui mange.

## Le verbe
Il dit **ce qu’on fait**. C’est le moteur du train. Sans lui, rien n’avance !

## Le complément
Il donne des **détails** : quoi, où, quand.

% phrase [Zoé|sujet] [dort|verbe] [dans son lit|complément].

!> Le sujet n’est pas toujours un seul mot. Le gros chien de Tom, c’est un seul groupe !

> Qui ? Le sujet. Fait quoi ? Le verbe. Les détails ? Le complément.`,
          },
          questions: [
            ['Quel est le verbe ?\n% texte Le lapin saute.', ['saute', 'Le', 'lapin', 'Le lapin'], 0, 'Que fait le lapin ? Il saute.'],
            ['Quel est le sujet ?\n% texte Lina dessine une maison.', ['Lina', 'dessine', 'une', 'maison'], 0, 'Qui est-ce qui dessine ? C’est Lina.'],
            ['Le verbe dit ce qu’on fait.', ['Vrai', 'Faux'], 0, 'Oui ! Le verbe, c’est le moteur de la phrase.'],
            ['Quel est le sujet ?\n% texte Les oiseaux chantent.', ['Les oiseaux', 'chantent', 'oiseaux chantent', 'Les'], 0, 'Qui est-ce qui chante ? Les oiseaux.'],
            ['Pour trouver le sujet, on demande…', ['Qui est-ce qui ?', 'Où est-ce que ?', 'C’est quand ?', 'Combien de ?'], 0, 'On demande : qui est-ce qui ? Et on trouve le sujet.'],
            ['Le sujet est toujours un seul mot.', ['Vrai', 'Faux'], 1, 'Non ! Le petit chat noir, c’est un sujet de quatre mots.'],
            ['Quel est le sujet ?\n% texte Le gros chien de Tom dort.', ['Le gros chien de Tom', 'chien de Tom', 'Tom dort', 'Le gros chien'], 0, 'Qui est-ce qui dort ? Le gros chien de Tom. On prend tout le groupe.'],
            ['Quel groupe dit où ça se passe ?\n% texte Sami joue dans le jardin.', ['dans le jardin', 'Sami', 'joue', 'Sami joue'], 0, 'Dans le jardin dit où. C’est un complément.'],
            ['Quel est le verbe ?\n% texte Ce matin, papa prépare un gâteau.', ['prépare', 'papa', 'matin', 'gâteau'], 0, 'Que fait papa ? Il prépare.'],
            ['Quelle phrase a un complément ?', ['Awa lit un livre.', 'Awa lit.', 'Le chat dort.', 'Il pleut.'], 0, 'Awa lit quoi ? Un livre. C’est le complément.'],
            ['Dans la phrase, tous les jours dit quand.\n% texte Tous les jours, Noé court.', ['Vrai', 'Faux'], 0, 'Oui ! C’est un complément qui dit quand.'],
            ['Par quoi on peut remplacer le sujet ?\n% texte Ma sœur arrive.', ['Elle', 'Il', 'Nous', 'Je'], 0, 'Ma sœur, c’est elle : elle arrive.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les trois types de phrases',
          axe: 'La phrase',
          fiche: {
            accroche: 'Raconter, demander ou donner un ordre ?',
            retenir: ['La phrase déclarative raconte : Il pleut.', 'La phrase interrogative pose une question : Il pleut ?', 'La phrase impérative donne un ordre : Prends ton manteau !'],
            image: 'three speech bubbles floating, with a dot, a question mark and an exclamation mark',
          },
          lecon: {
            titre: 'Je raconte, je demande, j’ordonne',
            cours: `Une phrase peut servir à trois choses.

% texte Tu viens. / Tu viens ? / Viens !

## Raconter
La phrase **déclarative** raconte ou explique. Elle finit par un point.

= Tom range sa chambre.

## Demander
La phrase **interrogative** pose une question. Elle finit par un point d’interrogation.

= Est-ce que Tom range sa chambre ?

## Donner un ordre
La phrase **impérative** donne un ordre ou un conseil. Elle finit par un point ou un point d’exclamation.

= Range ta chambre !

Tu as vu ? Dans un ordre, **on ne dit pas tu**.

!> Une question peut commencer par où, quand, qui, comment ou pourquoi.

> Déclarative : je raconte. Interrogative : je demande. Impérative : j’ordonne.`,
          },
          questions: [
            ['Cette phrase sert à quoi ?\n% texte Quel âge as-tu ?', ['poser une question', 'raconter', 'donner un ordre', 'dire non'], 0, 'Elle finit par un point d’interrogation : elle pose une question.'],
            ['Cette phrase sert à quoi ?\n% texte Ferme la porte !', ['donner un ordre', 'raconter', 'poser une question', 'dire merci'], 0, 'On demande de faire quelque chose : c’est un ordre.'],
            ['Une phrase déclarative raconte.', ['Vrai', 'Faux'], 0, 'Oui ! Comme : Le chat dort.'],
            ['Cette phrase est de quel type ?\n% texte Le bateau avance vite.', ['déclarative', 'interrogative', 'impérative', 'négative'], 0, 'Elle raconte quelque chose : elle est déclarative.'],
            ['Quelle phrase pose une question ?', ['Où habites-tu ?', 'J’habite ici.', 'Viens ici !', 'Il habite à Lyon.'], 0, 'Où habites-tu ? On attend une réponse.'],
            ['Une phrase interrogative donne un ordre.', ['Vrai', 'Faux'], 1, 'Non ! Elle pose une question. L’ordre, c’est la phrase impérative.'],
            ['Quelle phrase est impérative ?', ['Mets ton manteau.', 'Tu mets ton manteau.', 'Mets-tu ton manteau ?', 'Il met son manteau.'], 0, 'On donne un ordre, et on ne dit pas tu.'],
            ['Lis. Quel point faut-il mettre ?\n% texte Pourquoi ris-tu', ['?', '.', '!', ','], 0, 'Pourquoi annonce une question : on met un point d’interrogation.'],
            ['___ viens-tu ? À midi.', ['Quand', 'Où', 'Qui', 'Comment'], 0, 'On répond : à midi. La question commence par quand.', 'ce1-types-quand'],
            ['Change en ordre : Tu manges ta soupe.', ['Mange ta soupe !', 'Manges-tu ta soupe ?', 'Tu as mangé ta soupe.', 'Il mange ta soupe.'], 0, 'Dans un ordre, on enlève tu : Mange ta soupe !'],
            ['Cette phrase est interrogative.\n% texte Est-ce que tu as faim ?', ['Vrai', 'Faux'], 0, 'Oui ! Est-ce que annonce une question.'],
            ['La réponse est : Je m’appelle Jade. Quelle est la question ?', ['Comment t’appelles-tu ?', 'Où habites-tu ?', 'Quel âge as-tu ?', 'Qui est là-bas ?'], 0, 'Elle dit son prénom. On a demandé : Comment t’appelles-tu ?'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Phrases négatives et exclamatives',
          axe: 'La phrase',
          fiche: {
            accroche: 'Dire non, ou crier de joie !',
            retenir: ['La négation encadre le verbe : ne… pas.', 'On dit aussi : ne… plus, ne… jamais, ne… rien.', 'La phrase exclamative montre une émotion : Quelle belle fête !'],
            image: 'a cartoon balloon with a surprised face next to a red crossed circle sign',
          },
          lecon: {
            titre: 'Non, non ! Oh, super !',
            cours: `## Dire non
Pour dire non, deux petits mots **encadrent le verbe**.

% phrase Tom [ne|négation] mange [pas|négation].

| On dit | Ça veut dire |
| ne… pas | non |
| ne… plus | c’est fini |
| ne… jamais | pas une seule fois |
| ne… rien | aucune chose |

Devant une voyelle, ne devient **n’** : il n’a pas faim.

## Montrer une émotion
La phrase **exclamative** montre la joie, la peur ou la surprise. Elle finit par un point d’exclamation.

= Quel beau dessin !

!> N’oublie pas le ne ! On écrit : je ne veux pas.

> Négative : ne… pas autour du verbe. Exclamative : une émotion et un point d’exclamation.`,
          },
          questions: [
            ['Cette phrase est négative.\n% texte Le chien n’aboie pas.', ['Vrai', 'Faux'], 0, 'Oui ! On voit n’ et pas autour du verbe.'],
            ['Quelle phrase dit non ?', ['Je ne dors pas.', 'Je dors bien.', 'Je dors tard.', 'Je dors ici.'], 0, 'On voit ne et pas : la phrase est négative.'],
            ['Je ne mange ___.', ['pas', 'ne', 'non', 'par'], 0, 'On encadre le verbe : ne mange pas.', 'ce1-neg-pas'],
            ['Quelle phrase montre une émotion ?', ['Comme c’est beau !', 'C’est une fleur.', 'Où est la fleur ?', 'La fleur est là.'], 0, 'On s’exclame : comme c’est beau !'],
            ['Quel est le contraire de : Il pleut ?', ['Il ne pleut pas.', 'Il pleut encore.', 'Il pleut beaucoup.', 'Il a plu.'], 0, 'On ajoute ne et pas autour du verbe.'],
            ['Cette phrase est exclamative.\n% texte La table est ronde.', ['Vrai', 'Faux'], 1, 'Non ! Elle raconte, sans émotion. Elle finit par un point.'],
            ['Je n’ai plus de bonbons. Ça veut dire…', ['J’ai tout fini.', 'J’en ai beaucoup.', 'J’en veux plus tard.', 'J’en ai deux.'], 0, 'Ne plus, ça veut dire que c’est fini.'],
            ['Zoé ___ a pas peur.', ['n’', 'ne', 'n', 'non'], 0, 'Devant une voyelle, ne devient n’ : elle n’a pas peur.', 'ce1-neg-elision'],
            ['Quelle phrase est bien écrite ?', ['Je ne veux pas.', 'Je veux pas.', 'Je ne pas veux.', 'Je pas veux.'], 0, 'Ne et pas encadrent le verbe : ne veux pas.'],
            ['Quel est le contraire de : Tom a toujours froid ?', ['Tom n’a jamais froid.', 'Tom a souvent froid.', 'Tom a très froid.', 'Tom a encore froid.'], 0, 'Le contraire de toujours, c’est ne… jamais.'],
            ['Le contraire de : Je vois tout, c’est…', ['Je ne vois rien.', 'Je ne vois plus.', 'Je vois bien.', 'Je vois mal.'], 0, 'Le contraire de tout, c’est ne… rien.'],
            ['Dans une phrase négative, il y a deux petits mots.', ['Vrai', 'Faux'], 0, 'Oui ! Ne et pas, ne et plus, ne et jamais…'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Noms et déterminants',
          axe: 'Les mots',
          fiche: {
            accroche: 'Le nom ne se promène jamais tout seul !',
            retenir: ['Le nom commun : une personne, un animal, une chose.', 'Le nom propre prend une majuscule : Zoé, Paris.', 'Le déterminant est devant le nom : le, une, mes, cette.'],
            image: 'a small cartoon duck leading a bigger duck by a ribbon',
          },
          lecon: {
            titre: 'Le nom et son petit guide',
            cours: `## Le nom commun
Il nomme une **personne**, un **animal**, une **chose**, et même une émotion : la joie, la peur.

% image canard ; voiture ; couronne

## Le nom propre
Il nomme quelqu’un ou un lieu unique. Il prend toujours une **majuscule**.

= Awa, Marseille, la France

## Le déterminant
C’est le **petit guide** du nom. Il marche devant.

% phrase [une|déterminant] [tortue|nom]   [mes|déterminant] [billes|nom]

| Les déterminants |
| un, une, des |
| le, la, les, l’ |
| mon, ta, ses, notre |
| ce, cette, ces |

!> Paris prend une majuscule, mais la ville n’en prend pas.

> Le nom dit qui ou quoi. Le déterminant marche devant lui.`,
          },
          questions: [
            ['Quel mot est un nom ?', ['bateau', 'courir', 'petit', 'vite'], 0, 'Un bateau, c’est une chose. C’est un nom.'],
            ['Quel mot est un nom propre ?', ['Paris', 'ville', 'maison', 'rue'], 0, 'Paris est le nom d’une seule ville. C’est un nom propre.'],
            ['Un nom propre commence par une majuscule.', ['Vrai', 'Faux'], 0, 'Oui ! Comme Zoé, Lyon ou la France.'],
            ['Quel est le déterminant ?\n% texte Cette tortue est lente.', ['Cette', 'tortue', 'est', 'lente'], 0, 'Cette est devant le nom tortue. C’est le déterminant.'],
            ['___ souris mange du fromage.', ['La', 'Le', 'Les', 'Un'], 0, 'On dit la souris.', 'ce1-det-la'],
            ['Le mot joie est un verbe.', ['Vrai', 'Faux'], 1, 'Non ! On dit la joie. C’est un nom, le nom d’une émotion.'],
            ['Il y a combien de noms ?\n% texte Le chat et la souris jouent.', ['2', '1', '3', '4'], 0, 'Il y a deux noms : chat et souris.'],
            ['Quel mot est un déterminant ?', ['mes', 'mer', 'manger', 'mou'], 0, 'On dit mes billes, mes amis. Mes est un déterminant.'],
            ['Lis. Où sont les bonnes majuscules ?', ['Inès habite à Lyon.', 'inès habite à Lyon.', 'Inès habite à lyon.', 'Inès Habite à Lyon.'], 0, 'Inès et Lyon sont des noms propres. Habite est un verbe.'],
            ['Dans la phrase, quel est le nom commun ?\n% texte Lou aime le chocolat.', ['chocolat', 'Lou', 'aime', 'le'], 0, 'Le chocolat est un nom commun. Lou est un nom propre.'],
            ['Dans la phrase, il y a un nom propre.\n% texte Le chien de ma voisine aboie.', ['Vrai', 'Faux'], 1, 'Non ! Chien et voisine sont des noms communs.'],
            ['Quel mot peut aller devant le mot école ?', ['l’', 'le', 'un', 'ce'], 0, 'On dit l’école, devant une voyelle.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’adjectif',
          axe: 'Les mots',
          fiche: {
            accroche: 'Le mot qui met de la couleur dans la phrase.',
            retenir: ['L’adjectif dit comment est le nom : un chat noir.', 'Il est avant ou après le nom : un petit chat noir.', 'On peut l’enlever, mais c’est moins précis.'],
            image: 'a paint palette with bright color blobs and a small brush',
          },
          lecon: {
            titre: 'Le mot qui met de la couleur',
            cours: `Lina a perdu son chat. Elle dit : c’est un chat. Mais lequel ?

Elle ajoute : c’est un **petit** chat **noir**. Maintenant, on sait !

## À quoi sert l’adjectif ?
L’**adjectif** dit **comment** est le nom.

% phrase un [petit|adjectif] [chat|nom] [noir|adjectif]

## Où se cache-t-il ?
Il peut être **avant** le nom, ou **après**.

- un **grand** sapin
- un sapin **vert**

## Le truc
On peut enlever l’adjectif. La phrase reste juste, mais elle est moins précise.

!> Ne confonds pas. Le bleu, c’est un nom. Un ballon bleu, là, c’est un adjectif !

> L’adjectif dit comment est la personne, l’animal ou la chose.`,
          },
          questions: [
            ['Quel est l’adjectif ?\n% texte une robe rouge', ['rouge', 'une', 'robe', 'une robe'], 0, 'Comment est la robe ? Elle est rouge.'],
            ['Quel mot est un adjectif ?', ['gentil', 'chien', 'manger', 'le'], 0, 'Gentil dit comment est quelqu’un. C’est un adjectif.'],
            ['L’adjectif dit comment est le nom.', ['Vrai', 'Faux'], 0, 'Oui ! Grand, petit, bleu, doux sont des adjectifs.'],
            ['Quel est l’adjectif ?\n% texte Tom a un grand vélo.', ['grand', 'Tom', 'vélo', 'a'], 0, 'Comment est le vélo ? Il est grand.'],
            ['Quel adjectif va bien avec un citron ?\n% image citron', ['jaune', 'poilu', 'bavard', 'triste'], 0, 'Un citron est jaune.'],
            ['Le mot courir est un adjectif.', ['Vrai', 'Faux'], 1, 'Non ! Courir, c’est une action : c’est un verbe.'],
            ['Il y a combien d’adjectifs ?\n% texte un petit lapin blanc', ['2', '1', '3', '0'], 0, 'Il y en a deux : petit et blanc.'],
            ['Quel mot on peut enlever ?\n% texte Le vieux château est fermé.', ['vieux', 'château', 'Le', 'est'], 0, 'On peut dire : Le château est fermé. Vieux est un adjectif.'],
            ['Quel est le contraire de : un chien méchant ?', ['un chien gentil', 'un chien noir', 'un gros chien', 'un chien fâché'], 0, 'Le contraire de méchant, c’est gentil.'],
            ['L’adjectif est toujours après le nom.', ['Vrai', 'Faux'], 1, 'Non ! On dit un petit chat, avec l’adjectif devant.'],
            ['Quel nom va avec l’adjectif ? … sucrée.', ['une fraise', 'un gâteau', 'des bonbons', 'un jus'], 0, 'Sucrée est au féminin : une fraise sucrée.'],
            ['Dans la phrase, il y a un adjectif.\n% texte La lune ronde brille.', ['Vrai', 'Faux'], 0, 'Oui ! Comment est la lune ? Elle est ronde.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe',
          axe: 'Les mots',
          fiche: {
            accroche: 'Le moteur de la phrase !',
            retenir: ['Le verbe dit ce qu’on fait ou comment on est.', 'Pour le trouver : ne… pas l’encadre.', 'Il change avec le temps : je joue, je jouais, je jouerai.'],
            image: 'a shiny cartoon engine with a red heart on it',
          },
          lecon: {
            titre: 'Le moteur de la phrase',
            cours: `Sans moteur, la voiture n’avance pas. Sans verbe, la phrase non plus !

% image voiture

## À quoi il sert
Le **verbe** dit ce qu’on fait : sauter, lire. Il dit aussi comment on est : **être** content.

## Deux trucs pour le trouver
1. J’essaie avec **ne… pas**. Le mot au milieu, c’est le verbe.
2. Je change le **temps**. Le mot qui change, c’est le verbe.

% phrase Le chien ne [mange|verbe] pas.

~ Hier, il mangeait. → Maintenant, il mange. → Demain, il mangera.

!> Être et avoir sont aussi des verbes. Dans : Tom est grand, le verbe, c’est est.

> Le verbe, c’est le mot qui change quand on change le temps.`,
          },
          questions: [
            ['Quel mot est un verbe ?', ['dormir', 'lit', 'nuit', 'doux'], 0, 'Dormir, c’est ce qu’on fait. C’est un verbe.'],
            ['Quel est le verbe ?\n% texte La fusée décolle.', ['décolle', 'La', 'fusée', 'La fusée'], 0, 'Que fait la fusée ? Elle décolle.'],
            ['Le mot jardin est un verbe.', ['Vrai', 'Faux'], 1, 'Non ! Un jardin, c’est une chose. Le verbe, c’est jardiner.'],
            ['Quel est le verbe ?\n% texte Malo regarde la lune.', ['regarde', 'Malo', 'lune', 'la'], 0, 'On dit : Malo ne regarde pas. Le verbe, c’est regarde.'],
            ['Pour trouver le verbe, j’essaie avec ne… pas.', ['Vrai', 'Faux'], 0, 'Oui ! Le mot au milieu, c’est le verbe.'],
            ['Le soir, Awa ___ un livre.', ['lit', 'lits', 'livre', 'lire'], 0, 'Que fait Awa ? Elle lit.', 'ce1-verbe-lit'],
            ['Quel est le verbe ?\n% texte Tom est grand.', ['est', 'Tom', 'grand', 'il n’y en a pas'], 0, 'Est, c’est le verbe être. On dit : Tom n’est pas grand.'],
            ['Quel mot change si on dit demain ?\n% texte Zoé chante une chanson.', ['chante', 'Zoé', 'une', 'chanson'], 0, 'Demain, Zoé chantera. Le mot qui change, c’est le verbe.'],
            ['Dans quelle phrase danse est un verbe ?', ['Inès danse bien.', 'La danse est finie.', 'J’aime la danse.', 'Une danse, deux danses.'], 0, 'Que fait Inès ? Elle danse. Ailleurs, la danse est un nom.'],
            ['Il y a combien de verbes ?\n% texte Le chat saute et court.', ['2', '1', '3', '0'], 0, 'Il fait deux choses : il saute et il court.'],
            ['Quel verbe va avec un oiseau ?', ['voler', 'aboyer', 'miauler', 'rouler'], 0, 'Un oiseau vole.'],
            ['Dans cette phrase, le verbe est ont.\n% texte Les lions ont faim.', ['Vrai', 'Faux'], 0, 'Oui ! Ont, c’est le verbe avoir.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le pronom sujet',
          axe: 'Les mots',
          fiche: {
            accroche: 'Je, tu, il, elle : les remplaçants !',
            retenir: ['Les pronoms sujets : je, tu, il, elle, on, nous, vous, ils, elles.', 'Le pronom remplace un nom : Léa chante, elle chante.', 'Il et elle : un seul. Ils et elles : plusieurs.'],
            image: 'a row of colorful sports jerseys hanging on hooks',
          },
          lecon: {
            titre: 'Les remplaçants',
            cours: `Au foot, un joueur fatigué sort. Un **remplaçant** entre. Dans la phrase, c’est pareil !

% phrase [Léa|sujet] court. [Elle|pronom sujet] gagne !

On ne répète pas Léa. On dit **elle**. C’est un **pronom sujet**.

## Les neuf pronoms
| Un seul | Plusieurs |
| je | nous |
| tu | vous |
| il, elle, on | ils, elles |

## Lequel choisir ?
- Le chat : **il**
- La souris : **elle**
- Les chats : **ils**
- Les souris : **elles**

!> Tom et Léa, c’est ils. Dès qu’il y a un garçon, on dit ils !

> Le pronom remplace le nom, pour ne pas répéter.`,
          },
          questions: [
            ['Par quoi on remplace : le lapin ?', ['il', 'elle', 'ils', 'elles'], 0, 'Le lapin est masculin, tout seul : il.'],
            ['Par quoi on remplace : ma sœur ?', ['elle', 'il', 'elles', 'tu'], 0, 'Ma sœur est une fille : elle.'],
            ['Le mot nous est un pronom sujet.', ['Vrai', 'Faux'], 0, 'Oui ! On dit : nous chantons.'],
            ['Quel mot est un pronom sujet ?', ['vous', 'vert', 'vélo', 'voir'], 0, 'On dit : vous jouez. Vous est un pronom sujet.'],
            ['Par quoi on remplace : les garçons ?', ['ils', 'elles', 'il', 'nous'], 0, 'Les garçons : plusieurs, au masculin. C’est ils.'],
            ['Par quoi on remplace : Zoé et Inès ?', ['elles', 'ils', 'elle', 'vous'], 0, 'Deux filles : elles.'],
            ['Par quoi on remplace : Tom et Léa ?', ['ils', 'elles', 'nous', 'il'], 0, 'Il y a un garçon dans le groupe : on dit ils.'],
            ['Par quoi on remplace : mon frère et moi ?', ['nous', 'vous', 'ils', 'je'], 0, 'Mon frère et moi, ça fait nous.'],
            ['___ chantes bien !', ['Tu', 'Il', 'Je', 'Nous'], 0, 'Chantes finit par s : c’est tu.', 'ce1-pronom-tu'],
            ['Par quoi on remplace : toi et ton ami ?', ['vous', 'nous', 'ils', 'tu'], 0, 'Toi et ton ami, ça fait vous.'],
            ['Dans la phrase, elle remplace la tortue.\n% texte La tortue est lente. Mais elle gagne !', ['Vrai', 'Faux'], 0, 'Oui ! Elle, c’est la tortue.'],
            ['Qui est il ?\n% texte Awa appelle Noé. Il arrive vite.', ['Noé', 'Awa', 'Les deux', 'Personne'], 0, 'Celui qui arrive, c’est Noé. Il remplace Noé.'],
          ],
        },
      ],
    },
  ],
}
