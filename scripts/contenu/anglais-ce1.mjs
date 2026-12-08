// Anglais — CE1, les 4 chapitres (08/12/2026).
// Programme : langues vivantes, BO n° 12 du 19/03/2026, CE1 (surtout à l'oral).
// Une voix anglaise lit ce qui est entre “ ” (docs/primaire-ecriture.md, 5 bis).
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/anglais-ce1.mjs

export default {
  slug: 'anglais',
  nom: 'Anglais',

  titreMigration: 'ANGLAIS CE1',

  motif: 'Le primaire, CE1 : se présenter, compter, le corps, les goûts.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Je me présente',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'Hello! My name is…',
            retenir: ['“My name is Lina.” : Je m’appelle Lina.', '“I am seven.” : J’ai sept ans.', '“How are you?” : Comment vas-tu ?'],
            image: 'a name badge sticker shaped like a speech bubble with a waving hand',
          },
          lecon: {
            titre: 'What’s your name?',
            cours: `Dans le train pour Londres, un garçon te sourit. “Hi! What’s your name?” Il te demande ton prénom !

## Mon prénom et mon âge
| En anglais | En français |
| “What’s your name?” | Comment t’appelles-tu ? |
| “My name is Lina.” | Je m’appelle Lina. |
| “How old are you?” | Quel âge as-tu ? |
| “I am seven.” | J’ai sept ans. |

## Comment ça va ?
| En anglais | En français |
| “How are you?” | Comment vas-tu ? |
| “I’m fine, thank you.” | Ça va, merci. |

!> En anglais, on **est** un âge : “I am seven.” On ne dit pas “I have”.

> “My name is…” et “I am…” : je me présente.`,
          },
          questions: [
            ['Que veut dire “My name is Tom” ?', ['je m’appelle Tom', 'bonjour Tom', 'merci Tom', 'où est Tom'], 0, '“My name is” sert à dire son prénom.'],
            ['Que veut dire “How are you?” ?', ['comment vas-tu', 'quel âge as-tu', 'où habites-tu', 'qui es-tu'], 0, '“How are you?” : on demande comment ça va.'],
            ['“I am seven” veut dire « J’ai sept ans ».', ['Vrai', 'Faux'], 0, 'Oui ! “Seven”, c’est sept.'],
            ['“What’s your name?” Que réponds-tu ?', ['My name is Lina.', 'I’m fine.', 'I am seven.', 'Goodbye.'], 0, 'On demande ton prénom : “My name is…”'],
            ['“How old are you?” demande ton prénom.', ['Vrai', 'Faux'], 1, 'Non, “How old are you?” demande ton âge.'],
            ['Comment dit-on « Je m’appelle » en anglais ?', ['My name is', 'I am seven', 'I’m fine', 'Thank you'], 0, '“My name is” veut dire je m’appelle.'],
            ['“How are you?” Que réponds-tu ?', ['I’m fine, thank you.', 'My name is Tom.', 'I am eight.', 'Good night.'], 0, 'On te demande comment ça va.'],
            ['“How old are you?” Que réponds-tu ?', ['I am eight.', 'I’m fine.', 'Hello.', 'My name is Zoé.'], 0, 'On te demande ton âge.'],
            ['Complète “I ___ eight.”', ['am', 'is', 'are', 'have'], 0, 'J’ai huit ans : “I am eight.”', 'ce1-anglais-i-am-eight'],
            ['En anglais, on dit “I have seven” pour l’âge.', ['Vrai', 'Faux'], 1, 'Non, on dit “I am seven”.'],
            ['Que veut dire “I’m fine, thank you” ?', ['ça va, merci', 'j’ai faim', 'je suis grand', 'au revoir'], 0, '“Fine” veut dire bien.'],
            ['Que veut dire “My name is Leo. I am six.” ?', ['Leo a six ans', 'Leo a huit ans', 'Leo est grand', 'Leo a un chat'], 0, '“Six” se dit presque comme en français.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les nombres jusqu’à 20',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'From one to twenty!',
            retenir: ['“Eleven” 11, “twelve” 12.', 'De 13 à 19, on ajoute “teen”.', '“Twenty”, c’est 20.'],
            image: 'colourful number blocks stacked like a tower',
          },
          lecon: {
            titre: 'From one to twenty',
            cours: `Un jeu de cache-cache commence à Londres. Il faut compter jusqu’à vingt : “one, two, three…”

## De 11 à 20
| En anglais | Le nombre |
| “eleven” | 11 |
| “twelve” | 12 |
| “thirteen” | 13 |
| “fourteen” | 14 |
| “fifteen” | 15 |
| “sixteen” | 16 |
| “seventeen” | 17 |
| “eighteen” | 18 |
| “nineteen” | 19 |
| “twenty” | 20 |

## Un truc
De 13 à 19, le mot finit par “teen”.

“How many cats?” Combien de chats ?

!> “Thirteen” c’est 13, pas 30. Écoute bien la fin !

> De 13 à 19, j’entends “teen”.`,
          },
          questions: [
            ['Quel nombre est “twelve” ?', ['12', '10', '20', '2'], 0, '“Twelve”, c’est 12.'],
            ['Quel nombre est “twenty” ?', ['20', '12', '2', '10'], 0, '“Twenty”, c’est 20.'],
            ['“Eleven”, c’est 11.', ['Vrai', 'Faux'], 0, 'Oui ! “Eleven”, c’est 11.'],
            ['Combien de pommes, en anglais ?\n% objets pomme 11', ['eleven', 'ten', 'twelve', 'seven'], 0, 'Il y a 11 pommes : “eleven”.'],
            ['Quel nombre est “fifteen” ?', ['15', '5', '50', '14'], 0, '“Five” c’est 5, “fifteen” c’est 15.'],
            ['“Fourteen”, c’est 4.', ['Vrai', 'Faux'], 1, 'Non, “fourteen”, c’est 14. 4, c’est “four”.'],
            ['Après “seventeen”, quel nombre vient en anglais ?', ['eighteen', 'sixteen', 'nineteen', 'seven'], 0, '17, puis 18 : “eighteen”.'],
            ['“Ten” et “ten”, ça fait combien en anglais ?', ['twenty', 'twelve', 'ten', 'two'], 0, '10 et 10 font 20 : “twenty”.'],
            ['Combien d’étoiles, en anglais ?\n% objets etoile 13', ['thirteen', 'three', 'twelve', 'fourteen'], 0, 'Il y a 13 étoiles : “thirteen”.'],
            ['“Thirteen” et “three” ont la même valeur.', ['Vrai', 'Faux'], 1, 'Non, “thirteen” c’est 13 et “three” c’est 3.'],
            ['Que veut dire “How many dogs?” ?', ['combien de chiens', 'où est le chien', 'j’ai un chien', 'quel chien'], 0, '“How many” veut dire combien.'],
            ['“Twelve” plus “three”, ça fait combien en anglais ?', ['fifteen', 'thirteen', 'sixteen', 'twenty'], 0, '12 plus 3 font 15 : “fifteen”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Mon corps',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'Head, shoulders, knees and toes!',
            retenir: ['“Head” la tête, “hand” la main, “foot” le pied.', '“I have two eyes.” : J’ai deux yeux.', '“Touch your nose!” : Touche ton nez !'],
            image: 'a cartoon hand, foot, eye and ear as colourful stickers',
          },
          lecon: {
            titre: 'Touch your nose!',
            cours: `En cours de sport à Londres, le maître crie : “Touch your head!” Vite, pose la main sur ta tête.

## Les mots du corps
| En anglais | En français |
| “head” | la tête |
| “eye” | l’œil |
| “ear” | l’oreille |
| “nose” | le nez |
| “mouth” | la bouche |
| “hand” | la main |
| “finger” | le doigt |
| “foot” | le pied |

% image main ; oeil ; oreille

## Faire une phrase
“I have two hands.” J’ai deux mains.
“Touch your nose!” Touche ton nez !

!> Un pied, “one foot”. Deux pieds, “two feet”. Le mot change !

> “I have two…” : j’ai deux…`,
          },
          questions: [
            ['Que veut dire “head” ?', ['tête', 'main', 'pied', 'nez'], 0, '“Head”, c’est la tête.'],
            ['Montre “ear”.\n% image oeil ; oreille ; main', ['B', 'A', 'C', 'A et C'], 0, '“Ear”, c’est l’oreille.'],
            ['“Nose” veut dire nez.', ['Vrai', 'Faux'], 0, 'Oui ! “Nose”, c’est le nez.'],
            ['Comment dit-on « main » en anglais ?', ['hand', 'head', 'foot', 'eye'], 0, '“Hand” veut dire main.'],
            ['“Mouth” veut dire œil.', ['Vrai', 'Faux'], 1, 'Non, “mouth” c’est la bouche. Œil, c’est “eye”.'],
            ['Comment ça se dit en anglais ?\n% image oeil', ['eye', 'ear', 'nose', 'hand'], 0, 'C’est un œil : “eye”.'],
            ['Que veut dire “Touch your head!” ?', ['touche ta tête', 'montre ta main', 'lève le pied', 'ferme l’œil'], 0, '“Touch” veut dire touche.'],
            ['Que veut dire “I have two eyes” ?', ['j’ai deux yeux', 'j’ai deux mains', 'j’ai un nez', 'je vois deux chats'], 0, '“Eyes” veut dire yeux.'],
            ['Un pied, c’est “foot”. Deux pieds, c’est “feet”.', ['Vrai', 'Faux'], 0, 'Oui ! Le mot change au pluriel.'],
            ['Avec quoi entend-on, en anglais ?', ['ear', 'eye', 'foot', 'mouth'], 0, 'On entend avec l’oreille : “ear”.'],
            ['Complète “I have ten ___.”', ['fingers', 'noses', 'heads', 'mouths'], 0, 'On a dix doigts : “ten fingers”.', 'ce1-anglais-ten-fingers'],
            ['Combien d’oreilles as-tu, en anglais ?', ['two', 'one', 'five', 'ten'], 0, 'On a deux oreilles : “two”.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'J’aime, je n’aime pas',
          axe: 'Parler de moi',
          fiche: {
            accroche: 'I like apples! And you?',
            retenir: ['“I like…” : J’aime…', '“I don’t like…” : Je n’aime pas…', '“Do you like…?” : Est-ce que tu aimes… ?'],
            image: 'a red heart and a thumbs down next to an apple and a fish',
          },
          lecon: {
            titre: 'I like, I don’t like',
            cours: `À la cantine, Lily voit des carottes. “I like carrots!” Elle voit du poisson. “I don’t like fish!”

## Dire ce que j’aime
| En anglais | En français |
| “I like apples.” | J’aime les pommes. |
| “I don’t like milk.” | Je n’aime pas le lait. |

## Demander
“Do you like cake?” Tu aimes le gâteau ?
“Yes, I do.” Oui. “No, I don’t.” Non.

## Le goûter
| En anglais | En français |
| “apple” | pomme |
| “banana” | banane |
| “cake” | gâteau |
| “milk” | lait |

!> “Don’t” dans la phrase veut dire non. “I don’t like” : je n’aime pas.

> “I like” : j’aime. “I don’t like” : je n’aime pas.`,
          },
          questions: [
            ['Que veut dire “I like” ?', ['j’aime', 'je mange', 'j’ai', 'je suis'], 0, '“I like” veut dire j’aime.'],
            ['Que veut dire “I don’t like” ?', ['je n’aime pas', 'j’aime bien', 'je veux bien', 'je ne suis pas'], 0, '“Don’t” veut dire ne… pas.'],
            ['“Apple” veut dire pomme.', ['Vrai', 'Faux'], 0, 'Oui ! “Apple”, c’est la pomme.'],
            ['Montre “banana”.\n% image pomme ; banane ; pain ; gateau', ['B', 'A', 'C', 'D'], 0, '“Banana”, c’est la banane.'],
            ['“Milk” veut dire gâteau.', ['Vrai', 'Faux'], 1, 'Non, “milk” c’est le lait. Le gâteau, c’est “cake”.'],
            ['Comment dit-on « j’aime » en anglais ?', ['I like', 'I am', 'I have', 'I don’t like'], 0, '“I like” veut dire j’aime.'],
            ['Que veut dire “I don’t like milk” ?', ['je n’aime pas le lait', 'j’aime le lait', 'je bois du lait', 'j’ai du lait'], 0, '“Don’t like” : je n’aime pas. “Milk” : le lait.'],
            ['“Do you like cake?” Tu adores. Que réponds-tu ?', ['Yes, I do.', 'No, I don’t.', 'Goodbye.', 'I am seven.'], 0, 'Oui, j’aime : “Yes, I do.”'],
            ['“Do you like fish?” Tu détestes. Que réponds-tu ?', ['No, I don’t.', 'Yes, I do.', 'Thank you.', 'I am fine.'], 0, 'Non, je n’aime pas : “No, I don’t.”'],
            ['“I like cats” veut dire « Je n’aime pas les chats ».', ['Vrai', 'Faux'], 1, 'Non, “I like cats” veut dire j’aime les chats.'],
            ['Complète “I ___ apples.” pour dire « j’aime ».', ['like', 'am', 'have', 'is'], 0, '“I like apples.”', 'ce1-anglais-like-apples'],
            ['Que veut dire “Do you like dogs?” ?', ['aimes-tu les chiens', 'as-tu un chien', 'où est le chien', 'j’aime le chien'], 0, '“Do you like” veut dire : aimes-tu.'],
          ],
        },
      ],
    },
  ],
}
