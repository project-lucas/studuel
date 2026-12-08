# Écrire un chapitre du primaire (CP → CM2)

Un lot = un fichier `scripts/contenu/<matiere>-<classe>-<lettre>.mjs`. Modèle à suivre : `scripts/contenu/maths-cm2.mjs` (le lire en entier, il est court). Contrôle obligatoire, jusqu'à « 0 problème » :

```
node scripts/primaire-verifier.mjs scripts/contenu/<fichier>.mjs
```

## 1. La forme d'un fichier

```js
export default {
  slug: 'maths', nom: 'Maths',
  titreMigration: 'MATHS CM2 (A)',
  motif: 'Le primaire, lot CM2.',
  blocs: [{
    niveaux: ['CM2'],
    positionDepart: 1,          // rang du premier chapitre du fichier, donné dans la consigne
    chapitres: [{
      titre: 'Comparer des fractions',      // unique dans la classe, mot pour mot celui de la consigne
      axe: 'Fractions',                      // le domaine, donné dans la consigne
      fiche: {
        accroche: 'Une phrase qui donne envie (60 caractères au plus).',
        retenir: ['Trois choses', 'à retenir,', '90 caractères au plus chacune.'],
        image: 'a round chocolate tart cut in four slices, one slice pulled out',  // en anglais : UN objet simple, sans texte ni visage humain
      },
      lecon: { titre: 'Un titre malin, 45 caractères au plus', cours: `…` },
      questions: [ /* 12 */ ],
    }],
  }],
}
```

