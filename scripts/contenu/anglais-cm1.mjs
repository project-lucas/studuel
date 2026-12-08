// Anglais — CM1, les 6 chapitres (08/12/2026).
// Programme : langues vivantes, BO n° 12 du 19/03/2026, CM1 (niveau A1).
// Une voix anglaise lit ce qui est entre “ ” (docs/primaire-ecriture.md, 5 bis).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/anglais-cm1.mjs

export default {
  slug: 'anglais',
  nom: 'Anglais',

  titreMigration: 'ANGLAIS CM1',

  motif: 'Le primaire, CM1 : se présenter, can, l’heure, l’école, les goûts, le Royaume-Uni.',

  blocs: [
    {
      niveaux: ['CM1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Me présenter en phrases',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'I am, you are, she is : le verbe le plus utile.',
            retenir: [
              '“I am”, “you are”, “he is”, “she is”, “we are”.',
              '“I’m from France. I’m French.” : Je viens de France. Je suis français.',
              '“I live in Paris.” : J’habite à Paris.',
            ],
            image: 'a passport with a little globe and a blue white red sticker',
          },
          lecon: {
            titre: 'Where are you from?',
            cours: `Cet été, Jade part en camp à Brighton. Le premier soir, on s’assoit en cercle. Chacun doit se présenter en anglais. Ouf, elle connaît le verbe “be” !

## Le verbe “be”
| En anglais | Forme courte | En français |
| “I am” | “I’m” | je suis |
| “you are” | “you’re” | tu es |
| “he is” | “he’s” | il est |
| “she is” | “she’s” | elle est |
| “we are” | “we’re” | nous sommes |

## Dire d’où l’on vient
“Where are you from?” D’où viens-tu ?
“I’m from France. I’m French.” Je viens de France. Je suis français, ou française.
“I live in Lyon.” J’habite à Lyon.

% drapeau France ; Royaume-Uni

## Présenter un ami
“This is Tom. He is ten. He’s English.” Voici Tom. Il a dix ans. Il est anglais.

## “Not”, pour dire non
“I’m not English.” Je ne suis pas anglais.

!> Le pays et la nationalité prennent une majuscule : “France”, “French”.

> “I am”, “you are”, “he is”, “she is” : avec “be”, je peux tout dire de moi.`,
          },
          questions: [
            ['Complète “I ___ from France.”', ['am', 'is', 'are', 'be'], 0, 'Avec “I”, le verbe est toujours “am”.', 'cm1-anglais-i-am-from'],
            ['Que veut dire “She is French” ?', ['Elle est française', 'Elle aime la France', 'Il est français', 'Elle parle français'], 0, '“She is” veut dire elle est, “French” veut dire française.'],
            ['“Where are you from?” demande d’où tu viens.', ['Vrai', 'Faux'], 0, '“Where” veut dire où, “from” veut dire de.'],
            ['Quel est le drapeau du Royaume-Uni ?\n% drapeau Irlande ; Royaume-Uni ; Pays-Bas ; France', ['B', 'A', 'C', 'D'], 0, 'B : on l’appelle l’“Union Jack”.'],
            ['Comment dit-on « j’habite à Lyon » en anglais ?', ['I live in Lyon.', 'I’m from Lyon.', 'I like Lyon.', 'I am Lyon.'], 0, '“I live in” veut dire j’habite à.'],
            ['“He’s” est la forme courte de “he are”.', ['Vrai', 'Faux'], 1, '“He’s” est la forme courte de “he is”.'],
            ['Complète “Tom and I ___ friends.”', ['are', 'is', 'am', 'be'], 0, '“Tom and I”, c’est nous : “we are”.', 'cm1-anglais-tom-and-i-are'],
            ['“Where are you from?” Que réponds-tu ?', ['I’m from France.', 'I’m ten.', 'I’m fine, thanks.', 'My name is Jade.'], 0, 'On te demande d’où tu viens.'],
            ['Que veut dire “I’m not English” ?', ['Je ne suis pas anglais', 'Je suis anglais', 'Je n’aime pas l’anglais', 'Je parle anglais'], 0, '“Not” rend la phrase négative.'],
            ['En anglais, “french” s’écrit avec une minuscule.', ['Vrai', 'Faux'], 1, 'Les nationalités prennent une majuscule : “French”.'],
            ['Quelle phrase anglaise est correcte ?', ['She is ten.', 'She are ten.', 'She has ten.', 'She am ten.'], 0, 'L’âge se dit avec “be”, et avec “she” on met “is”.'],
            ['“This is Emma. She lives in London.” Où habite Emma ?', ['à Londres', 'à Paris', 'à Dublin', 'à New York'], 0, '“London”, c’est Londres, la capitale de l’Angleterre.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Dire ce que je sais faire',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'I can swim! And you, can you dance?',
            retenir: [
              '“I can swim.” : Je sais nager.',
              '“I can’t fly.” : Je ne peux pas voler.',
              '“Can” ne change jamais : “I can”, “he can”, “they can”.',
            ],
            image: 'a pair of swimming goggles, a guitar and a football',
          },
          lecon: {
            titre: 'Can you swim?',
            cours: `Au camp, un grand spectacle se prépare. La monitrice demande : “Can you sing? Can you dance?” Malo lève la main : “I can play the guitar!”

## “Can” : je sais, je peux
| En anglais | En français |
| “I can swim.” | Je sais nager. |
| “I can’t cook.” | Je ne sais pas cuisiner. |
| “Can you run fast?” | Sais-tu courir vite ? |

“Can” ne change **jamais** : “I can”, “she can”, “they can”. Après, le verbe reste tout simple.

## Des verbes utiles
| En anglais | En français |
| “swim” | nager |
| “sing” | chanter |
| “dance” | danser |
| “jump” | sauter |
| “read” | lire |
| “ride a bike” | faire du vélo |

## Répondre
“Can you dance?” “Yes, I can.” ou “No, I can’t.”

!> On ne dit pas “she cans” ni “I can to swim”. “Can”, puis le verbe, c’est tout.

> “Can” : je sais ou je peux. “Can’t” : je ne sais pas ou je ne peux pas.`,
          },
          questions: [
            ['Que veut dire “I can swim” ?', ['Je sais nager', 'Je veux nager', 'J’aime nager', 'Je vais nager'], 0, '“Can” veut dire savoir ou pouvoir. “Swim” veut dire nager.'],
            ['Que veut dire “sing” ?', ['chanter', 'sauter', 'danser', 'lire'], 0, '“Sing” veut dire chanter. Une chanson se dit “a song”.'],
            ['“Can’t” veut dire qu’on ne sait pas, ou qu’on ne peut pas.', ['Vrai', 'Faux'], 0, '“Can’t” est la forme courte de “cannot”.'],
            ['Comment dit-on « sauter » en anglais ?', ['jump', 'swim', 'read', 'dance'], 0, '“Jump” veut dire sauter.'],
            ['Avec “she”, il faut écrire “cans”.', ['Vrai', 'Faux'], 1, '“Can” ne change jamais : “she can”.'],
            ['Complète “A fish ___ swim.”', ['can', 'can’t', 'is', 'are'], 0, 'Un poisson sait nager : “can”.', 'cm1-anglais-fish-can'],
            ['Complète “A dog ___ fly.”', ['can’t', 'can', 'is', 'not'], 0, 'Un chien ne peut pas voler : “can’t fly”.', 'cm1-anglais-dog-cant-fly'],
            ['“Can you dance?” Tu ne sais pas. Que réponds-tu ?', ['No, I can’t.', 'Yes, I can.', 'No, I’m not.', 'Yes, I am.'], 0, 'On répond avec “can” : “No, I can’t.”'],
            ['Quelle phrase anglaise est correcte ?', ['He can play football.', 'He cans play football.', 'He can plays football.', 'He can to play football.'], 0, '“Can”, puis le verbe tout simple.'],
            ['“Emma can sing but she can’t cook.” Que sait faire Emma ?', ['chanter', 'cuisiner', 'chanter et cuisiner', 'ni l’un ni l’autre'], 0, '“Can sing” : elle sait chanter. “Can’t cook” : elle ne sait pas cuisiner.'],
            ['Pour poser une question, on met “can” avant “you”.', ['Vrai', 'Faux'], 0, '“You can swim” devient “Can you swim?”'],
            ['Quel animal sait voler ? “It can fly.”\n% image chien ; abeille ; tortue ; cochon', ['B', 'A', 'C', 'D'], 0, 'L’abeille sait voler : “It can fly.”'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ma journée et l’heure',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'What time is it? It’s time to learn!',
            retenir: [
              '“It’s three o’clock.” : Il est trois heures.',
              '“It’s half past three.” : Il est trois heures et demie.',
              '“I get up at seven.” : Je me lève à sept heures.',
            ],
            image: 'a red alarm clock with two bells',
          },
          lecon: {
            titre: 'What time is it?',
            cours: `Driiing ! Le réveil sonne au camp. Jade ouvre un œil. “What time is it?” “It’s seven o’clock!” répond Emma. Le petit déjeuner est dans une demi-heure.

## Lire l’heure
| En anglais | En français |
| “It’s three o’clock.” | Il est trois heures. |
| “It’s half past three.” | Il est trois heures et demie. |
| “It’s quarter past three.” | Il est trois heures et quart. |
| “It’s quarter to four.” | Il est quatre heures moins le quart. |

% horloge 3:00 ; 3:30

A : “three o’clock”. B : “half past three”.

## Ma journée
| En anglais | En français |
| “I get up at seven.” | Je me lève à sept heures. |
| “I have breakfast.” | Je prends le petit déjeuner. |
| “I go to school.” | Je vais à l’école. |
| “I have lunch.” | Je déjeune. |
| “I go to bed.” | Je vais au lit. |

## Le bon mot
Avec une heure, on met “at” : “at eight o’clock”.

!> “Half past three”, c’est la demie APRÈS trois heures : 3 h 30, pas 2 h 30.

> “It’s … o’clock” pour l’heure pile, “half past” pour la demie.`,
          },
          questions: [
            ['Que veut dire “What time is it?” ?', ['Quelle heure est-il ?', 'Quel jour est-on ?', 'Quel temps fait-il ?', 'Quel âge as-tu ?'], 0, '“Time” veut dire l’heure, le temps qui passe.'],
            ['Quelle heure est-il, en anglais ?\n% horloge 5:00', ['It’s five o’clock.', 'It’s four o’clock.', 'It’s half past five.', 'It’s twelve o’clock.'], 0, 'La petite aiguille est sur le 5, la grande sur le 12 : cinq heures pile.'],
            ['“I get up” veut dire « je me lève ».', ['Vrai', 'Faux'], 0, 'Le matin, “I get up” : je me lève.'],
            ['Que veut dire “breakfast” ?', ['le petit déjeuner', 'le repas de midi', 'le goûter', 'le repas du soir'], 0, 'Le déjeuner de midi, c’est “lunch”. Le dîner, c’est “dinner”.'],
            ['“I go to bed” veut dire « je vais à l’école ».', ['Vrai', 'Faux'], 1, '“Bed” veut dire lit : je vais au lit.'],
            ['Complète “I have lunch ___ twelve.”', ['at', 'in', 'on', 'to'], 0, 'Avec une heure, on met “at”.', 'cm1-anglais-lunch-at'],
            ['Quelle heure est-il, en anglais ?\n% horloge 8:30', ['It’s half past eight.', 'It’s half past nine.', 'It’s eight o’clock.', 'It’s six o’clock.'], 0, 'La grande aiguille est sur le 6 : huit heures et demie.'],
            ['“Quarter past six”, c’est…', ['6 h 15', '5 h 45', '6 h 45', '6 h 30'], 0, '“Quarter past” : le quart après l’heure.'],
            ['“Half past ten”, c’est 9 h 30.', ['Vrai', 'Faux'], 1, 'C’est la demie après dix heures : 10 h 30.'],
            ['Dans quel ordre, en anglais ?', ['get up, have lunch, go to bed', 'go to bed, get up, have lunch', 'have lunch, get up, go to bed', 'get up, go to bed, have lunch'], 0, 'On se lève, on déjeune à midi, on va au lit.'],
            ['“School starts at half past eight.” L’école commence à…', ['8 h 30', '7 h 30', '8 h 00', '9 h 30'], 0, '“Starts” veut dire commence, “half past eight” : 8 h 30.'],
            ['“Quarter to nine”, c’est…', ['8 h 45', '9 h 15', '9 h 45', '8 h 15'], 0, '“To” veut dire qu’on va vers neuf heures : neuf heures moins le quart.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'À l’école',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'In my schoolbag, there is a… surprise!',
            retenir: [
              '“pen”, “pencil”, “book”, “ruler”, “schoolbag”.',
              '“I’ve got a red pen.” : J’ai un stylo rouge.',
              '“Maths”, “English”, “history”, “PE” (le sport).',
            ],
            image: 'an open blue schoolbag with a ruler, a pencil and a book',
          },
          lecon: {
            titre: 'What’s in your schoolbag?',
            cours: `Emma va à l’école à Brighton. Elle porte un uniforme : un pull bleu et une cravate ! Elle ouvre son sac : “I’ve got two pens, a ruler and… a banana!”

## Dans mon sac
| En anglais | En français |
| “pen” | un stylo |
| “pencil” | un crayon |
| “book” | un livre |
| “ruler” | une règle |
| “rubber” | une gomme |
| “schoolbag” | un cartable |

% image crayon ; livre

## “Have got” : avoir
“I’ve got a pen.” J’ai un stylo.
“She’s got a ruler.” Elle a une règle.
“Have you got a rubber?” As-tu une gomme ?

## Les matières
| En anglais | En français |
| “maths” | les maths |
| “history” | l’histoire |
| “PE” | le sport |
| “art” | le dessin |

## En classe
“Open your book.” Ouvre ton livre. “Listen!” Écoute ! “Sit down.” Assieds-toi.

!> Pour plusieurs, on ajoute un “s” qu’on entend : “one pen, two pens”.

> “I’ve got…” : j’ai. “She’s got…” : elle a.`,
          },
          questions: [
            ['Que veut dire “book” ?', ['livre', 'stylo', 'règle', 'cartable'], 0, '“Book” veut dire livre.'],
            ['Comment ça se dit en anglais ?\n% image crayon', ['pencil', 'pen', 'ruler', 'rubber'], 0, 'Un crayon, c’est “pencil”. “Pen”, c’est le stylo.'],
            ['“Sit down” veut dire « assieds-toi ».', ['Vrai', 'Faux'], 0, 'Et “stand up” veut dire lève-toi.'],
            ['Que veut dire “I’ve got a ruler” ?', ['J’ai une règle', 'Je veux une règle', 'Je vois une règle', 'Je perds une règle'], 0, '“I’ve got” veut dire j’ai.'],
            ['“Rubber” veut dire « cartable ».', ['Vrai', 'Faux'], 1, '“Rubber” veut dire gomme. Le cartable, c’est “schoolbag”.'],
            ['Complète “I’ve got two ___.”', ['pens', 'pen', 'a pen', 'the pen'], 0, 'Pour plusieurs, on ajoute un “s” : “two pens”.', 'cm1-anglais-two-pens'],
            ['Complète “She’s ___ a blue schoolbag.”', ['got', 'can', 'have', 'are'], 0, 'Elle a : “She’s got.”', 'cm1-anglais-shes-got'],
            ['“Have you got a rubber?” Tu en as une. Que réponds-tu ?', ['Yes, I have.', 'Yes, I am.', 'Yes, I can.', 'Yes, I do it.'], 0, 'On répond avec “have” : “Yes, I have.”'],
            ['Dans quelle matière cours-tu et sautes-tu, en anglais ?', ['PE', 'maths', 'art', 'history'], 0, '“PE” veut dire “physical education” : le sport.'],
            ['La maîtresse dit : “Open your book.” Que fais-tu ?', ['J’ouvre mon livre', 'Je ferme mon livre', 'Je range mon stylo', 'Je me lève'], 0, '“Open” veut dire ouvre.'],
            ['Au Royaume-Uni, beaucoup d’élèves portent un uniforme.', ['Vrai', 'Faux'], 0, 'Oui ! Souvent un pull aux couleurs de l’école.'],
            ['“I’ve got maths on Monday” veut dire « j’ai maths mardi ».', ['Vrai', 'Faux'], 1, '“Monday” veut dire lundi. Mardi, c’est “Tuesday”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Parler de mes goûts',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'I love chocolate, but I hate spiders!',
            retenir: [
              '“I love” : j’adore. “I like” : j’aime. “I hate” : je déteste.',
              '“My favourite colour is blue.” : Ma couleur préférée est le bleu.',
              '“He likes” : avec “he” et “she”, on ajoute un “s”.',
            ],
            image: 'a big red heart with headphones and a football',
          },
          lecon: {
            titre: 'My favourite things',
            cours: `Emma et Jade remplissent un quiz d’amitié. “What’s your favourite sport?” “Swimming! And you?” “I love football, but I hate running!”

## Du pire au meilleur
~ “I hate” → “I don’t like” → “I like” → “I love”

| En anglais | En français |
| “I love music.” | J’adore la musique. |
| “I like dogs.” | J’aime les chiens. |
| “I don’t like spiders.” | Je n’aime pas les araignées. |
| “I hate rain.” | Je déteste la pluie. |

## Mon préféré
“My favourite colour is green.” Ma couleur préférée est le vert.
“What’s your favourite animal?” Quel est ton animal préféré ?

## Parler d’un ami
Avec “he” et “she”, le verbe prend un **“s”** : “I like” mais “she like**s**”.

## Dire pourquoi
“I like maths because it’s fun.” J’aime les maths parce que c’est amusant.

!> Le “s” de “she likes” s’oublie souvent. Écoute-le bien !

> “I love, I like, I don’t like, I hate” : je dis mes goûts. “Because” : je dis pourquoi.`,
          },
          questions: [
            ['Que veut dire “I hate rain” ?', ['Je déteste la pluie', 'J’adore la pluie', 'J’aime la pluie', 'Il pleut'], 0, '“Hate” veut dire détester, “rain” la pluie.'],
            ['Comment dit-on « préféré » en anglais ?', ['favourite', 'famous', 'friendly', 'fast'], 0, '“My favourite animal” : mon animal préféré.'],
            ['“I love” est plus fort que “I like”.', ['Vrai', 'Faux'], 0, '“Love” : adorer. “Like” : aimer bien.'],
            ['Que veut dire “because” ?', ['parce que', 'mais', 'avec', 'souvent'], 0, '“Because” sert à dire pourquoi.'],
            ['“I don’t like cats” veut dire « j’aime les chats ».', ['Vrai', 'Faux'], 1, '“Don’t like” : je n’aime pas.'],
            ['Complète “My favourite ___ is red.”', ['colour', 'animal', 'sport', 'day'], 0, 'Le rouge est une couleur : “colour”.', 'cm1-anglais-favourite-colour'],
            ['Complète “She ___ chocolate.”', ['loves', 'love', 'loving', 'are love'], 0, 'Avec “she”, le verbe prend un “s”.', 'cm1-anglais-she-loves'],
            ['“What’s your favourite sport?” Que réponds-tu ?', ['It’s swimming.', 'It’s blue.', 'It’s a cat.', 'It’s Monday.'], 0, 'On te demande ton sport : la natation, “swimming”.'],
            ['Range du moins aimé au plus aimé, en anglais.', ['hate, like, love', 'love, like, hate', 'like, hate, love', 'hate, love, like'], 0, 'Détester, aimer bien, adorer.'],
            ['“Tom likes dogs but he hates cats.” Quel animal Tom aime-t-il ?', ['le chien', 'le chat', 'les deux', 'aucun des deux'], 0, '“Likes dogs” : il aime les chiens.'],
            ['Quelle phrase anglaise est correcte ?', ['He likes music.', 'He like music.', 'He liking music.', 'He is like music.'], 0, 'Avec “he”, on ajoute un “s” : “likes”.'],
            ['“I like maths because it’s fun” : j’aime les maths car c’est difficile.', ['Vrai', 'Faux'], 1, '“Fun” veut dire amusant.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Le Royaume-Uni',
          axe: 'Découvrir',
          fiche: {
            accroche: 'Big Ben, red buses and a cup of tea!',
            retenir: [
              'Le Royaume-Uni : Angleterre, Écosse, pays de Galles, Irlande du Nord.',
              'Sa capitale est Londres, “London”.',
              'On y paie en livres, “pounds”, et on roule à gauche.',
            ],
            image: 'a red double-decker bus with a clock tower behind',
          },
          lecon: {
            titre: 'Welcome to London!',
            cours: `Pour finir le camp, une journée à Londres ! Jade monte dans un bus rouge à deux étages. Par la fenêtre, une grande horloge : “Look! It’s Big Ben!”

## Quatre pays en un
Le **Royaume-Uni** (“the United Kingdom”) réunit quatre pays.

| En anglais | En français | Capitale |
| “England” | l’Angleterre | “London” |
| “Scotland” | l’Écosse | “Edinburgh” |
| “Wales” | le pays de Galles | “Cardiff” |
| “Northern Ireland” | l’Irlande du Nord | “Belfast” |

% drapeau Royaume-Uni

## Le roi
Le Royaume-Uni a un roi, **Charles III**. Il vit à Londres et travaille au palais de **Buckingham**. Mais c’est le **Premier ministre** qui gouverne.

## À Londres
- “Big Ben”, la grande cloche de la tour de l’Horloge.
- “Tower Bridge”, le pont qui s’ouvre sur la Tamise.
- “the red bus”, le bus à deux étages.

## Les habitudes
On roule **à gauche**. On paie en **livres** (“pounds”). On mange du “fish and chips” et on boit du thé.

!> L’Angleterre n’est qu’une partie du Royaume-Uni. Un Écossais n’est pas anglais !

> Le Royaume-Uni réunit quatre pays. Sa capitale est Londres.`,
          },
          questions: [
            ['Quelle est la capitale du Royaume-Uni ?', ['Londres', 'Édimbourg', 'Dublin', 'Cardiff'], 0, 'Londres se dit “London”.'],
            ['Combien de pays forment le Royaume-Uni ?', ['4', '2', '3', '5'], 0, 'Angleterre, Écosse, pays de Galles et Irlande du Nord.'],
            ['Au Royaume-Uni, on roule à gauche.', ['Vrai', 'Faux'], 0, 'Oui ! En traversant, regarde d’abord à droite.'],
            ['Avec quoi paie-t-on à Londres ?', ['des livres', 'des euros', 'des dollars', 'des francs'], 0, 'La monnaie est la livre, “the pound”.'],
            ['Que veut dire “Scotland” ?', ['l’Écosse', 'l’Angleterre', 'l’Irlande', 'le pays de Galles'], 0, 'L’Écosse est au nord du Royaume-Uni.'],
            ['“Big Ben” est le nom d’un bus rouge.', ['Vrai', 'Faux'], 1, 'C’est la grande cloche de la tour de l’Horloge, à Londres.'],
            ['Quel drapeau vois-tu à Londres ?\n% drapeau Pays-Bas ; Irlande ; Royaume-Uni ; Italie', ['C', 'A', 'B', 'D'], 0, 'C’est l’“Union Jack”, rouge, blanc et bleu.'],
            ['Qui gouverne vraiment le Royaume-Uni ?', ['le Premier ministre', 'le roi', 'le maire de Londres', 'le président'], 0, 'Le roi représente le pays, le Premier ministre gouverne.'],
            ['Une personne née à Édimbourg est écossaise.', ['Vrai', 'Faux'], 0, 'Édimbourg est la capitale de l’Écosse.'],
            ['Dublin est la capitale de…', ['l’Irlande', 'l’Écosse', 'l’Angleterre', 'l’Irlande du Nord'], 0, 'L’Irlande est un autre pays. La capitale de l’Irlande du Nord est Belfast.'],
            ['Quel plat anglais est fait de poisson et de frites, en anglais ?', ['fish and chips', 'pancakes', 'apple pie', 'roast beef'], 0, '“Fish” : poisson. “Chips” : frites.'],
            ['L’Angleterre et le Royaume-Uni, c’est exactement la même chose.', ['Vrai', 'Faux'], 1, 'L’Angleterre est l’un des quatre pays du Royaume-Uni.'],
          ],
        },
      ],
    },
  ],
}
