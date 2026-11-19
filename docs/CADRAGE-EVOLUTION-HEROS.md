# CADRAGE — L'ÉVOLUTION DU HÉROS (13/11/2026)

> Décidé avec Lucas le 13/11/2026. Le MODÈLE est fait le jour même (§ 10) ;
> rien n'est en production. Chaque phase se livre
> seule, et chacune commence par UN modèle montré à Lucas avant la série
> (règle « un modèle avant la série »).

## 0. L'idée

Lucas voulait d'abord que l'élève PERSONNALISE son avatar : plus il y passe
de temps, plus il s'attache à son personnage. On en a tiré une règle plus
juste :

**L'attachement vient du temps passé, pas des combinaisons possibles.**
Un éditeur de visage, on y passe cinq minutes le premier jour et plus jamais.
Un héros qui GRANDIT avec l'élève, un familier qu'il fait éclore, une chambre
qui se remplit de ses exploits : il y revient chaque semaine.

**Le héros raconte le parcours de l'élève.** Trois choses grandissent, chacune
avec un effort différent :

| Ce qui grandit | Avec quoi | Ce que ça dit |
|---|---|---|
| Le **héros** (sa tenue, par stades) | le niveau | « j'ai travaillé longtemps » |
| Le **familier** (œuf → forme rare) | la série | « je viens tous les jours » |
| La **chambre** (trophées, diplômes) | les exploits | « j'ai réussi ça » |

Plus une **garde-robe** légère (couleurs, couvre-chefs) pour le goût de chacun.

## 1. Ce qu'on NE fait pas, et pourquoi

**Pas de créateur de personnage pièce par pièce.** Un héros paraît sur
12 images (scène, visage, deux humeurs, bureau, sept poses de combat) et tout
ce que l'élève choisit doit se voir sur les douze, sinon il ne se retrouve
pas en duel. 6 peuples × 2 genres × 6 coiffures × 6 couleurs × 8 tenues
≈ 3 500 combinaisons × 12 ≈ **41 000 images**, et le même visage tenu sur
41 000 tableaux peints est impossible. Le pièce par pièce marche en vectoriel
(Duolingo, l'ancien DiceBear de `lib/avatar.ts`, abandonné parce qu'il faisait
bas de gamme à côté du peint) ; Brawl Stars, Clash Royale et Genshin ne font
pas assembler un visage.

**Flow ne dessine pas pendant que l'élève joue** : l'app n'y a pas accès. Tout
est dessiné à l'avance, dans le Flow de Lucas (règle du 12/11 : toutes les
illustrations dans Flow).

**Pas de skins pour l'instant** : un skin et un stade changent tous deux la
tenue, donc chaque skin devrait exister dans les quatre stades
(540 × 4 images). Les stades font déjà ce travail ; on en reparle après.

## 2. Les règles (valent pour les quatre phases)

1. **On ne recule jamais.** Comme la ligue : une défaite, une série cassée,
   une absence ne retirent rien. Le familier s'ENDORT, il ne meurt pas — pas
   de culpabilité pour des 11-18 ans.
2. **Le prochain palier est toujours visible** : « Ta cape dans 3 niveaux ».
3. **Chaque étape est une fête** : la fête de niveau (`RecompensesNiveau`,
   section « Débloqué ») gagne « Ton héros évolue » ; l'éclosion a son écran.
4. **Les autres le voient** : rival en duel, ligue, amis, fiche du joueur.
5. **Ça se gagne, ça ne s'achète pas.** Stades, familier et trophées ne
   s'achètent jamais, même en Studuel+. Seule la garde-robe pourra se vendre
   en gemmes (et rien en euros sur la version Play, `estAppPlay()`).
6. **Aucun effet sur les points.** Le familier en duel, le stade du héros : de
   la peau, comme aujourd'hui (« la peau ne décide d'aucun point »).
7. **Le passé compte.** Un élève niveau 30 ouvre l'app et trouve d'un coup son
   héros au bon stade et ses trophées sur l'étagère (rattrapage d'après la
   base) — sinon on lui vole son histoire.
8. **Le stade appartient au COMPTE, pas au héros.** Changer de héros au
   vestiaire garde le stade, le familier et les trophées. D'où : tous les
   stades pour les quinze héros.
9. **Lisible en petit.** On voit surtout le héros en vignette (bandeau,
   ligue, amis) : le stade doit se lire sur le VISAGE recadré (col, cape,
   bijou), pas seulement en pied sur `/joueur`.
10. **Les grands.** Un œuf plaît en 6e ; en terminale ou en PASS, peut-être
    pas : le familier peut se cacher (réglage), et sa forme reste sobre.

## 3. Phase 0 — les verdicts de Lucas (prérequis)

