// Français — CM2, lot B : les mots et les accords (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm2-b.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM2 (B)',

  motif: 'Le primaire, lot CM2 : nature et fonction, pronoms, petits mots, expansions du nom, accords.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 7,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Nature et fonction',
          axe: 'Les mots',
          fiche: {
            accroche: 'Ce que je suis, ce que je fais : nature et fonction.',
            retenir: [
              'La nature, c’est ce qu’est le mot : nom, verbe, adjectif, pronom…',
              'La fonction, c’est son rôle dans la phrase : sujet, COD, attribut…',
              'Un même mot peut avoir des fonctions différentes selon la phrase.',
            ],
            image: 'a small paper name badge next to a toolbox with a hammer, on a white background',
          },
          lecon: {
            titre: 'Ce que je suis, ce que je fais',
            cours: `Zoé est élève : c’est ce qu’elle **est**. Mais pendant le match, elle est capitaine : c’est ce qu’elle **fait** dans l’équipe. Les mots aussi ont deux identités.

## La nature
La **nature** d’un mot dit **ce qu’il est**. Elle ne change pas d’une phrase à l’autre (« chat » est un nom). Les principales natures :
| Nature | Exemples |
| nom | chat, Tom |
| déterminant | le, une, mon, ce |
| adjectif | petit, joyeuse |
| pronom | il, elle, nous |
| verbe | dort, mangeons |
| adverbe | vite, très |

## La fonction
La **fonction** d’un mot (ou d’un groupe de mots) dit **son rôle dans la phrase**.

% phrase [Le chat|sujet] [mange|verbe] [une souris|COD] [dans le jardin|CC].

« Le chat » est un groupe nominal. Sa fonction : sujet.

## Même nature, autre fonction
Le nom « Lou » peut être sujet ou COD.

= Lou voit Tom. (Lou est sujet.)
= Tom voit Lou. (Lou est COD.)

!> Ne mélange pas : « sujet » est une fonction, pas une nature.

> La nature dit ce qu’est le mot. La fonction dit ce qu’il fait dans la phrase.`,
          },
          questions: [
            ['Quelle est la nature du mot « chat » ?', ['Un nom', 'Un verbe', 'Un adjectif', 'Un déterminant'], 0, '« Chat » désigne un animal : c’est un nom.'],
            ['Dans « le chat », quelle est la nature de « le » ?', ['Un déterminant', 'Un nom', 'Un pronom', 'Un adjectif'], 0, '« Le » accompagne le nom « chat » : c’est un déterminant.'],
            ['Dans « Tom dort. », « Tom » a pour fonction…', ['sujet', 'COD', 'COI', 'attribut'], 0, 'C’est Tom qui dort : il est sujet du verbe.'],
            ['La nature dit ce qu’est un mot, la fonction dit son rôle dans la phrase.', ['Vrai', 'Faux'], 0, 'C’est la différence entre nature et fonction.'],
            ['Quelle est la nature de « rapidement » dans « Il court rapidement. » ?', ['Un adverbe', 'Un adjectif', 'Un nom', 'Une préposition'], 0, 'Il précise le verbe et ne varie jamais : c’est un adverbe.'],
            ['Dans « Lina mange une pomme. », le mot « mange » est un ___.', ['verbe', 'nom', 'adjectif', 'pronom'], 0, '« Mange » dit l’action : c’est un verbe.', 'cm2-nature-mange-verbe'],
            ['Dans « Le chien aboie. », quelle est la nature et la fonction de « chien » ?', ['Nom, sujet', 'Verbe, sujet', 'Nom, COD', 'Adjectif, sujet'], 0, '« Chien » est un nom, et c’est lui qui aboie : il est sujet.'],
            ['Dans « Tom voit Lou. », quelle est la nature et la fonction de « Lou » ?', ['Nom propre, COD', 'Nom propre, sujet', 'Pronom, COD', 'Verbe, COD'], 0, 'Tom voit qui ? Lou : c’est un nom propre, COD du verbe.'],
            ['Dans « Awa cueille de belles fleurs. », quelle est la nature de « belles » ?', ['Un adjectif', 'Un nom', 'Un adverbe', 'Un déterminant'], 0, '« Belles » précise le nom « fleurs » : c’est un adjectif.'],
            ['« Sujet » est une nature de mot.', ['Vrai', 'Faux'], 1, '« Sujet » est une fonction. Les natures sont nom, verbe, adjectif…'],
            ['Dans « Il joue avec Sami. », quelle est la nature de « avec » ?', ['Une préposition', 'Une conjonction', 'Un adverbe', 'Un pronom'], 0, '« Avec » relie le verbe à « Sami » : c’est une préposition.'],
            ['Dans « Mon voisin marche lentement. », quel mot est un adverbe ?', ['lentement', 'Mon', 'voisin', 'marche'], 0, '« Lentement » précise comment il marche et ne varie pas.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les pronoms',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un petit mot qui remplace un grand groupe de mots.',
            retenir: [
              'Un pronom remplace un nom ou un groupe nominal.',
              'Pronoms sujets : je, tu, il, elle, nous, vous, ils, elles.',
              'Pronoms compléments : le, la, les (COD) ; lui, leur (COI).',
            ],
            image: 'a small cardboard stand-in cutout of a smiley figure standing next to a wooden chair',
          },
          lecon: {
            titre: 'Le petit mot qui remplace',
            cours: `Lina a un chien. Lina promène le chien. Lina donne à manger au chien. Quelle répétition ! Il existe un moyen de l’éviter.

## Le pronom remplace
Un **pronom** est un petit mot qui **remplace** un nom ou un groupe nominal. Il évite les répétitions.

= Lina a un chien. **Elle** le promène.

## Les pronoms sujets
Ils remplacent le sujet : **je, tu, il, elle, nous, vous, ils, elles**.

% phrase [Noé et Adam|sujet → ils] [jouent|verbe] [au foot|COI].

## Les pronoms compléments
Ils remplacent un complément et se placent **avant le verbe**.
| Ils remplacent | Pronoms |
| un COD | le, la, l’, les |
| un COI | lui, leur |

= Awa mange les gâteaux → Awa **les** mange.
= Lou écrit à ses parents → Lou **leur** écrit.

!> Ne confonds pas « les », pronom (Je les vois) et « les », déterminant (les chats). Le pronom remplace un groupe de mots.

> Le pronom remplace un nom. Le, la, les remplacent un COD ; lui, leur remplacent un COI.`,
          },
          questions: [
            ['Quel pronom remplace « Tom et Noé » ?', ['Ils', 'Elles', 'Il', 'Elle'], 0, 'Plusieurs garçons : « ils ».'],
            ['Quel pronom remplace « Inès » ?', ['Elle', 'Il', 'Ils', 'Elles'], 0, 'Une seule fille : « elle ».'],
            ['Dans « Lina a un chien. Elle le promène. », « Elle » remplace…', ['Lina', 'le chien', 'un chien', 'promène'], 0, 'C’est Lina qui promène : « elle » reprend Lina.'],
            ['Un pronom peut remplacer un groupe nominal.', ['Vrai', 'Faux'], 0, 'C’est son rôle : remplacer un nom ou un groupe nominal.'],
            ['Sami cherche sa clé et ___ trouve.', ['la', 'le', 'lui', 'leur'], 0, '« Sa clé » est féminin singulier : on la remplace par « la ».', 'cm2-pronom-sami-la-cle'],
            ['Dans « Nous mangeons des fraises. », quel mot est un pronom ?', ['Nous', 'mangeons', 'des', 'fraises'], 0, '« Nous » remplace un groupe de personnes : c’est un pronom.'],
            ['Par quel pronom remplace-t-on « les gâteaux » dans « Awa mange les gâteaux. » ?', ['les', 'leur', 'lui', 'ils'], 0, 'Un COD pluriel : « Awa les mange ».'],
            ['Par quel pronom remplace-t-on « à ses parents » dans « Lou écrit à ses parents. » ?', ['leur', 'les', 'lui', 'eux'], 0, 'Un COI pluriel : « Lou leur écrit ».'],
            ['Dans « Zoé les regarde. », quelle est la fonction de « les » ?', ['COD', 'Sujet', 'COI', 'Attribut'], 0, 'Zoé regarde qui ? Les : « les » est COD.'],
            ['Dans « Il chante. », « Il » est un pronom complément.', ['Vrai', 'Faux'], 1, '« Il » est sujet de « chante » : c’est un pronom sujet.'],
            ['Jade adore cette chanson. Elle ___ chante tous les jours.', ['la', 'lui', 'le', 'leur'], 0, '« Cette chanson » est un COD féminin : « Elle la chante ».', 'cm2-pronom-jade-glace-la'],
            ['Dans « Malo téléphone à Zoé et il lui parle. », « lui » remplace…', ['à Zoé', 'Malo', 'le téléphone', 'Malo et Zoé'], 0, '« Il parle à Zoé » : « lui » remplace « à Zoé ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Prépositions et conjonctions',
          axe: 'Les mots',
          fiche: {
            accroche: 'De petits mots qui ne changent jamais, mais qui relient.',
            retenir: [
              'La préposition introduit un complément : à, de, dans, sur, avec…',
              'Conjonction de coordination : mais, ou, et, donc, or, ni, car.',
              'Conjonction de subordination : que, quand, parce que, si…',
            ],
            image: 'a small wooden bridge over a stream with two grassy banks',
          },
          lecon: {
            titre: 'Les mots qui relient',
            cours: `« Zoé joue **avec** Sami **et** Lou. » Ces petits mots ne désignent ni une chose ni une action. Pourtant, sans eux, la phrase tombe en morceaux.

## La préposition
La **préposition** introduit un complément. Elle est **invariable** : elle ne change jamais.
- lieu : dans, sur, sous, chez, vers, devant ;
- accompagnement : avec, sans ;
- et aussi : à, de, pour, par, en, entre.

% phrase [Lou|sujet] [va|verbe] [chez|préposition] [Sami|nom].

## La conjonction de coordination
Elle relie deux mots ou deux propositions de **même rôle**. Pour les retenir : **mais, ou, et, donc, or, ni, car**.

= Tom court **et** Lina marche.

## La conjonction de subordination
Elle introduit une proposition qui **dépend** d’une autre : **que, quand, si, comme, parce que, pendant que**.

= Inès rit **quand** Tom tombe.

!> Ne confonds pas « et » (qui relie) avec « est » (le verbe être). Remplace par « était » : si tu le peux, c’est le verbe.

> La préposition introduit un complément. La conjonction de coordination relie deux éléments de même rôle. La conjonction de subordination introduit une proposition qui dépend.`,
          },
          questions: [
            ['Quel mot est une préposition ?', ['sous', 'mais', 'très', 'Tom'], 0, '« Sous » introduit un complément de lieu : c’est une préposition.'],
            ['Quel mot est une conjonction de coordination ?', ['donc', 'dans', 'avec', 'chez'], 0, '« Donc » fait partie de : mais, ou, et, donc, or, ni, car.'],
            ['Dans « Noé joue avec Awa. », « avec » est…', ['une préposition', 'une conjonction', 'un adverbe', 'un verbe'], 0, '« Avec » introduit « Awa » : c’est une préposition.'],
            ['« Mais », « ou » et « et » sont des conjonctions de coordination.', ['Vrai', 'Faux'], 0, 'Ils font partie de la liste : mais, ou, et, donc, or, ni, car.'],
            ['Lina aime les fraises, ___ elle déteste les cerises.', ['mais', 'ou', 'donc', 'ni'], 0, 'Les deux idées s’opposent : on emploie « mais ».', 'cm2-conjonction-fraises-mais'],
            ['Quel mot est une préposition dans « Lou va chez Sami. » ?', ['chez', 'va', 'Lou', 'Sami'], 0, '« Chez » introduit « Sami » et ne varie pas.'],
            ['Quel groupe de mots est une conjonction de subordination ?', ['parce que', 'mais', 'donc', 'ni'], 0, '« Parce que » introduit une proposition qui dépend d’une autre.'],
            ['Dans « Elle parle de son voyage. », quel mot est une préposition ?', ['de', 'Elle', 'parle', 'voyage'], 0, '« De » introduit le complément « son voyage ».'],
            ['Dans « Inès rit quand Tom tombe. », « quand » est…', ['une conjonction de subordination', 'une conjonction de coordination', 'une préposition', 'un adverbe'], 0, '« Quand » introduit la proposition « Tom tombe ».'],
            ['Le mot « sur » est une conjonction de coordination.', ['Vrai', 'Faux'], 1, '« Sur » est une préposition.'],
            ['Dans « Sami hésite entre le chocolat et la vanille. », quel mot est une préposition ?', ['entre', 'et', 'Sami', 'hésite'], 0, '« Entre » est une préposition ; « et » est une conjonction de coordination.'],
            ['Quelle phrase contient une conjonction de coordination ?', ['Malo veut venir mais il est malade.', 'Malo vient parce qu’il est libre.', 'Malo vient chez Zoé.', 'Malo dort sous sa couette.'], 0, '« Mais » relie deux propositions de même rôle.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les expansions du nom',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un nom tout seul, c’est court. Précise-le !',
            retenir: [
              'L’adjectif précise le nom : un chat noir.',
              'Le complément du nom suit une préposition : un gâteau au chocolat.',
              'La proposition relative commence par qui : un chat qui ronronne.',
            ],
            image: 'a plain white teacup next to the same teacup with a pattern of tiny blue flowers',
          },
          lecon: {
            titre: 'Précise ton nom',
            cours: `Un chien. Un petit chien. Un chien de berger. Un chien qui aboie. À chaque fois, on en sait un peu plus sur lui.

## Le nom noyau
Dans un groupe nominal, le **nom noyau** est le mot principal. Les autres mots le précisent : ce sont des **expansions** du nom.

## L’adjectif épithète
L’**adjectif** précise le nom. Il s’accorde avec lui.
- un petit chien ;
- une souris grise.

## Le complément du nom
Il est introduit par une **préposition** (de, à, en) et complète le nom.
- un chien **de berger** ;
- un gâteau **au chocolat** ;
- la maison **de mes grands-parents**.

% phrase [Le|déterminant] [vélo|nom noyau] [rouge|adjectif] [de Tom|complément du nom] [est|verbe] [neuf|attribut].

## La proposition relative
Elle commence par **qui** (ou **que**) et contient un verbe.
- un chien **qui aboie** ;
- le gâteau **que Lina prépare**.

!> Le complément du nom ne se confond pas avec le complément du verbe : il complète un nom, pas une action.

> Pour préciser un nom, j’ajoute un adjectif, un complément du nom (après une préposition) ou une proposition relative.`,
          },
          questions: [
            ['Dans « un chat noir », quel mot est l’adjectif ?', ['noir', 'chat', 'un', 'un chat'], 0, '« Noir » précise le nom « chat » : c’est un adjectif.'],
            ['Dans « une tarte aux pommes », « aux pommes » est…', ['un complément du nom', 'un adjectif épithète', 'un sujet du verbe', 'un verbe conjugué'], 0, 'Il suit une préposition et précise le nom « tarte ».'],
            ['Dans « le ballon rouge », quel est le nom noyau ?', ['ballon', 'rouge', 'le', 'ballon rouge'], 0, 'Le nom noyau est le mot principal : « ballon ».'],
            ['Une expansion du nom donne des précisions sur le nom.', ['Vrai', 'Faux'], 0, 'Adjectif, complément du nom ou relative : elles précisent le nom.'],
            ['Awa mange une glace ___ vanille.', ['à la', 'dans la', 'sur la', 'pour la'], 0, 'On dit « une glace à la vanille » : c’est un complément du nom.', 'cm2-expansion-glace-vanille'],
            ['Quel groupe nominal contient un adjectif ?', ['une belle bague', 'une bague en or', 'une bague de Lou', 'la bague qui brille'], 0, '« Belle » est un adjectif qui précise « bague ».'],
            ['Quel groupe contient un complément du nom ?', ['un gâteau au chocolat', 'un gâteau délicieux', 'un gâteau qui sent bon', 'un très gros gâteau'], 0, '« Au chocolat » suit une préposition et complète « gâteau ».'],
            ['Combien d’adjectifs y a-t-il dans « la petite chatte blanche » ?', ['2', '1', '3', '0'], 0, '« Petite » et « blanche » précisent « chatte » : 2.'],
            ['Dans « la maison de mes grands-parents », « de mes grands-parents » est…', ['un complément du nom', 'un adjectif épithète', 'un COD du verbe', 'un attribut du sujet'], 0, 'Il suit « de » et précise le nom « maison ».'],
            ['Dans « un jeu de société », « de société » est un adjectif.', ['Vrai', 'Faux'], 1, 'Il est introduit par « de » : c’est un complément du nom.'],
            ['Quelle phrase contient une proposition relative ?', ['Lina a un chat qui ronronne.', 'Lina a un petit chat.', 'Lina a un chat de gouttière.', 'Lina a un chat noir.'], 0, '« Qui ronronne » contient un verbe : c’est une relative.'],
            ['Dans « le vélo rouge de Tom », quelles sont les deux expansions de « vélo » ?', ['rouge et de Tom', 'le et rouge', 'vélo et Tom', 'le et de Tom'], 0, '« Rouge » est un adjectif, « de Tom » un complément du nom.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dans le groupe nominal',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le nom commande, les autres suivent.',
            retenir: [
              'Le nom noyau donne le genre et le nombre.',
              'Le déterminant et l’adjectif s’accordent avec le nom.',
              'Pluriels particuliers : -x (bijoux) et -al → -aux (chevaux).',
            ],
            image: 'three wooden toy ducks lined up in a row, each wearing a small colored scarf',
          },
          lecon: {
            titre: 'Le nom commande',
            cours: `Dans un cortège, tout le monde suit le chef. Dans un groupe nominal, c’est pareil : le **nom noyau** commande.

## Le nom donne le ton
Le nom noyau impose son **genre** (masculin ou féminin) et son **nombre** (singulier ou pluriel). Le déterminant et l’adjectif s’**accordent** avec lui.

% phrase [Les|déterminant pluriel] [petites|adjectif féminin pluriel] [souris|nom noyau] [grises|adjectif féminin pluriel] dorment.

## Le féminin
En général, on ajoute **e** : un ami → une amie. Parfois, la fin change : un lion → une lionne.

## Le pluriel
En général, on ajoute **s** : un chat → des chats. Mais il y a des cas particuliers.
| Singulier | Pluriel |
| un bijou | des bijoux |
| un cheval | des chevaux |
| un bateau | des bateaux |
| un nez | des nez |

## La méthode
1. Je trouve le nom noyau.
2. Je repère son genre et son nombre.
3. J’accorde chaque autre mot.

!> Les mots « rouge » ou « jaune » ne changent pas au féminin. Mais au pluriel, ils prennent un s : des fleurs rouges.

> Le nom noyau donne le genre et le nombre. Le déterminant et l’adjectif s’accordent avec lui.`,
          },
          questions: [
            ['Quel groupe nominal est bien accordé ?', ['des chats noirs', 'des chat noirs', 'des chats noir', 'des chats noires'], 0, '« Chats » est masculin pluriel : « des » et « noirs » s’accordent.'],
            ['Quel mot donne son genre et son nombre au groupe nominal ?', ['Le nom noyau', 'Le verbe', 'L’adjectif', 'Le sujet'], 0, 'Les autres mots s’accordent avec le nom noyau.'],
            ['Quel est le pluriel de « un cheval » ?', ['des chevaux', 'des chevals', 'des chevaus', 'des chevalx'], 0, 'Les noms en -al font leur pluriel en -aux.'],
            ['Dans « les grandes fleurs », tous les mots sont au pluriel.', ['Vrai', 'Faux'], 0, '« Les », « grandes » et « fleurs » sont au pluriel.'],
            ['Lou cueille des fleurs ___.', ['rouges', 'rouge', 'rougent', 'rougis'], 0, '« Fleurs » est au pluriel : l’adjectif prend un s.', 'cm2-accord-gn-fleurs-rouges'],
            ['Quel est le féminin de « un voisin » ?', ['une voisine', 'une voisinne', 'une voisin', 'une voisins'], 0, 'On ajoute un e : une voisine.'],
            ['Quel est le pluriel de « un journal local » ?', ['des journaux locaux', 'des journals locals', 'des journaux locals', 'des journals locaux'], 0, 'Les noms et adjectifs en -al font leur pluriel en -aux.'],
            ['Dans « mes cousines préférées », pourquoi « préférées » prend-il -es ?', ['Il s’accorde avec « cousines »', 'Il s’accorde avec « mes »', 'Il est toujours au pluriel', 'Il s’accorde avec le verbe'], 0, 'L’adjectif s’accorde avec le nom noyau : féminin pluriel.'],
            ['Quelle écriture est correcte ?', ['une petite souris grise', 'une petit souris gris', 'une petite souris gris', 'un petite souris grise'], 0, 'Le nom « souris » est féminin singulier : tous les mots s’accordent.'],
            ['Le pluriel de « un bateau » est « des bateaus ».', ['Vrai', 'Faux'], 1, 'Les noms en -eau prennent un x : des bateaux.'],
            ['Dans « les nouveaux élèves », quel mot donne le pluriel aux autres ?', ['élèves', 'nouveaux', 'les', 'aucun'], 0, '« Élèves » est le nom noyau : il commande les accords.'],
            ['Quel est le pluriel de « un animal sauvage » ?', ['des animaux sauvages', 'des animals sauvages', 'des animaux sauvage', 'des animaux sauvagent'], 0, 'Animal devient animaux, et l’adjectif prend un s.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe et son sujet',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le verbe fait toujours comme son sujet.',
            retenir: [
              'Le verbe s’accorde avec son sujet, même s’il en est éloigné.',
              'Au présent, « ils » donne -ent : ils chantent.',
              'Avec deux sujets, le verbe se met au pluriel.',
            ],
            image: 'two matching wooden gears fitting together on a white background',
          },
          lecon: {
            titre: 'Le verbe suit son sujet',
            cours: `Les enfants de la voisine **jouent** dans la cour. Pourquoi « jouent » et pas « joue » ? Parce que le sujet est « les enfants ».

## Le verbe s’accorde avec son sujet
Le verbe prend la **personne** et le **nombre** de son sujet. Pour accorder, il faut d’abord **trouver le sujet** : « C’est… qui ».

% phrase [Les enfants de la voisine|sujet] [jouent|verbe] [dans la cour|CC].

Le mot juste avant le verbe n’est pas toujours le sujet. Ici, « voisine » est au singulier, mais le sujet est « les enfants ».

## Les terminaisons du présent (verbes en -er)
| Sujet | Terminaison |
| je | -e |
| tu | -es |
| il, elle | -e |
| nous | -ons |
| vous | -ez |
| ils, elles | -ent |

## Deux sujets, un verbe au pluriel
Tom **et** Lina chantent. Mes parents et moi partons : « mes parents et moi » = nous.

## Verbe ou nom ?
Il **élève** un lapin (verbe). Une **élève** arrive (nom). Les élèves **élèvent** des poules.

!> Un mot placé entre le sujet et le verbe ne commande pas l’accord. Cherche toujours le vrai sujet.

> Le verbe s’accorde avec son sujet en personne et en nombre.`,
          },
          questions: [
            ['Quelle phrase respecte l’accord du verbe ?', ['Les élèves chantent.', 'Les élèves chante.', 'Les élèves chantes.', 'Les élèves chantez.'], 0, 'Le sujet « les élèves » est au pluriel : « ils chantent ».'],
            ['Avec quel mot le verbe s’accorde-t-il ?', ['Avec son sujet', 'Avec son COD', 'Avec le mot qui suit', 'Avec l’adjectif'], 0, 'Le verbe prend la personne et le nombre de son sujet.'],
            ['Tu ___ trop vite.', ['cours', 'court', 'courent', 'courons'], 0, 'Avec « tu », le verbe courir s’écrit « cours ».', 'cm2-accord-verbe-tu-cours'],
            ['Dans « Lina et Tom jouent. », le verbe est au pluriel car il y a deux sujets.', ['Vrai', 'Faux'], 0, 'Deux sujets reliés par « et » : le verbe se met au pluriel.'],
            ['Nous ___ au parc tous les mercredis.', ['allons', 'vont', 'allez', 'vais'], 0, 'Avec « nous », le verbe aller devient « allons ».', 'cm2-accord-verbe-nous-allons'],
            ['Quelle est la terminaison d’un verbe en -er au présent avec « ils » ?', ['-ent', '-es', '-e', '-ez'], 0, 'Ils chantent, ils jouent : la terminaison est -ent.'],
            ['Quelle phrase est correcte malgré le mot « voisine » ?', ['Les enfants de la voisine jouent dans la cour.', 'Les enfants de la voisine joue dans la cour.', 'Les enfants de la voisine jouons dans la cour.', 'Les enfants de la voisine jouez dans la cour.'], 0, 'Le sujet est « les enfants » (pluriel), pas « la voisine ».'],
            ['Dans « Dans le jardin poussent des fleurs. », avec quel groupe « poussent » s’accorde-t-il ?', ['des fleurs', 'le jardin', 'Dans le jardin', 'aucun groupe'], 0, 'Le sujet est inversé : ce sont des fleurs qui poussent.'],
            ['Quelle phrase contient le verbe « élever » ?', ['Elles élèvent des poules.', 'Elles sont des élèves studieuses.', 'Les élèves sont là.', 'Une élève arrive.'], 0, '« Élèvent » est un verbe. Dans les autres phrases, « élève » est un nom.'],
            ['Dans « Les chats de Lou dort. », « dort » est bien accordé.', ['Vrai', 'Faux'], 1, 'Le sujet est « les chats » : il faut « dorment ».'],
            ['Quelle phrase est bien accordée ?', ['Mes parents et moi partons demain.', 'Mes parents et moi partent demain.', 'Mes parents et moi part demain.', 'Mes parents et moi partez demain.'], 0, '« Mes parents et moi » = nous : nous partons.'],
            ['Ma sœur et sa copine ___ un gâteau.', ['préparent', 'prépare', 'préparons', 'prépares'], 0, 'Deux sujets : le verbe se met à la 3e personne du pluriel.', 'cm2-accord-verbe-deux-sujets'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’attribut et le participe passé avec être',
          axe: 'Les accords',
          fiche: {
            accroche: 'Avec « être », on accorde avec le sujet.',
            retenir: [
              'Avec être, le participe passé s’accorde avec le sujet.',
              'L’attribut s’accorde aussi avec le sujet.',
              'Lina est partie. Les garçons sont partis.',
            ],
            image: 'a small blue suitcase with a luggage tag standing next to a pair of tiny boots',
          },
          lecon: {
            titre: 'Avec être, on accorde',
            cours: `Lina est arrivée. Tom est arrivé. Les filles sont arrivées. Le participe passé change de forme : il suit le sujet.

## Le participe passé avec « être »
Au passé composé, certains verbes se conjuguent avec **être** : aller, venir, arriver, partir, entrer, sortir, monter, descendre, tomber, rester, naître…

Le **participe passé** s’accorde avec le **sujet** :
- féminin : on ajoute **e** ;
- pluriel : on ajoute **s**.

| Sujet | Phrase |
| Tom | Tom est tombé. |
| Lina | Lina est tombée. |
| Tom et Sami | Tom et Sami sont tombés. |
| Lina et Zoé | Lina et Zoé sont tombées. |

% phrase [Les filles|sujet] [sont arrivées|verbe] [hier|CC].

## Un groupe mixte
Avec des filles et des garçons, on accorde au masculin pluriel : Zoé et Tom sont sortis.

## L’attribut s’accorde aussi
Les fleurs sont fanées. Elles sont devenues amies. « Fanées » et « amies » s’accordent avec le sujet.

!> Ne l’accorde pas avec le mot juste avant. Cherche le sujet : dans « Les fleurs sont fanées », fanées s’accorde avec fleurs.

> Avec être, le participe passé et l’attribut s’accordent avec le sujet.`,
          },
          questions: [
            ['Quelle phrase est correcte ?', ['Lina est arrivée.', 'Lina est arrivé.', 'Lina est arrivés.', 'Lina est arrivées.'], 0, 'Lina est féminin singulier : on ajoute un e.'],
            ['Avec quel mot le participe passé s’accorde-t-il avec « être » ?', ['Avec le sujet', 'Avec le COD', 'Avec le complément de lieu', 'Avec rien'], 0, 'Avec être, le participe passé s’accorde avec le sujet.'],
            ['Les garçons sont ___ à midi.', ['partis', 'parti', 'partie', 'parties'], 0, 'Les garçons : masculin pluriel, donc « partis ».', 'cm2-pp-etre-garcons-partis'],
            ['Dans « Les filles sont tombées. », « tombées » s’accorde avec « Les filles ».', ['Vrai', 'Faux'], 0, 'Le sujet est féminin pluriel : e et s.'],
            ['Quelle phrase sur Tom est bien écrite ?', ['Tom est tombé.', 'Tom est tombée.', 'Tom est tombés.', 'Tom est tombées.'], 0, 'Tom est masculin singulier : pas de marque.'],
            ['Quel auxiliaire est employé dans « Nous sommes arrivés » ?', ['être', 'avoir', 'aller', 'devenir'], 0, '« Sommes » est une forme du verbe être.'],
            ['Quelle phrase sur Zoé et Inès est bien écrite ?', ['Zoé et Inès sont descendues.', 'Zoé et Inès sont descendu.', 'Zoé et Inès sont descendus.', 'Zoé et Inès sont descendue.'], 0, 'Deux filles : féminin pluriel, donc « descendues ».'],
            ['Quelle phrase sur mon frère et ma sœur est bien écrite ?', ['Mon frère et ma sœur sont sortis.', 'Mon frère et ma sœur sont sortie.', 'Mon frère et ma sœur sont sorties.', 'Mon frère et ma sœur sont sorti.'], 0, 'Un groupe mixte s’accorde au masculin pluriel.'],
            ['Dans « Les fleurs sont fanées. », « fanées » est…', ['un attribut du sujet', 'un COD', 'un COI', 'un complément de lieu'], 0, 'Il suit le verbe être et dit comment sont les fleurs.'],
            ['On écrit : « Les enfants sont rentré. »', ['Vrai', 'Faux'], 1, 'Le sujet est pluriel : « rentrés ».'],
            ['Quelle phrase est bien accordée avec « Elles » ?', ['Elles sont devenues amies.', 'Elles sont devenu amies.', 'Elles sont devenus amies.', 'Elles sont devenue amies.'], 0, 'Le sujet « Elles » est féminin pluriel : « devenues ».'],
            ['Dans « Awa est née en mai. », pourquoi « née » prend-il un e ?', ['Le sujet « Awa » est féminin', 'Le COD est féminin', 'Mai est féminin', 'Le verbe est au passé'], 0, 'Avec être, le participe passé suit le sujet : Awa est féminin.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le participe passé avec avoir',
          axe: 'Les accords',
          fiche: {
            accroche: 'Avec « avoir », le sujet ne commande plus.',
            retenir: [
              'Avec avoir, le participe passé ne s’accorde pas avec le sujet.',
              'Je trouve -é ou -er en essayant de remplacer par vendu ou vendre.',
              'Quelques participes : pris, mis, fait, vu, fini.',
            ],
            image: 'a cardboard train ticket and a small wooden stamp on a white background',
          },
          lecon: {
            titre: 'Avec avoir, il reste calme',
            cours: `Hier, Lina et Zoé ont mangé une pizza. Les filles sont féminines et plurielles, pourtant « mangé » ne prend ni e ni s. Pourquoi ?

## Le passé composé avec « avoir »
Le passé composé est formé de **deux parties** : un auxiliaire (avoir) et un **participe passé**.

= Elles ont dansé. Nous avons gagné. Tu as fini.

## Pas d’accord avec le sujet
Avec **avoir**, le participe passé **ne s’accorde pas** avec le sujet. Il reste tel quel, au masculin singulier.

% phrase [Les filles|sujet] [ont|auxiliaire avoir] [mangé|participe passé] [une pizza|COD].

## -é ou -er ?
Remplace le verbe par « **vendre** » ou « **vendu** ».
- Il a ___ le match (vendu) → gagné ;
- Il faut ___ le match (vendre) → gagner.

## D’autres terminaisons
Tous les participes ne finissent pas en -é :
| Infinitif | Participe passé |
| finir | fini |
| prendre | pris |
| mettre | mis |
| faire | fait |
| voir | vu |

!> Le s de « Elles ont dansé » n’existe pas : on n’accorde pas avec le sujet quand l’auxiliaire est « avoir ».

> Avec avoir, le participe passé ne s’accorde pas avec le sujet.`,
          },
          questions: [
            ['Quelle phrase est correcte ?', ['Les filles ont mangé.', 'Les filles ont mangées.', 'Les filles ont mangés.', 'Les filles ont mangeé.'], 0, 'Avec avoir, on n’accorde pas avec le sujet : « mangé ».'],
            ['Quel est le participe passé du verbe « chanter » ?', ['chanté', 'chanter', 'chantais', 'chantez'], 0, 'Les verbes en -er ont un participe passé en -é.'],
            ['Hier, Awa a ___ un gâteau.', ['mangé', 'manger', 'mangez', 'mangeait'], 0, 'On peut dire « vendu » à la place : c’est un participe passé, en -é.', 'cm2-pp-avoir-awa-mange'],
            ['Dans « Elles ont dansé. », « dansé » ne prend pas de s.', ['Vrai', 'Faux'], 0, 'Avec avoir, le participe passé ne s’accorde pas avec le sujet.'],
            ['Pour choisir entre « é » et « er », on essaie de remplacer le verbe par…', ['vendre ou vendu', 'vendais ou vendait', 'vends ou vendent', 'vendez ou vendons'], 0, 'Si « vendu » va, on écrit -é ; si « vendre » va, on écrit -er.'],
            ['Quelle phrase écrit bien le verbe finir ?', ['Noé a fini ses devoirs.', 'Noé a finis ses devoirs.', 'Noé a finit ses devoirs.', 'Noé a finie ses devoirs.'], 0, 'Le participe passé de finir est « fini ».'],
            ['Quelle phrase écrit bien le verbe gagner ?', ['Nous avons gagné le match.', 'Nous avons gagner le match.', 'Nous avons gagnés le match.', 'Nous avons gagnez le match.'], 0, 'On pourrait dire « vendu » : il faut le participe passé en -é.'],
            ['Quelle phrase écrit bien le verbe prendre ?', ['Tu as pris ton vélo.', 'Tu as prit ton vélo.', 'Tu as prendre ton vélo.', 'Tu as pri ton vélo.'], 0, 'Le participe passé de prendre est « pris ».'],
            ['Quel est le participe passé du verbe « voir » ?', ['vu', 'voir', 'voyu', 'vois'], 0, 'On dit « j’ai vu ».'],
            ['Dans « Ils ont gagnés. », « gagnés » est bien accordé.', ['Vrai', 'Faux'], 1, 'Avec avoir, pas de s : « Ils ont gagné. »'],
            ['Quelle phrase écrit bien le verbe déjeuner ?', ['Léa et Sami ont déjeuné ensemble.', 'Léa et Sami ont déjeunés ensemble.', 'Léa et Sami ont déjeuner ensemble.', 'Léa et Sami ont déjeunez ensemble.'], 0, 'Avec avoir, le participe passé reste « déjeuné ».'],
            ['Quelle phrase écrit bien le verbe faire ?', ['Hier, j’ai fait un gâteau.', 'Hier, j’ai fais un gâteau.', 'Hier, j’ai faire un gâteau.', 'Hier, j’ai faite un gâteau.'], 0, 'Le participe passé de faire est « fait ».'],
          ],
        },
      ],
    },
  ],
}
