// Français — CE2, lot B : pronom, adverbe, puis les accords (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce2-b.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE2 (B)',

  motif: 'Le primaire, lot CE2 : le pronom sujet, l’adverbe, les accords du groupe nominal et du verbe.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 7,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Le pronom sujet',
          axe: 'Les mots',
          fiche: {
            accroche: 'Il, elle, ils, elles : les remplaçants du sujet.',
            retenir: [
              'Le pronom sujet remplace le groupe sujet : Léa → elle.',
              'Je, tu, nous, vous : ceux qui parlent ou à qui on parle.',
              'Il, elle, ils, elles : ceux dont on parle.',
            ],
            image: 'a row of colorful sports jerseys hanging on hooks',
          },
          lecon: {
            titre: 'Les remplaçants du sujet',
            cours: `Au foot, un joueur fatigué sort. Un remplaçant entre sur le terrain. Dans la phrase, c’est pareil !

% phrase [Lina|sujet] ouvre la porte. [Elle|pronom] sourit.

On ne répète pas Lina. On dit **elle**. C’est un **pronom personnel sujet**.

## Pour ne pas répéter
- Léo : **il**
- Lina : **elle**
- Léo et Tom : **ils**
- Lina et Awa : **elles**

## Pour parler
| Un seul | Plusieurs |
| je | nous |
| tu | vous |
| il, elle, on | ils, elles |

Je parle de moi. Tu parles à un ami. Nous, c’est moi et d’autres.

!> Tom et Lina, c’est ils. Dès qu’il y a un garçon dans le groupe, on dit ils.

> Le pronom sujet remplace le groupe sujet, pour ne pas répéter.`,
          },
          questions: [
            ['Par quel pronom remplace-t-on « Lina » ?', ['Elle', 'Il', 'Ils', 'Elles'], 0, 'Lina est une fille, toute seule : elle.'],
            ['Par quel pronom remplace-t-on « les garçons » ?', ['Ils', 'Elles', 'Il', 'Nous'], 0, 'Plusieurs garçons : ils.'],
            ['« Nous » est un pronom personnel sujet.', ['Vrai', 'Faux'], 0, 'Oui ! On dit : nous chantons.'],
            ['Quel pronom remplace le sujet ?\n% texte Mon père cuisine.', ['Il', 'Elle', 'Ils', 'Nous'], 0, 'Mon père, c’est un homme, tout seul : il cuisine.'],
            ['___ chantons très fort !', ['Nous', 'Vous', 'Ils', 'Tu'], 0, 'Chantons va avec nous : nous chantons.', 'ce2-pronom-nous'],
            ['« Elles » remplace deux garçons.', ['Vrai', 'Faux'], 1, 'Non ! Elles remplace des filles. Pour des garçons, on dit ils.'],
            ['Quel pronom remplace « Tom et Awa » ?', ['Ils', 'Elles', 'Nous', 'Elle'], 0, 'Dans un groupe avec un garçon, on dit ils.'],
            ['Quel pronom remplace « ma sœur et moi » ?', ['Nous', 'Vous', 'Elles', 'Ils'], 0, 'Ma sœur et moi : nous.'],
            ['Qui est « elle » ?\n% texte Jade appelle Sami. Elle rit.', ['Jade', 'Sami', 'Les deux', 'Personne'], 0, 'Elle est féminin : c’est Jade. Sami est un garçon.'],
            ['Le pronom sujet évite de répéter le nom.', ['Vrai', 'Faux'], 0, 'Oui ! Léo a faim. Il mange : on ne redit pas Léo.'],
            ['Quelle phrase évite bien la répétition ?', ['Léo a faim. Il mange.', 'Léo a faim. Elle mange.', 'Léo a faim. Ils mangent.', 'Léo a faim. Nous mangeons.'], 0, 'Il remplace Léo : un garçon, tout seul.'],
            ['« Ils » remplace toujours des garçons.', ['Vrai', 'Faux'], 1, 'Non ! Un groupe de filles et de garçons, c’est aussi ils.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’adverbe',
          axe: 'Les mots',
          fiche: {
            accroche: 'Un petit mot qui ne change jamais.',
            retenir: [
              'L’adverbe précise un verbe : elle court vite.',
              'Il ne change jamais : très, bien, assez, demain, aujourd’hui.',
              'Beaucoup finissent par -ment : doucement, lentement.',
            ],
            image: 'a small snail and a small rabbit side by side on a green path',
          },
          lecon: {
            titre: 'Le mot qui ne change jamais',
            cours: `Lina court. Mais comment court-elle ? Vite. Très vite. Ces petits mots disent comment, quand ou combien.

% phrase [Zoé|sujet] [court|verbe] [très|adverbe] [vite|adverbe].

## L’adverbe ne change pas
Il ne prend ni s, ni e. On écrit : je m’amuse bien, nous nous amusons bien.

## Quelques adverbes à connaître
très, si, bien, assez, aujourd’hui, demain. Ils disent comment, combien ou quand.

## Les adverbes en -ment
On les forme souvent avec un adjectif.

| Adjectif | Adverbe |
| lent | lentement |
| doux | doucement |
| rapide | rapidement |

!> Attention : moment, ciment, vêtement finissent par -ment, mais ce sont des noms.

> L’adverbe précise un verbe, et il ne change jamais.`,
          },
          questions: [
            ['Quel mot est un adverbe ?\n% texte Tom court vite.', ['vite', 'Tom', 'court', 'Tom court'], 0, 'Vite dit comment court Tom. Il ne change jamais.'],
            ['Quel adverbe dit quand ?', ['demain', 'très', 'bien', 'assez'], 0, 'Demain répond à la question quand.'],
            ['Un adverbe ne change jamais de forme.', ['Vrai', 'Faux'], 0, 'Oui ! On écrit toujours bien, très, demain.'],
            ['Quel mot est un adverbe ?', ['doucement', 'douce', 'douceur', 'adoucir'], 0, 'Doucement finit par -ment : c’est un adverbe.'],
            ['Quel adverbe est le contraire de « mal » ?', ['bien', 'très', 'assez', 'demain'], 0, 'Le contraire de mal, c’est bien.'],
            ['Le mot « vite » est un verbe.', ['Vrai', 'Faux'], 1, 'Non ! Vite est un adverbe. Il dit comment on court.'],
            ['Quels mots sont des adverbes ? Elle chante très bien.', ['très et bien', 'chante et bien', 'Elle et très', 'très seulement'], 0, 'Très et bien précisent le verbe chante.'],
            ['Quelle phrase a un adverbe en -ment ?', ['Il parle doucement.', 'Il attend un moment.', 'Il achète du ciment.', 'Il porte un vêtement.'], 0, 'Doucement est un adverbe. Moment, ciment, vêtement sont des noms.'],
            ['Combien y a-t-il d’adverbes ?\n% texte Aujourd’hui, Noé joue très bien.', ['3', '2', '1', '4'], 0, 'Aujourd’hui, très et bien : trois adverbes.'],
            ['« Demain » est un adverbe.', ['Vrai', 'Faux'], 0, 'Oui ! Il dit quand, et il ne change jamais.'],
            ['Quel mot est invariable ?', ['bien', 'grand', 'petit', 'heureux'], 0, 'Bien ne change jamais. Grand devient grande, petit devient petite.'],
            ['Dans « Les filles chantent bien. », « bien » devient « biens ».', ['Vrai', 'Faux'], 1, 'Non ! Un adverbe ne prend jamais de s.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dans le groupe nominal',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le nom commande, les autres mots obéissent.',
            retenir: [
              'Le déterminant, le nom et l’adjectif s’accordent.',
              'Au pluriel, on ajoute le plus souvent un -s.',
              'Au féminin, on ajoute le plus souvent un -e.',
            ],
            image: 'three colorful paper dolls holding hands in a chain',
          },
          lecon: {
            titre: 'La chaîne des accords',
            cours: `Awa regarde de petites fleurs rouges. Elle ne voit pas une seule fleur, alors les mots autour changent aussi.

% phrase [Les|déterminant] [petites|adjectif] [fleurs|nom] [rouges|adjectif]

## Le nombre
Un seul : une fleur rouge. Plusieurs : des fleurs rouges. On ajoute un **-s** au nom, à l’adjectif, et le déterminant change.

## Le genre
Masculin : un ami poli. Féminin : une amie polie. On ajoute un **-e**.

| Masculin | Féminin |
| un grand garçon | une grande fille |
| un ami gentil | une amie gentille |

## Une chaîne
~ le nom → le déterminant → l’adjectif

!> Le s du pluriel ne s’entend pas : chat et chats se disent pareil. Regarde le déterminant.

> Dans le groupe nominal, tous les mots suivent le nom.`,
          },
          questions: [
            ['Quel groupe est bien accordé ?', ['des chiens noirs', 'des chien noir', 'des chiens noir', 'des chien noirs'], 0, 'Des, chiens et noirs prennent le s du pluriel.'],
            ['Quel groupe est au féminin ?', ['une amie gentille', 'un ami gentil', 'le garçon poli', 'mon frère'], 0, 'Une amie gentille : le e marque le féminin.'],
            ['Dans « des fleurs rouges », les trois mots portent la marque du pluriel.', ['Vrai', 'Faux'], 0, 'Oui ! Des, fleurs et rouges finissent par s.'],
            ['Une ___ fille joue dans la cour.', ['petite', 'petit', 'petits', 'petites'], 0, 'Fille est féminin et singulier : une petite fille.', 'ce2-groupe-petite'],
            ['Combien de mots portent un s ?\n% texte des pommes rouges', ['3', '2', '1', '4'], 0, 'Des, pommes et rouges portent le s du pluriel.'],
            ['Dans « une petit fille », tous les mots sont bien accordés.', ['Vrai', 'Faux'], 1, 'Non ! Fille est féminin : on écrit une petite fille.'],
            ['Quelle phrase est correcte ?', ['Mes amies sont gentilles.', 'Mes amie sont gentilles.', 'Mes amies sont gentille.', 'Mes amis sont gentilles.'], 0, 'Amies et gentilles sont au féminin pluriel, comme mes.'],
            ['Que faut-il corriger ?\n% texte Les petit chats dorment.', ['petit → petits', 'chats → chat', 'dorment → dort', 'Les → Le'], 0, 'Chats est au pluriel : l’adjectif aussi, petits.'],
            ['Ma voisine est très ___ avec nous.', ['gentille', 'gentil', 'gentils', 'gentilles'], 0, 'Voisine est féminin et singulier : gentille.', 'ce2-groupe-gentille'],
            ['On écrit « un ami poli » et « une amie polie ».', ['Vrai', 'Faux'], 0, 'Oui ! Au féminin, on ajoute un e.'],
            ['Mets au pluriel : « une robe bleue ».', ['des robes bleues', 'des robe bleues', 'des robes bleue', 'des robes bleus'], 0, 'Des, robes, bleues : les trois mots changent. Bleues garde le e du féminin.'],
            ['Dans « les chats noirs », seul le nom prend un s.', ['Vrai', 'Faux'], 1, 'Non ! Les, chats et noirs portent tous le s.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Pluriels et féminins irréguliers',
          axe: 'Les accords',
          fiche: {
            accroche: 'Des chevaux, une chanteuse : les accords rebelles.',
            retenir: [
              'Les noms en -al font souvent -aux : un cheval, des chevaux.',
              'Les noms en -eau, -eu prennent -x : des gâteaux, des jeux.',
              'Joyeux devient joyeuse, lecteur devient lectrice.',
            ],
            image: 'a brown horse standing next to a small wooden gate',
          },
          lecon: {
            titre: 'Quand les accords font des mystères',
            cours: `Au zoo, Yanis voit un cheval, puis deux chevaux. Il dit : « Quels beaux animaux ! » Pourquoi pas des chevals ?

## Des pluriels en -x
Certains noms ne prennent pas de s.

| Singulier | Pluriel |
| un cheval | des chevaux |
| un journal | des journaux |
| un gâteau | des gâteaux |
| un jeu | des jeux |

% phrase [Les|déterminant] [chevaux|nom] [joyeux|adjectif] courent.

## Des féminins qui changent
Le mot se transforme parfois : joyeux, **joyeuse** ; lecteur, **lectrice** ; chanteur, **chanteuse** ; chien, **chienne**.

!> Des chevals n’existe pas. Pense à des chevaux.

> -al devient -aux, -eau devient -eaux, et certains féminins changent de fin.`,
          },
          questions: [
            ['Quel est le pluriel de « un cheval » ?', ['des chevaux', 'des chevals', 'des chevaus', 'des cheveaux'], 0, 'Les noms en -al font -aux au pluriel : des chevaux.'],
            ['Quel est le pluriel ?\n% texte un gâteau', ['des gâteaux', 'des gâteaus', 'des gâteau', 'les gâteau'], 0, 'Les noms en -eau prennent un x : des gâteaux.'],
            ['Le pluriel de « journal » est « journaux ».', ['Vrai', 'Faux'], 0, 'Oui ! Al devient aux : des journaux.'],
            ['Quel est le féminin de « lecteur » ?', ['lectrice', 'lecteuse', 'lecteure', 'lectère'], 0, 'Un lecteur, une lectrice.'],
            ['Les ___ volent dans le ciel.', ['oiseaux', 'oiseau', 'oiseaus', 'oisaux'], 0, 'Oiseau finit par -eau : au pluriel, des oiseaux.', 'ce2-pluriel-oiseaux'],
            ['Le pluriel de « un animal » est « des animals ».', ['Vrai', 'Faux'], 1, 'Non ! On écrit des animaux.'],
            ['Quelle phrase est correcte ?', ['Léa est une bonne chanteuse.', 'Léa est une bonne chanteur.', 'Léa est une bonne chanteure.', 'Léa est une bon chanteuse.'], 0, 'Chanteur devient chanteuse au féminin.'],
            ['Quel groupe est bien écrit ?', ['deux grands chevaux', 'deux grands chevals', 'deux grand chevaux', 'deux grands cheval'], 0, 'Deux chevaux : le nom est en -aux, grands prend le s.'],
            ['Quelle phrase accorde bien l’adjectif ?', ['Ma tante est heureuse.', 'Ma tante est heureux.', 'Ma tante est heureuxe.', 'Ma tante est heureusse.'], 0, 'Tante est féminin : heureux devient heureuse.'],
            ['Le féminin de « acteur » est « actrice ».', ['Vrai', 'Faux'], 0, 'Oui ! Comme lecteur, lectrice.'],
            ['Que faut-il corriger ?\n% texte Deux animals dorment.', ['animals → animaux', 'dorment → dormez', 'dorment → dort', 'animals → animales'], 0, 'Les noms en -al font -aux : des animaux.'],
            ['Les noms en -eau prennent -eaus au pluriel.', ['Vrai', 'Faux'], 1, 'Non ! Ils prennent un x : des bateaux, des oiseaux.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe et son sujet',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le verbe obéit toujours à son sujet.',
            retenir: [
              'Le verbe s’accorde avec le groupe sujet.',
              'Pour trouver le sujet : c’est… qui ?',
              'Au présent (-er) : je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent.',
            ],
            image: 'a puppeteer wooden hand holding strings attached to a small wooden puppet',
          },
          lecon: {
            titre: 'Le sujet commande le verbe',
            cours: `Lina joue au ballon. Les enfants jouent au ballon. Nous jouons au ballon. Le verbe change à chaque fois.

## Le verbe suit son sujet
Il change quand le sujet change : personne et nombre.

| Sujet | Verbe jouer |
| je | joue |
| tu | joues |
| il, elle | joue |
| nous | jouons |
| vous | jouez |
| ils, elles | jouent |

## Trouve le bon sujet
Le sujet peut être loin du verbe. Demande : c’est… qui ?

% phrase [Les chiens de ma voisine|sujet] [aboient|verbe] [fort|complément].

!> Ne t’accorde pas avec le mot juste avant : voisine ne commande pas aboient.

> Le verbe s’accorde avec son groupe sujet, pas avec le mot d’à côté.`,
          },
          questions: [
            ['Quel verbe va avec « nous » ?', ['chantons', 'chante', 'chantez', 'chantent'], 0, 'Avec nous, le verbe finit par -ons : nous chantons.'],
            ['Quel verbe va avec « ils » ?', ['jouent', 'joue', 'jouons', 'jouez'], 0, 'Avec ils, le verbe finit par -ent : ils jouent.'],
            ['Le verbe change quand le sujet change.', ['Vrai', 'Faux'], 0, 'Oui ! Je joue, nous jouons, ils jouent.'],
            ['Quel est le sujet ?\n% texte Mes amis arrivent.', ['Mes amis', 'arrivent', 'amis arrivent', 'Mes'], 0, 'Qui est-ce qui arrive ? Mes amis.'],
            ['Les élèves ___ leur cartable.', ['rangent', 'range', 'rangez', 'rangeons'], 0, 'Les élèves, c’est ils : le verbe finit par -ent.', 'ce2-verbe-rangent'],
            ['Avec « tu », le verbe finit par -ons.', ['Vrai', 'Faux'], 1, 'Non ! Avec tu, il finit par -es : tu joues.'],
            ['Quelle phrase est correcte ?', ['Les chats de Lou dorment.', 'Les chats de Lou dort.', 'Les chats de Lou dormez.', 'Les chats de Lou dormons.'], 0, 'Le sujet est les chats : pluriel, donc dorment.'],
            ['Quel est le sujet ?\n% texte Les fleurs du jardin sentent bon.', ['Les fleurs du jardin', 'Les fleurs sentent', 'du jardin sentent', 'Les fleurs'], 0, 'Qu’est-ce qui sent bon ? Les fleurs du jardin : le groupe entier.'],
            ['Vous ___ plus vite que moi.', ['courez', 'courons', 'courent', 'court'], 0, 'Avec vous, le verbe finit par -ez : vous courez.', 'ce2-verbe-courez'],
            ['Dans « Le chien de Tom aboie. », le verbe s’accorde avec « chien ».', ['Vrai', 'Faux'], 0, 'Oui ! C’est le chien qui aboie : un seul, donc aboie.'],
            ['Quelle phrase s’écrit bien ?', ['Nous avons faim.', 'Nous avez faim.', 'Nous ont faim.', 'Nous a faim.'], 0, 'Avec nous, on écrit avons.'],
            ['Dans « Les voisins de Tom chante. », le verbe est bien accordé.', ['Vrai', 'Faux'], 1, 'Non ! Le sujet est les voisins : on écrit chantent.'],
          ],
        },
      ],
    },
  ],
}