Apostrophes courbes ’ dans tous les textes (jamais ' : elle casse le fichier). Le cours est entre accents graves. Tutoiement.

## 2. Les règles, par classe

| | CP, CE1 | CE2 | CM1, CM2 |
|---|---|---|---|
| Phrase | 10 mots au plus | 15 mots au plus | courte |
| Cours | 60 à 130 mots | 90 à 190 mots | 130 à 290 mots |
| Sections `##` | 2 ou 3 | 3 | 3 à 5 |
| Énoncé | 60 caractères | 90 caractères | 130 caractères |
| Réponse | un nombre ou un mot | 25 caractères | 45 caractères |

- **Partir d'une scène vécue** (la cantine, la récré, un goûter, un match, un animal), jamais d'une définition. Une idée par section. Le mot du programme est donné avec son sens.
- **Prénoms variés** : Inès, Tom, Lina, Yanis, Zoé, Sami, Noé, Jade, Adam, Lou, Malo, Awa.
- **CP et CE1 : Marcel lit tout à voix haute.** Relire à voix haute : pas d'abréviation, pas de parenthèse, pas d'inversion (« Combien il reste de billes ? » se dit « Il reste combien de billes ? »).
- Rester dans le **programme de la classe**, rien de l'année d'après. Programmes officiels : `assets-sources/primaire/programmes/*.txt` (chercher le passage avec grep, ne pas lire en entier).
- **Français de France irréprochable**, ton joyeux, jamais bébé. Une seule bonne réponse possible.

## 3. Le cours

Marqueurs, un par ligne : `## Section` · `**mot important**` · `- puce` · `1. étape` · `= calcul ou formule` (cadre) · `!> erreur classique` (un par cours) · `> à retenir` (un par cours, à la fin) · `~ étape → étape → étape` (chaîne) · tableau `| a | b |`, première ligne = titres, pas de ligne `|---|` (2 à 4 colonnes) · `% figure` (dessin, voir 5).

**Au moins 2 figures par cours** (1 suffit en français). Elle remplace une explication, elle ne la décore pas.

## 4. Les 12 questions

`['Énoncé ?', ['bonne', 'fausse', 'fausse', 'fausse'], 0, 'Explication.']` ou `['Affirmation.', ['Vrai', 'Faux'], 0, 'Explication.']`

- Les **6 premières** = Débutant (une seule chose à faire) ; les **6 suivantes** = Intermédiaire (un problème, deux étapes, un piège).
- Dans chaque moitié : 1 ou 2 vrai/faux (autant de vrais que de faux dans le chapitre), au plus 1 texte à trou, **1 ou 2 questions à figure** (maths et conjugaison de l'image : oui ; jamais de figure qui donne la réponse).
- La bonne réponse est toujours écrite **en premier** (index 0) : l'app mélange. Pour un vrai/faux : 0 = Vrai, 1 = Faux.
- Une fausse réponse = une **erreur qu'un élève fait vraiment** (oublier la retenue, confondre a et à). Jamais de réponse absurde, jamais « aucune », jamais deux réponses acceptables. Les quatre réponses ont la même longueur à peu près.
- **Recalculer chaque résultat** avant de l'écrire.
- L'explication (140 caractères au plus) redonne le calcul ou la règle, elle encourage, elle ne gronde pas. Interdit d'écrire « la première réponse ».
- Texte à trou : `___` (un seul), 4 réponses, et un 5e élément, une clé unique : `['Le chat ___ du lait.', ['boit', 'bois', 'boient', 'boivent'], 0, '…', 'cm2-present-boit']`.
- Question à figure : l'énoncé, un saut de ligne `\n`, puis la figure : `['Quelle fraction est coloriée ?\n% fraction disque 3/4', …]`.
- Pas de question qui renvoie au cours (« dans l'exemple ») : elle peut tomber seule.

## 5. Les figures

Une ligne `% nom réglages` dans le cours (sans le `%`, rien ne se dessine). Plusieurs dessins se séparent par `;` et reçoivent une lettre A, B, C… Nombres à virgule française.

| À écrire | Ce que ça dessine |
|---|---|
| `% fraction disque 3/4` · `% fraction barre 1/2 ; 2/4 ; 3/6` · `% fraction disque 5/3 légende` | parts coloriées (dénominateur ≤ 12) ; `légende` écrit la fraction |
| `% droite 0 10 1 nombres : 7` · `% droite 2 3 0,1 : 2,4=A 2,75` · `% droite 0 2 1/4 : 3/4` | droite graduée : début, fin, pas ; après `:` les points (`valeur` ou `valeur=étiquette`) ; `nombres` écrit tous les nombres (22 graduations au plus) |
| `% blocs 243` | cubes, plaques, barres, unités (jusqu'à 9 999) |
| `% boite 7+3` | boîte de dix cases, deux couleurs (20 au plus) |
| `% objets pomme 3x4` · `% objets bille 8` · `% objets oeuf 10-3` · `% objets fleur 4+3` | des objets à compter (30 au plus). Noms : pomme bille oeuf crayon bonbon etoile fleur cookie ballon poisson voiture livre fraise canard cadeau gateau chaton bougie lapin maison soleil lune bateau chapeau cle avion citron sapin couronne tortue souris velo parapluie robe poire cochon chien vache poule arbre abeille papillon main oeil oreille banane pain lait pull chaussure goutte glacon feu carotte |
| `% numeration 5 209` · `% numeration 43,12` | tableau de numération |
| `% horloge 3:30 ; 10:05` | horloges à aiguilles |
| `% monnaie 20€ 5€ 2€ 1€ 50c 20c 5c` | billets et pièces |
| `% regle 7` · `% regle 2 5,5` | règle avec un trait à mesurer (12 cm au plus) |
| `% balance 3 kg : 1 kg ; 2 kg` · `% balance melon > fraise` | balance : à gauche `:` à droite (étiquettes libres, ou un nom d'objet de la liste ci-dessus : il est dessiné) ; `>` penche à gauche (plus lourd), `<` à droite |
| `% scene 3x2 : chaton a1 ; pomme b2` | objets (mêmes noms que ci-dessus) dans des cases : lettre = colonne, chiffre = ligne en partant du bas (6x4 au plus ; `repère` écrit les noms) |
| `% traits 4 ; 9 ; 6` | bandes A, B, C à comparer à l'œil (12 au plus) |
| `% file rouge bleu carré-vert ?` | jetons qui se suivent depuis la flèche de départ (couleur, ou carré-/rond-/triangle-couleur ; `?` = à trouver ; 20 au plus) |
| `% verre 3/4 : 1 L` | verre doseur rempli |
| `% forme carré ; triangle rectangle ; losange` · `% forme rectangle : 6 cm, 4 cm` · `% forme cercle : rayon 3 cm` | figures planes : carré, rectangle, triangle, triangle rectangle, triangle isocèle, triangle équilatéral, losange, trapèze, parallélogramme, pentagone, hexagone, cercle ; ajouter ` nu` pour cacher les codages |
| `% solide cube ; pavé ; pyramide ; prisme ; cylindre ; cône ; boule` | solides |
| `% angle 40 ; 90 ; 130` | angles en degrés |
| `% droites parallèles ; perpendiculaires ; sécantes` | paires de droites |
| `% grille 8x5 : b1-c3 b4 \| v` · `% grille 6x4 repère : b2 / d3` | quadrillage : cases coloriées (lettre = colonne, chiffre = ligne en partant du bas) ; `/` change de couleur ; `\| v` ou `\| h` = axe de symétrie ; `repère` écrit lettres et chiffres |
| `% chemin 5x4 : a1 D D H B G` | déplacement sur quadrillage (Droite, Gauche, Haut, Bas) |
| `% diagramme Lundi=4 ; Mardi=7` · `% courbe 8h=12 ; 10h=15` | diagramme en barres, courbe (8 valeurs au plus) |
| `% schema 35 : 20 ; ?` · `% schema ? : 12 ; 12 ; 12` | schéma en barre : le tout `:` les parties |
| `% sac rouge=3 ; bleu=5` · `% roue rouge=2 ; bleu=5` | boules dans un sac, roue (rouge bleu vert jaune violet orange) |
| `% phrase [Le chat\|sujet] [mange\|verbe] [une souris\|COD].` | phrase découpée et étiquetée |
| `% mot ch[ou]ette ; cha(t)` | un son mis en couleur `[ ]`, une lettre muette grisée `( )` |
| `% syllabes cha-peau ; ba-na-ne` | mots coupés en syllabes |
| `% famille dent : dentiste ; dentaire ; dentifrice` | famille de mots, le radical en couleur |
| `% image lapin` · `% image sapin ; lapin ; lune` · `% image sapin ; lapin : lapin` | une image à nommer, ou 2 à 4 images A, B, C, D (mêmes noms que les objets) ; après `:` le mot à lire |
| `% texte Léo a un chat. / Il est noir.` | un petit texte à lire seul (la voix ne dit pas les figures) ; `/` va à la ligne |
| `% carte monde` · `% carte monde-afrique` · `% carte france-loire` | une vraie carte. Noms : monde (continents nommés), monde-muet, monde-oceans (nommés) ; un continent en violet : monde-afrique, monde-amerique, monde-asie, monde-europe, monde-oceanie ; un océan caché sous « ? » : monde-atlantique, monde-pacifique, monde-indien ; monde-france, monde-climats, monde-villes, monde-colomb, monde-triangle ; france-fleuves (nommés) ; un fleuve en violet : france-seine, france-loire, france-garonne, france-rhone, france-rhin ; france-reliefs, france-villes, france-regions, france-mers (nommés) ; europe-ue (l'Union européenne en bleu), europe-france (la France et ses voisins). L'Antarctique n'est pas sur la carte. |
| `% frise 1492 = Colomb en Amérique ; 1789 = La Révolution` | frise du temps, de haut en bas : date ou période `=` ce qui s'y passe (2 à 7 lignes) |
| `% cycle œuf ; chenille ; chrysalide ; papillon` | un cycle en rond avec des flèches (3 à 6 étapes, 18 lettres au plus) |
| `% chaine herbe → lapin → renard` | chaîne alimentaire (la flèche veut dire « est mangé par ») |
| `% circuit fermé` · `% circuit ouvert` | circuit électrique : pile, interrupteur, lampe allumée ou éteinte |
| `% thermometre 20` · `% thermometre -5 ; 37` | thermomètres, de −20 à 50 °C |
| `% planche volcan` | une planche légendée, comme dans un manuel : systeme-solaire, saisons, jour-nuit, lune, ombre, volcan, digestion, circulation, plante, eau (le cycle de l'eau), chateau, bras (os et muscle), relief, visage, instruments, orchestre |
| `% portee do ré mi` · `% portee ? sol mi do` | des notes sur la portée (do ré mi fa sol la si do2) ; `?` cache les noms |
| `% drapeau France` · `% drapeau France ; Royaume-Uni` | drapeaux : France, Italie, Irlande, Belgique, Allemagne, Pays-Bas, Royaume-Uni, Europe |

(Dans le fichier, `\|` s'écrit simplement `|`.) Toutes les figures en vrai : `/dev/primaire/figures`.

## 5 bis. L'anglais

Une voix ANGLAISE lit l'anglais, la voix française lit le reste. Pour qu'elle le sache :
- **tout mot ou phrase en anglais s'écrit entre guillemets anglais** “ ” dans le cours, les énoncés et les explications : « Que veut dire “cat” ? », « “It is a dog” veut dire : c'est un chien. » ; le français garde « ». Dans un tableau, chaque case anglaise aussi : `| “red” | rouge |`. Jamais de mot anglais sans ses guillemets.
- **les réponses** s'écrivent SANS guillemets. Elles sont lues en anglais si l'énoncé contient « en anglais » (« Comment dit-on « chat » en anglais ? », « Qu'est-ce que c'est, en anglais ? » + `% image chaton`), commence par `Complète “` (« Complète “My name ___ Tom.” »), contient « Que réponds-tu » ou « Quelle phrase anglaise » ; sinon elles sont lues en français (« Que veut dire “dog” ? »).
- pas d'orthographe anglaise piégée avant le CM1 : on reconnaît, on comprend, on répond. Anglais britannique.

## 6. Ce que Marcel ne lit pas (CP, CE1)

La voix lit l'énoncé puis les réponses, jamais une figure. Elle ne lit PAS les réponses quand ce serait donner la solution : question avec `% image` ou `% mot`, énoncé qui commence par « Lis » ou « Comment on écrit », texte à trou sans nombre. Un mot à deviner ne doit donc jamais être dans l'énoncé de ces questions-là.