**Tranchée le 13/11/2026** :
- chambres **de JOUR** → les 14 chambres encore de nuit sont à repeindre
  au jour (recette du modèle `elfe-rodeur`, `docs/journal/moi.md`) avant les
  trophées ;
- les **17 boss** du 12/11 sont **validés** tels quels ;
- les stades : **Recrue · Apprenti · Champion · Légende**, on dit « la
  tenue » (« Ta tenue de Champion »).

Ce qui était posé :

| Question | Pourquoi ça bloque |
|---|---|
| Les chambres : **jour ou nuit** ? (modèle jour sur `elfe-rodeur` seulement, `/dev/joueur`) | la chambre des exploits se pose dessus ; « jour » = 14 chambres à repeindre d'abord |
| Les **17 boss** du 12/11 : validés ? | leurs trophées iront sur l'étagère |
| Les **mots** : nom des stades, du familier, de la chambre | « Rang » est DÉJÀ pris par la division de ligue (et `CADRAGE-AMBIANCE` § 7.3 propose « Division → Rang ») ; les stades doivent avoir un autre mot |

Proposition pour les mots (à trancher) : les stades s'appellent **la tenue**
(« Ta tenue d'Apprenti »), alignés sur les titres de niveau déjà en place
(`lib/wallet.ts`) — **Recrue · Apprenti · Champion · Légende**. Seuils
proposés, à caler sur le rythme réel d'XP : niveau 1 · 5 · 12 · 25.

## 4. Phase 1 — la chambre des exploits

*≈ 40 images · ½ soirée de dessin · 3-4 jours de code*

- **Modèle** : la chambre du Rôdeur avec trois trophées, un diplôme, une
  bannière → verdict → série.
- **Les objets, tous gagnés** :
  - un **trophée par gardien** vaincu (17, dans le dessin du prof) ;
  - un **diplôme** par annale finie (un modèle, la matière écrite dessus) ;
  - un **livre doré** par matière maîtrisée ;
  - la **bannière** de la meilleure division atteinte ;
  - la **lampe** du record de série (elle brûle plus fort).
- **Pose** : les 15 chambres ont la fenêtre, le bureau, la lampe et le sol au
  même endroit (figés le 01/11) → des emplacements fixes en % de la scène,
  comme la feuille punaisée (`FicheBureau`, `cqw`).
- **Rattrapage** : lu en base (victoires de gardiens, annales finies,
  divisions, record de série) à la première ouverture.
- **Visite** : la chambre d'un ami depuis sa fiche de joueur (`fiche_joueur`).

## 5. Phase 2 — l'œuf et le familier

*≈ 160 images (8 familiers × 4 stades × ~5 poses) · 1-2 soirées · 1 semaine de code*

- **J1** : l'élève reçoit un œuf (il choisit parmi quelques-uns ?). **J3 de
  série** : éclosion (écran à part). Puis trois stades jusqu'à une **forme
  rare à 30 jours**.
- Prolonge `lib/compagnon.ts` (la flamme qui grandit déjà avec la série) : à
  décider si la flamme DEVIENT le familier ou s'efface devant lui.
- **Absence** : il s'endort ; le gel de série le protège.
- **La raison de revenir** : l'app n'envoie pas de notifications → le
  **courrier** prend le relais à l'ouverture (« Ton œuf a bougé cette
  nuit… »), lettre versée par le serveur comme les autres (602).
- **En duel** : à côté du héros, sans effet ; dans la chambre ; en vignette ?
- **Réglage** « cacher mon familier ».

## 6. Phase 3 — les stades du héros

*≈ 540 images (15 héros × 12 images × 3 nouveaux stades) · 4-5 soirées · 1 semaine de code*

- **Modèle** : UN héros dans ses quatre stades, sur ses douze images →
  verdict → les quinze. Flow garde bien le même héros quand on change sa
  tenue ; recalage de chaque image sur l'ancienne avant `public/` (le modèle
  fait glisser).
- Recrue = la tenue d'aujourd'hui ; Apprenti = cape, arme meilleure ;
  Champion = armure, détails dorés ; Légende = aura, tenue de cérémonie.
- **Visage recadré** refait par stade (`scripts/heros-eleves.mjs --visages`),
  humeurs de victoire et défaite aussi.
- **Fête** « Ton héros évolue » dans le Level Up ; prochain stade affiché.
- **Rattrapage** du stade d'après le niveau actuel.

## 7. Phase 4 — la garde-robe

*≈ 60 images · 1 soirée · 1 semaine de code*

- **Couleurs** (tenue, cheveux) : sans Flow. Un masque par image tiré par
  script (~720 : 15 héros × 12 images × 4 stades), l'app recolore sous le
  masque (filtre fixe, jamais animé). Les peuples gardent leur peau.
