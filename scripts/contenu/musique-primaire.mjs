// Musique — primaire, 10 chapitres, du CP au CM2 (08/12/2026).
// Règles : docs/primaire-ecriture.md. Aucune parole de chanson ; seulement des faits sûrs.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/musique-primaire.mjs

export default {
  slug: 'musique',
  nom: 'Musique',

  titreMigration: 'MUSIQUE PRIMAIRE',

  motif: 'Le primaire, du CP au CM2 : écouter, jouer, instruments, rythme, chant, orchestre, notes, musiques du monde, compositeurs, jazz et rap.',

  blocs: [
    // ======================================================================
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Fort ou doux, vite ou lent',
          axe: 'Écouter',
          fiche: {
            accroche: 'La musique peut chuchoter ou crier !',
            retenir: ['Une musique peut être forte ou douce.', 'Elle peut aller vite ou lentement.', 'Fort et vite, ce n’est pas pareil.'],
            image: 'a small drum and a pair of drumsticks on a soft cushion',
          },
          lecon: {
            titre: 'Écouter comment ça sonne',
            cours: `Lou chante une berceuse à son petit frère. Elle chante tout **doux**. Au stade, tout le monde chante très **fort** !

## Fort ou doux
Une musique peut être forte ou douce.

% traits 2 ; 5 ; 9

Plus la bande est grande, plus c’est fort.

## Vite ou lent
La tortue marche **lentement**. Le lapin court **vite**. La musique aussi peut aller vite ou lentement.

% image tortue ; lapin

## À toi de jouer
Chante une chanson très fort, puis tout doux. Puis très vite, puis très lentement.

!> Fort ne veut pas dire vite. On peut chanter fort et lentement.

> Une musique est forte ou douce, vite ou lente.`,
          },
          questions: [
            ['Lou endort son frère. Elle chante…', ['tout doux', 'très fort', 'en criant', 'à tue-tête'], 0, 'Pour endormir, on chante tout doux.'],
            ['Au stade, tout le monde chante…', ['très fort', 'tout doux', 'en chuchotant', 'sans bruit'], 0, 'Au stade, on chante très fort.'],
            ['Quel animal va avec une musique lente ?\n% image tortue ; lapin ; chien ; poule', ['A', 'B', 'C', 'D'], 0, 'La tortue avance lentement : c’est le A.'],
            ['Un lapin court vite.', ['Vrai', 'Faux'], 0, 'Oui ! Le lapin court très vite.'],
            ['Une tortue avance très vite.', ['Vrai', 'Faux'], 1, 'Non ! La tortue avance lentement.'],
            ['Le contraire de fort, c’est…', ['doux', 'vite', 'lent', 'haut'], 0, 'Le contraire de fort, c’est doux.'],
            ['Pour une course de lapins, la musique va…', ['vite', 'lentement', 'doucement', 'sans bruit'], 0, 'Les lapins courent vite : la musique va vite.'],
            ['Le contraire de lent, c’est…', ['vite', 'fort', 'doux', 'grand'], 0, 'Le contraire de lent, c’est vite.'],
            ['Quelle bande montre la musique la plus forte ?\n% traits 3 ; 9 ; 5 ; 7', ['B', 'A', 'C', 'D'], 0, 'La bande B est la plus grande : c’est la plus forte.'],
            ['On peut chanter fort et lentement.', ['Vrai', 'Faux'], 0, 'Oui ! Fort et vite, ce n’est pas pareil.'],
            ['Pour réveiller tout le monde, Adam joue…', ['très fort', 'tout doux', 'tout bas', 'sans bruit'], 0, 'Pour réveiller, il joue très fort.'],
            ['Fort veut dire lent.', ['Vrai', 'Faux'], 1, 'Non ! Fort, c’est un son qui s’entend de loin.'],
          ],
        },

        {
          titre: 'Les instruments',
          axe: 'Jouer',
          fiche: {
            accroche: 'On souffle, on gratte, on frappe !',
            retenir: ['On souffle dans une flûte ou une trompette.', 'On gratte ou on frotte les cordes d’une guitare ou d’un violon.', 'On frappe un tambour.'],
            image: 'a small guitar and a small flute lying side by side',
          },
          lecon: {
            titre: 'Souffler, gratter, frapper',
            cours: `À la fête de la musique, Yanis écoute un groupe. Un garçon **souffle** dans une flûte. Une fille **gratte** les cordes d’une guitare. Un autre **frappe** sur un tambour.

## Souffler
La flûte et la trompette : on souffle dedans.

## Gratter ou frotter
La guitare et le violon ont des cordes. On gratte la guitare. On frotte le violon avec un archet.

## Frapper
Le tambour : on le frappe avec des baguettes.

% planche instruments

## À toi de jouer
Frappe sur une boîte avec deux crayons. Écoute le son.

!> Une guitare ne se souffle pas : on gratte ses cordes.

> Je souffle, je gratte ou je frappe pour faire de la musique.`,
          },
          questions: [
            ['Comment joue-t-on de la flûte ?', ['on souffle dedans', 'on la frappe', 'on la gratte', 'on la secoue'], 0, 'Dans une flûte, on souffle.'],
            ['Comment joue-t-on de la guitare ?', ['on gratte les cordes', 'on souffle dedans', 'on la frappe', 'on la secoue'], 0, 'On gratte les cordes de la guitare.'],
            ['Avec quoi frappe-t-on un tambour ?', ['avec des baguettes', 'avec un archet', 'avec le souffle', 'avec une clé'], 0, 'On frappe le tambour avec des baguettes.'],
            ['Un violon a des cordes.', ['Vrai', 'Faux'], 0, 'Oui ! On les frotte avec un archet.'],
            ['On souffle dans un tambour.', ['Vrai', 'Faux'], 1, 'Non ! On frappe un tambour.'],
            ['Quel instrument se joue en soufflant ?', ['la trompette', 'le tambour', 'la guitare', 'le violon'], 0, 'On souffle dans la trompette.'],
            ['Sami frappe avec des baguettes. Quel instrument joue-t-il ?', ['le tambour', 'la flûte', 'le violon', 'la trompette'], 0, 'On frappe le tambour avec des baguettes.'],
            ['Noé veut faire de la musique sans souffler ni frapper. Il prend…', ['une guitare', 'une flûte', 'un tambour', 'une trompette'], 0, 'Il gratte les cordes d’une guitare.'],
            ['Un piano a des touches.', ['Vrai', 'Faux'], 0, 'Oui ! On appuie sur les touches.'],
            ['Une flûte a des cordes.', ['Vrai', 'Faux'], 1, 'Non ! Une flûte est un tube où l’on souffle.'],
            ['Tom appuie sur des touches noires et blanches. Il joue…', ['du piano', 'de la flûte', 'du tambour', 'du violon'], 0, 'Les touches noires et blanches sont celles du piano.'],
            ['Yanis frotte un archet sur des cordes. Il joue…', ['du violon', 'de la flûte', 'du tambour', 'de la trompette'], 0, 'L’archet se frotte sur les cordes du violon.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Les familles d’instruments',
          axe: 'Écouter',
          fiche: {
            accroche: 'Cordes, vents, percussions : trois grandes familles.',
            retenir: ['Les cordes : violon, guitare, harpe.', 'Les vents : flûte, trompette, clarinette.', 'Les percussions : tambour, xylophone, triangle.'],
            image: 'a violin, a trumpet and a small drum standing together',
          },
          lecon: {
            titre: 'Qui joue comment ?',
            cours: `Au concert de l’école, Zoé regarde la scène. Elle voit des instruments très différents. Pour s’y retrouver, on les range en **familles**.

## Trois familles
| Famille | Comment on joue | Exemples |
| les cordes | on pince ou on frotte | violon, guitare, harpe |
| les vents | on souffle | flûte, trompette, clarinette |
| les percussions | on frappe ou on secoue | tambour, xylophone, triangle |

% planche instruments

## Un indice : la façon de jouer
Quand tu vois un musicien souffler, c’est un vent. S’il frappe, c’est une percussion.

## À essayer chez toi
Fais une percussion avec une boîte et des cuillères. Puis un vent avec une paille dans l’eau.

!> Une flûte est un vent, même si elle est en métal.

> Cordes, vents, percussions : on classe les instruments selon la façon de jouer.`,
          },
          questions: [
            ['À quelle famille appartient la flûte ?', ['les vents', 'les cordes', 'les percussions', 'les claviers'], 0, 'On souffle dans la flûte : c’est un vent.'],
            ['À quelle famille appartient le violon ?', ['les cordes', 'les vents', 'les percussions', 'les claviers'], 0, 'Le violon a des cordes.'],
            ['À quelle famille appartient le tambour ?', ['les percussions', 'les vents', 'les cordes', 'les claviers'], 0, 'On frappe le tambour : c’est une percussion.'],
            ['La trompette est un instrument à vent.', ['Vrai', 'Faux'], 0, 'Oui ! On souffle dedans.'],
            ['La harpe fait partie des percussions.', ['Vrai', 'Faux'], 1, 'Non ! La harpe a des cordes.'],
            ['Que fait-on pour jouer d’un instrument à vent ?', ['on souffle', 'on frappe', 'on pince des cordes', 'on tourne une clé'], 0, 'On souffle dans un instrument à vent.'],
            ['Quel instrument est une percussion ?', ['le xylophone', 'la harpe', 'la clarinette', 'le violon'], 0, 'On frappe les lames du xylophone.'],
            ['Sami frappe un xylophone. Lina souffle dans une clarinette. Ils jouent de…', ['deux familles différentes', 'la même famille', 'deux instruments à cordes', 'deux instruments à vent'], 0, 'Le xylophone est une percussion, la clarinette un vent.'],
            ['Une guitare se joue en grattant ou en pinçant les cordes.', ['Vrai', 'Faux'], 0, 'Oui ! C’est un instrument à cordes.'],
            ['Les instruments à vent se jouent avec des baguettes.', ['Vrai', 'Faux'], 1, 'Non ! Les vents se jouent en soufflant.'],
            ['Quel instrument ne fait PAS partie des cordes ?', ['la clarinette', 'la guitare', 'le violon', 'la harpe'], 0, 'La clarinette est un vent.'],
            ['Inès entend un archet frotter des cordes. Quel instrument est-ce ?', ['le violon', 'la trompette', 'le tambour', 'le xylophone'], 0, 'On frotte les cordes du violon avec un archet.'],
          ],
        },

        {
          titre: 'Le rythme',
          axe: 'Jouer',
          fiche: {
            accroche: 'Tape, tape, tape : le cœur de la musique !',
            retenir: ['La pulsation est un battement régulier.', 'Le rythme est une suite de sons longs et courts.', 'ta : un son. ti-ti : deux sons courts.'],
            image: 'a small wooden metronome standing on a table',
          },
          lecon: {
            titre: 'Marcher, taper, jouer',
            cours: `Lina marche vers l’école. Ses pas font toujours le même bruit : pam, pam, pam, pam. C’est la **pulsation** : un battement régulier, comme le cœur.

## La pulsation
La pulsation ne change pas. Elle est régulière comme une horloge.

% objets etoile 4

## Le rythme
Le **rythme**, c’est une suite de sons longs et courts. On le dit avec des syllabes.
- ta : un son sur un battement
- ti-ti : deux sons courts sur un battement

% syllabes ta ; ti-ti ; ta

## À essayer chez toi
Tape la pulsation avec ton pied. Avec tes mains, tape le rythme de ton prénom.

!> La pulsation et le rythme sont deux choses différentes.

> La pulsation bat régulièrement. Le rythme joue des sons longs et courts.`,
          },
          questions: [
            ['Comment s’appelle le battement régulier de la musique ?', ['la pulsation', 'le silence', 'la mélodie', 'le refrain'], 0, 'La pulsation est le battement régulier.'],
            ['La pulsation change tout le temps.', ['Vrai', 'Faux'], 1, 'Non ! La pulsation reste régulière.'],
            ['Le rythme est une suite de…', ['sons longs et courts', 'sons toujours égaux', 'silences seulement', 'couleurs vives'], 0, 'Le rythme mélange sons longs et courts.'],
            ['Combien de sons y a-t-il dans « ti-ti » ?', ['deux', 'un', 'trois', 'quatre'], 0, 'Ti-ti : deux sons courts.'],
            ['La pulsation ressemble aux battements du cœur.', ['Vrai', 'Faux'], 0, 'Oui ! Elle est régulière, comme le cœur.'],
            ['Quel mot dit un seul son sur un battement ?', ['ta', 'ti-ti', 'ti-ti-ti', 'tata-ti'], 0, 'Ta est un son sur un battement.'],
            ['Combien de sons dans le rythme « ta ti-ti ta » ?', ['quatre', 'trois', 'deux', 'cinq'], 0, 'ta (1) + ti-ti (2) + ta (1) = quatre sons.'],
            ['Combien de battements dans « ta ti-ti ta » ?', ['trois', 'quatre', 'deux', 'cinq'], 0, 'Ta, ti-ti, ta : trois groupes, donc trois battements.'],
            ['Sami tape un battement régulier sur la table. Il marque…', ['la pulsation', 'le rythme', 'la mélodie', 'le silence'], 0, 'Un battement régulier : c’est la pulsation.'],
            ['Dans « ti-ti », chaque son dure un battement entier.', ['Vrai', 'Faux'], 1, 'Non ! Les deux sons se partagent un seul battement.'],
            ['Quel rythme a six sons ?', ['ti-ti ti-ti ti-ti', 'ta ta ta ta', 'ti-ti ta ta', 'ta ti-ti ta'], 0, 'Trois fois deux sons font six sons.'],
            ['Pulsation et rythme ne sont pas la même chose.', ['Vrai', 'Faux'], 0, 'Oui ! La pulsation est régulière, le rythme change.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Chanter ensemble',
          axe: 'Jouer',
          fiche: {
            accroche: 'Une voix, c’est bien. Cent voix, c’est une chorale !',
            retenir: ['On respire, on articule, on écoute les autres.', 'À l’unisson, tout le monde chante la même chose.', 'Dans un canon, les voix entrent l’une après l’autre.'],
            image: 'five small music stands in a row with sheets of paper on them',
          },
          lecon: {
            titre: 'Chanter à plusieurs',
            cours: `Malo est dans la chorale de l’école. Au début, tout le monde chante trop fort et personne n’écoute. Le chef de chœur lui souffle : « Chanter ensemble, c’est d’abord écouter ! »

## Bien chanter
On se tient droit, on respire profondément, on **articule** les mots. Un son **aigu** est haut, un son **grave** est bas.

## À l’unisson
Quand tout le monde chante la même mélodie en même temps, on chante à l’**unisson**.

## Le canon
Dans un **canon**, tout le monde chante la même mélodie, mais chaque voix commence plus tard que la précédente. « Frère Jacques » se chante souvent ainsi.

% grille 8x3 : a3-f3 / c2-h2 / e1-h1

## À essayer chez toi
Avec un ami, chantez un canon : le deuxième commence quand le premier finit la première ligne.

!> Un canon n’est pas un désordre : chaque voix chante la même chose, un peu plus tard.

> Chanter ensemble, c’est respirer, articuler et écouter les autres.`,
          },
          questions: [
            ['Comment s’appelle un groupe de chanteurs ?', ['une chorale', 'une fanfare', 'un orchestre', 'une troupe'], 0, 'Un groupe de chanteurs est une chorale.'],
            ['Que fait-on avant de chanter ?', ['on respire profondément', 'on retient son souffle', 'on crie très fort', 'on ferme la bouche'], 0, 'On respire profondément, pour avoir du souffle.'],
            ['Tout le monde chante la même mélodie en même temps. C’est…', ['l’unisson', 'le canon', 'le silence', 'le solo'], 0, 'Chanter la même chose en même temps, c’est l’unisson.'],
            ['Chanter tout seul, c’est un…', ['solo', 'canon', 'unisson', 'chœur'], 0, 'Un chanteur seul chante en solo.'],
            ['Pour bien chanter, il faut articuler les mots.', ['Vrai', 'Faux'], 0, 'Oui ! Cela permet de comprendre les paroles.'],
            ['Dans un canon, tout le monde commence en même temps.', ['Vrai', 'Faux'], 1, 'Non ! Chaque voix entre l’une après l’autre.'],
            ['Dans un canon, les voix…', ['entrent l’une après l’autre', 'chantent des mots différents', 'chantent à l’envers', 'se taisent toutes'], 0, 'Chaque voix commence un peu plus tard.'],
            ['Lina chante seule, puis Tom commence quand elle finit la première ligne. Ils chantent…', ['un canon', 'un solo', 'à l’unisson', 'en silence'], 0, 'Les voix entrent l’une après l’autre : c’est un canon.'],
            ['Que veut dire « grave » pour un son ?', ['il est bas', 'il est haut', 'il est fort', 'il est court'], 0, 'Un son grave est un son bas.'],
            ['Dans une chorale, il n’y a que des voix aiguës.', ['Vrai', 'Faux'], 1, 'Non ! Il y a des voix aiguës et des voix graves.'],
            ['Malo chante plus vite que les autres. Que doit-il faire ?', ['écouter les autres', 'chanter plus fort', 'fermer les yeux', 'couvrir leurs voix'], 0, 'Pour chanter ensemble, il faut écouter les autres.'],
            ['Dans un canon, on doit bien écouter les autres voix.', ['Vrai', 'Faux'], 0, 'Oui ! Chacun doit garder sa place.'],
          ],
        },

        {
          titre: 'L’orchestre',
          axe: 'Écouter',
          fiche: {
            accroche: 'Quatre familles et un chef : un grand concert !',
            retenir: ['L’orchestre rassemble cordes, bois, cuivres et percussions.', 'Le chef d’orchestre guide les musiciens.', 'Chaque famille a son rôle.'],
            image: 'a conductor baton lying on a music stand with a sheet of music',
          },
          lecon: {
            titre: 'Quatre familles et un chef',
            cours: `Awa est au concert avec sa grand-mère. Sur la scène, plusieurs dizaines de musiciens attendent. Un homme entre avec une baguette. Tout le monde se tait. C’est le **chef d’orchestre** : il guide les musiciens.

## Les familles de l’orchestre
Un grand orchestre peut avoir plus de 80 musiciens, rangés en familles.

| Famille | Exemples |
| les cordes | violon, violoncelle, contrebasse |
| les bois | flûte, hautbois, clarinette |
| les cuivres | trompette, cor, trombone |
| les percussions | timbales, grosse caisse, triangle |

% planche orchestre

## Le rôle du chef
Avec sa baguette et ses mains, il donne le départ, le rythme et la force du son.

## À essayer chez toi
Mets une musique et dirige-la avec un crayon. Lent, la baguette bouge doucement ; fort, elle bouge grand.

!> La flûte est en métal, mais elle est dans la famille des bois.

> Un orchestre : des familles d’instruments et un chef.`,
          },
          questions: [
            ['Comment s’appelle la personne qui dirige l’orchestre ?', ['le chef d’orchestre', 'le directeur', 'le présentateur', 'le professeur'], 0, 'Le chef d’orchestre dirige les musiciens.'],
            ['Avec quoi le chef dirige-t-il souvent ?', ['une baguette', 'un archet', 'un micro', 'un tambour'], 0, 'Il utilise une baguette, et ses mains.'],
            ['Dans quelle famille range-t-on le violon ?', ['les cordes', 'les bois', 'les cuivres', 'les percussions'], 0, 'Le violon a des cordes.'],
            ['Dans quelle famille range-t-on la trompette ?', ['les cuivres', 'les bois', 'les cordes', 'les percussions'], 0, 'La trompette est un cuivre.'],
            ['Un orchestre rassemble beaucoup de musiciens.', ['Vrai', 'Faux'], 0, 'Oui ! Il peut y en avoir plus de quatre-vingts.'],
            ['Le chef d’orchestre joue de tous les instruments.', ['Vrai', 'Faux'], 1, 'Non ! Il guide les musiciens sans jouer.'],
            ['Dans quelle famille range-t-on la clarinette ?', ['les bois', 'les cuivres', 'les cordes', 'les percussions'], 0, 'La clarinette est un instrument de la famille des bois.'],
            ['Quelle famille contient les timbales et la grosse caisse ?', ['les percussions', 'les cordes', 'les bois', 'les cuivres'], 0, 'On frappe ces instruments : ce sont des percussions.'],
            ['Quel est le plus grand instrument de la famille des cordes ?', ['la contrebasse', 'le violon', 'l’alto', 'le violoncelle'], 0, 'La contrebasse est la plus grande, et la plus grave.'],
            ['Le hautbois est un instrument à vent de la famille des bois.', ['Vrai', 'Faux'], 0, 'Oui ! On souffle dedans, avec une anche.'],
            ['Que fait le chef d’orchestre pour les musiciens ?', ['il les guide', 'il tourne leurs pages', 'il joue tous les rôles', 'il vend les billets'], 0, 'Il donne le départ, le rythme et la force du son.'],
            ['Un orchestre symphonique ne contient que des instruments à cordes.', ['Vrai', 'Faux'], 1, 'Non ! Il a aussi des bois, des cuivres et des percussions.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Les notes et la portée',
          axe: 'Jouer',
          fiche: {
            accroche: 'Sept notes pour écrire toute la musique.',
            retenir: ['Sept notes : do, ré, mi, fa, sol, la, si.', 'On les écrit sur une portée de cinq lignes.', 'La ronde dure 4 temps, la blanche 2, la noire 1.'],
            image: 'a sheet of music paper with five lines and a few round notes',
          },
          lecon: {
            titre: 'Lire la musique sur le papier',
            cours: `Jade apprend la flûte à bec. Sa maîtresse lui tend une feuille couverte de petits ronds noirs sur des lignes : une **partition**. « Chaque rond est une note, explique-t-elle. Sa place te dit quelle note jouer. »

## Les sept notes
Il y a sept notes : do, ré, mi, fa, sol, la, si. Après si, on recommence à do, plus aigu.

% portee do ré mi fa sol la si do2

## La portée
Les notes s’écrivent sur la **portée** : cinq lignes et quatre interlignes. Plus une note est haute sur la portée, plus le son est **aigu**. Au début de la portée se trouve une **clé**, la clé de sol pour les sons plutôt aigus.

## Les durées
Chaque note a une durée, comptée en temps.

% traits 4 ; 2 ; 1

La **ronde** dure 4 temps (A). La **blanche** dure 2 temps (B). La **noire** dure 1 temps (C).

## À essayer chez toi
Frappe dans tes mains : une ronde en comptant 1-2-3-4, deux blanches, puis quatre noires.

!> Une note plus petite n’est pas plus aiguë : c’est sa place sur la portée qui compte.

> Une note se lit par sa place (hauteur) et sa forme (durée).`,
          },
          questions: [
            ['Que font ces notes ?\n% portee ? do mi sol', ['elles montent', 'elles descendent', 'elles restent au même endroit', 'elles montent, puis descendent'], 0, 'Chaque note est plus haute sur la portée : le son devient plus aigu.'],
            ['Quelle note vient juste après « mi » ?', ['fa', 'sol', 'ré', 'do'], 0, 'Do, ré, mi, fa : après mi, c’est fa.'],
            ['Comment s’appellent les cinq lignes sur lesquelles on écrit la musique ?', ['la portée', 'la partition', 'la gamme', 'la clé'], 0, 'La portée a cinq lignes ; la partition est la feuille entière.'],
            ['Quel signe, au début de la portée, indique des sons plutôt aigus ?', ['la clé de sol', 'la clé de fa', 'la clé de mi', 'la clé de si'], 0, 'La clé de sol est utilisée pour les sons plutôt aigus.'],
            ['Plus une note est haute sur la portée, plus le son est aigu.', ['Vrai', 'Faux'], 0, 'Oui ! Plus la note monte, plus le son est aigu.'],
            ['Une noire dure plus longtemps qu’une blanche.', ['Vrai', 'Faux'], 1, 'Non ! Une noire dure 1 temps, une blanche 2.'],
            ['Combien de blanches faut-il pour remplir une ronde ?', ['deux', 'quatre', 'trois', 'une'], 0, 'Une ronde dure 4 temps ; deux blanches durent 2 + 2.'],
            ['Une mesure dure 4 temps. Combien de noires la remplissent ?', ['quatre', 'deux', 'trois', 'huit'], 0, 'Chaque noire dure 1 temps : quatre noires font 4 temps.'],
            ['Une mesure de 4 temps contient une blanche et…', ['deux noires', 'une ronde', 'trois noires', 'une autre blanche et une noire'], 0, '2 temps (blanche) + 1 + 1 (deux noires) = 4 temps.'],
            ['Après la note si, la gamme recommence à do, plus aigu.', ['Vrai', 'Faux'], 0, 'Oui ! Do, ré, mi, fa, sol, la, si, puis do plus haut.'],
            ['La première note est un do. Quelle est la deuxième ?\n% portee ? do ré', ['ré', 'mi', 'si', 'fa'], 0, 'Elle est juste un cran plus haut que do : c’est ré.'],
            ['Les notes s’écrivent seulement sur les lignes, jamais entre elles.', ['Vrai', 'Faux'], 1, 'Non ! On peut aussi les écrire dans les interlignes.'],
          ],
        },

        {
          titre: 'Musiques du monde',
          axe: 'Écouter',
          fiche: {
            accroche: 'Un tour du monde sans bouger de son fauteuil.',
            retenir: ['Chaque région a ses instruments : djembé, sitar, didgeridoo…', 'La samba vient du Brésil, le flamenco d’Espagne.', 'Les musiques du monde se mélangent et voyagent.'],
            image: 'a small wooden hand drum and a string instrument on a rug',
          },
          lecon: {
            titre: 'Des sons venus de partout',
            cours: `À la médiathèque, Sami met un casque et écoute un morceau qui lui est inconnu. Un tambour joue sous les doigts, une voix chante dans une langue qu’il ne comprend pas. Il découvre que la musique change selon les pays !

% carte monde

## Des instruments venus d’ailleurs
| Instrument | D’où vient-il ? |
| le djembé, un tambour | Afrique de l’Ouest |
| la kora, une harpe-luth | Afrique de l’Ouest |
| le sitar, un instrument à cordes | Inde |
| le didgeridoo, un long tube de bois | Australie |
| la cornemuse | Écosse, Bretagne |

## Des styles et des danses
Le **flamenco** est né dans le sud de l’Espagne : chant, guitare et danse. La **samba** vient du Brésil et rythme le carnaval de Rio. Le **gamelan** est un orchestre de gongs, d’Indonésie.

## À essayer chez toi
Écoute trois musiques de pays différents. Pour chacune, note les instruments que tu entends.

!> Ne confonds pas un style et un instrument : le flamenco est un style, la guitare un instrument.

> La musique voyage : chaque pays a ses instruments et ses styles.`,
          },
          questions: [
            ['D’où vient le djembé ?', ['d’Afrique de l’Ouest', 'd’Asie du Sud', 'd’Océanie', 'd’Amérique du Sud'], 0, 'Le djembé est un tambour d’Afrique de l’Ouest.'],
            ['D’où vient le sitar ?', ['d’Inde', 'd’Afrique de l’Ouest', 'd’Australie', 'd’Espagne'], 0, 'Le sitar est un instrument indien.'],
            ['D’où vient le didgeridoo ?', ['d’Australie', 'd’Inde', 'du Japon', 'd’Écosse'], 0, 'Le didgeridoo vient des peuples aborigènes d’Australie.'],
            ['Quel instrument est une harpe-luth d’Afrique de l’Ouest ?', ['la kora', 'le sitar', 'le gamelan', 'la cornemuse'], 0, 'La kora est une harpe-luth, jouée en Afrique de l’Ouest.'],
            ['Le djembé est un tambour.', ['Vrai', 'Faux'], 0, 'Oui ! On le frappe avec les mains.'],
            ['Le sitar est un instrument à vent.', ['Vrai', 'Faux'], 1, 'Non ! Le sitar est un instrument à cordes.'],
            ['Dans quel pays est né le flamenco, avec chant, guitare et danse ?', ['en Espagne', 'en Italie', 'au Portugal', 'au Mexique'], 0, 'Le flamenco est né en Andalousie, dans le sud de l’Espagne.'],
            ['Le gamelan est un orchestre de gongs de quel pays ?', ['l’Indonésie', 'la Chine', 'le Japon', 'l’Inde'], 0, 'Le gamelan vient d’Indonésie, de Java et de Bali.'],
            ['Quel instrument à sac d’air est associé à l’Écosse ?', ['la cornemuse', 'le sitar', 'le djembé', 'le didgeridoo'], 0, 'La cornemuse se joue en Écosse et en Bretagne.'],
            ['Le didgeridoo est joué par les peuples aborigènes d’Australie.', ['Vrai', 'Faux'], 0, 'Oui ! C’est un long tube de bois.'],
            ['Sami écoute de la musique de carnaval, jouée dans les rues de Rio. C’est…', ['de la samba', 'du flamenco', 'du gamelan', 'du sitar'], 0, 'La samba rythme le carnaval de Rio, au Brésil.'],
            ['Toutes les musiques du monde se jouent avec les mêmes instruments.', ['Vrai', 'Faux'], 1, 'Non ! Chaque région a ses propres instruments.'],
          ],
        },
      ],
    },

    // ======================================================================
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        {
          titre: 'Les grands compositeurs',
          axe: 'Écouter',
          fiche: {
            accroche: 'Des génies qui ont inventé la musique qu’on joue encore.',
            retenir: ['Bach, Mozart et Beethoven ont vécu au XVIIIe et au début du XIXe siècle.', 'Beethoven a continué à composer en devenant sourd.', 'Debussy et Ravel sont des compositeurs français.'],
            image: 'an old grand piano with an open lid and a sheet of music',
          },
          lecon: {
            titre: 'Cinq noms à retenir',
            cours: `Lou entend une mélodie au piano dans la salle d’attente. « C’est de Debussy ! » dit sa tante. Un **compositeur** est une personne qui invente de la musique et l’écrit. Ses morceaux se jouent encore, des siècles après.

% frise 1685 = Naissance de Bach ; 1756 = Naissance de Mozart ; 1770 = Naissance de Beethoven ; 1862 = Naissance de Debussy

## Cinq compositeurs
| Compositeur | Pays | On le connaît pour |
| Jean-Sébastien Bach | Allemagne | les Concertos brandebourgeois |
| Wolfgang Amadeus Mozart | Autriche | Une petite musique de nuit |
| Ludwig van Beethoven | Allemagne | la 9e symphonie |
| Claude Debussy | France | Clair de lune |
| Maurice Ravel | France | le Boléro, en 1928 |

## Des destins
Mozart, né à Salzbourg, compose dès l’enfance. Beethoven devient sourd, mais il écrit des chefs-d’œuvre. Le final de sa 9e symphonie est devenu un hymne européen.

## À essayer chez toi
Écoute un morceau de chaque compositeur. Note celui que tu préfères, et pourquoi.

!> Ne confonds pas le compositeur (celui qui écrit) et l’interprète (celui qui joue).

> Les grands compositeurs ont écrit des œuvres qui traversent les siècles.`,
          },
          questions: [
            ['Qu’est-ce qu’un compositeur ?', ['une personne qui invente de la musique', 'une personne qui chante un opéra', 'une personne qui dirige un orchestre', 'une personne qui joue du piano'], 0, 'Un compositeur invente et écrit la musique.'],
            ['Quel compositeur est né à Salzbourg, en 1756 ?', ['Mozart', 'Beethoven', 'Bach', 'Debussy'], 0, 'Mozart est né en 1756 à Salzbourg, en Autriche.'],
            ['Quel compositeur est devenu sourd tout en composant ?', ['Beethoven', 'Mozart', 'Debussy', 'Ravel'], 0, 'Beethoven a perdu l’ouïe mais a continué à composer.'],
            ['Quel compositeur français a écrit « Clair de lune » ?', ['Claude Debussy', 'Jean-Sébastien Bach', 'Mozart', 'Beethoven'], 0, 'Clair de lune est un célèbre morceau de piano de Debussy.'],
            ['Mozart a composé de la musique dès son enfance.', ['Vrai', 'Faux'], 0, 'Oui ! C’était un enfant très doué.'],
            ['Claude Debussy était un compositeur autrichien.', ['Vrai', 'Faux'], 1, 'Non ! Debussy était français.'],
            ['Quel compositeur français a écrit le Boléro, en 1928 ?', ['Maurice Ravel', 'Claude Debussy', 'Bach', 'Mozart'], 0, 'Le Boléro est une œuvre de Maurice Ravel.'],
            ['Quel compositeur allemand a écrit les Concertos brandebourgeois ?', ['Jean-Sébastien Bach', 'Wolfgang Mozart', 'Claude Debussy', 'Maurice Ravel'], 0, 'Bach a écrit ces six concertos, au XVIIIe siècle.'],
            ['Quelle symphonie sert de base à l’hymne européen ?', ['la 9e de Beethoven', 'la 5e de Mozart', 'la 1re de Bach', 'la 3e de Debussy'], 0, 'Le thème final de la 9e symphonie est l’hymne européen.'],
            ['Mozart et Beethoven sont nés au XVIIIe siècle.', ['Vrai', 'Faux'], 0, 'Oui ! Mozart en 1756, Beethoven en 1770.'],
            ['Quel compositeur est né le plus tard ?\n% frise 1685 = Naissance de Bach ; 1756 = Naissance de Mozart ; 1770 = Naissance de Beethoven ; 1862 = Naissance de Debussy', ['Debussy', 'Beethoven', 'Mozart', 'Bach'], 0, 'Debussy est né en 1862, après les trois autres.'],
            ['Mozart est né après Beethoven.', ['Vrai', 'Faux'], 1, 'Non ! Mozart est né en 1756, Beethoven en 1770.'],
          ],
        },

        {
          titre: 'Du jazz au rap',
          axe: 'Écouter',
          fiche: {
            accroche: 'Un siècle de musiques qui ont changé le monde.',
            retenir: ['Le jazz naît vers 1900 à La Nouvelle-Orléans.', 'Le rock’n’roll explose dans les années 1950.', 'Le rap naît dans le Bronx, à New York, dans les années 1970.'],
            image: 'a shiny trumpet leaning on a vinyl record',
          },
          lecon: {
            titre: 'Du saxophone aux platines',
            cours: `Dans la voiture, Tom lance une liste de lecture. Une trompette chaude se mêle à un rythme, puis arrive un rap. En un seul trajet, il traverse cent ans de musique !

% frise Vers 1900 = Le jazz naît à La Nouvelle-Orléans ; Années 1950 = Le rock’n’roll ; Années 1970 = Le rap naît dans le Bronx

## Le jazz
Le jazz naît vers 1900 à La Nouvelle-Orléans, aux États-Unis, chez des musiciens noirs américains, avec le blues. Sa marque : l’**improvisation**, c’est-à-dire inventer en jouant. Louis Armstrong, trompettiste et chanteur, en est une grande figure.

## Le rock’n’roll
Dans les années 1950, des jeunes musiciens comme Chuck Berry ou Elvis Presley jouent de la guitare électrique. Le rock’n’roll fait danser toute une génération.

## Le rap
Dans les années 1970, dans le quartier du Bronx, à New York, des **DJ** passent des disques sur des platines. Les **MC** disent des textes rimés par-dessus. En France, le rap s’est développé dans les années 1980 et 1990.

## À essayer chez toi
Choisis un mot, trouve trois rimes et dis-les sur un rythme que tu tapes.

!> Le DJ fait tourner les disques, le MC dit les textes : ce ne sont pas les mêmes rôles.

> Jazz, rock’n’roll, rap : chaque musique naît d’un lieu et d’une époque.`,
          },
          questions: [
            ['Où est né le jazz ?', ['à La Nouvelle-Orléans', 'à Los Angeles', 'à Philadelphie', 'à Washington'], 0, 'Le jazz naît à La Nouvelle-Orléans, vers 1900.'],
            ['Que veut dire « improviser », en jazz ?', ['inventer en jouant', 'lire une partition', 'rejouer l’air de la veille', 'chanter sans musique'], 0, 'Improviser, c’est inventer la musique pendant qu’on la joue.'],
            ['De quel instrument jouait Louis Armstrong ?', ['de la trompette', 'du piano', 'de la guitare', 'du violon'], 0, 'Louis Armstrong était trompettiste et chanteur.'],
            ['Dans quel quartier de New York est né le rap ?', ['le Bronx', 'Wall Street', 'Broadway', 'Times Square'], 0, 'Le rap est né dans le Bronx, dans les années 1970.'],
            ['Le rap mêle des textes rimés et un rythme.', ['Vrai', 'Faux'], 0, 'Oui ! Le MC dit ses textes sur le rythme d’un DJ.'],
            ['Le jazz est né dans les années 1970.', ['Vrai', 'Faux'], 1, 'Non ! Il est né vers 1900.'],
            ['Quelle musique des années 1950 utilise la guitare électrique ?', ['le rock’n’roll', 'le jazz classique', 'le rap français', 'le blues ancien'], 0, 'Chuck Berry et Elvis Presley ont popularisé le rock’n’roll.'],
            ['Qui passe des disques sur des platines pendant une fête ?', ['le DJ', 'le MC', 'le chef', 'le soliste'], 0, 'Le DJ fait tourner les disques ; le MC rime sur la musique.'],
            ['Quelle musique est apparue en dernier ?\n% frise Vers 1900 = Le jazz naît à La Nouvelle-Orléans ; Années 1950 = Le rock’n’roll ; Années 1970 = Le rap naît dans le Bronx', ['le rap', 'le jazz', 'le rock’n’roll', 'le blues'], 0, 'Le rap naît dans les années 1970, après les deux autres.'],
            ['Le jazz laisse beaucoup de place à l’improvisation.', ['Vrai', 'Faux'], 0, 'Oui ! Les musiciens inventent en jouant.'],
            ['Tom entend des textes rimés dits sur un rythme de platines. C’est…', ['du rap', 'du jazz', 'de la samba', 'du flamenco'], 0, 'Textes rimés et platines : c’est du rap.'],
            ['Le rap est apparu avant le jazz.', ['Vrai', 'Faux'], 1, 'Non ! Le jazz date de 1900, le rap des années 1970.'],
          ],
        },
      ],
    },
  ],
}
