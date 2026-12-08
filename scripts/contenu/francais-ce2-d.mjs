// Français — CE2, lot D : le vocabulaire et la lecture (08/12/2026).
// Programme : BO n° 41 du 31/10/2024 (cycle 2). Règles : docs/primaire-ecriture.md.
// Contrôle : node scripts/primaire-verifier.mjs scripts/contenu/francais-ce2-d.mjs

export default {
  slug: 'francais',
  nom: 'Français',

  titreMigration: 'FRANÇAIS CE2 (D)',

  motif: 'Le primaire, lot CE2 : familles de mots, synonymes et contraires, sens propre et figuré, niveaux de langue, compréhension de texte.',

  blocs: [
    {
      niveaux: ['CE2'],
      positionDepart: 17,
      chapitres: [
        // ------------------------------------------------------------------
        {
          titre: 'Familles de mots, préfixes, suffixes',
          axe: 'Le vocabulaire',
          fiche: {
            accroche: 'Un bout devant, un bout derrière : un nouveau mot !',
            retenir: [
              'Les mots d’une famille ont le même radical : fleur, fleuriste.',
              'Le préfixe est devant : refaire, défaire, impossible.',
              'Le suffixe est derrière : chanteur, maisonnette, jardinier.',
            ],
            image: 'colorful building blocks stacked together with one extra block on each side',
          },
          lecon: {
            titre: 'La machine à fabriquer des mots',
            cours: `Lina aime les fleurs. Elle va chez la fleuriste et rapporte un bouquet fleuri. Tous ces mots ont un morceau en commun.

% famille fleur : fleuriste ; fleurir ; fleuri

## Le radical
Les mots d’une **famille** gardent le même **radical** : ici, fleur.

## Le préfixe : devant
Il s’ajoute devant le radical et change le sens.
| Préfixe | Sens | Exemple |
| re | encore | refaire |
| dé | le contraire | défaire |
| in, im | le contraire | impossible |

## Le suffixe : derrière
- **-eur** : celui qui fait. Un chanteur.
- **-ette** : petit. Une maisonnette.
- **-ier** : le métier. Un jardinier.

!> Attention aux faux cousins ! Le chat et le château ne sont pas de la même famille.

> Une famille de mots garde le radical. Le préfixe va devant, le suffixe derrière.`,
          },
          questions: [
            ['Quel mot est de la famille de « sable » ?', ['sablier', 'salade', 'table', 'sabre'], 0, 'Le sablier contient du sable : même radical.'],
            ['Quel est le préfixe du mot « refaire » ?', ['re', 'fai', 'ref', 'ire'], 0, 'Le préfixe re- est devant le radical : re + faire.'],
            ['« Mer » et « merci » sont de la même famille.', ['Vrai', 'Faux'], 1, 'Non ! Les deux mots se ressemblent, mais « merci » ne parle pas de la mer.'],
            ['Celui qui nage, c’est un ___.', ['nageur', 'nageuse', 'nageait', 'nager'], 0, 'Le suffixe -eur désigne celui qui fait : un nageur.', 'ce2-famille-nageur'],
            ['Lina refait son dessin. Que fait-elle ?', ['Elle le fait encore', 'Elle l’efface', 'Elle le fait mal', 'Elle le range'], 0, 'Le préfixe re- veut dire encore : elle recommence.'],
            ['Quel mot n’est pas de la famille ?\n% texte lait — laitier — laine — laiterie', ['laine', 'lait', 'laitier', 'laiterie'], 0, 'La laine vient du mouton, pas du lait.'],
            ['Quel est le contraire de « possible » ?', ['impossible', 'inpossible', 'dépossible', 'repossible'], 0, 'Devant p, le préfixe in devient im : impossible.'],
            ['Dans « impoli », « im » est un préfixe.', ['Vrai', 'Faux'], 0, 'Oui ! Il est devant le radical « poli » et donne le contraire.'],
            ['Quel est le radical commun de ces mots ?\n% texte dent — dentiste — dentier — dentaire', ['dent', 'iste', 'ier', 'aire'], 0, 'Dent- revient dans chaque mot. Le reste, ce sont des suffixes.'],
            ['Dans « coiffeur », quel est le suffixe ?', ['eur', 'coiff', 'coiffe', 'euse'], 0, 'Le radical est « coiff- » et -eur est le suffixe : celui qui coiffe.'],
            ['Quel mot est de la famille de « terre » ?', ['atterrir', 'terrible', 'terminer', 'tirer'], 0, 'Atterrir, c’est revenir sur terre. Le radical est « terr- ».'],
            ['Quel mot est de la famille de « jardin » ?\n% famille jardin : jardinier ; jardiner ; jardinage', ['jardinet', 'jargon', 'jambon', 'cardinal'], 0, 'Un jardinet est un petit jardin. Le radical « jardin » est dedans.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Synonymes et contraires',
          axe: 'Le vocabulaire',
          fiche: {
            accroche: 'Ne répète pas : trouve un autre mot !',
            retenir: [
              'Deux synonymes veulent dire presque pareil : content, heureux.',
              'Deux contraires disent l’inverse : facile, difficile.',
              'Un synonyme doit aller dans la phrase : relis-la.',
            ],
            image: 'two cartoon teddy bears holding hands, one pink and one blue',
          },
          lecon: {
            titre: 'Les jumeaux et les opposés',
            cours: `Tom écrit : « Ma maison est grande. Ma maison est belle. Ma maison est vieille. » Quelle répétition ! Pour mieux écrire, il cherche d’autres mots.

## Les synonymes
Deux **synonymes** veulent dire presque la même chose.

% texte Ma demeure est vaste. / Mon habitation est jolie.

| Un mot | Un synonyme |
| content | heureux |
| voiture | auto |
| avoir peur | craindre |

## Les contraires
Un **contraire** dit l’inverse.
| Un mot | Son contraire |
| facile | difficile |
| monter | descendre |
| heureux | malheureux |

On en fabrique avec des préfixes : in-, im-, dé-, mal-.

## Bien choisir son mot
Un synonyme garde le sens, mais il ne va pas dans toutes les phrases.

!> On dit « un grand garçon », mais pas « un vaste garçon ». Relis toujours ta phrase !

> Synonymes : presque pareil. Contraires : l’inverse.`,
          },
          questions: [
            ['Quel mot veut dire presque pareil que « joli » ?', ['beau', 'laid', 'froid', 'dur'], 0, 'Joli et beau sont des synonymes.'],
            ['Quel est le contraire de « monter » ?', ['descendre', 'grimper', 'sauter', 'avancer'], 0, 'Monter et descendre disent l’inverse. Grimper est un synonyme.'],
            ['« Gentil » et « méchant » sont des contraires.', ['Vrai', 'Faux'], 0, 'Oui ! Ils disent l’inverse.'],
            ['Quel est le contraire de « heureux » ?', ['malheureux', 'heureusement', 'très heureux', 'content'], 0, 'Le préfixe mal- donne le contraire : malheureux.'],
            ['Quel est le contraire de « ouvrir » ?', ['fermer', 'ouvert', 'couvrir', 'offrir'], 0, 'Ouvrir et fermer disent l’inverse.'],
            ['Quel mot veut dire la même chose que « maison » ?\n% texte Awa habite dans une maison.', ['habitation', 'jardin', 'chambre', 'cabane'], 0, 'Maison et habitation sont des synonymes.'],
            ['Quel mot a le sens inverse de « lourd » ?', ['léger', 'gros', 'dur', 'mou'], 0, 'Un sac lourd pèse beaucoup, un sac léger presque rien.'],
            ['Quel est le synonyme de « avoir peur » ?', ['craindre', 'rire', 'oser', 'fuir'], 0, 'Avoir peur et craindre veulent dire presque pareil.'],
            ['« Utile » et « inutile » sont des synonymes.', ['Vrai', 'Faux'], 1, 'Non ! Le préfixe in- donne le contraire : ils disent l’inverse.'],
            ['Quel mot peut remplacer « fatigué » ?\n% texte Mon frère est très fatigué ce soir.', ['épuisé', 'énervé', 'malade', 'content'], 0, 'Épuisé veut dire très fatigué. Les autres changent le sens.'],
            ['Quel est le contraire de « courageux » ?', ['peureux', 'fort', 'poli', 'joyeux'], 0, 'Un enfant courageux n’a pas peur. Peureux dit l’inverse.'],
            ['Quelle paire est faite de deux contraires ?', ['chaud et froid', 'grand et immense', 'joli et beau', 'vite et rapide'], 0, 'Chaud et froid disent l’inverse. Les autres sont des synonymes.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Sens propre, sens figuré, niveaux de langue',
          axe: 'Le vocabulaire',
          fiche: {
            accroche: 'Une faim de loup : y a-t-il un loup ?',
            retenir: [
              'Sens propre : le vrai sens. Sens figuré : une image.',
              'Il pleut des cordes : il pleut très fort.',
              'Langage familier, courant, soutenu : je choisis selon à qui je parle.',
            ],
            image: 'a small wolf toy sitting at a table with a fork and a napkin',
          },
          lecon: {
            titre: 'Quand les mots font des images',
            cours: `Lina dit à Tom : « J’ai une faim de loup ! » Tom rit : il n’y a pas de loup dans la cuisine. Parfois, les mots disent autre chose que leur sens de tous les jours.

## Le sens propre
C’est le sens de tous les jours. Awa ouvre la porte.

% texte Awa ouvre la porte. / Awa ouvre son cœur.

## Le sens figuré
C’est une image, un autre sens. Awa ouvre son cœur : elle se confie.
| Expression | Sens figuré |
| une faim de loup | très faim |
| un cœur d’or | très gentil |
| il pleut des cordes | il pleut fort |

## Les niveaux de langue
On ne parle pas pareil à un copain et à un directeur. Il y a trois niveaux.
| Familier | Courant | Soutenu |
| un bouquin | un livre | un ouvrage |
| bouffer | manger | se restaurer |

!> Ne prends pas une expression au pied de la lettre : il n’y a pas de corde dans la pluie.

> Je comprends l’image, et je choisis mes mots selon la personne à qui je parle.`,
          },
          questions: [
            ['« Awa a un cœur d’or. » Que veut dire cette phrase ?', ['Awa est très gentille', 'Awa a un cœur en métal', 'Awa est malade', 'Awa est très riche'], 0, 'Un cœur d’or est une image : Awa est très gentille.'],
            ['« Tom a un chat dans la gorge. » Que lui arrive-t-il ?', ['Il a la voix enrouée', 'Il a un chat caché', 'Il aime les chats', 'Il a mal au ventre'], 0, 'C’est une image : sa voix est enrouée, il ne peut pas bien parler.'],
            ['« Il pleut des cordes » veut dire qu’il pleut beaucoup.', ['Vrai', 'Faux'], 0, 'Oui ! C’est le sens figuré : il pleut très fort.'],
            ['Quel mot est du langage familier ?', ['bouquin', 'livre', 'ouvrage', 'texte'], 0, 'Un bouquin, c’est un livre, mais en langage familier.'],
            ['Quelle phrase est au sens propre ?', ['Lou ouvre la porte.', 'Lou ouvre son cœur.', 'Lou a la main verte.', 'Lou tombe des nues.'], 0, 'Lou ouvre vraiment une porte : c’est le sens propre.'],
            ['Quel mot est du langage courant ?\n% texte rigoler — rire — s’esclaffer', ['rire', 'rigoler', 's’esclaffer', 'sourire'], 0, 'On dit « rire » tous les jours. Rigoler est familier.'],
            ['« Il fait un froid de canard. » Il fait…', ['très froid', 'doux', 'un peu frais', 'chaud'], 0, 'Un froid de canard est une image : il fait très froid.'],
            ['« Je rigole » est du langage soutenu.', ['Vrai', 'Faux'], 1, 'Non ! Rigoler est familier. En langage courant : je ris.'],
            ['Quelle phrase est du langage soutenu ?', ['Veuillez vous asseoir.', 'Assieds-toi !', 'Pose-toi là.', 'Viens là, vite.'], 0, '« Veuillez » est une façon très polie de parler.'],
            ['Que veut dire la dernière phrase ?\n% texte À la cantine, Inès prend trop de frites. / Elle a les yeux plus gros que le ventre.', ['Elle prend trop à manger', 'Elle a de gros yeux', 'Elle a mal au ventre', 'Elle n’a plus faim'], 0, 'Elle a pris plus de frites qu’elle ne peut en manger.'],
            ['Quelle phrase est au sens figuré ?', ['Lina est une vraie perle.', 'Lina cherche une perle.', 'Lina a une perle au cou.', 'Lina perd sa perle.'], 0, 'Une vraie perle, c’est une personne précieuse : une image.'],
            ['Quelle phrase est en langage familier ?', ['J’ai trop la trouille !', 'J’ai très peur.', 'Je suis effrayé.', 'Je crains cela.'], 0, '« La trouille » est un mot familier pour dire la peur.'],
          ],
        },

        // ------------------------------------------------------------------
        {
          titre: 'Comprendre un texte',
          axe: 'La lecture',
          fiche: {
            accroche: 'Deviens un détective de la lecture !',
            retenir: [
              'Je cherche : qui, où, quand, quoi, pourquoi.',
              'Je cherche des indices pour deviner ce qui n’est pas écrit.',
              'Je vérifie dans le texte avant de répondre.',
            ],
            image: 'a magnifying glass resting on an open storybook with little footprints',
          },
          lecon: {
            titre: 'Le détective de la lecture',
            cours: `Lina lit ce petit texte sans se presser.

% texte Mercredi, Sami entend un drôle de bruit dans la cave. / Il prend sa lampe et descend. / Deux petits yeux brillent derrière une caisse. / « Miaou ! » Sami sourit.

## Les réponses écrites
- **Qui ?** Sami.
- **Où ?** Dans la cave.
- **Quand ?** Mercredi.

## Les réponses cachées
Qui est derrière la caisse ? Le texte ne le dit pas. Cherche les **indices** : les yeux qui brillent, le « miaou ».

~ deux yeux → miaou → un chat

## L’ordre et la cause
Pour l’ordre, cherche d’abord, puis, enfin. Pour la cause, cherche « parce que ».

!> Ne devine pas au hasard. Montre du doigt le mot qui t’aide.

> Je lis, je cherche les indices, et je vérifie dans le texte.`,
          },
          questions: [
            ['Où marchent Lou et Tom ?\n% texte Lou et Tom marchent dans la forêt. / Il fait nuit. / Tom allume sa lampe. / Lou tient la main de Tom très fort.', ['dans la forêt', 'sur la plage', 'en ville', 'dans un parc'], 0, 'Le texte dit : ils marchent dans la forêt.'],
            ['Que veut faire Zoé samedi ?\n% texte Samedi, Zoé veut faire un gâteau. / Elle casse deux œufs et ajoute de la farine. / Puis elle mélange. / Enfin, elle met le plat au four.', ['un gâteau', 'une tarte', 'des crêpes', 'du pain'], 0, 'Le texte dit : Zoé veut faire un gâteau.'],
            ['Qui est Biscotte ?\n% texte Sami rentre de l’école. / Sa chienne Biscotte saute et aboie. / Elle remue la queue très vite. / Sami lui donne un biscuit.', ['la chienne de Sami', 'la sœur de Sami', 'la maîtresse', 'une voisine'], 0, 'Biscotte est « sa chienne » : la chienne de Sami.'],
            ['Jade sort avec sa luge.\n% texte Jade ouvre sa fenêtre. / Tout est blanc dehors. / Elle enfile ses bottes et ses gants. / Puis elle sort avec sa luge.', ['Vrai', 'Faux'], 0, 'Oui ! Le texte dit : elle sort avec sa luge.'],
            ['Pourquoi Adam reste-t-il dans sa chambre ?\n% texte Adam voudrait jouer au foot dans la cour. / Mais il pleut très fort. / Alors il reste dans sa chambre avec un livre.', ['Il pleut très fort', 'Il est puni', 'Il a sommeil', 'Il n’aime pas le foot'], 0, 'Il pleut très fort : c’est la cause, elle est dans le texte.'],
            ['Qui invite Awa à jouer ?\n% texte À la récré, Awa est seule près du mur. / Personne ne joue avec elle. / Soudain, Inès lui lance un ballon : « Viens ! » / Awa sourit.', ['Inès', 'Zoé', 'la maîtresse', 'Tom'], 0, 'Inès lance un ballon à Awa et lui dit : « Viens ! »'],
            ['Pourquoi Lou tient-elle la main de Tom ?\n% texte Lou et Tom marchent dans la forêt. / Il fait nuit. / Tom allume sa lampe. / Lou tient la main de Tom très fort.', ['Elle a un peu peur', 'Elle a très faim', 'Elle veut jouer', 'Elle est fatiguée'], 0, 'Il fait nuit dans la forêt : elle serre sa main, elle a peur.'],
            ['Que fait Zoé juste avant de mettre le plat au four ?\n% texte Samedi, Zoé veut faire un gâteau. / Elle casse deux œufs et ajoute de la farine. / Puis elle mélange. / Enfin, elle met le plat au four.', ['Elle mélange', 'Elle casse les œufs', 'Elle ajoute la farine', 'Elle mange le gâteau'], 0, 'Puis elle mélange, et enfin elle met le plat au four.'],
            ['Comment est Biscotte quand Sami arrive ?\n% texte Sami rentre de l’école. / Sa chienne Biscotte saute et aboie. / Elle remue la queue très vite. / Sami lui donne un biscuit.', ['contente', 'triste', 'fâchée', 'malade'], 0, 'Elle saute et remue la queue : elle est contente de le voir.'],
            ['Quelle saison est-ce ?\n% texte Jade ouvre sa fenêtre. / Tout est blanc dehors. / Elle enfile ses bottes et ses gants. / Puis elle sort avec sa luge.', ['l’hiver', 'l’été', 'l’automne', 'le printemps'], 0, 'Tout est blanc, il y a une luge et des gants : c’est l’hiver.'],
            ['Adam joue au foot dans la cour.\n% texte Adam voudrait jouer au foot dans la cour. / Mais il pleut très fort. / Alors il reste dans sa chambre avec un livre.', ['Vrai', 'Faux'], 1, 'Non ! Il voudrait jouer, mais il reste dans sa chambre.'],
            ['Pourquoi Awa sourit-elle à la fin ?\n% texte À la récré, Awa est seule près du mur. / Personne ne joue avec elle. / Soudain, Inès lui lance un ballon : « Viens ! » / Awa sourit.', ['Elle n’est plus seule', 'Elle a gagné', 'Elle a un cadeau', 'Elle a faim'], 0, 'Inès l’invite à jouer : Awa n’est plus seule, elle est contente.'],
          ],
        },
      ],
    },
  ],
}
