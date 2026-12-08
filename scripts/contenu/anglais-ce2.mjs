// Anglais — CE2, les 5 chapitres (08/12/2026).
// Programme : langues vivantes, BO n° 12 du 19/03/2026, CE2.
// Une voix anglaise lit ce qui est entre “ ” (docs/primaire-ecriture.md, 5 bis).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/anglais-ce2.mjs

export default {
  slug: 'anglais',
  nom: 'Anglais',

  titreMigration: 'ANGLAIS CE2',

  motif: 'Le primaire, CE2 : la météo, les vêtements, la maison, la nourriture, se repérer.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Les jours et la météo',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'What’s the weather like today?',
            retenir: ['Les jours finissent tous par “day”.', '“It’s sunny” : il fait soleil. “It’s raining” : il pleut.', 'En anglais, un jour prend une majuscule.'],
            image: 'a sun, a cloud with rain drops and a snowflake',
          },
          lecon: {
            titre: 'Rain or sun?',
            cours: `À Londres, Lily ouvre ses rideaux. “Oh no, it’s raining!” Elle prend son parapluie. Et chez toi, quel temps fait-il ?

## Les jours de la semaine
| En anglais | En français |
| “Monday” | lundi |
| “Tuesday” | mardi |
| “Wednesday” | mercredi |
| “Thursday” | jeudi |
| “Friday” | vendredi |
| “Saturday” | samedi |
| “Sunday” | dimanche |

## Le temps qu’il fait
| En anglais | En français |
| “It’s sunny.” | Il y a du soleil. |
| “It’s raining.” | Il pleut. |
| “It’s cold.” | Il fait froid. |
| “It’s hot.” | Il fait chaud. |

## Poser la question
“What’s the weather like?” Quel temps fait-il ?

!> En anglais, les jours prennent une majuscule : “Monday”.

> “It’s…” sert à dire le temps qu’il fait.`,
          },
          questions: [
            ['Que veut dire “Monday” ?', ['lundi', 'mardi', 'dimanche', 'jeudi'], 0, '“Monday” veut dire lundi.'],
            ['Que veut dire “It’s raining” ?', ['il pleut', 'il neige', 'il fait chaud', 'il y a du vent'], 0, '“Rain” veut dire pluie.'],
            ['“Sunday” veut dire dimanche.', ['Vrai', 'Faux'], 0, 'Oui ! “Sunday”, c’est dimanche.'],
            ['Comment dit-on « il fait froid » en anglais ?', ['It’s cold.', 'It’s hot.', 'It’s sunny.', 'It’s Monday.'], 0, '“Cold” veut dire froid.'],
            ['“It’s hot” veut dire « il fait froid ».', ['Vrai', 'Faux'], 1, 'Non, “hot” veut dire chaud.'],
            ['Quel jour vient après “Friday”, en anglais ?', ['Saturday', 'Sunday', 'Thursday', 'Monday'], 0, 'Vendredi, puis samedi : “Saturday”.'],
            ['“What’s the weather like?” Il y a du soleil. Que réponds-tu ?', ['It’s sunny.', 'It’s raining.', 'It’s Tuesday.', 'It’s cold.'], 0, 'Le soleil brille : “It’s sunny.”'],
            ['Que veut dire “It’s cold on Monday” ?', ['il fait froid lundi', 'il pleut lundi', 'il fait chaud mardi', 'lundi est férié'], 0, '“Cold” froid, “on Monday” lundi.'],
            ['Quel jour est juste avant “Wednesday”, en anglais ?', ['Tuesday', 'Thursday', 'Monday', 'Sunday'], 0, 'Mardi vient avant mercredi : “Tuesday”.'],
            ['En anglais, les jours commencent par une minuscule.', ['Vrai', 'Faux'], 1, 'Non, ils prennent une majuscule.'],
            ['Complète “It’s ___ today, take your umbrella.”', ['raining', 'sunny', 'hot', 'Monday'], 0, 'On prend un parapluie quand il pleut : “raining”.', 'ce2-anglais-raining'],
            ['Que veut dire “weekend” ?', ['samedi et dimanche', 'lundi et mardi', 'le matin', 'les vacances'], 0, 'Le “weekend”, c’est “Saturday” et “Sunday”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les vêtements',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'What are you wearing?',
            retenir: ['“T-shirt”, “shoes”, “hat”, “dress”.', '“I’m wearing a red hat.” : Je porte un chapeau rouge.', 'La couleur se place avant le vêtement.'],
            image: 'a red hat, a blue T-shirt and a pair of shoes',
          },
          lecon: {
            titre: 'My red hat',
            cours: `Aujourd’hui, il gèle à Londres. Lily ouvre son placard. “I’m wearing a hat, a jumper and boots!” Et toi ?

## Les vêtements
| En anglais | En français |
| “T-shirt” | le tee-shirt |
| “jumper” | le pull |
| “trousers” | le pantalon |
| “dress” | la robe |
| “shoes” | les chaussures |
| “hat” | le chapeau |

% image pull ; chaussure ; chapeau ; robe

## Dire ce qu’on porte
“I’m wearing a blue T-shirt.” Je porte un tee-shirt bleu.

## L’ordre des mots
En anglais, la couleur se met **avant** le vêtement : “a red hat”, un chapeau rouge.

!> On ne dit pas “a hat red”. La couleur vient toujours avant.

> “I’m wearing a + couleur + vêtement.”`,
          },
          questions: [
            ['Que veut dire “hat” ?', ['chapeau', 'robe', 'pull', 'chaussure'], 0, '“Hat” veut dire chapeau.'],
            ['Montre “shoes”.\n% image chapeau ; robe ; chaussure ; pull', ['C', 'A', 'B', 'D'], 0, '“Shoes”, ce sont les chaussures.'],
            ['“Dress” veut dire robe.', ['Vrai', 'Faux'], 0, 'Oui ! “Dress”, c’est la robe.'],
            ['Comment dit-on « pull » en anglais ?', ['jumper', 'dress', 'shoes', 'hat'], 0, '“Jumper” veut dire pull.'],
            ['“Trousers” veut dire chapeau.', ['Vrai', 'Faux'], 1, 'Non, “trousers” veut dire pantalon.'],
            ['Que veut dire “a red hat” ?', ['un chapeau rouge', 'une robe rouge', 'un chapeau vert', 'un pull rouge'], 0, '“Red” rouge, “hat” chapeau.'],
            ['Comment dit-on « une robe bleue » en anglais ?', ['a blue dress', 'a dress blue', 'a red dress', 'a blue hat'], 0, 'La couleur se place avant : “a blue dress”.'],
            ['Que veut dire “I’m wearing a green jumper” ?', ['je porte un pull vert', 'j’ai un pull jaune', 'j’aime le vert', 'je vends un pull'], 0, '“I’m wearing” veut dire je porte.'],
            ['En anglais, on dit “a hat red”.', ['Vrai', 'Faux'], 1, 'Non, la couleur se met avant : “a red hat”.'],
            ['Il neige. Que portes-tu, en anglais ?', ['a hat and a jumper', 'a T-shirt and a hat', 'a dress and shoes', 'a blue T-shirt'], 0, 'Il fait froid : “a hat and a jumper”, un chapeau et un pull.'],
            ['Complète “I’m ___ a blue T-shirt.”', ['wearing', 'raining', 'like', 'seven'], 0, 'Je porte : “I’m wearing.”', 'ce2-anglais-wearing'],
            ['Que veut dire “My shoes are black” ?', ['mes chaussures sont noires', 'mon pull est noir', 'mes chaussures sont blanches', 'j’ai un chapeau noir'], 0, '“Shoes” chaussures, “black” noir.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La maison',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'Welcome to my house!',
            retenir: ['“kitchen” : la cuisine. “bedroom” : la chambre.', '“bathroom” : la salle de bain. “garden” : le jardin.', '“There is a bed.” : Il y a un lit.'],
            image: 'a cute cottage house cut open showing rooms',
          },
          lecon: {
            titre: 'Come in!',
            cours: `Lily ouvre la porte. “Welcome to my house! This is the kitchen.” Suis-la dans la visite.

## Les pièces
| En anglais | En français |
| “kitchen” | la cuisine |
| “bedroom” | la chambre |
| “bathroom” | la salle de bain |
| “living room” | le salon |
| “garden” | le jardin |

## Dire ce qu’il y a
“There is a bed.” Il y a un lit.
“There are two chairs.” Il y a deux chaises.

| Un seul | Plusieurs |
| “There is” | “There are” |

## Poser une question
“Is there a garden?” Y a-t-il un jardin ?

!> “There is” pour un, “there are” pour plusieurs.

> “There is” : il y a un. “There are” : il y a plusieurs.`,
          },
          questions: [
            ['Que veut dire “kitchen” ?', ['cuisine', 'chambre', 'jardin', 'salon'], 0, 'La “kitchen”, c’est la cuisine.'],
            ['Que veut dire “bedroom” ?', ['chambre', 'salle de bain', 'cuisine', 'jardin'], 0, '“Bed” veut dire lit : “bedroom”, la chambre.'],
            ['“Garden” veut dire jardin.', ['Vrai', 'Faux'], 0, 'Oui ! “Garden”, c’est le jardin.'],
            ['Comment dit-on « salle de bain » en anglais ?', ['bathroom', 'bedroom', 'kitchen', 'garden'], 0, '“Bathroom” veut dire salle de bain.'],
            ['“There are two chairs” veut dire « il y a deux chaises ».', ['Vrai', 'Faux'], 0, 'Oui ! “There are” pour plusieurs.'],
            ['Que veut dire “There is a bed” ?', ['il y a un lit', 'il y a deux lits', 'je vois le lit', 'où est le lit'], 0, '“There is” veut dire il y a.'],
            ['Dans quelle pièce dors-tu, en anglais ?', ['bedroom', 'kitchen', 'bathroom', 'garden'], 0, 'On dort dans la chambre : “bedroom”.'],
            ['Complète “There ___ three beds.”', ['are', 'is', 'am', 'be'], 0, 'Plusieurs lits : “There are three beds.”', 'ce2-anglais-there-are'],
            ['Que veut dire “Is there a garden?” ?', ['y a-t-il un jardin', 'j’aime le jardin', 'où est le jardin', 'il n’y a pas de jardin'], 0, 'Pour poser une question, on commence par “Is there”.'],
            ['On dit “There is two chairs”.', ['Vrai', 'Faux'], 1, 'Non, deux chaises : “There are two chairs.”'],
            ['Où prépare-t-on le repas, en anglais ?', ['kitchen', 'bedroom', 'bathroom', 'living room'], 0, 'Dans la cuisine : “kitchen”.'],
            ['Que veut dire “There is a cat in the kitchen” ?', ['il y a un chat dans la cuisine', 'le chat dort dans la chambre', 'il y a deux chats au jardin', 'le chat aime la cuisine'], 0, '“In the kitchen” veut dire dans la cuisine.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'La nourriture',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'I’m hungry! What’s for lunch?',
            retenir: ['“bread”, “cheese”, “egg”, “milk”, “water”.', '“I’m hungry” : j’ai faim. “I’m thirsty” : j’ai soif.', '“Can I have some bread, please?”'],
            image: 'a sandwich, a glass of milk and an apple on a tray',
          },
          lecon: {
            titre: 'What’s for lunch?',
            cours: `Midi sonne à l’école de Lily. “I’m hungry!” dit-elle. Dans son plateau : du pain, du fromage, une pomme.

## La nourriture
| En anglais | En français |
| “bread” | le pain |
| “cheese” | le fromage |
| “egg” | l’œuf |
| “chicken” | le poulet |
| “milk” | le lait |
| “water” | l’eau |
| “carrot” | la carotte |

% image pain ; lait ; carotte

## Demander poliment
“Can I have some bread, please?” Je peux avoir du pain, s’il te plaît ?
“Here you are!” Voilà !

## J’ai faim, j’ai soif
“I’m hungry.” J’ai faim. “I’m thirsty.” J’ai soif.

!> En anglais, on est affamé : “I’m hungry”, pas “I have hungry”.

> “Can I have some…, please?” sert à demander.`,
          },
          questions: [
            ['Que veut dire “bread” ?', ['pain', 'lait', 'fromage', 'œuf'], 0, '“Bread” veut dire pain.'],
            ['Que veut dire “I’m thirsty” ?', ['j’ai soif', 'j’ai faim', 'j’ai froid', 'j’ai peur'], 0, '“Thirsty” veut dire qui a soif.'],
            ['“Milk” veut dire lait.', ['Vrai', 'Faux'], 0, 'Oui ! “Milk”, c’est le lait.'],
            ['Comment dit-on « fromage » en anglais ?', ['cheese', 'chicken', 'carrot', 'bread'], 0, '“Cheese” veut dire fromage.'],
            ['Montre “carrot”.\n% image pain ; carotte ; lait ; pomme', ['B', 'A', 'C', 'D'], 0, '“Carrot”, c’est la carotte.'],
            ['“Egg” veut dire poulet.', ['Vrai', 'Faux'], 1, 'Non, “egg” c’est l’œuf. Le poulet, c’est “chicken”.'],
            ['Tu veux de l’eau. Que dis-tu poliment, en anglais ?', ['Can I have some water, please?', 'Can I have some bread, please?', 'I don’t like water, thank you.', 'Here you are, some water!'], 0, '“Can I have… please?” : je peux avoir…'],
            ['Que veut dire “I’m hungry” ?', ['j’ai faim', 'j’ai soif', 'je suis fatigué', 'j’ai chaud'], 0, '“Hungry” veut dire affamé.'],
            ['“Can I have some bread?” Que réponds-tu ?', ['Here you are!', 'I am seven.', 'Good night!', 'It’s sunny.'], 0, '“Here you are!” : voilà !'],
            ['Pour dire j’ai faim, on dit “I have hungry”.', ['Vrai', 'Faux'], 1, 'Non, on dit “I’m hungry”.'],
            ['Complète “I like bread ___ cheese.”', ['and', 'is', 'please', 'are'], 0, 'J’aime le pain et le fromage : “and”.', 'ce2-anglais-and-cheese'],
            ['Que veut dire “I don’t like eggs” ?', ['je n’aime pas les œufs', 'j’aime les œufs', 'je mange un œuf', 'j’ai un œuf'], 0, '“Don’t like” : je n’aime pas.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Où est-ce ?',
          axe: 'Le quotidien',
          fiche: {
            accroche: 'Where is the cat?',
            retenir: ['“in” : dans. “on” : sur. “under” : sous.', '“next to” : à côté de. “behind” : derrière.', '“Where is…?” : Où est… ?'],
            image: 'a cat on top of a box and another cat inside a box',
          },
          lecon: {
            titre: 'Where is the cat?',
            cours: `Le chat de Lily a disparu ! “Where is my cat?” Cherche avec elle. Il est peut-être sous la table…

## Les petits mots de lieu
| En anglais | En français |
| “in” | dans |
| “on” | sur |
| “under” | sous |
| “next to” | à côté de |
| “behind” | derrière |

% scene 1x2 : maison a1 ; chaton a2

“The cat is on the house.” Le chat est sur la maison.

## La question et la réponse
“Where is the cat?” Où est le chat ?
“It’s under the table.” Il est sous la table.

## Petite astuce
“On” touche par-dessus : le livre est sur la table. “In” est dedans : la clé est dans le sac.

!> Ne confonds pas “on”, sur, et “in”, dans.

> “Where is…?” demande où est quelque chose.`,
          },
          questions: [
            ['Que veut dire “under” ?', ['sous', 'sur', 'dans', 'derrière'], 0, '“Under” veut dire sous.'],
            ['Que veut dire “on the table” ?', ['sur la table', 'sous la table', 'dans la table', 'derrière la table'], 0, '“On” veut dire sur.'],
            ['“Where is the cat?” veut dire « Où est le chat ? ».', ['Vrai', 'Faux'], 0, 'Oui ! “Where” veut dire où.'],
            ['Comment dit-on « dans la boîte » en anglais ?', ['in the box', 'on the box', 'under the box', 'behind the box'], 0, '“In” veut dire dans.'],
            ['“Behind” veut dire devant.', ['Vrai', 'Faux'], 1, 'Non, “behind” veut dire derrière.'],
            ['Que veut dire “next to the door” ?', ['à côté de la porte', 'sur la porte', 'sous la porte', 'dans la porte'], 0, '“Next to” veut dire à côté de.'],
            ['Le livre est sur la chaise. Comment dit-on en anglais ?', ['The book is on the chair.', 'The book is in the chair.', 'The book is under the chair.', 'The chair is on the book.'], 0, '“On the chair” : sur la chaise.'],
            ['Complète “The key is ___ the bag.” (la clé est dedans)', ['in', 'on', 'under', 'behind'], 0, 'Dedans : “in the bag”.', 'ce2-anglais-in-the-bag'],
            ['“Where is the dog?” Il est sous le lit. Que réponds-tu ?', ['It’s under the bed.', 'It’s on the bed.', 'It’s in the bed.', 'It’s behind the bed.'], 0, 'Sous le lit : “under the bed”.'],
            ['“On” et “in” veulent dire la même chose.', ['Vrai', 'Faux'], 1, 'Non, “on” c’est sur et “in” c’est dans.'],
            ['Que veut dire “The cat is behind the sofa” ?', ['le chat est derrière le canapé', 'le chat est sur le canapé', 'le chat est sous le canapé', 'le chat est dans le canapé'], 0, '“Behind” veut dire derrière.'],
            ['“Is the cat in the box?” Le chat est sur la boîte. Que réponds-tu ?', ['No, it’s on the box.', 'Yes, it’s in the box.', 'No, it’s under it.', 'Yes, it is.'], 0, 'Il est sur la boîte : “on the box”.'],
          ],
        },
      ],
    },
  ],
}