- **Couvre-chefs** (chapeau, capuche, lunettes…) : 20 objets × 3 angles. La
  couche RISQUÉE : le chapeau doit tomber juste sur les sept poses de combat
  → un point de calage de la tête par image, et un modèle sur un héros avant
  la série.
- Les champs `equipment` / `banner` d'`AvatarConfig` (`lib/avatar.ts`) et la
  boutique « Pour ton profil » existent déjà : on s'y branche.

## 8. En parallèle, tout du long

- **Un seul composant** qui compose le héros (stade, couleurs, couvre-chef,
  familier) partout où il paraît : bandeau, ligue, amis, duel, combat de boss,
  `/joueur`, onboarding — à la place des appels épars d'aujourd'hui
  (`AvatarRender`, `AvatarRang`, `Combattant`, `DecorBureau`…).
- **Une migration** : ce que l'élève possède (garde-robe), son familier
  (espèce, date d'éclosion), ses exploits s'ils ne se lisent pas déjà
  ailleurs. RLS, ON DELETE CASCADE (règle du légal), inscrite dans
  `lib/sante.ts` et la sonde.
- **Les images sur R2** : ~800 images ≈ 30-40 Mo, au-delà du budget de
  `public/` (30 Mo). Même chemin que les fiches et les annales.
- **La mesure** (`lib/evenements*`) : retour à J7 et J30 avant et après,
  visites de chambres, éclosions, temps au vestiaire. Avec une vingtaine de
  comptes, une tendance, pas une preuve.

## 9. Le total

| | |
|---|---|
| Images dans Flow | **≈ 800** |
| Dessin | **7 à 9 soirées** (≈ 100-150 images gardées par soirée, mesuré le 12/11) |
| Code | **4 à 5 semaines** |
| Ordre | phase 0 → chambre → familier → stades → garde-robe |

## 10. Le modèle du 13/11/2026 (verdict de Lucas attendu)

Aperçu : `/dev/evolution` (`?vue=chambre|familier|tenue|garde-robe`). Tout a été
dessiné dans Flow (compte Ultra potierlucas77, Nano Banana 2.1), planches sur
fond blanc détourées par `scripts/evolution-detourer.mjs`, rangées dans
`public/images/evolution/` par `scripts/evolution-modele.mjs` (0,85 Mo ; sources
`assets-sources/evolution-heros/`).

- **Les chambres de jour** : les 14 repeintes au jour avec le Rôdeur en 3e
  référence, recalées par les contours (toutes à 0/0), servies (`*-jour.webp`) ;
  les chambres de nuit des héros rangées dans
  `assets-sources/joueur/bureau/heros/nuit-public-retire-2026-11-13/`.
- **La chambre des exploits** : une VITRINE de 2 × 4 cases posée sur le
  plancher, sous la feuille punaisée (ses pieds sortent de la scène) ; trois
  trophées-bustes (Grammatork, Mme Guerre, Plasma), le fanion de division avec
  le blason du rang dans son rond, la coupe du record de série, le livre doré,
  le diplôme ; touchés, ils disent ce qu'ils racontent. Logique :
  `lib/evolution/vitrine.ts` (gardiens d'abord, un seul fanion et une seule
  coupe, « +N » au-delà de huit).
- **Le familier** : trois espèces au choix — Braise (dragon de feu), Plume
  (chouette des étoiles), Givre (renard des neiges) — en œuf · bébé · jeune ·
  adulte (jour 1 · 3 · 10 · 30, sur la MEILLEURE série) ; il s'endort sans
  série (désaturé, « z »), assis sur le bureau à droite du livre.
  `lib/evolution/familier.ts`.
- **La tenue** : le Rôdeur en Recrue (sa scène d'aujourd'hui), Apprenti (cape
  brodée), Champion (épaulières et fermoir d'or), Légende (couronne de laurier,
  aura) ; seuils 1 · 5 · 12 · 25, « Ta tenue d'Apprenti dans 3 niveaux ».
  `lib/evolution/tenue.ts`. ⚠️ **En vignette (36 px), Recrue, Apprenti et
  Champion se confondent** : seule la Légende se lit. Pour tenir la règle 9, la
  série devra marquer le HAUT du buste (col, capuche, bijou au front), pas les
  épaules.
- **La garde-robe** : six couvre-chefs (bonnet, chapeau de mage, tricorne,
  couronne, laurier, lunettes) posés à la main sur le visage recadré. Sur un
  héros à capuche, un chapeau par-dessus fait collage : il faudra soit un
  visage sans capuche, soit des couvre-chefs dessinés sur chaque héros.

**À trancher par Lucas** : l'espèce (ou les trois au choix de l'élève),
l'emplacement de la vitrine, la lisibilité des tenues, la suite de la
garde-robe.
