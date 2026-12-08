// Français — CM1, lot A : la phrase, puis nature et fonction (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm1-a.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM1 (A)',

  motif: 'Le primaire, lot CM1 : la phrase (types, verbe, sujet, compléments) et la nature des mots.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Types et formes de phrases',
          axe: 'La phrase',
          fiche: {
            accroche: 'Raconter, demander, ordonner : trois buts, trois types.',
            retenir: [
              'Trois types : déclaratif, interrogatif, impératif.',
              'Une phrase peut être négative (ne… pas) ou exclamative (!).',
              'Le type dit à quoi sert la phrase, la forme dit comment elle est dite.',
            ],
            image: 'a small brass bell next to a folded paper note on a white background',
          },
          lecon: {
            titre: 'Raconter, demander, ordonner',
            cours: `À la cantine, Yanis demande : « Il reste du pain ? » Zoé répond : « Oui, prends-en ! » Chaque phrase a un but différent.

## Les trois types
Le **type** d’une phrase dit à quoi elle sert.
- **déclarative** : elle raconte ou elle informe. Le pain est sur la table.
- **interrogative** : elle pose une question. Qui a pris mon verre ?
- **impérative** : elle donne un ordre ou un conseil. Lave-toi les mains.

## Affirmative ou négative
Une phrase est **affirmative** ou **négative**. La négation entoure le verbe avec deux mots : « ne… pas », « ne… jamais », « ne… plus ».

% phrase [Sami|sujet] [ne|négation] [mange|verbe] [pas|négation] [son dessert|COD].

Devant une voyelle, « ne » devient « n’ » : Sami n’aime pas les carottes.

## Le point d’exclamation
Une phrase **exclamative** montre une émotion : Quelle belle journée ! Elle se combine avec un type de phrase.

!> Une phrase peut avoir un type ET une forme. « Ne pousse pas ta sœur ! » est impérative, négative et exclamative.

> Le type dit à quoi sert la phrase : raconter, demander ou ordonner. La forme dit si elle nie ou si elle s’exclame.`,
          },
          questions: [
            ['Quel est le type de « Quelle heure est-il ? » ?', ['Interrogatif', 'Déclaratif', 'Impératif', 'Négatif'], 0, 'Elle pose une question : c’est une phrase interrogative.'],
            ['« Passe-moi le sel. » est une phrase interrogative.', ['Vrai', 'Faux'], 1, 'Elle donne un ordre poli : elle est impérative.'],
            ['Quelle phrase est à la forme négative ?', ['Noé ne joue plus au foot.', 'Noé joue encore au foot.', 'Noé joue au foot !', 'Noé joue-t-il au foot ?'], 0, '« Ne… plus » entoure le verbe : la phrase est négative.'],
            ['« Il fait beau aujourd’hui. » est une phrase déclarative.', ['Vrai', 'Faux'], 0, 'Elle donne une information : elle est déclarative.'],
            ['Tom ___ aime pas les épinards.', ['n’', 'ne', 'ni', 'non'], 0, 'Devant « aime », qui commence par une voyelle, « ne » devient « n’ ».', 'cm1-phrase-n-aime-pas'],
            ['Quelle phrase est exclamative ?', ['Comme ce film est drôle !', 'Ce film est drôle.', 'Ce film est-il drôle ?', 'Regarde ce film.'], 0, '« Comme ce film est drôle ! » montre une émotion, avec un point d’exclamation.'],
            ['Quelle phrase est impérative ET négative ?', ['N’oublie pas ton cartable.', 'Tu n’oublies pas ton cartable.', 'As-tu oublié ton cartable ?', 'Oublie ton cartable.'], 0, 'Elle donne un ordre (impérative) avec « ne… pas » (négative).'],
            ['Comment rendre négative la phrase « Awa chante. » ?', ['Awa ne chante pas.', 'Awa chante pas.', 'Awa ne chante.', 'Ne Awa chante pas.'], 0, 'On entoure le verbe avec « ne… pas » : Awa ne chante pas.'],
            ['« Tu ne viens pas ? » est une phrase déclarative.', ['Vrai', 'Faux'], 1, 'Elle pose une question : elle est interrogative, et négative.'],
            ['Quelle phrase est interrogative ET négative ?', ['Tu ne viens pas au match ?', 'Viens au match.', 'Tu viens au match !', 'Tu ne viens pas au match.'], 0, 'Elle pose une question et contient « ne… pas ».'],
            ['Une phrase impérative peut finir par un point d’exclamation.', ['Vrai', 'Faux'], 0, 'Un ordre peut être crié : « Arrête ! » est impérative et exclamative.'],
            ['Quel est le type de « Nous ne finirons jamais ce puzzle. » ?', ['Déclaratif', 'Impératif', 'Interrogatif', 'Négatif'], 0, 'Elle donne une information. « Négatif » est une forme, pas un type.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le verbe conjugué',
          axe: 'La phrase',
          fiche: {
            accroche: 'Le verbe change avec le sujet et avec le temps.',
            retenir: [
              'Le verbe conjugué change quand le sujet ou le temps change.',
              'Je le repère avec « ne… pas » ou en changeant le temps.',
              'L’infinitif ne change jamais : jouer, finir, prendre.',
            ],
            image: 'a small wooden football next to a whistle on green grass',
          },
          lecon: {
            titre: 'Un verbe qui change',
            cours: `Samedi, Inès joue au foot. Elle court, elle passe, elle tire. Ces mots disent ce qu’elle fait : ce sont des verbes.

## Un verbe qui change
Le **verbe conjugué** change quand le sujet change, ou quand le temps change.
= Inès joue → Les filles jouent → Hier, Inès a joué

## Trois manipulations pour le repérer
1. Je change le temps : Elle court → Elle courra.
2. Je change le sujet : Elle court → Nous courons.
3. Je l’encadre avec « ne… pas » : Elle ne court pas.

% phrase [Inès|sujet] [ne|négation] [joue|verbe] [pas|négation] [aujourd’hui|temps].

## L’infinitif
Le verbe à l’**infinitif** ne change jamais : jouer, finir, prendre. Il n’a pas de sujet. Dans « Inès veut jouer », seul « veut » est conjugué.

!> Un mot en -er n’est pas toujours conjugué : dans « Tom aime chanter », « chanter » est à l’infinitif.

> Le verbe conjugué change avec le sujet et le temps. L’infinitif ne change pas.`,
          },
          questions: [
            ['Dans « Mon voisin répare le vélo. », quel mot est le verbe conjugué ?', ['répare', 'voisin', 'vélo', 'Mon'], 0, 'C’est « répare » : il dit l’action et on peut écrire « ne répare pas ».'],
            ['Quelle phrase contient un verbe à l’infinitif ?', ['Lina adore nager.', 'Lina nage vite.', 'Lina nageait hier.', 'Lina nagera demain.'], 0, 'Dans « adore nager », « nager » ne change pas : c’est un infinitif.'],
            ['Dans « Nous chantons. », le verbe est à l’infinitif.', ['Vrai', 'Faux'], 1, '« Chantons » est conjugué avec « nous ». L’infinitif est « chanter ».'],
            ['Quel est l’infinitif du verbe « finissent » ?', ['finir', 'finisser', 'finire', 'fini'], 0, 'On dit « finir » : ils finissent, nous finissons, il finira.'],
            ['Les enfants ___ dans la cour.', ['jouent', 'joue', 'jouer', 'jouez'], 0, 'Le sujet « Les enfants » est au pluriel : on écrit « jouent ».', 'cm1-verbe-enfants-jouent'],
            ['Dans « Jade nagera demain. », « nagera » est conjugué au futur.', ['Vrai', 'Faux'], 0, 'Le verbe a changé de temps : « Jade nage » devient « Jade nagera ».'],
            ['Dans « Yanis veut gagner la course. », quel est le verbe conjugué ?', ['veut', 'gagner', 'veut gagner', 'course'], 0, 'Seul « veut » est conjugué. « Gagner » est à l’infinitif.'],
            ['Quelle manipulation permet de repérer un verbe conjugué ?', ['L’encadrer avec « ne… pas »', 'L’encadrer avec « c’est… qui »', 'Le remplacer par un pronom', 'Le supprimer de la phrase'], 0, 'On peut écrire « ne… pas » autour d’un verbe conjugué.'],
            ['Un verbe à l’infinitif a un sujet.', ['Vrai', 'Faux'], 1, 'L’infinitif ne change jamais et n’a pas de sujet.'],
            ['Combien de verbes conjugués y a-t-il dans « Zoé aime lire et dessiner. » ?', ['1', '2', '3', '0'], 0, 'Seul « aime » est conjugué. « Lire » et « dessiner » sont à l’infinitif.'],
            ['Dans « Lou a mangé une pomme. », « a mangé » est un verbe conjugué.', ['Vrai', 'Faux'], 0, 'Le verbe est en deux mots : « a mangé » est conjugué au passé.'],
            ['Quelle phrase est bien écrite ?', ['Les chiens aboient fort.', 'Les chiens aboie fort.', 'Les chiens aboyer fort.', 'Les chiens aboies fort.'], 0, 'Le sujet « Les chiens » est pluriel : le verbe est « aboient ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le groupe sujet',
          axe: 'La phrase',
          fiche: {
            accroche: 'Qui fait l’action ? Le groupe sujet te répond.',
            retenir: [
              'Je trouve le sujet avec « c’est… qui » ou « qui est-ce qui ».',
              'Le sujet peut être un nom, un groupe nominal ou un pronom.',
              'Le sujet n’est pas toujours le premier mot de la phrase.',
            ],
            image: 'a child’s hopscotch drawn in chalk on a playground floor',
          },
          lecon: {
            titre: 'Qui fait l’action ?',
            cours: `À la récré, les filles de la classe jouent dans la cour. Qui joue ? Pour le savoir, il faut trouver le sujet.

## Trouver le groupe sujet
Le **groupe sujet** dit qui fait l’action. Pour le trouver, j’encadre avec « **c’est… qui** » ou je pose la question « **qui est-ce qui** » devant le verbe.

= Les filles de la classe jouent → Ce sont les filles de la classe qui jouent.

% phrase [Les filles de la classe|sujet] [jouent|verbe] [dans la cour|lieu].

## Ce que le sujet peut être
- un nom propre : **Noé** saute ;
- un pronom : **Ils** sautent ;
- un groupe nominal : **Le petit chat de Lou** saute ;
- deux noms reliés par « et » : **Noé et Lou** sautent.

Je peux remplacer le groupe sujet par un pronom : il, elle, ils, elles.

## Un piège à éviter
!> Le sujet n’est pas toujours le premier mot. Dans « Hier soir, Malo a ri », le sujet est « Malo », pas « Hier soir ».

> Pour trouver le sujet, je cherche le verbe, puis j’encadre avec « c’est… qui ».`,
          },
          questions: [
            ['Dans « Lina ouvre la fenêtre. », quel est le groupe sujet ?', ['Lina', 'ouvre', 'la fenêtre', 'ouvre la fenêtre'], 0, 'C’est Lina qui ouvre : Lina est le sujet.'],
            ['Quelle expression permet de trouver le sujet ?', ['c’est… qui', 'ne… pas', 'est-ce que', 'il y a'], 0, 'On encadre le sujet avec « c’est… qui ».'],
            ['Dans « Les voisins arrosent le jardin. », le sujet est « le jardin ».', ['Vrai', 'Faux'], 1, 'Ce sont les voisins qui arrosent : le sujet est « Les voisins ».'],
            ['Quel pronom remplace « Tom et Yanis » ?', ['Ils', 'Elles', 'Il', 'Elle'], 0, 'Deux garçons : on remplace par « ils ».'],
            ['___ chantent dans la chorale.', ['Les élèves', 'Le chanteur', 'Chanter', 'Ce matin'], 0, 'Seul « Les élèves » peut être sujet de « chantent » (pluriel).', 'cm1-sujet-chantent-chorale'],
            ['Quel est le sujet dans « Hier soir, Malo a ri. » ?', ['Malo', 'Hier soir', 'a ri', 'Hier'], 0, 'C’est Malo qui a ri. « Hier soir » dit quand.'],
            ['Dans « Les amis de Noé jouent au foot. », quel est le groupe sujet ?', ['Les amis de Noé', 'Noé', 'Les amis', 'jouent au foot'], 0, 'Ce sont les amis de Noé qui jouent : tout ce groupe est le sujet.'],
            ['Quel pronom remplace « Tom et toi » ?', ['Vous', 'Nous', 'Ils', 'Tu'], 0, 'Tom + toi = vous.'],
            ['Le sujet est toujours le premier mot de la phrase.', ['Vrai', 'Faux'], 1, 'Dans « Demain, Lou part », le sujet est « Lou », pas « Demain ».'],
            ['Quelle phrase a pour sujet un pronom ?', ['Elles picorent le grain.', 'Les poules picorent le grain.', 'Awa nourrit les poules.', 'Le fermier ouvre la porte.'], 0, '« Elles » est un pronom. Les autres sujets sont des noms ou des groupes nominaux.'],
            ['Dans « Sami et Jade dessinent. », « Sami et Jade » forme un seul groupe sujet.', ['Vrai', 'Faux'], 0, 'Ce sont Sami et Jade qui dessinent : deux noms reliés par « et ».'],
            ['Quelle phrase a pour sujet deux noms ?', ['Inès et Tom construisent une cabane.', 'Inès construit une cabane avec Tom.', 'Tom construit la cabane d’Inès.', 'Inès construit une cabane.'], 0, 'Ce sont Inès et Tom qui construisent : deux noms reliés par « et ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Complément d’objet ou circonstanciel',
          axe: 'La phrase',
          fiche: {
            accroche: 'Supprimer, déplacer : deux gestes pour trier les compléments.',
            retenir: [
              'Le complément circonstanciel se supprime et se déplace.',
              'Le complément d’objet ne se supprime pas et ne se déplace pas.',
              'Le circonstanciel dit le lieu, le temps ou la cause.',
            ],
            image: 'a plate with a slice of brioche on a kitchen table, seen from above',
          },
          lecon: {
            titre: 'Deux gestes pour trier',
            cours: `Au goûter, Malo prend une brioche dans la cuisine. Deux groupes suivent le verbe, mais ils ne jouent pas le même rôle.

## Le complément d’objet
Le **complément d’objet** complète le verbe : sans lui, la phrase est incomplète. On ne peut ni le supprimer, ni le déplacer.

= Malo prend une brioche. → Malo prend. (incomplet !)

## Le complément circonstanciel
Le **complément circonstanciel** ajoute une précision : le lieu, le temps ou la cause. On peut le **supprimer** et le **déplacer**.

= Malo prend une brioche dans la cuisine. → Dans la cuisine, Malo prend une brioche.

% phrase [Au goûter|temps], [Malo|sujet] [prend|verbe] [une brioche|COD] [dans la cuisine|lieu].

## Le test
1. Je supprime le groupe : si la phrase reste correcte, c’est un circonstanciel.
2. Je le déplace en début de phrase : si c’est possible, c’est un circonstanciel.
3. Sinon, c’est un complément d’objet.

!> Un groupe placé juste après le verbe n’est pas toujours un complément d’objet. Fais toujours le test.

> Si on peut supprimer et déplacer un groupe, c’est un complément circonstanciel. Sinon, c’est un complément d’objet.`,
          },
          questions: [
            ['Dans « Zoé casse ses crayons. », « ses crayons » est…', ['un complément d’objet', 'un complément circonstanciel', 'le sujet', 'le verbe'], 0, 'On ne peut pas dire « Zoé casse. » : « ses crayons » est un complément d’objet.'],
            ['Dans « Lou chante sous la douche. », quel groupe peut-on supprimer ?', ['sous la douche', 'Lou chante', 'chante', 'Lou'], 0, '« Lou chante. » reste correct : le groupe de lieu se supprime.'],
            ['Un complément circonstanciel peut être déplacé en début de phrase.', ['Vrai', 'Faux'], 0, 'C’est son test : « Dans la cour, Tom joue » ou « Tom joue dans la cour ».'],
            ['Un complément circonstanciel ne peut pas être supprimé.', ['Vrai', 'Faux'], 1, 'On peut le supprimer : la phrase reste correcte, avec moins de précisions.'],
            ['Dans « Hier, Sami a cassé son verre. », quel groupe est le complément d’objet ?', ['son verre', 'Hier', 'Sami', 'a cassé'], 0, 'On ne peut pas dire « Sami a cassé. » : « son verre » ne se supprime pas.'],
            ['Quelle phrase contient un complément circonstanciel de temps ?', ['Ce matin, Awa lit un livre.', 'Awa lit un livre passionnant.', 'Awa lit son livre.', 'Awa lit ses poèmes.'], 0, '« Ce matin » dit quand, et se supprime ou se déplace.'],
            ['Dans « Noé prend son cartable sous le lit. », quel groupe est circonstanciel ?', ['sous le lit', 'son cartable', 'Noé', 'prend'], 0, '« Sous le lit » dit où et peut se supprimer. « Son cartable » est nécessaire.'],
            ['Dans « Lina prend sa boîte à la cantine. », quel groupe NE peut PAS être supprimé ?', ['sa boîte', 'à la cantine', 'Lina', 'prend'], 0, '« Lina prend à la cantine » est incomplet : « sa boîte » est un complément d’objet.'],
            ['Dans « Awa prend sa clé. », on peut supprimer « sa clé » sans problème.', ['Vrai', 'Faux'], 1, '« Awa prend. » est incomplet : « sa clé » est un complément d’objet.'],
            ['Dans « À cause du vent, Yanis attrape son chapeau. », quel groupe est le complément d’objet ?', ['son chapeau', 'À cause du vent', 'Yanis', 'attrape'], 0, '« À cause du vent » se supprime ou se déplace. « Son chapeau » reste.'],
            ['Dans « Ce soir, Lina prépare le dîner. », « Ce soir » est un complément circonstanciel.', ['Vrai', 'Faux'], 0, 'On peut le supprimer ou le déplacer : « Lina prépare le dîner ce soir ».'],
            ['Quelle phrase contient un complément d’objet ET un circonstanciel ?', ['Samedi, Jade peint un tableau.', 'Samedi, Jade peint.', 'Jade peint un tableau rouge.', 'Jade et Tom peignent.'], 0, '« Samedi » est circonstanciel et « un tableau » est complément d’objet.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'COD et COI',
          axe: 'La phrase',
          fiche: {
            accroche: 'Deux compléments d’objet, deux façons de les reconnaître.',
            retenir: [
              'Le COD suit le verbe sans petit mot : « Lou cueille une rose ».',
              'Le COI est relié au verbe par « à » ou « de ».',
              'Pronoms : le, la, les pour le COD ; lui, leur pour le COI.',
            ],
            image: 'a birthday cake with three candles next to a small wrapped gift',
          },
          lecon: {
            titre: 'Direct ou indirect ?',
            cours: `Pour l’anniversaire de Lou, Jade prépare un gâteau et parle à ses invités. Le verbe a besoin de compléments, mais pas de la même façon.

## Le COD
Le **COD** (complément d’objet direct) est collé au verbe, **sans petit mot** entre les deux. Je pose : sujet + verbe + **quoi ?** ou **qui ?**

Jade prépare quoi ? Un gâteau.

## Le COI
Le **COI** (complément d’objet indirect) est relié au verbe par « **à** » ou « **de** ». Je pose : verbe + **à qui ?** ou **de quoi ?**

Jade parle à qui ? À ses invités.

% phrase [Jade|sujet] [offre|verbe] [un cadeau|COD] [à Lou|COI].

## Remplacer par un pronom
| Complément | Pronoms |
| COD | le, la, l’, les |
| COI | lui, leur |

= Jade prépare un gâteau → Jade le prépare.
= Jade parle à ses invités → Jade leur parle.

!> Un COD n’a pas de petit mot devant lui : on ne dit pas « Jade prépare à un gâteau ».

> Le COD suit directement le verbe. Le COI est relié au verbe par « à » ou « de ».`,
          },
          questions: [
            ['Pour trouver le COD de « Awa ramasse un caillou. », quelle question poser ?', ['Awa ramasse quoi ?', 'Qui ramasse ?', 'Où Awa ramasse ?', 'Quand Awa ramasse ?'], 0, 'On pose « quoi ? » après le verbe : Awa ramasse quoi ? Un caillou.'],
            ['Dans « Sami téléphone à sa tante. », quel groupe est le COI ?', ['à sa tante', 'Sami', 'téléphone', 'Sami téléphone'], 0, 'Sami téléphone à qui ? À sa tante : c’est le COI.'],
            ['Le COD est relié au verbe par « à » ou « de ».', ['Vrai', 'Faux'], 1, 'C’est le COI qui est relié au verbe par « à » ou « de ».'],
            ['Dans « Lina cueille une rose. », « une rose » est un COD.', ['Vrai', 'Faux'], 0, 'Lina cueille quoi ? Une rose, sans petit mot : c’est un COD.'],
            ['Malo obéit ___ ses parents.', ['à', 'de', 'par', 'sur'], 0, 'On obéit « à » quelqu’un : « à ses parents » est un COI.', 'cm1-coi-obeit-parents'],
            ['Par quel pronom remplace-t-on « la serviette » dans « Noé plie la serviette. » ?', ['la', 'lui', 'leur', 'elle'], 0, 'Un COD féminin singulier se remplace par « la » : Noé la plie.'],
            ['Dans « Tom offre une fleur à Inès. », quel groupe est le COI ?', ['à Inès', 'une fleur', 'Tom', 'offre'], 0, 'Tom offre à qui ? À Inès : c’est le COI. « Une fleur » est le COD.'],
            ['Par quel pronom remplace-t-on « à ses voisins » dans « Awa dit bonjour à ses voisins. » ?', ['leur', 'les', 'lui', 'eux'], 0, 'Un COI pluriel se remplace par « leur » : Awa leur dit bonjour.'],
            ['Dans « Yanis aide sa sœur. », « sa sœur » est un COD.', ['Vrai', 'Faux'], 0, 'Yanis aide qui ? Sa sœur, sans petit mot : c’est un COD.'],
            ['Quelle phrase contient un COI ?', ['Lou pense à son cadeau.', 'Lou ouvre son cadeau.', 'Lou emballe son cadeau.', 'Lou achète un cadeau.'], 0, 'On pense « à » quelque chose : « à son cadeau » est un COI.'],
            ['Dans « Lina répond à Sami. », « à Sami » est un COD.', ['Vrai', 'Faux'], 1, 'Il y a « à » devant « Sami » : c’est un COI.'],
            ['Quelle phrase contient un COD ET un COI ?', ['Inès montre son dessin à Noé.', 'Inès montre son dessin.', 'Inès parle à Noé.', 'Inès regarde Noé.'], 0, '« Son dessin » est le COD et « à Noé » est le COI.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Nature et fonction',
          axe: 'Les mots',
          fiche: {
            accroche: 'Ce que je suis, et le rôle que je joue : deux choses.',
            retenir: [
              'La nature dit quelle sorte de mot c’est : nom, verbe, adjectif…',
              'La fonction dit son rôle dans la phrase : sujet, COD…',
              'Un même groupe peut avoir deux fonctions dans deux phrases.',
            ],
            image: 'a basketball resting on a wooden gym floor',
          },
          lecon: {
            titre: 'Qui es-tu, que fais-tu ?',
            cours: `Dans une équipe de basket, Tom est un joueur. Sur le terrain, il peut être pivot, puis passeur. Les mots aussi ont deux identités.

## La nature
La **nature** d’un mot dit quelle sorte de mot c’est : nom, verbe, adjectif, déterminant, pronom, adverbe. Elle ne change pas d’une phrase à l’autre.

Le mot « ballon » est toujours un nom.

## La fonction
La **fonction** dit le rôle d’un mot ou d’un groupe dans la phrase : sujet, COD, complément circonstanciel…

= Le ballon roule. → « Le ballon » est sujet.
= Tom pousse le ballon. → « le ballon » est COD.

% phrase [Tom|sujet] [pousse|verbe] [le ballon|COD].

## Deux questions différentes
| Question | Réponse |
| C’est quelle sorte de mot ? | la nature |
| Il sert à quoi dans la phrase ? | la fonction |

!> Un même groupe garde sa nature mais change de fonction : « le ballon » est sujet dans une phrase, COD dans une autre.

> La nature dit ce qu’est le mot. La fonction dit son rôle dans la phrase.`,
          },
          questions: [
            ['Que dit la nature d’un mot ?', ['Quelle sorte de mot c’est', 'Son rôle dans la phrase', 'Sa place dans la phrase', 'Son nombre de lettres'], 0, 'La nature : nom, verbe, adjectif… La fonction, c’est le rôle.'],
            ['Dans « Awa mange une pomme. », quelle est la nature de « mange » ?', ['verbe', 'nom', 'adjectif', 'pronom'], 0, '« Mange » dit l’action : c’est un verbe.'],
            ['« Sujet » est une nature de mot.', ['Vrai', 'Faux'], 1, '« Sujet » est une fonction. Les natures sont nom, verbe, adjectif…'],
            ['Dans « Le ballon roule. », « Le ballon » a la fonction sujet.', ['Vrai', 'Faux'], 0, 'C’est le ballon qui roule : le groupe est sujet.'],
            ['Pour dire ce que fait « Lina » dans « Lina chante. », je donne sa ___.', ['fonction', 'nature', 'forme', 'conjugaison'], 0, 'Le rôle d’un mot dans la phrase s’appelle sa fonction.', 'cm1-nature-fonction-lina'],
            ['Dans « Yanis lance le ballon. », quelle est la fonction de « le ballon » ?', ['COD', 'sujet', 'verbe', 'nom'], 0, 'Yanis lance quoi ? Le ballon : c’est le COD.'],
            ['Dans « Les chiens aboient. », quelle est la nature de « Les » ?', ['déterminant', 'nom', 'pronom', 'adjectif'], 0, '« Les » se place devant le nom « chiens » : c’est un déterminant.'],
            ['Dans « Noé ramasse la balle. », que peut-on dire de « la balle » ?', ['groupe nominal, fonction COD', 'groupe nominal, fonction sujet', 'verbe, fonction COD', 'adjectif, fonction COD'], 0, 'Noé ramasse quoi ? La balle : groupe nominal, COD.'],
            ['La fonction d’un groupe dépend de la phrase où il se trouve.', ['Vrai', 'Faux'], 0, 'Dans « La balle roule », « La balle » est sujet ; ailleurs, elle peut être COD.'],
            ['Dans « Elle sourit. », quelle est la nature de « Elle » ?', ['pronom', 'nom', 'déterminant', 'adjectif'], 0, '« Elle » remplace une personne : c’est un pronom.'],
            ['« Adverbe » dit la fonction du mot « rapidement ».', ['Vrai', 'Faux'], 1, '« Adverbe » est une nature : il dit quelle sorte de mot c’est.'],
            ['Dans « Tom lit un livre. » puis « Un livre tombe. », que change pour « un livre » ?', ['sa fonction', 'sa nature', 'son sens', 'son genre'], 0, 'COD dans la première phrase, sujet dans la seconde : la fonction change.'],
          ],
        },
      ],
    },
  ],
}
