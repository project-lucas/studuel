// Anglais — CM2, les 6 chapitres (08/12/2026).
// Programme : langues vivantes, BO n° 12 du 19/03/2026, CM2 (niveau A1).
// Une voix anglaise lit ce qui est entre “ ” (docs/primaire-ecriture.md, 5 bis).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/anglais-cm2.mjs

export default {
  slug: 'anglais',
  nom: 'Anglais',

  titreMigration: 'ANGLAIS CM2',

  motif: 'Le primaire, CM2 : décrire, questionner, be + ing, les prix, le quartier, les fêtes.',

  blocs: [
    {
      niveaux: ['CM2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Décrire quelqu’un',
          axe: 'Parler des autres',
          fiche: {
            accroche: 'Tall, short, funny : qui est-ce ?',
            retenir: [
              '“He is tall.” : avec “be”, la taille et le caractère.',
              '“She has got long hair.” : avec “have got”, les cheveux et les yeux.',
              'L’adjectif se place avant le nom et ne prend jamais de “s”.',
            ],
            image: 'a detective magnifying glass over a hat, glasses and a moustache',
          },
          lecon: {
            titre: 'Guess who!',
            cours: `Soirée jeux chez Emma. On joue à “Guess who!”, le jeu du portrait. “Is it a girl? Has she got blue eyes? Is she tall?” À toi de deviner !

## Avec “be” : comment il est
| En anglais | En français |
| “He is tall.” | Il est grand. |
| “She is short.” | Elle est petite. |
| “They are funny.” | Ils sont drôles. |
| “You are kind.” | Tu es gentil. |

## Avec “have got” : ce qu’il a
| En anglais | En français |
| “She has got long hair.” | Elle a les cheveux longs. |
| “He has got green eyes.” | Il a les yeux verts. |
| “I have got glasses.” | J’ai des lunettes. |

% image oeil ; chapeau

## La règle de l’adjectif
L’adjectif se met **avant** le nom et ne change **jamais** : “a blue eye”, “two blue eyes”.

!> On ne dit pas “blues eyes”. C’est le nom qui prend le “s”, pas l’adjectif.

> “Be” pour dire comment on est, “have got” pour dire ce qu’on a.`,
          },
          questions: [
            ['Que veut dire “He is tall” ?', ['Il est grand', 'Il est petit', 'Il est drôle', 'Il est gentil'], 0, '“Tall” veut dire grand. Le contraire est “short”.'],
            ['Comment dit-on « drôle » en anglais ?', ['funny', 'kind', 'short', 'tall'], 0, '“Funny” veut dire drôle.'],
            ['“Hair” veut dire « cheveux ».', ['Vrai', 'Faux'], 0, '“Long hair” : les cheveux longs.'],
            ['Complète “She has ___ blue eyes.”', ['got', 'is', 'are', 'can'], 0, 'Elle a : “She has got”.', 'cm2-anglais-has-got-eyes'],
            ['“Glasses” veut dire « moustache ».', ['Vrai', 'Faux'], 1, '“Glasses” veut dire lunettes.'],
            ['Complète “They ___ kind.”', ['are', 'is', 'am', 'has'], 0, 'Avec “they”, le verbe “be” devient “are”.', 'cm2-anglais-they-are-kind'],
            ['Quelle phrase anglaise est correcte ?', ['She has got long hair.', 'She has got hair long.', 'She is got long hair.', 'She have got long hair.'], 0, 'L’adjectif se met avant le nom, et avec “she” on dit “has got”.'],
            ['Comment dit-on « deux yeux verts » en anglais ?', ['two green eyes', 'two greens eyes', 'two eyes green', 'two green eye'], 0, 'Le nom prend le “s”, jamais l’adjectif.'],
            ['“He is short and he has got glasses.” Qui est-ce ?', ['un petit à lunettes', 'un grand à lunettes', 'un petit sans lunettes', 'un grand sans lunettes'], 0, '“Short” : petit. “Glasses” : lunettes.'],
            ['Pour parler de la couleur des yeux, on utilise “have got”.', ['Vrai', 'Faux'], 0, '“I have got brown eyes.”'],
            ['“Has she got long hair?” Oui. Que réponds-tu ?', ['Yes, she has.', 'Yes, she is.', 'Yes, I have.', 'Yes, she can.'], 0, 'La question commence par “has” : on répond avec “has”.'],
            ['En anglais, l’adjectif se place après le nom.', ['Vrai', 'Faux'], 1, 'Il se place avant : “a tall boy”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Poser des questions',
          axe: 'Parler des autres',
          fiche: {
            accroche: 'Who? What? Where? When? Why? How?',
            retenir: [
              '“Who” qui, “what” quoi, “where” où, “when” quand, “why” pourquoi.',
              '“Do you like…?” : on ajoute “do” pour questionner.',
              '“Does he like…?” : avec “he” et “she”, c’est “does”.',
            ],
            image: 'a big question mark with a microphone',
          },
          lecon: {
            titre: 'The interview',
            cours: `Yanis est reporter pour le journal de l’école. Aujourd’hui, il interviewe Emma, la correspondante anglaise. Il lui faut de bonnes questions !

## Les mots de question
| En anglais | En français | Exemple |
| “who” | qui | “Who is it?” |
| “what” | quoi, quel | “What is this?” |
| “where” | où | “Where do you live?” |
| “when” | quand | “When is your birthday?” |
| “why” | pourquoi | “Why are you happy?” |
| “how” | comment | “How are you?” |

## Le petit mot “do”
Pour poser une question, on ajoute **“do”** au début.
“You like football.” devient “**Do** you like football?”
Avec “he” et “she”, c’est **“does”** : “**Does** he like football?”

## Répondre
“Do you like tea?” “Yes, I do.” ou “No, I don’t.”
“Why?” appelle “because” : “Because it’s good!”

!> Après “does”, le verbe perd son “s” : “Does she like…?”, jamais “Does she likes…?”

> Mot de question + “do” ou “does” + la personne + le verbe.`,
          },
          questions: [
            ['Que veut dire “where” ?', ['où', 'qui', 'quand', 'pourquoi'], 0, '“Where do you live?” : où habites-tu ?'],
            ['Que veut dire “who” ?', ['qui', 'quoi', 'où', 'comment'], 0, '“Who is it?” : qui est-ce ?'],
            ['“When” veut dire « quand ».', ['Vrai', 'Faux'], 0, '“When is your birthday?” : quand est ton anniversaire ?'],
            ['Complète “___ you like tea?”', ['Do', 'Does', 'Are', 'Is'], 0, 'Avec “you”, la question commence par “do”.', 'cm2-anglais-do-you-like'],
            ['“Why” sert à demander l’heure.', ['Vrai', 'Faux'], 1, '“Why” veut dire pourquoi.'],
            ['Que demande “How old are you?” ?', ['ton âge', 'ton prénom', 'ton adresse', 'ta taille'], 0, 'On répond : “I am ten.”'],
            ['“Why are you happy?” Que réponds-tu ?', ['Because it’s my birthday.', 'At half past three.', 'In London.', 'My friend Tom.'], 0, 'À “why”, on répond avec “because”.'],
            ['“Where do you live?” Que réponds-tu ?', ['In Paris.', 'At seven o’clock.', 'On Monday.', 'Yes, I do.'], 0, '“Where” demande un lieu.'],
            ['Complète “___ she like dogs?”', ['Does', 'Do', 'Is', 'Are'], 0, 'Avec “she”, la question commence par “does”.', 'cm2-anglais-does-she-like'],
            ['Quelle phrase anglaise est correcte ?', ['Does he play football?', 'Does he plays football?', 'Do he play football?', 'Is he play football?'], 0, '“Does”, puis le verbe sans “s”.'],
            ['“Do you like fish?” Non. Que réponds-tu ?', ['No, I don’t.', 'No, I’m not.', 'No, I can’t.', 'No, I haven’t.'], 0, 'La question commence par “do” : on répond avec “don’t”.'],
            ['On répond « lundi » à la question “When is the match?”.', ['Vrai', 'Faux'], 0, '“When” demande un moment : “On Monday.”'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dire ce qu’on est en train de faire',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'I’m reading. You’re learning. It’s working!',
            retenir: [
              '“be” + verbe + “ing” : l’action se passe maintenant.',
              '“I’m eating.” : Je suis en train de manger.',
              '“Now” : maintenant.',
            ],
            image: 'a video camera with a red recording dot',
          },
          lecon: {
            titre: 'What are you doing?',
            cours: `Emma appelle Jade en vidéo. “Hi! What are you doing?” “I’m eating a pancake. My brother is playing. And the cat is… sleeping on my homework!”

## Maintenant, en ce moment
Pour une action **en train de se passer**, on prend “be” et on ajoute **“ing”** au verbe.
= be + verbe + ing

| En anglais | En français |
| “I am eating.” | Je suis en train de manger. |
| “You are reading.” | Tu es en train de lire. |
| “He is playing.” | Il est en train de jouer. |
| “They are running.” | Ils sont en train de courir. |

## La question et le non
“What are you doing?” Que fais-tu ?
“Are you sleeping?” “No, I’m not.”
“She isn’t dancing.” Elle n’est pas en train de danser.

## L’habitude ou l’instant ?
“I play football on Monday.” C’est une **habitude**.
“I’m playing football now.” C’est **maintenant**.

!> N’oublie pas “be” : on ne dit pas “I eating”, mais “I**’m** eating”.

> Maintenant = “be” + verbe + “ing”.`,
          },
          questions: [
            ['Que veut dire “I’m reading” ?', ['Je suis en train de lire', 'Je sais lire', 'J’aime lire', 'Je vais lire demain'], 0, '“Be” + “ing” : l’action se passe maintenant.'],
            ['Que veut dire “now” ?', ['maintenant', 'hier', 'demain', 'souvent'], 0, '“Now” veut dire maintenant.'],
            ['“What are you doing?” veut dire « que fais-tu ? ».', ['Vrai', 'Faux'], 0, 'On demande ce que tu es en train de faire.'],
            ['Complète “The cat is ___.”', ['sleeping', 'sleep', 'sleeps', 'to sleep'], 0, 'Après “is”, le verbe prend “ing”.', 'cm2-anglais-cat-sleeping'],
            ['Complète “I ___ eating an apple.”', ['am', 'is', 'are', 'do'], 0, 'Avec “I”, on dit “am” : “I am eating.”', 'cm2-anglais-i-am-eating'],
            ['“He playing football” est une phrase correcte.', ['Vrai', 'Faux'], 1, 'Il manque “is” : “He is playing football.”'],
            ['“What are you doing?” Que réponds-tu ?', ['I’m watching TV.', 'I like TV.', 'I can watch TV.', 'I’ve got a TV.'], 0, 'La question est sur maintenant : “be” + “ing”.'],
            ['Quelle phrase anglaise parle d’une habitude ?', ['I play tennis on Monday.', 'I’m playing tennis now.', 'I’m playing tennis.', 'Look, I’m playing!'], 0, 'Chaque lundi, c’est une habitude : pas de “ing”.'],
            ['Que veut dire “She isn’t dancing” ?', ['Elle ne danse pas', 'Elle danse', 'Elle ne sait pas danser', 'Elle n’aime pas danser'], 0, '“Isn’t” est la forme courte de “is not”.'],
            ['Quelle phrase anglaise est correcte ?', ['They are running.', 'They is running.', 'They are run.', 'They running.'], 0, 'Avec “they” : “are”, puis le verbe en “ing”.'],
            ['“Are you sleeping?” Tu es réveillé. Que réponds-tu ?', ['No, I’m not.', 'No, I don’t.', 'No, I can’t.', 'No, I haven’t.'], 0, 'La question commence par “are” : on répond avec “be”.'],
            ['“Look! It’s raining” veut dire qu’il pleut en ce moment.', ['Vrai', 'Faux'], 0, '“It’s raining” : il est en train de pleuvoir.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les nombres et les prix',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'How much is it? Ten pounds, please!',
            retenir: [
              'Les dizaines finissent par “ty” : “twenty”, “thirty”, “forty”.',
              '21 se dit “twenty-one”. 100 se dit “one hundred”.',
              '“How much is it?” : combien ça coûte ?',
            ],
            image: 'a little market stall with price tags and coins',
          },
          lecon: {
            titre: 'How much is it?',
            cours: `Au marché de Camden, à Londres, Noé repère une casquette. “How much is it, please?” “It’s thirteen pounds.” Treize ou trente ? Ouvre grand tes oreilles !

## Les dizaines
| En anglais | Nombre | En anglais | Nombre |
| “ten” | 10 | “sixty” | 60 |
| “twenty” | 20 | “seventy” | 70 |
| “thirty” | 30 | “eighty” | 80 |
| “forty” | 40 | “ninety” | 90 |
| “fifty” | 50 | “one hundred” | 100 |

## Entre les dizaines
On dit la dizaine, un trait d’union, puis l’unité.
“twenty-one” 21, “forty-five” 45, “ninety-nine” 99. C’est plus simple qu’en français !

## Au magasin
| En anglais | En français |
| “How much is it?” | Combien ça coûte ? |
| “It’s five pounds.” | C’est cinq livres. |
| “It’s expensive!” | C’est cher ! |
| “It’s cheap.” | Ce n’est pas cher. |

!> “Thirteen” (13) et “thirty” (30) se ressemblent. “Teen”, c’est de 13 à 19. “Ty”, ce sont les dizaines.

> Dizaine + unité : “sixty-two”, 62. Pour un prix : “How much is it?”`,
          },
          questions: [
            ['Quel nombre est “fifty” ?', ['50', '15', '5', '40'], 0, '“Fifty” : 50. “Fifteen” : 15.'],
            ['Comment dit-on 21 en anglais ?', ['twenty-one', 'twelve-one', 'two-one', 'twenty-ten'], 0, 'La dizaine, puis l’unité : “twenty-one”.'],
            ['“How much is it?” demande un prix.', ['Vrai', 'Faux'], 0, '“How much” : combien ça coûte ?'],
            ['Que veut dire “It’s expensive” ?', ['C’est cher', 'Ce n’est pas cher', 'C’est joli', 'C’est gratuit'], 0, 'Le contraire est “cheap”, pas cher.'],
            ['“Thirteen”, c’est 30.', ['Vrai', 'Faux'], 1, '“Thirteen”, c’est 13. Et 30, c’est “thirty”.'],
            ['Complète “It’s five ___.” Tu paies à Londres.', ['pounds', 'euros', 'dollars', 'pens'], 0, 'La monnaie anglaise est la livre, “pound”.', 'cm2-anglais-five-pounds'],
            ['Combien font “twenty” et “thirty”, en anglais ?', ['fifty', 'forty', 'sixty', 'fifteen'], 0, '20 + 30 = 50 : “fifty”.'],
            ['Quel nombre est “ninety-four” ?', ['94', '49', '84', '904'], 0, '“Ninety” : 90. “Four” : 4.'],
            ['Un livre coûte “eight pounds”, tu donnes “ten pounds”. On te rend combien, en anglais ?', ['two pounds', 'eight pounds', 'three pounds', 'twelve pounds'], 0, '10 − 8 = 2 : “two pounds”.'],
            ['“Cheap” veut dire « cher ».', ['Vrai', 'Faux'], 1, '“Cheap” veut dire pas cher.'],
            ['Quelle heure est-il, en anglais ?\n% horloge 10:20', ['It’s twenty past ten.', 'It’s ten past two.', 'It’s twenty to ten.', 'It’s four past ten.'], 0, '10 h 20 : vingt minutes après dix heures.'],
            ['“Seventy” est plus grand que “seventeen”.', ['Vrai', 'Faux'], 0, '“Seventy”, c’est 70. “Seventeen”, c’est 17.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Mon quartier',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'Turn left, go straight on, you’re there!',
            retenir: [
              '“Turn left” : tourne à gauche. “Turn right” : tourne à droite.',
              '“Go straight on” : va tout droit.',
              '“Next to”, “between”, “opposite” : à côté, entre, en face.',
            ],
            image: 'a little town map with a red pin',
          },
          lecon: {
            titre: 'Lost in London',
            cours: `Lina est perdue à Londres. Elle cherche le musée. Elle demande à une dame : “Excuse me, where is the museum, please?” “Go straight on and turn left!”

## Les lieux de la ville
| En anglais | En français |
| “school” | l’école |
| “museum” | le musée |
| “bakery” | la boulangerie |
| “park” | le parc |
| “station” | la gare |
| “supermarket” | le supermarché |

## Donner le chemin
| En anglais | En français |
| “Turn left.” | Tourne à gauche. |
| “Turn right.” | Tourne à droite. |
| “Go straight on.” | Va tout droit. |
| “Stop!” | Arrête-toi ! |

% chemin 5x4 : a1 D D H H D

Ici, on va tout droit, on tourne à gauche, puis à droite.

## Dire où c’est
“It’s **next to** the park.” à côté du parc
“It’s **between** the school and the bank.” entre l’école et la banque
“It’s **opposite** the station.” en face de la gare

!> “Right” veut dire à droite… mais aussi juste : “That’s right!”, c’est juste !

> “Turn left, turn right, go straight on” : je peux guider quelqu’un.`,
          },
          questions: [
            ['Que veut dire “Turn left” ?', ['Tourne à gauche', 'Tourne à droite', 'Va tout droit', 'Arrête-toi'], 0, '“Left” : gauche. “Right” : droite.'],
            ['Que veut dire “bakery” ?', ['boulangerie', 'banque', 'gare', 'bibliothèque'], 0, 'On y achète du pain, “bread”.'],
            ['“Go straight on” veut dire « va tout droit ».', ['Vrai', 'Faux'], 0, '“Straight” veut dire droit.'],
            ['Où prend-on le train, en anglais ?', ['at the station', 'at the museum', 'at the bakery', 'at the park'], 0, '“Station” : la gare.'],
            ['“Opposite the school” veut dire « derrière l’école ».', ['Vrai', 'Faux'], 1, '“Opposite” veut dire en face de.'],
            ['Complète “Excuse me, ___ is the park?”', ['where', 'who', 'when', 'why'], 0, 'On cherche un lieu : “where”.', 'cm2-anglais-where-park'],
            ['Le pion avance vers la droite, puis monte. Il tourne de quel côté, en anglais ?\n% chemin 5x4 : a1 D D H H', ['left', 'right', 'straight on', 'back'], 0, 'En allant vers la droite, monter, c’est tourner à gauche : “left”.'],
            ['“The bank is between the school and the park.” Où est la banque ?', ['entre l’école et le parc', 'en face de l’école', 'derrière le parc', 'dans l’école'], 0, '“Between” veut dire entre.'],
            ['Quelqu’un te demande son chemin. C’est à droite. Que réponds-tu ?', ['Turn right.', 'Turn left.', 'That’s right.', 'Go straight on.'], 0, '“Turn right” : tourne à droite. “That’s right” veut dire c’est juste.'],
            ['Pour demander son chemin poliment, on commence par “Excuse me”.', ['Vrai', 'Faux'], 0, 'Et on finit par “please”.'],
            ['“Is there a supermarket near here?” Que veut savoir cette personne ?', ['s’il y a un supermarché près d’ici', 'à quelle heure ouvre le supermarché', 'si le supermarché est cher', 'qui va au supermarché'], 0, '“Near here” : près d’ici.'],
            ['“Turn left, then turn left again” te fait tourner une fois à gauche et une fois à droite.', ['Vrai', 'Faux'], 1, '“Again” veut dire encore : deux fois à gauche.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Fêtes et pays anglophones',
          axe: 'Découvrir',
          fiche: {
            accroche: 'Trick or treat! Merry Christmas!',
            retenir: [
              'On parle anglais aux États-Unis, en Australie, au Canada, en Irlande…',
              '“Halloween” le 31 octobre, “Thanksgiving” fin novembre aux États-Unis.',
              '“Merry Christmas!” : Joyeux Noël !',
            ],
            image: 'a smiling orange pumpkin lantern next to a red Christmas stocking',
          },
          lecon: {
            titre: 'Around the world',
            cours: `Le 31 octobre, à Boston, aux États-Unis, des fantômes sonnent à la porte. “Trick or treat!” Pas de panique : ce sont des enfants qui veulent des bonbons.

## L’anglais fait le tour du monde
| Pays, en anglais | En français | Capitale |
| “the USA” | les États-Unis | “Washington” |
| “Canada” | le Canada | “Ottawa” |
| “Australia” | l’Australie | “Canberra” |
| “Ireland” | l’Irlande | “Dublin” |
On parle anglais aussi en Inde, en Afrique du Sud, en Nouvelle-Zélande…

% carte monde

## L’année des fêtes
% frise 17 mars = la Saint-Patrick, en Irlande ; 4 juillet = la fête nationale des États-Unis ; 31 octobre = Halloween ; fin novembre = Thanksgiving, aux États-Unis ; 25 décembre = Noël

À **Thanksgiving**, les Américains mangent une dinde en famille et disent merci.

## Souhaiter une fête
| En anglais | En français |
| “Happy birthday!” | Joyeux anniversaire ! |
| “Merry Christmas!” | Joyeux Noël ! |
| “Happy New Year!” | Bonne année ! |

!> La capitale des États-Unis n’est pas New York, mais Washington.

> L’anglais se parle sur tous les continents, et chaque pays a ses fêtes.`,
          },
          questions: [
            ['Que veut dire “Merry Christmas!” ?', ['Joyeux Noël !', 'Bonne année !', 'Joyeux anniversaire !', 'Bonnes vacances !'], 0, '“Christmas”, c’est Noël.'],
            ['Quand fête-t-on “Halloween” ?', ['le 31 octobre', 'le 25 décembre', 'le 4 juillet', 'le 17 mars'], 0, 'Les enfants se déguisent le 31 octobre.'],
            ['On parle anglais en Australie.', ['Vrai', 'Faux'], 0, 'Oui, et aussi en Nouvelle-Zélande, juste à côté.'],
            ['Quelle est la capitale des États-Unis ?', ['Washington', 'New York', 'Los Angeles', 'Ottawa'], 0, 'New York est la plus grande ville, mais pas la capitale.'],
            ['Comment dit-on « bonne année » en anglais ?', ['Happy New Year!', 'Happy birthday!', 'Merry Christmas!', 'Good night!'], 0, '“New” : nouveau. “Year” : année.'],
            ['La Saint-Patrick est la fête de l’Australie.', ['Vrai', 'Faux'], 1, 'C’est la fête de l’Irlande, le 17 mars.'],
            ['C’est l’anniversaire d’Emma. Que lui dis-tu, en anglais ?', ['Happy birthday!', 'Happy New Year!', 'Merry Christmas!', 'Trick or treat!'], 0, '“Birthday” : le jour de la naissance.'],
            ['Que mangent les Américains à “Thanksgiving” ?', ['de la dinde', 'du poisson', 'des crêpes', 'du chocolat'], 0, 'La dinde se dit “turkey”.'],
            ['Sur quel continent se trouvent les États-Unis et le Canada ?\n% carte monde-amerique', ['l’Amérique', 'l’Europe', 'l’Asie', 'l’Océanie'], 0, 'Ils sont en Amérique du Nord.'],
            ['Quelle fête vient en premier dans l’année ?\n% frise 17 mars = la Saint-Patrick ; 4 juillet = la fête des États-Unis ; 31 octobre = Halloween', ['la Saint-Patrick', 'la fête des États-Unis', 'Halloween', 'les trois en même temps'], 0, 'Le 17 mars vient avant le 4 juillet et le 31 octobre.'],
            ['“Trick or treat!” se dit à Noël.', ['Vrai', 'Faux'], 1, 'C’est à Halloween : « un sort ou des bonbons ! »'],
            ['L’anglais n’est parlé qu’en Europe et en Amérique.', ['Vrai', 'Faux'], 1, 'On le parle aussi en Océanie, en Afrique et en Asie.'],
          ],
        },
      ],
    },
  ],
}
