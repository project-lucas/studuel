// Français — CM2, lot A : la phrase (08/12/2026).
// Programme : BO n° 16 du 17/04/2025 (cycle 3). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-cm2-a.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CM2 (A)',

  motif: 'Le primaire, lot CM2 : la phrase (types, sujet, compléments, attribut, phrase complexe).',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Types et formes de phrases',
          axe: 'La phrase',
          fiche: {
            accroche: 'Informer, demander, ordonner : trois buts, trois types.',
            retenir: [
              'Trois types : déclaratif, interrogatif, impératif.',
              'Deux formes : négative (ne… pas) et exclamative (!).',
              'Le type dit ce que fait la phrase, la forme dit comment.',
            ],
            image: 'a red megaphone next to a small yellow question mark sign on a white background',
          },
          lecon: {
            titre: 'Informer, demander, ordonner',
            cours: `À la récré, Lina lance : « Tu viens jouer ? » Tom répond : « Je ne peux pas ! » Ces deux phrases n’ont pas le même but.

## Les trois types
Le **type** d’une phrase dit ce qu’elle fait.
- **déclarative** : elle donne une information. Le ballon est dans le gymnase.
- **interrogative** : elle pose une question et finit par un point d’interrogation. Où est le ballon ?
- **impérative** : elle donne un ordre ou un conseil. Passe-moi le ballon.

## Les formes
La **forme** s’ajoute au type. Une phrase peut être **négative** : elle contient « ne… pas », « ne… plus », « ne… jamais ». Elle peut être **exclamative** : elle exprime une émotion et finit par un point d’exclamation.

% phrase [Tom|sujet] [ne|négation] [joue|verbe] [plus|négation] [dans la cour|lieu].

Attention : devant une voyelle, « ne » devient « n’ » : Tom n’aime pas perdre.

## Poser une question de trois façons
| Façon | Exemple |
| Avec l’intonation | Tu viens ? |
| Avec « est-ce que » | Est-ce que tu viens ? |
| Avec l’inversion | Viens-tu ? |

!> Type et forme sont deux choses différentes. « Ne cours pas ! » est impérative ET négative.

> Le type dit ce que fait la phrase : informer, demander ou ordonner. La forme dit comment elle est dite.`,
          },
          questions: [
            ['Quel est le type de la phrase « Range ta chambre. » ?', ['Impératif', 'Déclaratif', 'Interrogatif', 'Négatif'], 0, 'Elle donne un ordre : c’est une phrase impérative.'],
            ['Quelle phrase est interrogative ?', ['Où as-tu garé ton vélo ?', 'Tu as garé ton vélo.', 'Gare ton vélo.', 'Ton vélo est garé.'], 0, 'Elle pose une question et finit par un point d’interrogation.'],
            ['Quelle phrase est à la forme négative ?', ['Nous ne mangeons jamais ici.', 'Nous mangeons souvent ici.', 'Mangeons ici !', 'Mangeons-nous ici ?'], 0, '« Ne… jamais » est une négation : la phrase est négative.'],
            ['La phrase « Quel beau but ! » est à la forme exclamative.', ['Vrai', 'Faux'], 0, 'Elle exprime une émotion et finit par un point d’exclamation.'],
            ['Je ___ veux plus de soupe.', ['ne', 'n’', 'non', 'pas'], 0, 'Devant « veux », qui commence par une consonne, on écrit « ne ».', 'cm2-phrase-ne-veux-plus'],
            ['Quelle ponctuation termine une phrase interrogative ?', ['Le point d’interrogation', 'Le point final', 'Le point-virgule', 'Les deux-points'], 0, 'Une question finit par un point d’interrogation.'],
            ['Quelle phrase est impérative ET négative ?', ['Ne cours pas dans le couloir.', 'Tu ne cours pas dans le couloir.', 'Ne cours-tu pas dans le couloir ?', 'Cours dans le couloir.'], 0, 'Elle donne un ordre (impérative) avec « ne… pas » (négative).'],
            ['Comment transformer « Tu viens. » en question avec l’inversion ?', ['Viens-tu ?', 'Est-ce que tu viens ?', 'Tu viens ?', 'Tu viens-tu ?'], 0, 'L’inversion place le sujet après le verbe, avec un trait d’union : « Viens-tu ? ».'],
            ['Quelle phrase est déclarative ET exclamative ?', ['Ce gâteau est délicieux !', 'Quel est ce gâteau ?', 'Goûte ce gâteau.', 'Ce gâteau n’est pas cuit.'], 0, 'Elle donne une information (déclarative) avec émotion (exclamative).'],
            ['La phrase « Il ne pleut plus. » est à la forme exclamative.', ['Vrai', 'Faux'], 1, 'Elle contient « ne… plus » : elle est négative, sans point d’exclamation.'],
            ['Quel est le type de la phrase « Ne touchez pas ! » ?', ['Impératif', 'Déclaratif', 'Interrogatif', 'Exclamatif'], 0, 'C’est un ordre : elle est impérative. Elle est aussi négative.'],
            ['Quelle phrase interrogative utilise « est-ce que » ?', ['Est-ce que Zoé a gagné ?', 'Qui a gagné ?', 'Zoé a gagné ?', 'Zoé a-t-elle gagné ?'], 0, 'La phrase commence par « est-ce que ». Les autres posent la question autrement.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le sujet',
          axe: 'La phrase',
          fiche: {
            accroche: 'Le sujet fait l’action. Sais-tu le retrouver ?',
            retenir: [
              'Je trouve le sujet avec « C’est… qui » ou « Qui est-ce qui ? ».',
              'Le sujet peut être un nom, un groupe nominal ou un pronom.',
              'Il peut aussi se trouver après le verbe.',
            ],
            image: 'a small detective magnifying glass lying on a notebook',
          },
          lecon: {
            titre: 'À la recherche du sujet',
            cours: `Dans la classe, quelqu’un range les livres. Mais qui ? Pour le savoir, il faut trouver le **sujet** du verbe.

## Le trouver
Le sujet dit **qui** fait l’action ou **de qui** on parle. Pour le repérer, encadre-le avec « **C’est… qui** ».

= Les élèves rangent les livres → Ce sont les élèves qui rangent.

Tu peux aussi poser la question : « **Qui est-ce qui** range ? » Réponse : les élèves.

## Ses différentes formes
Le sujet peut être :
- un nom propre : **Inès** rit ;
- un groupe nominal : **Le chien de Malo** dort ;
- un pronom : **Elles** chantent ;
- plusieurs noms : **Lina et Tom** jouent.

% phrase [Lina et Tom|sujet] [préparent|verbe] [un gâteau|COD].

## Quand il se cache
Parfois, le sujet est **après** le verbe. On l’appelle un sujet inversé.

% phrase [Dans la forêt|lieu] [vivent|verbe] [des loups|sujet].

!> Le sujet n’est pas toujours le premier mot de la phrase. Cherche toujours le verbe d’abord.

> Pour trouver le sujet : je cherche le verbe, puis je pose « Qui est-ce qui… ? » ou j’encadre avec « C’est… qui ».`,
          },
          questions: [
            ['Dans « Tom lit un livre. », quel est le sujet ?', ['Tom', 'un livre', 'lit', 'lit un livre'], 0, 'C’est Tom qui lit : Tom est le sujet.'],
            ['Quelle expression encadre le sujet ?', ['C’est… qui', 'Il y a…', 'Ne… pas', 'Est-ce que…'], 0, 'On écrit « C’est… qui » autour du sujet.'],
            ['Dans « Elles chantent. », le sujet est…', ['un pronom', 'un nom propre', 'un verbe', 'un adjectif'], 0, '« Elles » remplace un groupe de filles : c’est un pronom.'],
            ['Dans « Inès et Sami jouent. », le sujet est « Inès et Sami ».', ['Vrai', 'Faux'], 0, 'Deux noms reliés par « et » forment le sujet : C’est Inès et Sami qui jouent.'],
            ['___ mangent des pommes dans le verger.', ['Les écureuils', 'Manger', 'Rapidement', 'Dans le jardin'], 0, 'Seul un groupe nominal comme « Les écureuils » peut être sujet de « mangent ».', 'cm2-sujet-mangent-pommes'],
            ['Quel est le sujet de « Le chien de Malo dort sous la table. » ?', ['Le chien de Malo', 'Malo', 'dort', 'sous la table'], 0, 'C’est le chien de Malo qui dort : tout ce groupe est le sujet.'],
            ['Quel est le sujet dans « Dans la forêt vivent des loups. » ?', ['des loups', 'la forêt', 'Dans la forêt', 'vivent'], 0, 'Ce sont des loups qui vivent. Le sujet est après le verbe.'],
            ['Quel est le sujet dans « Le soir, mes cousins arrivent. » ?', ['mes cousins', 'Le soir', 'Le soir, mes cousins', 'arrivent'], 0, 'Ce sont mes cousins qui arrivent. « Le soir » dit quand.'],
            ['Quel pronom remplace le sujet « Noé et Adam » ?', ['Ils', 'Elles', 'Il', 'Elle'], 0, 'Deux garçons : on utilise « ils ».'],
            ['Le sujet se trouve toujours avant le verbe.', ['Vrai', 'Faux'], 1, 'Dans « Sur la table se trouve un gâteau », le sujet est après le verbe.'],
            ['Quel est le sujet dans « Qu’a dit Jade ? » ?', ['Jade', 'Qu’', 'dit', 'a dit'], 0, 'C’est Jade qui a dit quelque chose. « Qu’ » est le COD.'],
            ['Quelle phrase a un sujet placé après le verbe ?', ['Sur la table se trouve un gâteau.', 'Sur la table, Zoé pose un gâteau.', 'Le gâteau est sur la table.', 'Zoé a posé le gâteau.'], 0, 'Le sujet « un gâteau » est après le verbe « se trouve ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'COD et COI',
          axe: 'La phrase',
          fiche: {
            accroche: 'Deux compléments du verbe, deux façons de les trouver.',
            retenir: [
              'Le COD suit le verbe directement : « Awa mange une pomme ».',
              'Le COI est introduit par « à » ou « de » : « Awa parle à Tom ».',
              'Pronoms : le, la, les pour le COD ; lui, leur pour le COI.',
            ],
            image: 'a wooden spoon and a small gift box tied with a ribbon side by side',
          },
          lecon: {
            titre: 'Les compléments du verbe',
            cours: `Awa mange une pomme. Puis elle parle à Tom. Deux verbes, mais deux façons différentes de compléter le verbe.

## Le COD
Le **COD** (complément d’objet direct) suit le verbe **sans mot de liaison**. Pour le trouver, pose « verbe + quoi ? » ou « verbe + qui ? ».

Awa mange quoi ? Une pomme.

## Le COI
Le **COI** (complément d’objet indirect) est introduit par une **préposition**, le plus souvent « à » ou « de ».

Awa parle à qui ? À Tom.

% phrase [Awa|sujet] [donne|verbe] [un livre|COD] [à Tom|COI].

## Les pronoms qui les remplacent
| Complément | Pronoms |
| COD | le, la, l’, les |
| COI | lui, leur |

= Awa mange une pomme → Awa la mange.
= Awa parle à Tom → Awa lui parle.

!> Un COD ne se déplace pas dans la phrase. Ne le confonds pas avec un complément circonstanciel, qu’on peut mettre au début.

> Le COD suit directement le verbe. Le COI est introduit par « à » ou « de ».`,
          },
          questions: [
            ['Dans « Zoé mange une orange. », quel est le COD ?', ['une orange', 'Zoé', 'mange', 'Zoé mange'], 0, 'Zoé mange quoi ? Une orange : c’est le COD.'],
            ['Dans « Sami téléphone à son oncle. », quel groupe est le COI ?', ['à son oncle', 'Sami', 'téléphone', 'oncle'], 0, 'Sami téléphone à qui ? À son oncle : c’est le COI.'],
            ['Par quel mot le COI est-il introduit ?', ['Une préposition (à, de)', 'Aucun mot', 'Un pronom sujet', 'Une conjonction (et, mais)'], 0, 'Le COI est relié au verbe par « à » ou « de ».'],
            ['Dans « Lou aime les chats. », « les chats » est le COD.', ['Vrai', 'Faux'], 0, 'Lou aime quoi ? Les chats. Il n’y a pas de mot de liaison.'],
            ['Yanis ressemble ___ son père.', ['à', 'de', 'pour', 'avec'], 0, 'On dit « ressembler à quelqu’un » : « son père » est un COI.', 'cm2-coi-ressemble-pere'],
            ['Quelle question permet de trouver le COD de « Inès lit un roman. » ?', ['Inès lit quoi ?', 'Inès lit où ?', 'Inès lit quand ?', 'Qui lit ?'], 0, 'On pose « quoi ? » après le verbe : Inès lit quoi ? Un roman.'],
            ['Dans « Tom offre un livre à Lina. », quel groupe est le COI ?', ['à Lina', 'un livre', 'Tom', 'offre'], 0, 'Tom offre à qui ? À Lina : c’est le COI. « Un livre » est le COD.'],
            ['Par quel pronom remplace-t-on « les pommes » dans « Malo lave les pommes. » ?', ['les', 'leur', 'lui', 'ils'], 0, 'Un COD pluriel se remplace par « les » : Malo les lave.'],
            ['Quelle phrase contient un COI ?', ['Jade se souvient de son voyage.', 'Jade prépare son voyage.', 'Jade range sa valise.', 'Jade ferme son sac.'], 0, 'On se souvient « de » quelque chose : « de son voyage » est un COI.'],
            ['Dans « Awa téléphone à Tom. », « à Tom » est un COD.', ['Vrai', 'Faux'], 1, '« À Tom » est introduit par « à » : c’est un COI.'],
            ['Par quel pronom remplace-t-on « à Zoé » dans « Sami écrit à Zoé. » ?', ['lui', 'la', 'le', 'les'], 0, 'Un COI singulier se remplace par « lui » : Sami lui écrit.'],
            ['Dans « Lina offre des fleurs à sa mère. », combien y a-t-il de compléments d’objet ?', ['2', '1', '3', '0'], 0, '« Des fleurs » est le COD et « à sa mère » le COI : 2.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les compléments circonstanciels',
          axe: 'La phrase',
          fiche: {
            accroche: 'Où ? Quand ? Pourquoi ? Les compléments répondent.',
            retenir: [
              'Un complément circonstanciel se déplace et se supprime.',
              'Il peut dire le lieu, le temps ou la cause.',
              'Je le trouve avec « où ? », « quand ? », « pourquoi ? ».',
            ],
            image: 'a small compass resting on a folded paper map with a tiny clock beside it',
          },
          lecon: {
            titre: 'Où ? Quand ? Pourquoi ?',
            cours: `Hier, à la piscine, Lina a plongé parce qu’elle n’avait pas peur. Cette phrase raconte un moment, un endroit et une raison.

## Le complément circonstanciel
Le **complément circonstanciel** (CC) donne des précisions sur l’action. On peut le **déplacer** ou le **supprimer** : la phrase reste correcte.

= Lina a plongé. → À la piscine, Lina a plongé.

## Trois sortes de CC
| Il dit… | Question | Exemple |
| le lieu | Où ? | dans la cour |
| le temps | Quand ? | hier soir |
| la cause | Pourquoi ? | à cause de la pluie |

% phrase [Hier|temps], [Lina|sujet] [a plongé|verbe] [à la piscine|lieu] [parce qu’elle n’avait pas peur|cause].

## Les reconnaître
1. Je cherche le verbe et son sujet.
2. J’essaie de **supprimer** un groupe.
3. J’essaie de le **déplacer** en début de phrase.

!> Un COD ne se déplace pas. « Tom attrape le ballon » : on ne dit pas « Le ballon, Tom attrape ».

> Un complément circonstanciel peut se supprimer et se déplacer. Il répond à « où ? », « quand ? » ou « pourquoi ? ».`,
          },
          questions: [
            ['Dans « Demain, nous partons en Bretagne. », « Demain » indique…', ['le temps', 'le lieu', 'la cause', 'le sujet'], 0, '« Demain » répond à « quand ? » : c’est un complément de temps.'],
            ['Dans « Tom lit sous la couverture. », « sous la couverture » indique…', ['le lieu', 'le temps', 'la cause', 'le sujet'], 0, 'Il répond à « où ? » : c’est un complément de lieu.'],
            ['Quelle question permet de trouver un complément de lieu ?', ['Où ?', 'Quand ?', 'Pourquoi ?', 'Qui ?'], 0, '« Où ? » mène au lieu, « quand ? » au temps, « pourquoi ? » à la cause.'],
            ['Un complément circonstanciel peut être supprimé sans rendre la phrase incorrecte.', ['Vrai', 'Faux'], 0, 'C’est son test : on peut l’effacer ou le déplacer.'],
            ['Dans « Lina rit dans la cour depuis ce matin à cause d’une blague. », quel groupe donne la cause ?', ['à cause d’une blague', 'dans la cour', 'depuis ce matin', 'Lina rit'], 0, 'Lina rit pourquoi ? À cause d’une blague : c’est la cause.'],
            ['Quel groupe peut-on supprimer dans « Zoé attrape le ballon dans la cour. » ?', ['dans la cour', 'le ballon', 'Zoé', 'attrape'], 0, '« Dans la cour » est un complément circonstanciel : on peut l’effacer.'],
            ['Dans « Hier, à la piscine, Malo a nagé. », combien y a-t-il de compléments circonstanciels ?', ['2', '1', '3', '0'], 0, '« Hier » (temps) et « à la piscine » (lieu) : 2.'],
            ['Quelle phrase contient un complément de cause ?', ['Zoé pleure parce qu’elle a perdu son chat.', 'Zoé pleure dans sa chambre.', 'Zoé pleure depuis hier.', 'Zoé pleure toute la journée.'], 0, '« Parce qu’elle a perdu son chat » répond à « pourquoi ? ».'],
            ['Dans « Inès téléphone à son amie le soir. », quel groupe est le complément de temps ?', ['le soir', 'à son amie', 'Inès', 'téléphone'], 0, 'Inès téléphone quand ? Le soir : c’est le complément de temps.'],
            ['Dans « Tom attrape une balle. », « une balle » est un complément circonstanciel.', ['Vrai', 'Faux'], 1, 'Tom attrape quoi ? Une balle : c’est un COD.'],
            ['Pourquoi « Le matin » est-il un complément circonstanciel dans « Le matin, Awa court. » ?', ['On peut le déplacer ou le supprimer', 'Il répond à « quoi ? »', 'Il est toujours en début de phrase', 'Il contient un verbe'], 0, 'Il se déplace (« Awa court le matin ») et se supprime.'],
            ['Dans « Pendant la récré, Lina a perdu sa bille. », « Pendant la récré » indique…', ['le moment', 'le lieu', 'la cause', 'l’objet perdu'], 0, 'Il répond à « quand ? » : c’est un complément de temps.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'L’attribut du sujet',
          axe: 'La phrase',
          fiche: {
            accroche: 'Il ne fait rien : il dit comment est le sujet.',
            retenir: [
              'L’attribut dit comment est le sujet : « Lina est joyeuse ».',
              'Il suit un verbe d’état : être, sembler, paraître, devenir, rester.',
              'Il s’accorde avec le sujet.',
            ],
            image: 'a small paper label tag tied with string to a blue teapot',
          },
          lecon: {
            titre: 'Comment est le sujet ?',
            cours: `Inès est contente. Inès mange une pomme. Les deux phrases se ressemblent, mais « contente » ne joue pas le même rôle que « une pomme ».

## Le verbe d’état
Certains verbes ne décrivent pas une action. Ils relient le sujet à une qualité : on les appelle des **verbes d’état**.
- être : Inès est contente.
- sembler, paraître : Le gâteau semble délicieux.
- devenir, rester : Tom reste calme.
- avoir l’air : Malo a l’air content.

## L’attribut du sujet
Le mot ou le groupe qui suit un verbe d’état s’appelle l’**attribut du sujet**. Il dit **comment est** le sujet, ou **ce qu’il est**.

% phrase [Inès|sujet] [est|verbe d’état] [contente|attribut].

L’attribut s’accorde avec le sujet : Les nuages deviennent gris.

## Attribut ou COD ?
Remplace le verbe par « **est** ». Si la phrase garde du sens, c’est un attribut.

= Lou semble sage → Lou est sage. Attribut !
= Lou lit un livre → Lou est un livre ? Non : COD.

!> Un attribut parle de la même personne que le sujet : Lou = sage. Un COD désigne autre chose.

> L’attribut du sujet suit un verbe d’état et s’accorde avec le sujet.`,
          },
          questions: [
            ['Dans « Lina est joyeuse. », quel est l’attribut du sujet ?', ['joyeuse', 'Lina', 'est', 'Lina est'], 0, '« Joyeuse » dit comment est Lina : c’est l’attribut.'],
            ['Quel verbe peut introduire un attribut du sujet ?', ['sembler', 'manger', 'courir', 'dormir'], 0, '« Sembler » est un verbe d’état. Les autres décrivent une action.'],
            ['Dans « Tom devient grand. », « grand » dit…', ['comment est Tom', 'ce que Tom fait', 'où est Tom', 'quand Tom grandit'], 0, 'L’attribut dit comment est le sujet.'],
            ['Dans « Le gâteau semble délicieux. », « délicieux » est l’attribut du sujet.', ['Vrai', 'Faux'], 0, '« Sembler » est un verbe d’état : « délicieux » dit comment est le gâteau.'],
            ['Les nuages deviennent ___.', ['gris', 'grise', 'grises', 'grisent'], 0, 'L’attribut s’accorde avec « Les nuages » (masculin pluriel) : gris.', 'cm2-attribut-nuages-gris'],
            ['Dans « Noé reste calme. », quel mot est le verbe d’état ?', ['reste', 'Noé', 'calme', 'Noé reste'], 0, '« Rester » relie Noé à sa qualité : c’est un verbe d’état.'],
            ['Quelle phrase contient un attribut du sujet ?', ['Awa paraît fatiguée.', 'Awa porte un sac.', 'Awa chante à la chorale.', 'Awa mange à la cantine.'], 0, '« Paraître » est un verbe d’état : « fatiguée » est l’attribut.'],
            ['Mes sœurs sont ___.', ['fières', 'fier', 'fière', 'fiers'], 0, 'L’attribut s’accorde avec « Mes sœurs » : féminin pluriel, fières.', 'cm2-attribut-soeurs-fieres'],
            ['Dans « Lou range sa chambre. », « sa chambre » est…', ['un COD', 'un attribut du sujet', 'un COI', 'un sujet'], 0, '« Ranger » est un verbe d’action : « sa chambre » est le COD.'],
            ['Le verbe « manger » est un verbe d’état.', ['Vrai', 'Faux'], 1, '« Manger » décrit une action. Les verbes d’état sont être, sembler, paraître, devenir, rester.'],
            ['Dans « Malo a l’air content. », quel mot est l’attribut ?', ['content', 'l’air', 'Malo', 'a l’air'], 0, '« Avoir l’air » fonctionne comme un verbe d’état : « content » dit comment est Malo.'],
            ['Dans « Elles semblent surprises. », que dire de « surprises » ?', ['Il s’accorde avec « Elles »', 'Il reste invariable', 'Il s’accorde avec « semblent »', 'C’est un COD'], 0, 'L’attribut prend le genre et le nombre du sujet « Elles ».'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Phrase simple et phrase complexe',
          axe: 'La phrase',
          fiche: {
            accroche: 'Compte les verbes : tu sauras si la phrase est complexe.',
            retenir: [
              'Phrase simple : un seul verbe conjugué.',
              'Phrase complexe : plusieurs verbes conjugués, donc plusieurs propositions.',
              'On relie par une virgule, un mot comme « et » ou un mot comme « quand ».',
            ],
            image: 'one short wooden chain link next to a longer chain of three links',
          },
          lecon: {
            titre: 'Un verbe, deux verbes, trois verbes',
            cours: `Tom court. Tom court et Lina marche. Tom court parce que le bus arrive. Ces trois phrases n’ont pas la même longueur : elles n’ont pas le même nombre de verbes.

## La phrase simple
Une **phrase simple** contient **un seul verbe conjugué**. Elle peut être longue, mais elle n’a qu’une **proposition**.

Hier soir, Awa a lu un long roman dans sa chambre.

## La phrase complexe
Une **phrase complexe** contient **plusieurs verbes conjugués**, donc plusieurs propositions.

% phrase [Tom|sujet] [court|verbe 1], [Lina|sujet] [marche|verbe 2].

## Trois façons de relier les propositions
| Façon | Exemple |
| La juxtaposition (une virgule) | Il pleut, nous restons ici. |
| La coordination (mais, ou, et, donc, car) | Tom court et Lina marche. |
| La subordination (quand, parce que, que, si) | Tom court parce que le bus arrive. |

!> Une virgule ne rend pas une phrase complexe. Compte toujours les verbes conjugués.

> Un verbe conjugué, c’est une proposition. Une seule proposition : phrase simple. Plusieurs : phrase complexe.`,
          },
          questions: [
            ['Combien de verbes conjugués y a-t-il dans « Le chat dort sur le canapé. » ?', ['1', '2', '3', '0'], 0, 'Seul « dort » est conjugué : c’est une phrase simple.'],
            ['Quelle phrase est simple ?', ['Awa lit un roman.', 'Awa lit et Tom dessine.', 'Awa lit pendant que Tom dessine.', 'Awa lit, Tom dessine.'], 0, 'Elle n’a qu’un verbe conjugué : « lit ».'],
            ['Une phrase complexe contient…', ['plusieurs verbes conjugués', 'un seul verbe conjugué', 'aucun verbe', 'un point d’exclamation'], 0, 'Plusieurs verbes conjugués, donc plusieurs propositions.'],
            ['Dans « Lou chante et Sami danse. », il y a deux propositions.', ['Vrai', 'Faux'], 0, 'Deux verbes conjugués, « chante » et « danse » : deux propositions.'],
            ['Yanis a faim ___ il mange une pomme.', ['donc', 'mais', 'ou', 'ni'], 0, 'La faim est la raison : « donc » relie les deux propositions.', 'cm2-complexe-faim-donc'],
            ['Quel mot relie les deux propositions de « Tom joue mais Lina lit. » ?', ['mais', 'Tom', 'joue', 'lit'], 0, '« Mais » est une conjonction de coordination.'],
            ['Combien de propositions y a-t-il dans « Jade rit parce que Noé fait des grimaces. » ?', ['2', '1', '3', '4'], 0, 'Deux verbes conjugués : « rit » et « fait ».'],
            ['Quelle phrase est complexe par juxtaposition ?', ['Il pleut, nous restons à la maison.', 'Il pleut sur la ville.', 'Il pleut et nous restons à la maison.', 'Nous restons à la maison.'], 0, 'Deux propositions séparées par une virgule, sans mot de liaison.'],
            ['Quelle phrase est complexe par subordination ?', ['Malo sourit quand il gagne.', 'Malo sourit et il gagne.', 'Malo sourit, il gagne.', 'Malo sourit.'], 0, '« Quand » introduit une proposition qui dépend de l’autre.'],
            ['Une phrase qui contient une virgule est toujours complexe.', ['Vrai', 'Faux'], 1, 'Dans « Hier, Awa lit. », il n’y a qu’un seul verbe : c’est une phrase simple.'],
            ['Quelle phrase est simple malgré sa longueur ?', ['Hier soir, Awa a lu un long roman dans sa chambre.', 'Awa lit son roman et Tom écoute la radio.', 'Awa lit son roman quand il fait nuit noire.', 'Awa lit son roman, Tom dort dans sa chambre.'], 0, 'Un seul verbe conjugué : « a lu ». Les autres en ont deux.'],
            ['Combien de verbes conjugués y a-t-il dans « Inès pense que Lou viendra demain. » ?', ['2', '1', '3', '0'], 0, '« Pense » et « viendra » : 2 verbes conjugués.'],
          ],
        },
      ],
    },
  ],
}
