// Anglais — CP, les 4 chapitres (08/12/2026).
// Programme : langues vivantes, BO n° 12 du 19/03/2026, CP (surtout à l'oral).
// Une voix anglaise lit ce qui est entre “ ” (voir docs/primaire-ecriture.md, 5 bis).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/anglais-cp.mjs

export default {
  slug: 'anglais',
  nom: 'Anglais',

  titreMigration: 'ANGLAIS CP',

  motif: 'Le primaire, CP : les premiers mots d’anglais.',

  blocs: [
    {
      niveaux: ['CP'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Dire bonjour',
          axe: 'Mes premiers mots',
          fiche: {
            accroche: 'Hello! Tes premiers mots en anglais.',
            retenir: ['“Hello” et “hi” veulent dire bonjour.', '“Goodbye” et “bye” veulent dire au revoir.', '“Please” : s’il te plaît. “Thank you” : merci.'],
            image: 'a friendly waving cartoon hand with a small British flag',
          },
          lecon: {
            titre: 'Hello!',
            cours: `Lily arrive de Londres. Elle te fait coucou et dit : “Hello!” À toi de lui répondre.

## Bonjour, au revoir
| En anglais | En français |
| “Hello!” | Bonjour ! |
| “Hi!” | Salut ! |
| “Goodbye!” | Au revoir ! |
| “Good night!” | Bonne nuit ! |

## Les mots polis
| En anglais | En français |
| “please” | s’il te plaît |
| “thank you” | merci |
| “yes” | oui |
| “no” | non |

## Mon prénom
“My name is Lily.” Je m’appelle Lily.

!> “Good night” se dit au moment d’aller dormir.

> “Hello” pour arriver, “goodbye” pour partir.`,
          },
          questions: [
            ['Que veut dire “hello” ?', ['bonjour', 'merci', 'au revoir', 'oui'], 0, '“Hello” veut dire bonjour.'],
            ['Que veut dire “goodbye” ?', ['au revoir', 'bonjour', 'merci', 'non'], 0, '“Goodbye” se dit quand on part.'],
            ['“Yes” veut dire oui.', ['Vrai', 'Faux'], 0, 'Oui ! “Yes” veut dire oui, “no” veut dire non.'],
            ['Que veut dire “thank you” ?', ['merci', 'bonjour', 'pardon', 'salut'], 0, '“Thank you” veut dire merci.'],
            ['“No” veut dire oui.', ['Vrai', 'Faux'], 1, 'Non ! “No” veut dire non.'],
            ['Comment dit-on « salut » en anglais ?', ['hi', 'no', 'please', 'bye'], 0, '“Hi” veut dire salut.'],
            ['Tu vas au lit. Que dis-tu en anglais ?', ['good night', 'hello', 'thank you', 'yes'], 0, '“Good night” veut dire bonne nuit.'],
            ['On te donne un cadeau. Que dis-tu en anglais ?', ['thank you', 'goodbye', 'good night', 'no'], 0, 'On dit merci : “thank you”.'],
            ['“My name is Tom” veut dire « Je m’appelle Tom ».', ['Vrai', 'Faux'], 0, 'Oui ! “My name is” sert à dire son prénom.'],
            ['Lily dit : “Hello!” Que réponds-tu ?', ['Hi!', 'Bye!', 'No!', 'Good night!'], 0, 'Elle te salue, tu la salues : “Hi!”'],
            ['Tu veux un gâteau. Quel mot poli dis-tu en anglais ?', ['please', 'bye', 'no', 'hello'], 0, '“Please” veut dire s’il te plaît.'],
            ['On dit “hello” quand on part.', ['Vrai', 'Faux'], 1, 'Non, quand on part on dit “goodbye”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les couleurs et les nombres',
          axe: 'Mes premiers mots',
          fiche: {
            accroche: 'One, two, three… red, blue, green!',
            retenir: ['“Red” rouge, “blue” bleu, “green” vert, “yellow” jaune.', 'Je compte de “one” à “ten”.', '“How many?” veut dire combien.'],
            image: 'six colourful balloons, red, blue, green, yellow, black and white',
          },
          lecon: {
            titre: 'One, two, three!',
            cours: `Dix ballons s’envolent dans le ciel. Compte-les en anglais avec Lily !

## Les couleurs
| En anglais | En français |
| “red” | rouge |
| “blue” | bleu |
| “green” | vert |
| “yellow” | jaune |
| “black” | noir |
| “white” | blanc |

## Les nombres
| En anglais | Le nombre |
| “one, two, three” | 1, 2, 3 |
| “four, five, six” | 4, 5, 6 |
| “seven, eight” | 7, 8 |
| “nine, ten” | 9, 10 |

!> “Six” s’écrit comme en français, mais se dit autrement. Écoute !

> “How many?” veut dire combien.`,
          },
          questions: [
            ['Que veut dire “red” ?', ['rouge', 'bleu', 'vert', 'jaune'], 0, '“Red” veut dire rouge.'],
            ['Que veut dire “blue” ?', ['bleu', 'blanc', 'noir', 'rouge'], 0, '“Blue” veut dire bleu.'],
            ['“Two”, c’est le nombre 2.', ['Vrai', 'Faux'], 0, 'Oui ! “One, two”: un, deux.'],
            ['Quel nombre est “five” ?', ['5', '4', '9', '1'], 0, '“Five”, c’est 5. Compte les doigts de ta main !'],
            ['“Black” veut dire blanc.', ['Vrai', 'Faux'], 1, 'Non, “black” veut dire noir. Blanc, c’est “white”.'],
            ['Combien de pommes, en anglais ?\n% objets pomme 3', ['three', 'two', 'four', 'ten'], 0, 'Il y a 3 pommes : “three”.'],
            ['Après “six”, quel nombre vient en anglais ?', ['seven', 'five', 'eight', 'nine'], 0, '“Six, seven”: six, sept.'],
            ['De quelle couleur est l’herbe, en anglais ?', ['green', 'red', 'blue', 'black'], 0, 'L’herbe est verte : “green”.'],
            ['Combien de ballons, en anglais ?\n% objets ballon 8', ['eight', 'ten', 'seven', 'six'], 0, 'Il y a 8 ballons : “eight”.'],
            ['“Ten”, c’est le nombre 8.', ['Vrai', 'Faux'], 1, 'Non, “ten”, c’est 10. Et 8, c’est “eight”.'],
            ['“One” et “two”, ça fait combien en anglais ?', ['three', 'one', 'two', 'four'], 0, '1 et 2 font 3 : “three”.'],
            ['Que veut dire “a yellow bird” ?', ['un oiseau jaune', 'un oiseau vert', 'un chat jaune', 'un chat vert'], 0, '“Yellow” veut dire jaune, “bird” veut dire oiseau.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les animaux',
          axe: 'Mes premiers mots',
          fiche: {
            accroche: 'Cat, dog, fish : qui est-ce ?',
            retenir: ['“Cat” le chat, “dog” le chien, “fish” le poisson.', '“It is a dog.” : C’est un chien.', 'Un animal de la maison se dit “pet”.'],
            image: 'a cat, a dog and a rabbit sitting together',
          },
          lecon: {
            titre: 'What is it?',
            cours: `Lily t’emmène à la ferme. Elle montre un animal : “It is a cow!” C’est une vache.

## Les animaux
| En anglais | En français |
| “cat” | le chat |
| “dog” | le chien |
| “fish” | le poisson |
| “rabbit” | le lapin |
| “duck” | le canard |
| “cow” | la vache |
| “pig” | le cochon |

% image chien ; chaton ; canard

## Dire ce que c’est
“What is it?” Qu’est-ce que c’est ?
“It is a dog.” C’est un chien.

!> “Duck” est le canard, “dog” est le chien. Écoute bien !

> “It is a…” veut dire : c’est un, c’est une.`,
          },
          questions: [
            ['Que veut dire “cat” ?', ['chat', 'chien', 'vache', 'lapin'], 0, '“Cat” veut dire chat.'],
            ['Montre “dog”.\n% image chaton ; chien ; lapin ; vache', ['B', 'A', 'C', 'D'], 0, '“Dog”, c’est le chien.'],
            ['“Fish” veut dire poisson.', ['Vrai', 'Faux'], 0, 'Oui ! “Fish” nage dans l’eau.'],
            ['Comment ça se dit en anglais ?\n% image canard', ['duck', 'dog', 'cow', 'cat'], 0, 'C’est un canard : “duck”.'],
            ['“Pig” veut dire lapin.', ['Vrai', 'Faux'], 1, 'Non, “pig”, c’est le cochon. Le lapin, c’est “rabbit”.'],
            ['Que veut dire “cow” ?', ['vache', 'cochon', 'canard', 'chat'], 0, '“Cow” veut dire vache.'],
            ['Montre “a rabbit”.\n% image cochon ; poisson ; lapin ; canard', ['C', 'A', 'B', 'D'], 0, '“Rabbit”, c’est le lapin.'],
            ['Que veut dire “It is a pig” ?', ['c’est un cochon', 'c’est un chien', 'c’est un chat', 'j’aime le chien'], 0, '“It is a” veut dire c’est un. “Pig”, c’est cochon.'],
            ['Quel animal fait « miaou », en anglais ?', ['cat', 'cow', 'duck', 'fish'], 0, 'Le chat fait miaou : “cat”.'],
            ['“A black cat” est un chat noir.', ['Vrai', 'Faux'], 0, 'Oui ! “Black” veut dire noir.'],
            ['“What is it?” Que réponds-tu ?\n% image vache', ['It is a cow.', 'It is a fish.', 'It is a cat.', 'It is a pig.'], 0, 'C’est une vache : “It is a cow.”'],
            ['Quel animal vit dans l’eau, en anglais ?', ['fish', 'rabbit', 'cow', 'cat'], 0, 'Le poisson vit dans l’eau : “fish”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Ma famille',
          axe: 'Mes premiers mots',
          fiche: {
            accroche: 'Mum, dad, sister, brother.',
            retenir: ['“Mum” maman, “dad” papa.', '“Sister” sœur, “brother” frère.', '“This is my mum.” : Voici ma maman.'],
            image: 'a cosy little house with four colourful pairs of shoes in front',
          },
          lecon: {
            titre: 'This is my family',
            cours: `Lily montre une photo. “This is my family!” Voici ma famille.

## Les gens de la famille
| En anglais | En français |
| “mum” | maman |
| “dad” | papa |
| “sister” | sœur |
| “brother” | frère |
| “baby” | bébé |
| “grandma” | mamie |
| “grandpa” | papi |

## Présenter quelqu’un
“This is my sister.” Voici ma sœur.
“I have a brother.” J’ai un frère.

!> En anglais, “my” veut dire mon et ma. Un seul mot !

> “This is my…” sert à présenter quelqu’un.`,
          },
          questions: [
            ['Que veut dire “mum” ?', ['maman', 'papa', 'papi', 'bébé'], 0, '“Mum” veut dire maman.'],
            ['Que veut dire “dad” ?', ['papa', 'maman', 'frère', 'sœur'], 0, '“Dad” veut dire papa.'],
            ['“Sister” veut dire sœur.', ['Vrai', 'Faux'], 0, 'Oui ! “Sister”, c’est sœur.'],
            ['Comment dit-on « frère » en anglais ?', ['brother', 'sister', 'mum', 'baby'], 0, '“Brother” veut dire frère.'],
            ['“Grandpa” veut dire bébé.', ['Vrai', 'Faux'], 1, 'Non, “grandpa”, c’est papi. Bébé, c’est “baby”.'],
            ['Que veut dire “family” ?', ['famille', 'maison', 'école', 'ami'], 0, '“Family” ressemble à famille.'],
            ['La maman de ma maman se dit comment en anglais ?', ['grandma', 'sister', 'mum', 'baby'], 0, 'C’est ma mamie : “grandma”.'],
            ['Que veut dire “This is my dad” ?', ['voici mon papa', 'voici ma sœur', 'j’ai un papi', 'salut papa'], 0, '“This is my” veut dire voici mon, voici ma.'],
            ['“My” veut dire mon ou ma.', ['Vrai', 'Faux'], 0, 'Oui ! En anglais, un seul mot pour mon et ma.'],
            ['Que veut dire “I have a brother” ?', ['j’ai un frère', 'j’ai une sœur', 'je suis un frère', 'j’aime mon frère'], 0, '“I have” veut dire j’ai.'],
            ['Complète “This is ___ sister.”', ['my', 'yes', 'two', 'hello'], 0, 'Voici ma sœur : “This is my sister.”', 'cp-anglais-my-sister'],
            ['“Baby” est le plus grand de la famille.', ['Vrai', 'Faux'], 1, 'Non, “baby” veut dire bébé : c’est le plus petit.'],
          ],
        },
      ],
    },
  ],
}
