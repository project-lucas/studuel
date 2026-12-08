// Français — CE1, lot B : les accords et la conjugaison (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2) : être, avoir et les verbes du premier groupe.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce1-b.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE1 (B)',

  motif: 'Le primaire, lot CE1 : les accords, le présent, l’imparfait, le futur, le passé composé.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 8,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Dans le groupe nominal',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le nom est le chef, les autres l’imitent.',
            retenir: ['Le déterminant, le nom et l’adjectif s’accordent.', 'Au féminin, on ajoute souvent un e : petit, petite.', 'Au pluriel, on ajoute souvent un s : des petits chats.'],
            image: 'three cartoon ducklings walking in a line behind a mother duck',
          },
          lecon: {
            titre: 'Le nom, c’est le chef !',
            cours: `Les canetons imitent leur maman. Dans un groupe, les mots imitent le **nom**. On dit qu’ils **s’accordent**.

% image canard

## Masculin ou féminin
Au **féminin**, l’adjectif prend souvent un **e**.

% mot un petit lapin ; une petit[e] souris

## Un ou plusieurs
Au **pluriel**, le nom et l’adjectif prennent un **s**.

% mot des petit[s] lapin[s]

| | Un seul | Plusieurs |
| masculin | un chat noir | des chats noirs |
| féminin | une robe noire | des robes noires |

!> Le s ne s’entend pas. Regarde le déterminant : des, les, mes, ces !

> Le nom est le chef. Le déterminant et l’adjectif s’accordent avec lui.`,
          },
          questions: [
            ['une souris ___', ['grise', 'gris', 'grises', 'grisse'], 0, 'Souris est féminin : on ajoute e, grise.', 'ce1-gn-grise'],
            ['des ___ rouges', ['ballons', 'ballon', 'ballont', 'ballonnes'], 0, 'Des, c’est le pluriel : on ajoute s.', 'ce1-gn-ballons'],
            ['Au pluriel, on ajoute souvent un s.', ['Vrai', 'Faux'], 0, 'Oui ! Un chat, des chats.'],
            ['Lis. Qu’est-ce qui va avec l’image ?\n% objets sapin 3', ['des sapins verts', 'un sapin vert', 'des sapin vert', 'un sapins verts'], 0, 'Il y en a trois : le nom et l’adjectif prennent un s.'],
            ['un petit garçon, une ___ fille', ['petite', 'petit', 'petits', 'petites'], 0, 'Fille est féminin : petite.', 'ce1-gn-petite'],
            ['Le s du pluriel s’entend bien.', ['Vrai', 'Faux'], 1, 'Non, il est muet. Il faut regarder le déterminant.'],
            ['Je suis bleue. Je suis…', ['la mer', 'l’océan', 'le ciel', 'le lac'], 0, 'Bleue a un e : c’est féminin. C’est la mer.'],
            ['Lis. Quel groupe est bien écrit ?', ['mes grandes sœurs', 'mes grande sœurs', 'mes grands sœurs', 'mes grandes sœur'], 0, 'Sœurs est féminin pluriel : grandes, avec e et s.'],
            ['___ fleurs jaunes', ['Les', 'Le', 'La', 'Une'], 0, 'Fleurs et jaunes ont un s : c’est le pluriel.', 'ce1-gn-les'],
            ['Lis. Quel groupe est au féminin pluriel ?', ['les petites filles', 'les petits garçons', 'la petite fille', 'le petit garçon'], 0, 'Plusieurs filles : c’est le féminin pluriel.'],
            ['Dans ce groupe, l’adjectif est bien accordé.\n% texte une voiture vert', ['Vrai', 'Faux'], 1, 'Non ! Voiture est féminin : on écrit verte.'],
            ['Je suis lourds. Je suis…', ['les cartables', 'le sac', 'la valise', 'les pierres'], 0, 'Lourds a un s, sans e : masculin pluriel. Les cartables !'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe et son sujet',
          axe: 'Les accords',
          fiche: {
            accroche: 'Le sujet commande, le verbe obéit.',
            retenir: ['Le verbe s’accorde avec son sujet.', 'Un seul : le chat joue. Plusieurs : les chats jouent.', 'Pour trouver le sujet : qui est-ce qui ?'],
            image: 'a cartoon orchestra conductor baton and music stand',
          },
          lecon: {
            titre: 'Le sujet commande',
            cours: `Le sujet, c’est le chef d’orchestre. Le verbe le suit !

## Un seul, ou plusieurs
% phrase [Le chat|sujet] [joue|verbe].

% phrase [Les chats|sujet] [jouent|verbe].

On n’entend pas la différence. Mais on l’écrit : **nt** quand il y en a plusieurs.

## La méthode
1. Je trouve le verbe.
2. Je demande : qui est-ce qui ?
3. Je remplace par il ou ils.

= Mes amis chantent : ils chantent

!> Au pluriel, le nom prend s, mais le verbe prend nt. Les chiens, ils aboient !

> Un seul : je joue avec il. Plusieurs : je joue avec ils, et j’écris nt.`,
          },
          questions: [
            ['Les enfants ___.', ['jouent', 'joue', 'joues', 'jouents'], 0, 'Les enfants, c’est ils : ils jouent, avec nt.', 'ce1-sv-jouent'],
            ['Le chien ___.', ['aboie', 'aboient', 'aboies', 'aboit'], 0, 'Le chien, c’est il : un seul, il aboie.', 'ce1-sv-aboie'],
            ['Avec ils, le verbe finit souvent par nt.', ['Vrai', 'Faux'], 0, 'Oui ! Ils chantent, ils dansent.'],
            ['Qui est-ce qui nage ?\n% texte Les canards nagent.', ['Les canards', 'nagent', 'Le canard', 'Canards nagent'], 0, 'Ce sont les canards qui nagent.'],
            ['Le verbe s’accorde avec…', ['son sujet', 'son adjectif', 'son complément', 'le point'], 0, 'Le sujet commande, le verbe obéit.'],
            ['Cette phrase est bien écrite.\n% texte Les oiseaux chante.', ['Vrai', 'Faux'], 1, 'Non ! Les oiseaux, c’est ils : ils chantent.'],
            ['Tom et Awa ___ un gâteau.', ['préparent', 'prépare', 'prépares', 'préparons'], 0, 'Tom et Awa, c’est ils : ils préparent.', 'ce1-sv-preparent'],
            ['Quel sujet va bien ? … dansent.', ['Les filles', 'La fille', 'Zoé', 'Nous'], 0, 'Dansent finit par nt : il y en a plusieurs.'],
            ['Lis. Quelle phrase est bien écrite ?', ['Mes amis arrivent.', 'Mes amis arrive.', 'Mes amis arrives.', 'Mes ami arrivent.'], 0, 'Mes amis, c’est ils : ils arrivent.'],
            ['Ma sœur et moi ___ la télé.', ['regardons', 'regardent', 'regarde', 'regardez'], 0, 'Ma sœur et moi, c’est nous : nous regardons.', 'ce1-sv-regardons'],
            ['Le chat de mes voisins ___.', ['miaule', 'miaulent', 'miaules', 'miaulons'], 0, 'Qui est-ce qui miaule ? Le chat, un seul. Il miaule.', 'ce1-sv-miaule'],
            ['Dans cette phrase, il y a plusieurs chats.\n% texte Ils sautent sur le lit.', ['Vrai', 'Faux'], 0, 'Oui ! Ils sautent, avec nt : ils sont plusieurs.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Infinitif, radical, terminaison',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Le prénom du verbe, et son costume.',
            retenir: ['L’infinitif, c’est le nom du verbe : chanter.', 'Le radical ne change pas : chant.', 'La terminaison change : je chante, nous chantons.'],
            image: 'a cartoon paper doll with several colorful outfits laid out',
          },
          lecon: {
            titre: 'Le verbe a un nom et un costume',
            cours: `Je chante, tu chantes, ils chanteront. C’est toujours le même verbe : **chanter** !

## L’infinitif
C’est le **nom du verbe**. On le trouve dans le dictionnaire. Pour le trouver, je dis : **il faut…**

= nous jouons : il faut jouer

## Le radical et la terminaison
Le verbe a deux parties.

% phrase nous [chant|radical][ons|terminaison]

- Le **radical** reste pareil.
- La **terminaison** change de costume.

% famille chant : je chante ; nous chantons ; vous chantez

!> Les verbes en er comme chanter sont du premier groupe. Mais pas aller !

> L’infinitif, c’est le nom du verbe. Le radical reste, la terminaison change.`,
          },
          questions: [
            ['Quel est l’infinitif ?\n% texte nous jouons', ['jouer', 'joue', 'jouons', 'joué'], 0, 'On dit : il faut jouer.'],
            ['Quel est l’infinitif ?\n% texte tu danses', ['danser', 'danse', 'dansé', 'danseur'], 0, 'On dit : il faut danser.'],
            ['L’infinitif, c’est le nom du verbe.', ['Vrai', 'Faux'], 0, 'Oui ! On le trouve dans le dictionnaire.'],
            ['Quel est le radical de chanter ?', ['chant', 'er', 'chanter', 'ch'], 0, 'On enlève er : il reste chant.'],
            ['Quelle est la terminaison ?\n% texte nous parlons', ['ons', 'parl', 'lons', 'nous'], 0, 'Le radical est parl. La terminaison est ons.'],
            ['La terminaison du verbe ne change jamais.', ['Vrai', 'Faux'], 1, 'Non ! C’est le radical qui reste. La terminaison change.'],
            ['Quel mot est un verbe à l’infinitif ?', ['marcher', 'boulanger', 'hier', 'marché'], 0, 'On dit : il faut marcher.'],
            ['Quel est l’infinitif ?\n% texte ils plieront', ['plier', 'pleurer', 'plaire', 'plonger'], 0, 'On reconnaît le radical pli : il faut plier.'],
            ['Le radical est regard. Quel est le verbe ?', ['regarder', 'garder', 'regretter', 'ranger'], 0, 'On ajoute er : regarder.'],
            ['Quel verbe n’est pas pareil que les autres ?\n% texte je saute — tu sautes — il sale', ['il sale', 'je saute', 'tu sautes', 'tous pareils'], 0, 'Il sale vient de saler. Les autres viennent de sauter.'],
            ['Dans nous montons, le radical est mont.', ['Vrai', 'Faux'], 0, 'Oui ! Mont, puis la terminaison ons.'],
            ['Quel verbe est à l’infinitif ?\n% texte Tom veut manger une pomme.', ['manger', 'veut', 'pomme', 'une'], 0, 'Manger est à l’infinitif. Veut est conjugué.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le présent',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Ce qui se passe maintenant !',
            retenir: ['Le présent dit ce qui se passe maintenant.', 'Verbes en er : e, es, e, ons, ez, ent.', 'Être : je suis. Avoir : j’ai.'],
            image: 'a cartoon wristwatch with a smiling face',
          },
          lecon: {
            titre: 'Maintenant, je joue !',
            cours: `Que fais-tu **maintenant** ? Tu écoutes Marcel ! C’est le **présent**.

## Les verbes en er
J’enlève er, et j’ajoute la terminaison.

% mot je jou[e] ; tu jou[es] ; elle jou[e]

% mot nous jou[ons] ; vous jou[ez] ; ils jou[ent]

## Être et avoir
| Qui ? | Être | Avoir |
| je, j’ | suis | ai |
| tu | es | as |
| il, elle | est | a |
| nous | sommes | avons |
| vous | êtes | avez |
| ils, elles | sont | ont |

!> Avec tu, il y a un s : tu joues, tu es, tu as !

> Présent des verbes en er : e, es, e, ons, ez, ent.`,
          },
          questions: [
            ['Je ___ une chanson.', ['chante', 'chantes', 'chantent', 'chantez'], 0, 'Avec je : e. Je chante.', 'ce1-pres-chante'],
            ['Tu ___ au ballon.', ['joues', 'joue', 'jouent', 'jouez'], 0, 'Avec tu, il y a un s : tu joues.', 'ce1-pres-joues'],
            ['Le présent dit ce qui se passe maintenant.', ['Vrai', 'Faux'], 0, 'Oui ! Maintenant, tu réponds à une question.'],
            ['Nous ___ contents.', ['sommes', 'êtes', 'sont', 'avons'], 0, 'Le verbe être avec nous : nous sommes.', 'ce1-pres-sommes'],
            ['Vous ___ un beau vélo.', ['avez', 'avons', 'êtes', 'ont'], 0, 'Le verbe avoir avec vous : vous avez.', 'ce1-pres-avez'],
            ['On écrit : tu parle.', ['Vrai', 'Faux'], 1, 'Non ! Avec tu, il y a un s : tu parles.'],
            ['Ils ___ la neige.', ['aiment', 'aime', 'aimes', 'aimons'], 0, 'Avec ils : ent. Ils aiment.', 'ce1-pres-aiment'],
            ['Les filles ___ six billes.', ['ont', 'sont', 'on', 'a'], 0, 'Elles ont six billes : c’est le verbe avoir.', 'ce1-pres-ont'],
            ['Quelle phrase est au présent ?', ['Zoé mange.', 'Zoé mangera.', 'Zoé mangeait.', 'Zoé a mangé.'], 0, 'Zoé mange : ça se passe maintenant.'],
            ['Vous ___ la table.', ['lavez', 'laver', 'lavé', 'lavons'], 0, 'Avec vous : ez. Vous lavez.', 'ce1-pres-lavez'],
            ['Lis. Quelle phrase est bien écrite ?', ['Tu es en retard.', 'Tu est en retard.', 'Tu ai en retard.', 'Tu et en retard.'], 0, 'Le verbe être avec tu : tu es.'],
            ['Dans cette phrase, on parle de plusieurs chiens.\n% texte Ils marchent.', ['Vrai', 'Faux'], 0, 'Oui ! Ils, avec ent : il y en a plusieurs.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’imparfait',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Quand j’étais petit…',
            retenir: ['L’imparfait raconte le passé : avant, je jouais.', 'ais, ais, ait, ions, iez, aient, pour tous les verbes.', 'Être : j’étais. Avoir : j’avais.'],
            image: 'an old teddy bear sitting on a wooden box',
          },
          lecon: {
            titre: 'Quand j’étais petit',
            cours: `**Avant**, tu étais un bébé. Tu ne parlais pas. Tu dormais beaucoup. C’est l’**imparfait** !

## À quoi il sert
Il raconte le **passé** : ce qui durait, ou ce qu’on faisait souvent.

## Les terminaisons
Elles sont les mêmes pour **tous les verbes**.

% mot je jou[ais] ; tu jou[ais] ; il jou[ait]

% mot nous jou[ions] ; vous jou[iez] ; ils jou[aient]

## Être et avoir
| Être | Avoir |
| j’étais | j’avais |
| il était | il avait |
| nous étions | nous avions |
| ils étaient | ils avaient |

!> Je jouais, il jouait, ils jouaient : on entend pareil, mais on écrit autrement !

> À l’imparfait : ais, ais, ait, ions, iez, aient.`,
          },
          questions: [
            ['Quelle phrase parle du passé ?', ['Je jouais.', 'Je joue.', 'Je jouerai.', 'Joue !'], 0, 'Je jouais : c’était avant. C’est l’imparfait.'],
            ['Avant, je ___ beaucoup.', ['pleurais', 'pleure', 'pleurait', 'pleurerai'], 0, 'Avec je : ais. Je pleurais.', 'ce1-imp-pleurais'],
            ['L’imparfait raconte le passé.', ['Vrai', 'Faux'], 0, 'Oui ! Comme : Avant, il neigeait.'],
            ['Quand il ___ petit, Tom dormait tard.', ['était', 'est', 'étais', 'sera'], 0, 'Le verbe être avec il, à l’imparfait : il était.', 'ce1-imp-etait'],
            ['Avant, nous ___ un chien.', ['avions', 'avons', 'aviez', 'avaient'], 0, 'Avec nous, à l’imparfait : ions. Nous avions.', 'ce1-imp-avions'],
            ['Je chanterai est à l’imparfait.', ['Vrai', 'Faux'], 1, 'Non ! Je chanterai, c’est demain. L’imparfait, c’est : je chantais.'],
            ['Les enfants ___ hier.', ['jouaient', 'jouait', 'jouais', 'jouent'], 0, 'Les enfants, c’est ils : aient. Ils jouaient.', 'ce1-imp-jouaient'],
            ['Autrefois, vous ___ à la mer.', ['habitiez', 'habitez', 'habitions', 'habité'], 0, 'Avec vous : iez. Vous habitiez.', 'ce1-imp-habitiez'],
            ['Mets à l’imparfait : elle danse.', ['elle dansait', 'elle dansera', 'elle a dansé', 'elle danse'], 0, 'Avec elle : ait. Elle dansait.'],
            ['Quel mot va bien ? … il n’y avait pas de télé.', ['Autrefois', 'Demain', 'Maintenant', 'Bientôt'], 0, 'Il n’y avait pas : c’est le passé. On dit autrefois.'],
            ['Tu ___ content.', ['étais', 'était', 'étaient', 'étiez'], 0, 'Avec tu : ais. Tu étais.', 'ce1-imp-etais'],
            ['On entend pareil : il jouait et ils jouaient.', ['Vrai', 'Faux'], 0, 'Oui ! On entend pareil, mais ça ne s’écrit pas pareil.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le futur',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'Demain, je serai astronaute !',
            retenir: ['Le futur dit ce qui va se passer : demain, je jouerai.', 'Le verbe en entier, plus : ai, as, a, ons, ez, ont.', 'Être : je serai. Avoir : j’aurai.'],
            image: 'a cartoon rocket taking off toward the stars',
          },
          lecon: {
            titre: 'Demain, je volerai !',
            cours: `**Demain**, que feras-tu ? Le **futur** raconte ce qui va arriver.

% image avion

## Les verbes en er
Je garde **tout le verbe** : jouer. Puis j’ajoute la terminaison.

% mot je jouer[ai] ; tu jouer[as] ; il jouer[a]

% mot nous jouer[ons] ; vous jouer[ez] ; ils jouer[ont]

## Être et avoir
| Être | Avoir |
| je serai | j’aurai |
| tu seras | tu auras |
| il sera | il aura |
| nous serons | nous aurons |

!> N’oublie pas le e qu’on n’entend pas : je jouerai, il pliera.

> Au futur : le verbe en entier, plus ai, as, a, ons, ez, ont.`,
          },
          questions: [
            ['Quelle phrase parle de demain ?', ['Je chanterai.', 'Je chante.', 'Je chantais.', 'J’ai chanté.'], 0, 'Je chanterai : ça va arriver. C’est le futur.'],
            ['Demain, tu ___ au parc.', ['joueras', 'joues', 'jouais', 'jouera'], 0, 'Avec tu : as. Tu joueras.', 'ce1-fut-joueras'],
            ['Le futur dit ce qui va arriver.', ['Vrai', 'Faux'], 0, 'Oui ! Demain, l’année prochaine, plus tard.'],
            ['Demain, il ___ beau.', ['sera', 'est', 'était', 'seras'], 0, 'Le verbe être au futur, avec il : il sera.', 'ce1-fut-sera'],
            ['Demain, nous ___ un gâteau.', ['mangerons', 'mangeons', 'mangerez', 'mangions'], 0, 'Avec nous : ons. Nous mangerons.', 'ce1-fut-mangerons'],
            ['Je jouais est au futur.', ['Vrai', 'Faux'], 1, 'Non ! C’est l’imparfait. Le futur, c’est : je jouerai.'],
            ['Un jour, j’___ un chien.', ['aurai', 'ai', 'avais', 'aura'], 0, 'Le verbe avoir au futur avec je : j’aurai.', 'ce1-fut-aurai'],
            ['Les oiseaux ___ loin.', ['voleront', 'volerons', 'volera', 'volerez'], 0, 'Les oiseaux, c’est ils : ont. Ils voleront.', 'ce1-fut-voleront'],
            ['Mets au futur : vous parlez.', ['vous parlerez', 'vous parliez', 'vous parlerons', 'vous parlez'], 0, 'Avec vous : ez. Vous parlerez.'],
            ['Quel mot va bien ? … Zoé aura sept ans.', ['Bientôt', 'Hier', 'Autrefois', 'Avant'], 0, 'Aura, c’est le futur. On dit bientôt.'],
            ['Lis. Quel verbe est bien écrit ?', ['je plierai', 'je plirai', 'je pliérai', 'je plierrai'], 0, 'On garde plier en entier : je plierai.'],
            ['Cette phrase est au futur.\n% texte Elles danseront ce soir.', ['Vrai', 'Faux'], 0, 'Oui ! Danseront, ça va se passer ce soir.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le passé composé',
          axe: 'La conjugaison',
          fiche: {
            accroche: 'C’est fait, c’est fini : j’ai gagné !',
            retenir: ['Le passé composé raconte ce qui est fini : j’ai mangé.', 'Deux mots : avoir au présent, et le verbe en é.', 'J’ai joué, tu as joué, ils ont joué.'],
            image: 'a golden trophy cup with colorful confetti',
          },
          lecon: {
            titre: 'Deux mots pour un verbe',
            cours: `Ouf, **c’est fini** ! J’ai rangé ma chambre. Le **passé composé** raconte une action terminée.

## Deux mots
Il est composé de deux mots.

% phrase J’ [ai|avoir] [rangé|verbe en é] ma chambre.

1. Le verbe **avoir** au présent.
2. Le verbe qui finit par **é**.

| Qui ? | Passé composé |
| j’ | ai joué |
| tu | as joué |
| il, elle | a joué |
| nous | avons joué |
| vous | avez joué |
| ils, elles | ont joué |

## Être et avoir
= j’ai été malade, j’ai eu froid

!> On écrit : j’ai mangé, avec é. Jamais : j’ai manger !

> Passé composé : avoir au présent, plus le verbe en é.`,
          },
          questions: [
            ['Quelle phrase est au passé composé ?', ['J’ai chanté.', 'Je chante.', 'Je chanterai.', 'Je chantais.'], 0, 'On voit deux mots : ai et chanté.'],
            ['Hier, tu ___ joué.', ['as', 'a', 'ai', 'es'], 0, 'Le verbe avoir avec tu : tu as joué.', 'ce1-pc-as'],
            ['Le passé composé a deux mots.', ['Vrai', 'Faux'], 0, 'Oui ! Avoir, et le verbe en é.'],
            ['Léa a ___ une pomme.', ['mangé', 'manger', 'mangez', 'mange'], 0, 'Après a, on écrit é : elle a mangé.', 'ce1-pc-mange'],
            ['Nous ___ dansé.', ['avons', 'avez', 'ont', 'sommes'], 0, 'Le verbe avoir avec nous : nous avons dansé.', 'ce1-pc-avons'],
            ['On écrit : j’ai sauter.', ['Vrai', 'Faux'], 1, 'Non ! On écrit é à la fin : j’ai sauté.'],
            ['Mets au passé composé : il regarde.', ['il a regardé', 'il regardait', 'il regardera', 'il est regardé'], 0, 'Avoir au présent, plus regardé : il a regardé.'],
            ['Les enfants ___ crié.', ['ont', 'sont', 'a', 'on'], 0, 'Les enfants, c’est ils : ils ont crié.', 'ce1-pc-ont'],
            ['Quel est l’infinitif ?\n% texte Vous avez lavé la voiture.', ['laver', 'avoir', 'lever', 'lavez'], 0, 'Vous avez lavé : c’est le verbe laver.'],
            ['Lis. Quelle phrase est bien écrite ?', ['Tom a gagné.', 'Tom a gagner.', 'Tom à gagné.', 'Tom a gagnez.'], 0, 'Le verbe avoir, puis é : Tom a gagné.'],
            ['Dans cette phrase, l’action est finie.\n% texte Awa a dessiné un lion.', ['Vrai', 'Faux'], 0, 'Oui ! Elle a dessiné : c’est fait.'],
            ['Hier, j’ai ___ froid.', ['eu', 'été', 'avoir', 'ai'], 0, 'Le verbe avoir au passé composé : j’ai eu froid.', 'ce1-pc-eu'],
          ],
        },
      ],
    },
  ],
}
