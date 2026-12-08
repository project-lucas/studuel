// Français — CE2, lot C : la conjugaison (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce2-c.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE2 (C)',

  motif: 'Le primaire, lot CE2 : infinitif, radical et terminaison, présent, imparfait, futur, passé composé.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 12,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Infinitif, radical, terminaison',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le verbe a un début qui reste, une fin qui change.',
            retenir: [
              'L’infinitif est le nom du verbe : chanter, finir, prendre.',
              'Le radical est le début, la terminaison est la fin.',
              'Les verbes en -er sont du 1er groupe, sauf aller.',
            ],
            image: 'a toy train made of two wooden wagons, one long and one short, linked together',
          },
          lecon: {
            titre: 'Le verbe en deux morceaux',
            cours: `Tom lit une liste : chanter, finir, prendre. Dans le dictionnaire, on trouve le verbe sous cette forme. C’est l’**infinitif**, le nom du verbe.

## L’infinitif
Un infinitif finit souvent par **-er**, **-ir** ou **-re**. Les verbes en -er sont du **1er groupe** : jouer, danser, manger.

## Le radical et la terminaison
Un verbe a deux morceaux. Le **radical** est le début : il ne change presque pas. La **terminaison** est la fin : elle change avec le sujet.

% mot [chant]er ; [jou]er ; [dans]er

| Sujet | Radical | Terminaison |
| je | chant | e |
| nous | chant | ons |
| ils | chant | ent |

## Retrouver l’infinitif
Tu lis « ils dansent » ? Mets le verbe après « je veux » : je veux danser.

!> Aller finit par -er, mais il n’est pas du 1er groupe : je vais, nous allons.

> Le radical reste, la terminaison change, et l’infinitif donne le nom du verbe.`,
          },
          questions: [
            ['Quel est l’infinitif de « il chante » ?', ['chanter', 'chanté', 'chantait', 'chantir'], 0, 'L’infinitif est le nom du verbe : on dit « chanter ».'],
            ['Quel est le radical du verbe « jouer » ?', ['jou', 'joue', 'jouer', 'er'], 0, 'On enlève la terminaison -er : il reste le radical « jou ».'],
            ['« Danser » est un infinitif.', ['Vrai', 'Faux'], 0, 'Oui ! C’est le nom du verbe, et il finit par -er.'],
            ['Quelle est la terminaison de « nous chantons » ?', ['-ons', '-ont', '-ez', '-ent'], 0, 'Le radical est « chant », la terminaison est -ons.'],
            ['Quel verbe est du 1er groupe ?', ['jouer', 'finir', 'prendre', 'dormir'], 0, 'Les verbes du 1er groupe finissent par -er : jouer.'],
            ['Quel est l’infinitif du verbe de la phrase ?\n% phrase [Inès|sujet] [chante|verbe] [une chanson|complément].', ['chanter', 'chanté', 'chantir', 'chantre'], 0, 'Le verbe « chante » a pour infinitif « chanter ».'],
            ['Nous ___ au ballon dans la cour.', ['jouons', 'jouont', 'jouez', 'jouent'], 0, 'Avec « nous », la terminaison est -ons : nous jouons.', 'ce2-infinitif-jouons'],
            ['Quelle phrase est bien écrite ?', ['Tu manges une pomme.', 'Tu mangent une pomme.', 'Tu mangeons une pomme.', 'Tu mangez une pomme.'], 0, 'Avec « tu », un verbe en -er finit par -es : tu manges.'],
            ['Aller est un verbe du 1er groupe.', ['Vrai', 'Faux'], 1, 'Non ! Aller finit par -er, mais c’est une exception : je vais.'],
            ['Quel est le radical du verbe de ce texte ?\n% texte Les enfants dessinent un chat.', ['dessin', 'dessine', 'dessiner', 'ent'], 0, 'Dessin- reste pareil, et -ent est la terminaison de « ils ».'],
            ['Quel est l’infinitif de « nous finissons » ?', ['finir', 'finer', 'finisser', 'finis'], 0, 'On dit « finir » : le radical « fin- » et la terminaison -ir.'],
            ['Quelle phrase contient un verbe à l’infinitif ?', ['Tom veut jouer.', 'Tom joue.', 'Tom jouait.', 'Tom jouera.'], 0, 'Après « veut », on met l’infinitif : jouer.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le présent',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le présent dit ce qui se passe maintenant.',
            retenir: [
              'Verbes en -er : je joue, tu joues, nous jouons, ils jouent.',
              'Être : je suis, ils sont. Avoir : j’ai, ils ont.',
              'Faire, aller, dire, venir : à connaître par cœur.',
            ],
            image: 'a wooden alarm clock with two small bells on top',
          },
          lecon: {
            titre: 'Ce qui se passe maintenant',
            cours: `À la cantine, Lina dit : « Je prends du riz. Tom prend des pâtes. » Ces verbes disent ce qui se passe **maintenant** : c’est le **présent**.

## Les verbes du 1er groupe
Les verbes en -er ont les terminaisons **-e, -es, -e, -ons, -ez, -ent**.

= je joue, tu joues, nous jouons, ils jouent

## Les verbes à connaître
| Verbe | je | nous | ils |
| être | suis | sommes | sont |
| avoir | ai | avons | ont |
| aller | vais | allons | vont |
| faire | fais | faisons | font |

% phrase [Lina|sujet] [prend|verbe] [du riz|complément].

## D’autres verbes
- dire : je dis, nous disons, vous dites
- venir : je viens, ils viennent
- pouvoir : je peux, ils peuvent
- voir : je vois, nous voyons
- vouloir : je veux, ils veulent
- prendre : je prends, ils prennent

!> Ne confonds pas « ont » (avoir) et « sont » (être) : ils ont faim, ils sont là.

> Je trouve le sujet, puis j’écris la terminaison qui va avec lui.`,
          },
          questions: [
            ['Awa ___ au parc avec son frère.', ['va', 'vas', 'vais', 'vont'], 0, 'Avec « Awa », on écrit « va » : elle va au parc.', 'ce2-present-va'],
            ['Quel est le présent de « jouer » avec « tu » ?', ['tu joues', 'tu joue', 'tu jouons', 'tu jouent'], 0, 'Avec « tu », un verbe en -er finit par -es : tu joues.'],
            ['« Nous avons faim » est au présent.', ['Vrai', 'Faux'], 0, '« Avons » est le verbe avoir au présent, avec « nous ».'],
            ['Avec « ils », que donne le verbe voir ?', ['voient', 'voyent', 'voit', 'voyons'], 0, 'On écrit « ils voient », avec -ent à la fin.'],
            ['Quel est l’infinitif du verbe de la phrase ?\n% phrase [Inès|sujet] [dit|verbe] [bonjour|complément].', ['dire', 'diter', 'dir', 'dis'], 0, 'Le verbe « dit » a pour infinitif « dire ».'],
            ['Quelle phrase écrit bien le verbe avoir ?', ['Sami a un vélo rouge.', 'Sami à un vélo rouge.', 'Sami as un vélo rouge.', 'Sami ont un vélo rouge.'], 0, 'Avec « Sami », avoir donne « a », sans accent.'],
            ['Les enfants ___ du pain.', ['prennent', 'prend', 'prenent', 'prendent'], 0, 'Avec « ils », prendre donne « prennent », avec deux n.', 'ce2-present-prennent'],
            ['Quelle phrase est bien écrite ?', ['Vous faites un dessin.', 'Vous faisez un dessin.', 'Vous faisent un dessin.', 'Vous fait un dessin.'], 0, 'Avec « vous », faire donne « faites ».'],
            ['« Tu peut venir au goûter » est bien écrit.', ['Vrai', 'Faux'], 1, 'Avec « tu », pouvoir s’écrit « peux » : tu peux venir.'],
            ['Avec quel mot remplace-t-on le sujet ?\n% phrase [Mes amis|sujet] [viennent|verbe] [à midi|complément].', ['Ils', 'Il', 'Elle', 'Nous'], 0, 'Mes amis, ce sont plusieurs personnes : « ils ».'],
            ['Quelle est la forme de « vouloir » avec « nous » ?', ['nous voulons', 'nous veulons', 'nous voulez', 'nous voulont'], 0, 'Avec « nous », on revient au radical « voul- » : voulons.'],
            ['Avec « ils », quelle est la forme de venir ?', ['viennent', 'vienent', 'viens', 'venent'], 0, 'Ils viennent : deux n et la terminaison -ent.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’imparfait',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'L’imparfait raconte ce qu’on faisait avant.',
            retenir: [
              'Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.',
              'Je pars de « nous » : nous jouons, donc je jouais.',
              'Il dit une habitude ou un décor du passé.',
            ],
            image: 'an old black and white photograph in a small wooden frame',
          },
          lecon: {
            titre: 'Quand on était petit',
            cours: `Mamie raconte : « Quand j’étais petite, j’habitais à la ferme. Chaque matin, je donnais du grain aux poules. » Ces verbes sont à l’**imparfait**.

## À quoi sert l’imparfait ?
Il dit ce qu’on faisait souvent, ou ce qu’on voyait dans le passé.
- une habitude : Chaque été, nous allions à la mer.
- un décor : Il faisait beau.

## Les terminaisons
Elles sont les mêmes pour tous les verbes : **-ais, -ais, -ait, -ions, -iez, -aient**. On part de « nous » au présent : nous jouons, donc je jouais.

## Les verbes à connaître
| Verbe | je | il | ils |
| être | étais | était | étaient |
| avoir | avais | avait | avaient |
| aller | allais | allait | allaient |
| faire | faisais | faisait | faisaient |

% phrase [Quand j’étais petite|complément] [je|sujet] [donnais|verbe] [du grain|complément].

!> Avec « je », l’imparfait finit par -ais, mais le futur par -ai : je jouais, je jouerai.

> Pour l’imparfait, je pars de « nous », j’enlève -ons, puis j’ajoute la terminaison.`,
          },
          questions: [
            ['Quelle phrase est à l’imparfait ?', ['Avant, Tom jouait au foot.', 'Demain, Tom jouera au foot.', 'Maintenant, Tom joue au foot.', 'Hier, Tom a joué au foot.'], 0, '« Jouait » a la terminaison -ait de l’imparfait.'],
            ['Quelle terminaison à l’imparfait avec « il » ?', ['-ait', '-ent', '-ons', '-ai'], 0, 'À l’imparfait, « il » prend -ait : il jouait, il avait.'],
            ['« Nous chantions » est à l’imparfait.', ['Vrai', 'Faux'], 0, 'Oui ! La terminaison -ions est celle de l’imparfait.'],
            ['Quand j’étais petite, je ___ du vélo.', ['faisais', 'faisait', 'faisaient', 'faisions'], 0, 'Avec « je », l’imparfait finit par -ais : je faisais.', 'ce2-imparfait-faisais'],
            ['Quel est l’imparfait de « il a » ?', ['il avait', 'il avais', 'il avaient', 'il aura'], 0, 'On écrit « il avait », avec -ait comme pour « il ».'],
            ['Quel est l’infinitif du verbe de la phrase ?\n% phrase [Lou|sujet] [allait|verbe] [à la piscine|complément].', ['aller', 'allé', 'aler', 'allez'], 0, 'Le verbe « allait » est le verbe aller.'],
            ['Quelle phrase est bien écrite ?', ['Les enfants étaient contents.', 'Les enfants était contents.', 'Les enfants étions contents.', 'Les enfants étiez contents.'], 0, 'Avec « les enfants », donc « ils », on écrit -aient : étaient.'],
            ['Autrefois, nous ___ à pied à l’école.', ['allions', 'allons', 'allaient', 'irons'], 0, 'Autrefois annonce l’imparfait. Avec « nous » : -ions, allions.', 'ce2-imparfait-allions'],
            ['« Ils venait souvent chez nous » est bien écrit.', ['Vrai', 'Faux'], 1, 'Avec « ils », on écrit -aient : ils venaient.'],
            ['À quel temps sont les verbes de ce texte ?\n% texte Avant, Mamie habitait à la campagne. / Elle avait une vache.', ['à l’imparfait', 'au présent', 'au futur', 'au passé composé'], 0, 'Habitait et avait finissent par -ait : c’est l’imparfait.'],
            ['Quel est l’imparfait de « nous voyons » ?', ['nous voyions', 'nous voyons', 'nous voions', 'nous voyiens'], 0, 'On garde voy- et on ajoute -ions : nous voyions.'],
            ['Quelle phrase dit une habitude du passé ?', ['Chaque soir, Zoé lisait.', 'Ce soir, Zoé lira.', 'Ce soir, Zoé lit.', 'Hier soir, Zoé a lu.'], 0, 'Chaque soir, elle lisait : une habitude, donc l’imparfait.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le futur',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le futur annonce ce qui va arriver.',
            retenir: [
              'Au 1er groupe : infinitif + -ai, -as, -a, -ons, -ez, -ont.',
              'Certains verbes changent : être → je serai, aller → j’irai.',
              'On entend toujours r avant la terminaison.',
            ],
            image: 'a small telescope pointing up toward a tiny paper star',
          },
          lecon: {
            titre: 'Ce qui va arriver',
            cours: `Samedi prochain, Tom ira au zoo. Il verra les girafes et il prendra des photos. Pour parler de ce qui va arriver, on utilise le **futur**.

## Quand l’employer ?
Le futur parle de demain, de la semaine prochaine, de plus tard.

## Le 1er groupe
On garde l’**infinitif** et on ajoute **-ai, -as, -a, -ons, -ez, -ont**.

~ jouer → jouer + ai → je jouerai

= je chanterai, tu danseras, nous mangerons

## Les verbes à connaître
Certains verbes changent de radical. On entend toujours r avant la terminaison.
| Verbe | je | ils |
| être | serai | seront |
| avoir | aurai | auront |
| aller | irai | iront |
| faire | ferai | feront |

% phrase [Demain|complément] [nous|sujet] [irons|verbe] [au zoo|complément].

D’autres : dire (je dirai), venir (je viendrai), pouvoir (je pourrai), voir (je verrai), vouloir (je voudrai), prendre (je prendrai).

!> Le futur d’aller est « j’irai », jamais « j’allerai ».

> Pour le futur, je pars de l’infinitif, ou du radical à connaître, puis j’ajoute la terminaison.`,
          },
          questions: [
            ['Quelle phrase est au futur ?', ['Demain, Tom jouera au foot.', 'Hier, Tom a joué au foot.', 'Avant, Tom jouait au foot.', 'Maintenant, Tom joue au foot.'], 0, '« Jouera » annonce une action qui n’a pas encore eu lieu.'],
            ['Quelle terminaison au futur avec « nous » ?', ['-ons', '-ez', '-ont', '-ent'], 0, 'Nous jouerons, nous irons : la terminaison est -ons.'],
            ['« Je chanterai » est au futur.', ['Vrai', 'Faux'], 0, 'Oui ! L’infinitif « chanter » et la terminaison -ai.'],
            ['Demain, Lina ___ au marché.', ['ira', 'allera', 'irais', 'irait'], 0, 'Aller change de radical au futur : elle ira.', 'ce2-futur-ira'],
            ['Quel est le futur de « il est » ?', ['il sera', 'il serat', 'il aura', 'il fera'], 0, 'Le futur du verbe être est « il sera ».'],
            ['À quel temps est le verbe de la phrase ?\n% phrase [Nous|sujet] [ferons|verbe] [un gâteau|complément].', ['au futur', 'à l’imparfait', 'au présent', 'au passé composé'], 0, 'Ferons a la terminaison -ons avec un r : c’est le futur.'],
            ['Quelle phrase est bien écrite ?', ['Ils auront un chat.', 'Ils aurons un chat.', 'Ils aura un chat.', 'Ils aurez un chat.'], 0, 'Avec « ils », le futur finit par -ont : ils auront.'],
            ['Dans une heure, vous ___ la réponse.', ['verrez', 'voirez', 'verez', 'verrait'], 0, 'Voir change de radical : verr- plus -ez, donc vous verrez.', 'ce2-futur-verrez'],
            ['« Elle voira un film demain » est bien écrit.', ['Vrai', 'Faux'], 1, 'Le futur de voir est « verra » : elle verra un film.'],
            ['Quel est l’infinitif du verbe de la phrase ?\n% phrase [Tom et Yanis|sujet] [viendront|verbe] [demain|complément].', ['venir', 'vendre', 'viendre', 'viender'], 0, 'Viendront vient de « venir ». Ne le confonds pas avec « vendre ».'],
            ['Quel est le futur de « je peux » ?', ['je pourrai', 'je pouvrai', 'je peurai', 'je pourais'], 0, 'Pouvoir change de radical : pourr- plus -ai.'],
            ['Quel est le futur de « nous voulons » ?', ['nous voudrons', 'nous voulerons', 'nous voulons', 'nous voulions'], 0, 'Vouloir change de radical : voudr- plus -ons.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le passé composé',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Deux morceaux : l’auxiliaire et le participe passé.',
            retenir: [
              'Passé composé : avoir ou être au présent + participe passé.',
              'Chanter → chanté, faire → fait, prendre → pris, voir → vu.',
              'Au 1er groupe, le participe finit par -é : j’ai chanté.',
            ],
            image: 'two small wooden train wagons linked together',
          },
          lecon: {
            titre: 'Une action déjà finie',
            cours: `Ce matin, Lou a mangé une pomme. Puis Tom est parti à l’école. Ces actions sont **finies** : c’est le **passé composé**.

## Deux morceaux
On met **avoir** (ou **être**) au présent, puis un **participe passé**.

% phrase [Lou|sujet] [a mangé|verbe] [une pomme|complément].

## Les participes passés
| Infinitif | Participe | Exemple |
| chanter | chanté | j’ai chanté |
| être | été | il a été |
| avoir | eu | tu as eu |
| faire | fait | il a fait |
| dire | dit | j’ai dit |
| prendre | pris | elle a pris |
| voir | vu | nous avons vu |
| venir | venu | il est venu |

= pouvoir → pu, vouloir → voulu, aller → allé

## Avoir ou être ?
Presque tous les verbes prennent **avoir**. Quelques-uns prennent **être** : aller, venir, arriver, partir, tomber.

!> Tu hésites entre -é et -er ? Essaie « vendu » ou « vendre » : si « vendu » va, on écrit -é.

> Pour le passé composé, je choisis l’auxiliaire, puis j’écris le participe passé.`,
          },
          questions: [
            ['Quelle phrase est au passé composé ?', ['Hier, Awa a chanté.', 'Hier, Awa chantait.', 'Demain, Awa chantera.', 'Maintenant, Awa chante.'], 0, '« A chanté » : avoir au présent et le participe passé.'],
            ['Quel est le participe passé de « faire » ?', ['fait', 'fais', 'faisé', 'faire'], 0, 'On dit « j’ai fait ». Le participe passé de faire est « fait ».'],
            ['« J’ai fini » est au passé composé.', ['Vrai', 'Faux'], 0, 'Oui ! « Ai » est avoir au présent, et « fini » est le participe passé.'],
            ['Hier, Lou a ___ un gâteau.', ['mangé', 'manger', 'mangeait', 'mangés'], 0, 'Après « a », on écrit le participe passé : mangé.', 'ce2-pc-mange'],
            ['Quel est l’auxiliaire dans « Tom a vu un chat » ?', ['a', 'vu', 'Tom', 'chat'], 0, '« A » est le verbe avoir. « Vu » est le participe passé.'],
            ['Quel est l’infinitif du verbe de la phrase ?\n% phrase [Zoé|sujet] [a pris|verbe] [le bus|complément].', ['prendre', 'pris', 'prendu', 'prener'], 0, '« A pris » vient du verbe prendre.'],
            ['Quelle phrase est bien écrite ?', ['Il a voulu partir.', 'Il a vouloir partir.', 'Il a voulu parti.', 'Il à voulu partir.'], 0, 'Voulu est le participe de vouloir. Après lui, l’infinitif : partir.'],
            ['Les enfants ont ___ un film.', ['vu', 'vue', 'voit', 'vus'], 0, 'Le participe passé de voir est « vu ». Avec avoir, il ne change pas.', 'ce2-pc-vu'],
            ['« Elle a prit un croissant » est bien écrit.', ['Vrai', 'Faux'], 1, 'Le participe de prendre s’écrit « pris » : elle a pris.'],
            ['Quel verbe est au passé composé ?\n% texte Tom a dit bonjour. / Il sourit. / Il veut jouer.', ['a dit', 'sourit', 'veut', 'jouer'], 0, '« A dit » : avoir au présent et le participe passé de dire.'],
            ['Quel est le passé composé de « il vient » ?', ['il est venu', 'il a venu', 'il venait', 'il est venit'], 0, 'Venir prend être : il est venu.'],
            ['Quel est le participe passé de « pouvoir » ?', ['pu', 'pouvu', 'pouvoir', 'peu'], 0, 'On écrit « j’ai pu », sans -ou- ni -v-.'],
          ],
        },
      ],
    },
  ],
}
