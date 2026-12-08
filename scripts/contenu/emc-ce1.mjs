// EMC — CE1, les 3 chapitres (08/12/2026).
// Programme : BO du 13/06/2024, CE1 « Respecter les autres » : altérité et sociabilité, règles
// collectives et prise d'initiative, principes et symboles de la République. Marcel lit tout.
// Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/emc-ce1.mjs

export default {
  slug: 'emc',
  nom: 'EMC',

  titreMigration: 'EMC CE1',

  motif: 'Le primaire, CE1 : le respect, les dangers, la République.',

  blocs: [
    {
      niveaux: ['CE1'],
      positionDepart: 1,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Respecter les autres',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Tous différents, tous importants.',
            retenir: ['Je suis poli et j’écoute les autres.', 'Être différent est une richesse.', 'Le harcèlement est interdit : j’en parle.'],
            image: 'four hands of different colours joined in a circle',
          },
          lecon: {
            titre: 'Tous différents, tous amis',
            cours: `Aujourd’hui, Yuna arrive dans la classe. Elle ne parle pas bien français. Jade lui sourit et lui montre la cour. Jade est **bienveillante**.

## Être poli
Bonjour, merci, pardon, s’il te plaît. Ces petits mots font plaisir.

## Être différent
Grand ou petit, avec des lunettes, en fauteuil : chacun est différent. C’est une **richesse**. On ne se moque jamais.

## Dire stop
Embêter quelqu’un **encore et encore**, c’est du **harcèlement**. C’est interdit par la loi.

| Si je vois ça | Je peux |
| on m’embête | le dire à un adulte |
| on embête un ami | l’aider et le dire |

!> « C’était pour rire ! » ne suffit pas, si l’autre ne rit pas.

> Je respecte chacun, même différent de moi.`,
          },
          questions: [
            ['Que dis-tu quand on te donne quelque chose ?', ['merci', 'encore', 'non', 'rien'], 0, 'On dit merci : c’est être poli.'],
            ['Se moquer d’un élève qui a des lunettes, c’est respectueux.', ['Vrai', 'Faux'], 1, 'Non, se moquer fait de la peine.'],
            ['Embêter quelqu’un encore et encore, c’est…', ['du harcèlement', 'un jeu', 'de l’amitié', 'un sport'], 0, 'C’est du harcèlement : c’est interdit.'],
            ['Un nouvel élève arrive. Que fais-tu ?', ['je l’accueille', 'je l’ignore', 'je ris de lui', 'je le pousse'], 0, 'On l’accueille et on joue avec lui.'],
            ['Filles et garçons ont les mêmes droits.', ['Vrai', 'Faux'], 0, 'Oui ! Ils sont égaux.'],
            ['Quel mot dit-on quand on bouscule quelqu’un ?', ['pardon', 'merci', 'bonjour', 'bravo'], 0, 'On demande pardon.'],
            ['On embête ton ami tous les jours. Que fais-tu ?', ['je préviens un adulte', 'je ris avec les autres', 'je regarde sans bouger', 'je pars jouer ailleurs'], 0, 'Un adulte peut l’aider.'],
            ['Un garçon peut aimer la danse.', ['Vrai', 'Faux'], 0, 'Oui ! Chacun aime ce qu’il veut.'],
            ['Tom veut raconter son week-end. Que fais-tu ?', ['je l’écoute', 'je chante', 'je le coupe', 'je pars'], 0, 'Écouter, c’est respecter.'],
            ['« C’était pour rire » : est-ce une bonne excuse ?', ['non, si l’autre souffre', 'oui, toujours', 'oui, à la récré', 'oui, si on est ami'], 0, 'Si l’autre a mal, ce n’est pas drôle.'],
            ['Lou oublie sa trousse. Que peux-tu faire ?', ['lui prêter un crayon', 'te moquer', 'le dire partout', 'cacher la tienne'], 0, 'S’entraider, c’est être solidaire.'],
            ['Pour être respecté, il suffit d’être le plus fort.', ['Vrai', 'Faux'], 1, 'Non, le respect ne vient pas de la force.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Attention, danger !',
          axe: 'Vivre ensemble',
          fiche: {
            accroche: 'Je reconnais le danger et j’alerte.',
            retenir: ['Le 112 : les secours, dans toute l’Europe.', 'Je dis qui je suis, où je suis, ce qui se passe.', 'À pied, je traverse sur le passage piéton.'],
            image: 'a red fire truck with a ladder',
          },
          lecon: {
            titre: 'Comment demander de l’aide',
            cours: `Papi est tombé dans l’escalier. Il ne bouge plus. Sami garde son calme et prend le téléphone. Que fait-il ?

## Les numéros à connaître
| Numéro | Pour qui ? |
| 15 | le médecin, le SAMU |
| 17 | la police |
| 18 | les pompiers |
| 112 | tous les secours |

## Que dire ?
1. Je dis mon nom.
2. Je dis **où** je suis.
3. Je dis **ce qui** se passe.
4. J’attends : je ne raccroche pas le premier.

## Les dangers de la route
Je traverse sur le **passage piéton**. Je regarde à gauche, puis à droite.

!> On n’appelle jamais les secours pour faire une blague.

> En cas de danger : j’appelle le 112.`,
          },
          questions: [
            ['Quel numéro marche pour tous les secours ?', ['112', '10', '99', '1000'], 0, 'Le 112 appelle les secours dans toute l’Europe.'],
            ['Le 18, c’est pour qui ?', ['les pompiers', 'la police', 'l’école', 'le magasin'], 0, 'Le 18 appelle les pompiers.'],
            ['On peut appeler les secours pour rire.', ['Vrai', 'Faux'], 1, 'Non, quelqu’un en vrai danger pourrait attendre.'],
            ['Où traverses-tu la rue ?', ['sur le passage piéton', 'au milieu', 'dans un virage', 'en courant'], 0, 'Le passage piéton est fait pour les piétons.'],
            ['Le 15, c’est pour qui ?', ['le SAMU', 'la police', 'les pompiers', 'la mairie'], 0, 'Le 15 appelle le SAMU, les médecins.'],
            ['Avant de traverser, on regarde des deux côtés.', ['Vrai', 'Faux'], 0, 'Oui ! À gauche, puis à droite.'],
            ['Que dis-tu d’abord aux secours ?', ['où je suis', 'ma couleur', 'mon jeu', 'la météo'], 0, 'Sans l’adresse, ils ne peuvent pas venir.'],
            ['Tu vois de la fumée dans la maison. Que fais-tu ?', ['je sors et j’appelle', 'je me cache au lit', 'je cherche le feu', 'j’ouvre tout'], 0, 'On sort vite et on appelle le 18.'],
            ['À vélo, que mets-tu ?', ['un casque', 'un bonnet', 'un sac', 'un manteau'], 0, 'Le casque protège la tête.'],
            ['Quand on appelle les secours, on raccroche le premier.', ['Vrai', 'Faux'], 1, 'Non, on attend que les secours le disent.'],
            ['Un inconnu te propose des bonbons. Tu…', ['refuses et tu pars', 'manges le bonbon', 'le suis partout', 'lui dis ton nom'], 0, 'On dit non et on prévient un adulte.'],
            ['Un produit du placard sent la fraise. Tu…', ['ne le bois pas', 'le bois', 'le goûtes', 'le renverses'], 0, 'Même parfumé, un produit ménager peut empoisonner.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Les symboles de la République',
          axe: 'La République',
          fiche: {
            accroche: 'Marianne, drapeau, devise : la France !',
            retenir: ['La devise : Liberté, Égalité, Fraternité.', 'Marianne est le visage de la République.', 'La fête nationale est le 14 juillet.'],
            image: 'a white stone bust wearing a red Phrygian cap, seen from behind',
          },
          lecon: {
            titre: 'Les signes de la France',
            cours: `Sur le timbre, il y a une dame. Sur la mairie, trois mots. Au-dessus, un drapeau. Ce sont les **symboles** de la République.

## Les symboles
| Symbole | C’est quoi ? |
| le drapeau | bleu, blanc, rouge |
| La Marseillaise | l’hymne |
| Marianne | une femme au bonnet rouge |
| la devise | Liberté, Égalité, Fraternité |

% drapeau France

## La devise
**Liberté** : je peux penser et croire ce que je veux. **Égalité** : la loi est la même pour tous. **Fraternité** : on s’aide.

!> La France est une République : elle n’a plus de roi.

> Liberté, Égalité, Fraternité.`,
          },
          questions: [
            ['Quelle est la devise de la France ?', ['Liberté, Égalité, Fraternité', 'Liberté, Force, Amitié', 'Paix, Travail, Honneur', 'Égalité, Amour, Joie'], 0, 'Elle est écrite sur toutes les mairies.'],
            ['Qui est Marianne ?', ['un symbole de la France', 'une reine de France', 'une chanteuse connue', 'la femme du président'], 0, 'Marianne représente la République.'],
            ['La France a un roi aujourd’hui.', ['Vrai', 'Faux'], 1, 'Non, la France est une République.'],
            ['Que porte Marianne sur la tête ?', ['un bonnet rouge', 'une couronne', 'un casque', 'un foulard vert'], 0, 'C’est le bonnet phrygien.'],
            ['La loi est la même pour tous. C’est…', ['l’égalité', 'la liberté', 'la fête', 'la mairie'], 0, 'Égalité : mêmes droits pour chacun.'],
            ['Le 14 juillet est la fête nationale.', ['Vrai', 'Faux'], 0, 'Oui ! Avec un défilé et des feux d’artifice.'],
            ['S’aider les uns les autres, c’est…', ['la fraternité', 'la liberté', 'l’égalité', 'l’hymne'], 0, 'La fraternité, c’est comme être frères et sœurs.'],
            ['Je peux choisir ma religion, ou n’en avoir aucune. C’est…', ['la liberté', 'l’égalité', 'la fraternité', 'la devise'], 0, 'C’est la liberté de croire ou de ne pas croire.'],
            ['Où lit-on la devise ?', ['sur la mairie', 'sur la lune', 'sur un vélo', 'sur la mer'], 0, 'Elle est gravée sur les mairies et les écoles.'],
            ['Quelle est la langue de la République ?', ['le français', 'l’anglais', 'l’italien', 'le latin'], 0, 'Le français est la langue de la République.'],
            ['Quel est le drapeau français ?\n% drapeau Irlande ; Italie ; France', ['C', 'A', 'B', 'A et B'], 0, 'Bleu, blanc, rouge : c’est le C.'],
            ['Une seule personne décide de tout dans une République.', ['Vrai', 'Faux'], 1, 'Non, les citoyens votent pour choisir.'],
          ],
        },
      ],
    },
  ],
}
