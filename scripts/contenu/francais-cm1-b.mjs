// Français — CM1, lot B : les mots et les accords (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm1-b.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM1 (B)',

  motif: 'Le primaire, lot CM1 : les mots (déterminants, pronoms, adverbes, groupe nominal) et les accords.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 7,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les déterminants',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un petit mot devant le nom : le déterminant.',
            retenir: [
              'Le déterminant se place devant un nom et s’accorde avec lui.',
              'Articles : le, la, les, un, une, des.',
              'Possessifs : mon, ton, son… Démonstratifs : ce, cet, cette, ces.',
            ],
            image: 'a wooden market crate full of red apples on a white background',
          },
          lecon: {
            titre: 'Le petit mot devant le nom',
            cours: `Au marché, Awa montre du doigt : « Je prends ces cerises et mon pain préféré. » Devant chaque nom, un petit mot précise de quoi on parle.

## Le déterminant
Le **déterminant** se place devant un nom commun et s’accorde avec lui en genre (masculin, féminin) et en nombre (singulier, pluriel).

## Quatre familles à connaître
| Famille | Exemples |
| article défini | le, la, l’, les |
| article indéfini | un, une, des |
| déterminant possessif | mon, ma, mes, ton, ta, notre, nos |
| déterminant démonstratif | ce, cet, cette, ces |

% phrase [Ces|déterminant] [cerises|nom] [sont|verbe] [mûres|adjectif].

## Ce qu’ils disent
- L’article défini désigne quelque chose de connu : **le** pain de la boulangerie.
- L’article indéfini présente quelque chose de nouveau : **un** pain.
- Le possessif dit à qui c’est : **mon** pain.
- Le démonstratif montre : **ce** pain.

!> Ne confonds pas « ces » (démonstratif : ces fleurs, je les montre) et « ses » (possessif : ses fleurs, celles de lui ou d’elle).

> Le déterminant se place devant le nom et prend son genre et son nombre.`,
          },
          questions: [
            ['Quelle liste ne contient que des articles définis ?', ['le, la, les', 'un, une, des', 'mon, ton, son', 'ce, cet, ces'], 0, 'Les articles définis sont « le, la, l’, les ».'],
            ['Dans « Lou mange une glace. », « une » est…', ['un article indéfini', 'un article défini', 'un déterminant possessif', 'un déterminant démonstratif'], 0, '« Une » présente une glace nouvelle : c’est un article indéfini.'],
            ['Dans « J’adore ces bonbons. », « ces » est un déterminant démonstratif.', ['Vrai', 'Faux'], 0, 'Il sert à montrer les bonbons : c’est un démonstratif.'],
            ['Dans « Tom range son vélo. », « son » est…', ['un déterminant possessif', 'un déterminant démonstratif', 'un article défini', 'un pronom'], 0, '« Son vélo » : le vélo est à Tom. « Son » est un possessif.'],
            ['Regarde ___ oiseau sur la branche !', ['cet', 'ce', 'cette', 'ces'], 0, 'On écrit « cet » devant un nom masculin qui commence par une voyelle.', 'cm1-det-cet-oiseau'],
            ['Dans « Zoé aime ses voisins. », « ses » est un déterminant démonstratif.', ['Vrai', 'Faux'], 1, '« Ses » dit à qui sont les voisins : c’est un possessif.'],
            ['Quelle phrase contient un déterminant possessif ?', ['Lina prête sa trousse.', 'Lina prête une trousse.', 'Lina prête la trousse.', 'Lina prête cette trousse.'], 0, '« Sa » dit à qui est la trousse : c’est un possessif.'],
            ['___ voisines ont un chien.', ['Nos', 'Notre', 'Mon', 'Cette'], 0, '« Voisines » est féminin pluriel : le possessif est « nos ».', 'cm1-det-nos-voisines'],
            ['Combien de déterminants y a-t-il dans « Mon frère mange la pizza et une pomme. » ?', ['3', '2', '4', '1'], 0, '« Mon », « la » et « une » : 3 déterminants.'],
            ['Les mots « le », « la » et « les » sont des articles indéfinis.', ['Vrai', 'Faux'], 1, 'Ce sont des articles définis. Les indéfinis sont « un, une, des ».'],
            ['Quel déterminant peut se placer devant « fenêtres » ?', ['ces', 'ce', 'cette', 'mon'], 0, '« Fenêtres » est féminin pluriel : « ces fenêtres ».'],
            ['« Ton » et « notre » sont des déterminants possessifs.', ['Vrai', 'Faux'], 0, 'Ils disent à qui appartient le nom : ton cahier, notre classe.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les pronoms personnels',
          axe: 'Les mots',
          fiche: {
            accroche: 'Je, tu, il… : les petits mots qui évitent de se répéter.',
            retenir: [
              'Le pronom personnel remplace un nom ou un groupe nominal.',
              'Pronoms sujets : je, tu, il, elle, on, nous, vous, ils, elles.',
              'Il reprend le genre et le nombre du groupe remplacé.',
            ],
            image: 'two paper cups connected by a string on a white background',
          },
          lecon: {
            titre: 'Pour ne pas se répéter',
            cours: `Noé et Lina préparent un gâteau. Noé casse les œufs. Lina mélange la pâte. Répéter « Noé » et « Lina » à chaque phrase, c’est lourd. Le **pronom personnel** nous aide.

## À quoi il sert
Le pronom personnel **remplace** un nom ou un groupe nominal.

= Noé casse les œufs → **Il** casse les œufs.

% phrase [Elle|pronom] [mélange|verbe] [la pâte|COD].

## Les pronoms sujets
| Personne | Singulier | Pluriel |
| 1re | je | nous |
| 2e | tu | vous |
| 3e | il, elle, on | ils, elles |

## Bien choisir
Le pronom reprend le genre et le nombre du groupe qu’il remplace.
- Les filles → **elles**
- Les garçons → **ils**
- Noé et Lina → **ils** (un garçon et une fille)

!> « Il » ne remplace pas seulement un garçon : il remplace aussi un nom masculin. Le ballon roule → **Il** roule.

> Un pronom personnel remplace un nom ou un groupe nominal et reprend son genre et son nombre.`,
          },
          questions: [
            ['Quel pronom remplace « Noé » ?', ['il', 'elle', 'ils', 'nous'], 0, 'Un seul garçon : on utilise « il ».'],
            ['Quel pronom remplace « Lina et Awa » ?', ['elles', 'ils', 'elle', 'vous'], 0, 'Deux filles : on utilise « elles ».'],
            ['Un pronom personnel peut se mettre à la place d’un nom.', ['Vrai', 'Faux'], 0, 'C’est son rôle : il évite de répéter le nom.'],
            ['Quel pronom remplace « le ballon » dans « Le ballon roule. » ?', ['il', 'elle', 'ils', 'on'], 0, '« Ballon » est masculin singulier : on utilise « il ».'],
            ['___ sommes en retard.', ['Nous', 'Vous', 'Ils', 'Tu'], 0, '« Sommes » va avec « nous ».', 'cm1-pronom-nous-retard'],
            ['« Elles » peut remplacer « Tom et Yanis ».', ['Vrai', 'Faux'], 1, 'Deux garçons se remplacent par « ils ». « Elles » est pour des filles.'],
            ['Dans « Les voisins arrivent. Ils apportent un gâteau. », que remplace « Ils » ?', ['Les voisins', 'un gâteau', 'arrivent', 'Les'], 0, '« Ils » reprend « Les voisins », le groupe de la phrase d’avant.'],
            ['Quel pronom remplace « Tom et toi » ?', ['vous', 'nous', 'ils', 'tu'], 0, 'On s’adresse à plusieurs personnes dont toi : « vous ».'],
            ['Quelle suite de phrases utilise bien un pronom ?', ['Sami a faim. Il mange une pomme.', 'Sami a faim. Elle mange une pomme.', 'Sami a faim. Ils mangent une pomme.', 'Sami a faim. Nous mange une pomme.'], 0, '« Il » reprend Sami : un garçon, au singulier.'],
            ['Le pronom « elle » ne peut remplacer qu’une fille.', ['Vrai', 'Faux'], 1, '« Elle » remplace aussi un nom féminin : la table → elle.'],
            ['Awa et Zoé aiment le chocolat. ___ en mangent souvent.', ['Elles', 'Ils', 'Elle', 'Nous'], 0, 'Deux filles, et « mangent » est au pluriel : « elles ».', 'cm1-pronom-elles-chocolat'],
            ['Devant une voyelle, « je » devient « j’ ».', ['Vrai', 'Faux'], 0, 'On écrit « j’aime », « j’ouvre ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Adverbes et conjonctions de coordination',
          axe: 'Les mots',
          fiche: {
            accroche: 'Deux sortes de petits mots qui ne changent jamais.',
            retenir: [
              'L’adverbe précise un verbe, un adjectif ou un autre adverbe.',
              'Conjonctions : mais, ou, et, donc, or, ni, car.',
              'L’adverbe et la conjonction sont invariables.',
            ],
            image: 'a small wooden bridge over a stream between two grassy banks',
          },
          lecon: {
            titre: 'Des petits mots qui ne changent pas',
            cours: `Tom court vite, mais Lina court plus longtemps. Dans cette phrase, « vite » et « mais » sont deux petits mots qui ne changent jamais.

## L’adverbe
L’**adverbe** apporte une précision. Il est **invariable** : on n’ajoute jamais de -s ni de -e.
- il précise un verbe : Tom court **vite**.
- il précise un adjectif : Lina est **très** rapide.
- il dit la manière (doucement), le temps (hier), le lieu (ici) ou la quantité (beaucoup).

On peut le supprimer : la phrase reste correcte.

## La conjonction de coordination
La **conjonction de coordination** relie deux mots ou deux groupes de même sorte : mais, ou, et, donc, or, ni, car.

% phrase [Tom|sujet] [court|verbe] [vite|adverbe], [mais|conjonction] [Lina|sujet] [court|verbe] [longtemps|adverbe].

## Pour s’en souvenir
Retiens la phrase : « Mais où est donc Ornicar ? »

!> Ne confonds pas « et » (conjonction) et « est » (verbe). Si tu peux écrire « était », c’est le verbe.

> L’adverbe précise un verbe, un adjectif ou un adverbe. La conjonction de coordination relie deux éléments. Ni l’un ni l’autre ne change.`,
          },
          questions: [
            ['Quel mot est un adverbe dans « Lou parle doucement. » ?', ['doucement', 'Lou', 'parle', 'Lou parle'], 0, '« Doucement » précise comment Lou parle : c’est un adverbe.'],
            ['Quel mot est une conjonction de coordination ?', ['car', 'très', 'vite', 'ici'], 0, '« Car » fait partie de « mais, ou, et, donc, or, ni, car ».'],
            ['Un adverbe s’accorde avec le nom.', ['Vrai', 'Faux'], 1, 'L’adverbe est invariable : il ne prend ni -s ni -e.'],
            ['Quelle liste ne contient que des conjonctions de coordination ?', ['mais, ou, donc', 'mais, très, donc', 'ou, hier, car', 'et, vite, ni'], 0, '« Mais », « ou » et « donc » sont toutes trois des conjonctions.'],
            ['Je n’aime ni le riz ___ les pâtes.', ['ni', 'ou', 'donc', 'mais'], 0, 'Avec « ne… ni », on répète « ni » : « ni le riz ni les pâtes ».', 'cm1-conj-ni-riz'],
            ['Dans « Lina est très contente. », « très » est un adverbe.', ['Vrai', 'Faux'], 0, '« Très » précise l’adjectif « contente » et ne change pas.'],
            ['Dans « Noé mange lentement et Sami mange vite. », quelle est la conjonction ?', ['et', 'lentement', 'vite', 'mange'], 0, '« Et » relie les deux parties de la phrase.'],
            ['Dans « Awa est très fatiguée. », « très » précise…', ['l’adjectif « fatiguée »', 'le sujet « Awa »', 'le verbe « est » seul', 'un nom'], 0, '« Très » renforce l’adjectif : très fatiguée.'],
            ['Dans « Les filles courent vite. », « vite » prend un -s car « filles » est pluriel.', ['Vrai', 'Faux'], 1, 'L’adverbe est invariable : on écrit toujours « vite ».'],
            ['Quelle phrase contient un adverbe de temps ?', ['Demain, Zoé part en voyage.', 'Zoé prépare sa valise rouge.', 'Zoé et Tom préparent leurs valises.', 'Zoé range ses vêtements.'], 0, '« Demain » dit quand : c’est un adverbe de temps.'],
            ['Tu veux de la glace au chocolat ___ à la vanille ?', ['ou', 'donc', 'car', 'ni'], 0, 'On propose un choix entre deux parfums : « ou ».', 'cm1-conj-ou-glace'],
            ['On peut supprimer un adverbe sans rendre la phrase incorrecte.', ['Vrai', 'Faux'], 0, '« Lina est très contente » devient « Lina est contente » : la phrase reste correcte.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le groupe nominal et l’épithète',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un nom, son déterminant, et un adjectif qui le décrit.',
            retenir: [
              'Un groupe nominal contient un nom et son déterminant.',
              'L’épithète est un adjectif collé au nom, avant ou après.',
              'On peut supprimer l’épithète, elle s’accorde avec le nom.',
            ],
            image: 'an old red wooden trunk with a brass lock in an attic',
          },
          lecon: {
            titre: 'Un nom bien décrit',
            cours: `Dans le grenier de sa grand-mère, Jade découvre une vieille malle rouge. Le mot « malle » est le nom principal, mais deux mots le décrivent.

## Le groupe nominal
Un **groupe nominal** (GN) est un nom accompagné de son déterminant, et souvent d’adjectifs.

| déterminant | adjectif | nom | adjectif |
| une | vieille | malle | rouge |

## L’épithète
L’**épithète** est un adjectif collé au nom, sans verbe entre les deux. Elle précise ce nom. Elle se place avant lui ou après lui : un **grand** sac, un sac **bleu**.

On peut la supprimer : la phrase reste correcte.

% phrase [Jade|sujet] [ouvre|verbe] [une|déterminant] [vieille|épithète] [malle|nom] [rouge|épithète].

## Elle s’accorde
L’épithète prend le genre et le nombre du nom : des malles rouges, un sac bleu.

!> Ne confonds pas le déterminant et l’épithète. Dans « mon vieux sac », « mon » est déterminant et « vieux » est épithète.

> L’épithète est un adjectif collé au nom. On peut la supprimer et elle s’accorde avec lui.`,
          },
          questions: [
            ['Dans « Un petit chien dort. », quelle est l’épithète ?', ['petit', 'Un', 'chien', 'dort'], 0, '« Petit » est un adjectif collé au nom « chien » : c’est l’épithète.'],
            ['Quel groupe est un groupe nominal ?', ['la cuisine bleue', 'court vite', 'très rapide', 'elle rit'], 0, 'Il contient un déterminant, un nom et un adjectif.'],
            ['Une épithète peut se placer avant le nom.', ['Vrai', 'Faux'], 0, 'Oui : « un beau dessin » ou « un dessin amusant ».'],
            ['Awa cueille des fleurs ___.', ['rouges', 'rouge', 'rougit', 'rougir'], 0, 'L’épithète s’accorde avec « fleurs » : féminin pluriel, « rouges ».', 'cm1-epithete-fleurs-rouges'],
            ['Dans « le gros ballon », le mot « gros » est…', ['une épithète', 'un déterminant', 'un nom', 'un verbe'], 0, '« Gros » est un adjectif collé au nom « ballon ».'],
            ['Dans « mon vieux sac », « mon » est une épithète.', ['Vrai', 'Faux'], 1, '« Mon » est un déterminant possessif. L’épithète est « vieux ».'],
            ['Combien d’épithètes y a-t-il dans « Le petit garçon porte un manteau chaud. » ?', ['2', '1', '3', '0'], 0, '« Petit » précise garçon et « chaud » précise manteau : 2 épithètes.'],
            ['Quel est le nom du groupe nominal « les nouveaux voisins » ?', ['voisins', 'nouveaux', 'les', 'nouveaux voisins'], 0, '« Voisins » est le nom. « Les » est le déterminant et « nouveaux » l’épithète.'],
            ['On ne peut pas supprimer une épithète.', ['Vrai', 'Faux'], 1, 'On peut la supprimer : « une malle rouge » devient « une malle ».'],
            ['Quelle phrase contient une épithète ?', ['Lou boit un chocolat chaud.', 'Lou boit lentement.', 'Lou boit son chocolat.', 'Lou et Tom boivent.'], 0, '« Chaud » est un adjectif collé au nom « chocolat ».'],
            ['Quel groupe nominal est bien accordé ?', ['des robes bleues', 'des robes bleu', 'des robe bleues', 'des robes bleue'], 0, 'Le nom, le déterminant et l’épithète sont tous au pluriel.'],
            ['L’épithète s’accorde avec le nom qu’elle précise.', ['Vrai', 'Faux'], 0, 'Elle prend son genre et son nombre : un sac bleu, des malles rouges.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dans le groupe nominal',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le nom commande : tout le groupe s’accorde avec lui.',
            retenir: [
              'Déterminant et adjectif s’accordent avec le nom.',
              'Pluriel : -s, mais -x après -eau et -eu, et -al devient -aux.',
              'Les noms en -s, -x, -z ne changent pas au pluriel.',
            ],
            image: 'a row of colourful smooth pebbles on a wooden shelf',
          },
          lecon: {
            titre: 'Le nom commande',
            cours: `Dans la classe, Lou présente sa collection : « un petit caillou gris, une belle coquille blanche, des cailloux ronds. » Chaque mot de chaque groupe s’accorde.

## La règle d’or
Dans un groupe nominal, le déterminant et l’adjectif s’accordent avec le **nom**, en genre et en nombre.

| Groupe nominal | Genre et nombre |
| un petit caillou | masculin singulier |
| une petite coquille | féminin singulier |
| des cailloux ronds | masculin pluriel |
| des coquilles rondes | féminin pluriel |

## Le pluriel des noms
En général, on ajoute **-s**. Mais :
- les noms en **-eau** et **-eu** prennent un **-x** : un gâteau, des gâteaux ;
- les noms en **-al** font **-aux** : un cheval, des chevaux ;
- les noms en -s, -x, -z ne changent pas : un nez, des nez.

% phrase [Les|déterminant] [petits|épithète] [chevaux|nom] [blancs|épithète] [galopent|verbe].

## Un indice
!> Le -s du pluriel ne s’entend presque jamais. Cherche « les » ou « des » devant le nom pour savoir.

> Dans le groupe nominal, le déterminant et l’adjectif prennent le genre et le nombre du nom.`,
          },
          questions: [
            ['Quel groupe nominal est bien écrit ?', ['des chats noirs', 'des chat noirs', 'des chats noir', 'un chats noirs'], 0, 'Tout s’accorde au pluriel avec « chats ».'],
            ['Quel est le pluriel de « un cheval » ?', ['des chevaux', 'des chevals', 'des chevalx', 'des chevaus'], 0, 'Les noms en -al font -aux : des chevaux.'],
            ['Dans « une grande maison », « grande » prend un -e parce que « maison » est féminin.', ['Vrai', 'Faux'], 0, 'L’adjectif suit le genre du nom : maison est féminin.'],
            ['Lina porte une robe ___.', ['bleue', 'bleu', 'bleus', 'bleues'], 0, '« Robe » est féminin singulier : on écrit « bleue ».', 'cm1-gn-robe-bleue'],
            ['Quel est le pluriel de « un gâteau » ?', ['des gâteaux', 'des gâteaus', 'des gâteau', 'des gâteauxs'], 0, 'Les noms en -eau prennent un -x au pluriel.'],
            ['Au pluriel, « un nez » devient « des nezs ».', ['Vrai', 'Faux'], 1, 'Les noms terminés par -z ne changent pas : des nez.'],
            ['Quel groupe nominal est bien accordé ?', ['les petites filles heureuses', 'les petit filles heureuses', 'les petites fille heureuses', 'les petites filles heureux'], 0, 'Déterminant, nom et adjectifs sont tous au féminin pluriel.'],
            ['Dans « Ces gros ballons rouge roulent. », quel mot est mal accordé ?', ['rouge', 'gros', 'ballons', 'Ces'], 0, '« Ballons » est pluriel : on écrit « rouges ».'],
            ['Dans un groupe nominal, quel mot commande les accords ?', ['le nom', 'le verbe', 'l’adjectif', 'le sujet'], 0, 'Le déterminant et l’adjectif prennent le genre et le nombre du nom.'],
            ['Au pluriel, « un animal » devient « des animaux ».', ['Vrai', 'Faux'], 0, 'Les noms en -al font -aux : des animaux.'],
            ['Quel groupe nominal est au féminin pluriel ?', ['des tables rondes', 'des tableaux ronds', 'un tableau rond', 'une table ronde'], 0, '« Des tables rondes » : féminin (table) et pluriel (des, -s).'],
            ['Tous les noms prennent un -s au pluriel.', ['Vrai', 'Faux'], 1, 'Il y a des exceptions : des chevaux, des gâteaux, des nez.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe et son sujet',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le verbe écoute son sujet : il s’accorde avec lui.',
            retenir: [
              'Le verbe prend la personne et le nombre de son sujet.',
              'Deux sujets reliés par « et » : verbe au pluriel.',
              'Des mots peuvent séparer le sujet du verbe : l’accord reste.',
            ],
            image: 'a bowl of steaming soup with a wooden spoon on a school canteen tray',
          },
          lecon: {
            titre: 'Le verbe suit son sujet',
            cours: `À la cantine, Awa et Noé mangent de la soupe. Pourquoi écrit-on « mangent » et pas « mange » ? Parce que le verbe s’accorde avec son sujet.

## Le verbe s’accorde avec son sujet
Le verbe prend la **personne** et le **nombre** de son sujet.
- Un seul sujet : Noé mange. (il, singulier)
- Plusieurs sujets : Awa et Noé mangent. (ils, pluriel)

Je trouve d’abord le sujet avec « c’est… qui ».

## Quand des mots s’intercalent
Un groupe peut se glisser entre le sujet et le verbe. L’accord ne change pas.

% phrase [Les enfants|sujet] [de ma classe|complément du nom] [mangent|verbe] [dehors|lieu].

## Le test du pronom
Pour vérifier, je remplace le sujet par un pronom : Les enfants de ma classe → **ils** mangent.

!> Le verbe ne s’accorde pas avec le mot juste avant lui. Dans « Le chien de mes cousins aboie », le sujet est « chien » : on écrit « aboie ».

> Le verbe s’accorde avec son sujet, même quand d’autres mots les séparent.`,
          },
          questions: [
            ['Quelle phrase est bien écrite ?', ['Les élèves lisent un conte.', 'Les élèves lit un conte.', 'Les élèves lisez un conte.', 'Les élèves lis un conte.'], 0, 'Le sujet « Les élèves » est à la 3e personne du pluriel : « lisent ».'],
            ['Mon frère ___ la table.', ['met', 'mettent', 'mets', 'mettons'], 0, '« Mon frère » est un sujet singulier à la 3e personne : « met ».', 'cm1-accord-frere-met'],
            ['Dans « Lina et Sami chantent. », le verbe est au pluriel parce qu’il y a deux sujets.', ['Vrai', 'Faux'], 0, 'Deux sujets reliés par « et » : le verbe se met au pluriel.'],
            ['Comment accorder le verbe « jouer » avec « Les filles » ?', ['jouent', 'joue', 'jouons', 'jouez'], 0, '« Les filles » se remplace par « elles » : elles jouent.'],
            ['« Tom et Zoé chante. » est une phrase bien accordée.', ['Vrai', 'Faux'], 1, 'Il y a deux sujets : on écrit « chantent ».'],
            ['Quel est le sujet du verbe dans « Awa et Noé mangent. » ?', ['Awa et Noé', 'Noé', 'Awa', 'mangent'], 0, 'Ce sont Awa et Noé qui mangent : les deux forment le sujet.'],
            ['Dans « Les chiens de mon voisin aboient. », avec quel mot « aboient » s’accorde-t-il ?', ['chiens', 'voisin', 'mon', 'de'], 0, 'Ce sont les chiens qui aboient : le verbe s’accorde avec « chiens ».'],
            ['Quelle phrase est bien accordée ?', ['Le vélo de mes frères est neuf.', 'Le vélo de mes frères sont neuf.', 'Le vélo de mes frères sont neufs.', 'Les vélos de mon frère est neuf.'], 0, 'Le sujet est « Le vélo » (singulier) : le verbe est « est ».'],
            ['Le verbe s’accorde avec le mot qui est juste avant lui.', ['Vrai', 'Faux'], 1, 'Il s’accorde avec son sujet, qui n’est pas toujours juste avant.'],
            ['Elles ___ un gâteau.', ['préparent', 'prépare', 'préparons', 'préparer'], 0, '« Elles » est à la 3e personne du pluriel : « préparent ».', 'cm1-accord-elles-preparent'],
            ['Pour trouver le sujet qui commande l’accord, on peut utiliser « c’est… qui ».', ['Vrai', 'Faux'], 0, 'Ce qui est encadré par « c’est… qui » est le sujet du verbe.'],
            ['Quelle phrase a un verbe bien accordé ?', ['Ma sœur et moi finissons le puzzle.', 'Ma sœur et moi finit le puzzle.', 'Ma sœur et moi finissent le puzzle.', 'Ma sœur et moi finissez le puzzle.'], 0, '« Ma sœur et moi » se remplace par « nous » : nous finissons.'],
          ],
        },
      ],
    },
  ],
}
