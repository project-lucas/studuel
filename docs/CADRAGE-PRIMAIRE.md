# Cadrage : le primaire, du CP au CM2

> Lancé le 08/12/2026, écrit EN ENTIER le 08/12/2026 (Lucas : « terminer le CP au CM2 […] tout le programme, super carré »).
> Les 384 fiches PDF sont sur R2 (08/12). Reste à Lucas : exécuter les migrations 661 → 677, puis déployer.

## 1. Où on en est

| Morceau | État |
|---|---|
| Cours et quiz | **384 chapitres, 4 608 questions** : 61 CP, 68 CE1, 74 CE2, 94 CM1, 87 CM2 (modules `scripts/contenu/*-cp|ce1|ce2|cm1|cm2|primaire*.mjs`) |
| Matières | français, maths (661 → 670) ; sciences, histoire-géo, anglais, EMC (671 → 675) ; arts plastiques, musique (676) |
| Figures | `lib/figures/` : matériel de maths, cartes, drapeaux, frises, portée, 16 planches dessinées ; visibles sur `/dev/primaire/figures` |
| Fiches PDF | une par chapitre, déposées sur R2 ; une seule page floutée pour toutes (`public/images/primaire/fiche-floue.webp`), donc pas de clé service à demander |
| Inscription | ouverte du CP au CM2 |
| Marcel lit à voix haute | d'office CP-CE1, bouton CE2, rien au CM ; l'anglais est dit avec l'accent anglais |
| Duel | les huit matières, aux questions de la classe, robot ralenti (`lib/duel/allure.ts`) |
| Chat IA de Marcel | fermé au primaire |
| Sport | pas ouvert (pas de carte « Bientôt » pour un enfant) |

## 2. Décisions prises

- Ordre, ton et longueur : § 4 et `docs/primaire-ecriture.md`. Contrôle : `node scripts/primaire-verifier.mjs <fichiers>` → « 0 problème ».
- Histoire-géo, sciences et anglais suivent les programmes de 2026, pour les cinq classes (§ 8).
- Voix : celle du téléphone, gratuite ; pas de voix payante sans accord de Lucas.
- Images Flow des fiches : les 384 faites le 08/12, en planches de neuf (0 crédit ; `assets-sources/primaire/fiches/`, hors git : `commande.json`, `reference-style.jpg`, `decouper.py`).

## 3. Le calendrier des programmes

Calendrier du ministère (juillet 2026), pour l'année 2026-2027.

| Matière | CP | CE1 | CE2 | CM1 | CM2 |
|---|---|---|---|---|---|
| Français, maths | 2025 | 2025 | 2025 | 2025 | 2026 |
| EMC | 2024 | 2025 | 2026 | 2024 | 2025 |
| Histoire-géo, sciences, langue vivante | 2026 | **2027** | **2027** | 2026 | **2027** |

Année = rentrée d'entrée en vigueur du nouveau programme.

- Les classes dont le programme change en 2027 (CE1, CE2, CM2) ont été écrites directement au NOUVEAU programme.
- Textes : BO n° 41 du 31/10/2024 (cycle 2, français et maths), n° 16 du 17/04/2025 (cycle 3), n° 22 du 28/05/2026 (histoire-géo), n° 24 du 11/06/2026 (sciences). Textes de français et de maths extraits en local dans `assets-sources/primaire/programmes/` (hors git).

## 4. Règles d'écriture

Toutes les classes :
- un chapitre = un cours + 12 questions (6 Débutant, 6 Intermédiaire : `lib/quiz-niveaux.ts` coupe dans l'ordre) ; `axe` = le domaine officiel ;
- une mauvaise réponse proposée est une erreur que l'élève fait vraiment ; l'explication redonne le calcul ou la règle ;
- l'entraînement au calcul reste « détaché de toute pression évaluative » (programme) : pas de chrono ;
- pas de tableau de conversion au cycle 2 ; pas de tableau de proportionnalité ni de produit en croix au CM.

| | CP-CE1 | CE2 | CM1-CM2 |
|---|---|---|---|
| Phrase | 10 mots au plus | 15 mots au plus | courte, comme en 6e |
| Cours | 4 blocs, moins de 120 mots | moins de 180 mots | moins de 280 mots |
| Réponses | un nombre ou un mot | quelques mots | une phrase courte au plus |
| Voix | d'office : relire à voix haute, pas d'inversion sujet-verbe | bouton | aucune |

Au CP et au CE1, les objets à compter sont des ronds ● ○ par paquets de cinq : la voix ne les dit pas, l'élève les compte. Règles complètes en tête de `scripts/contenu/maths-cp.mjs`.

## 5. Produire

1. Module `scripts/contenu/<matiere>-<classe>.mjs`.
2. `node scripts/seed-contenu.mjs --num N --modules <matiere>-<classe>` (⚠️ le slug `maths` porte plusieurs modules : toujours nommer le module).
3. Migration dans `supabase/contenu/`, inscrite dans `lib/sante.ts` et `_ASSOCIE/sonde-base.mjs` ; Lucas l'exécute.
4. Fiches : `node scripts/primaire-fiches.mjs <classe>`, `node scripts/fiches-rendre.mjs <classe> [matière]` (0 débordement), `node scripts/fiches-registre.mjs`, puis `scripts/fiches-deposer.mjs` AVANT le déploiement.

## 6. Reste à faire

- **Play Console** : le public déclaré est 9-12 ans ; y ajouter les 6-8 ans (programme Familles).
- **Illustrations Flow** : `fiche.image` de chaque chapitre porte déjà le prompt ; une image posée dans `assets-sources/fiches/illustrations/<classe>/<matière>/<slug>.webp` remplace Marcel en tête de la fiche.

## 7. Le sommaire

Une ligne par domaine (`axe`) ; « · » sépare les chapitres. ✅ = écrit.

### CM2, maths (29)
- **Nombres entiers** : Les nombres jusqu'à 999 999 999 · Multiples et diviseurs communs
- **Fractions** : Fractions et nombres entiers · Comparer des fractions · Ajouter et soustraire des fractions · Multiplier une fraction par un entier · Prendre une fraction d'une quantité
- **Nombres décimaux** : Les décimaux jusqu'aux millièmes · Comparer et ranger les nombres décimaux ✅
- **Calcul mental** : Multiplier et diviser par 10, 100, 1 000 · Les stratégies de calcul
- **Opérations** : Multiplier un décimal par un entier · La division décimale
- **Problèmes** : Les problèmes en plusieurs étapes · Dénombrer et optimiser
- **Algèbre** : Trouver un nombre manquant · Suites et programmes de calcul
- **Grandeurs et mesures** : Les aires · Les angles · Les durées
- **Géométrie** : Perpendiculaires et parallèles · Triangles et quadrilatères · Les programmes de construction · La symétrie · Solides et patrons · Les déplacements
- **Données et probabilités** : Tableaux et graphiques · Les probabilités
- **Proportionnalité** : La proportionnalité

### CM2, français (22)
- **La phrase** : Types et formes de phrases · Le sujet · COD et COI · Les compléments circonstanciels · L'attribut du sujet · Phrase simple et phrase complexe
- **Les mots** : Nature et fonction · Les pronoms · Prépositions et conjonctions · Les expansions du nom
- **Les accords** : Dans le groupe nominal · Le verbe et son sujet · L'attribut et le participe passé avec être · Le participe passé avec avoir
- **La conjugaison** : Présent, imparfait, futur · Le passé simple · Passé composé et plus-que-parfait · Les radicaux qui changent
- **Le vocabulaire et l'orthographe** : Les sens d'un mot · Familles de mots, préfixes, suffixes · L'orthographe des mots
- **La lecture** : Comprendre un texte

### CM1, maths (34)
- **Nombres entiers** : Les nombres jusqu'à 999 999 · Comparer, encadrer, ranger · Multiples et diviseurs
- **Fractions** : Les fractions plus grandes que 1 · Sur la demi-droite graduée · Comparer des fractions · Ajouter et soustraire des fractions · Prendre une fraction d'une quantité
- **Nombres décimaux** : Les fractions décimales · Les nombres à virgule · Comparer et ranger des décimaux
- **Calcul mental** : Les stratégies de calcul
- **Opérations** : Ajouter et soustraire des décimaux · La multiplication · La division euclidienne · Parenthèses et estimation
- **Problèmes** : Les problèmes à étapes · Dénombrer et optimiser
- **Algèbre** : Trouver un nombre manquant · Suites et programmes de calcul
- **Grandeurs et mesures** : Longueurs et périmètre · Masses et contenances · Les aires · Les angles · Les durées
- **Géométrie** : Perpendiculaires et parallèles · Le cercle · Triangles et quadrilatères · La symétrie · Solides et patrons · Les déplacements
- **Données et probabilités** : Tableaux et graphiques · Les probabilités
- **Proportionnalité** : La proportionnalité

### CM1, français (23)
- **La phrase** : Types et formes de phrases · Le verbe conjugué · Le groupe sujet · Complément d'objet ou circonstanciel · COD et COI
- **Les mots** : Nature et fonction · Les déterminants · Les pronoms personnels · Adverbes et conjonctions de coordination · Le groupe nominal et l'épithète
- **Les accords** : Dans le groupe nominal · Le verbe et son sujet · Le participe passé avec être
- **La conjugaison** : Le présent · L'imparfait · Le futur · Le passé composé · Les verbes en -cer, -ger, -yer, -eler, -eter
- **Le vocabulaire et l'orthographe** : Synonymes et contraires · Familles de mots · Les mots à plusieurs sens · L'orthographe des mots
- **La lecture** : Comprendre un texte

### CE2, maths (26)
- **Nombres entiers** : Les nombres jusqu'à 10 000 · Comparer, encadrer, ranger
- **Fractions** : Lire et écrire des fractions · Les fractions égales · Comparer des fractions · Ajouter et soustraire des fractions
- **Calcul mental** : Les tables de multiplication · Multiplier par 10 et par 100 · Multiplier par 4 et par 8 · Ajouter et soustraire 8, 9, 18, 19
- **Opérations** : Addition et soustraction posées · La multiplication posée · Le sens de la division
- **Problèmes** : Ajouter, retirer, comparer · Multiplier et partager · En plusieurs étapes
- **Grandeurs et mesures** : Longueurs et périmètre · Les masses · Les contenances · La monnaie · L'heure et les durées
- **Géométrie** : Les figures planes · La symétrie · Les solides · Se repérer et se déplacer (à vérifier dans le programme)
- **Données** : Tableaux et diagrammes

### CE2, français (20)
- **La phrase** : Sujet, verbe, compléments · Les types de phrases · Les formes de phrases · La ponctuation et le dialogue
- **Les mots** : Noms et déterminants · L'adjectif · Le pronom sujet · L'adverbe
- **Les accords** : Dans le groupe nominal · Pluriels et féminins irréguliers · Le verbe et son sujet
- **La conjugaison** : Infinitif, radical, terminaison · Le présent · L'imparfait · Le futur · Le passé composé (être, avoir, 1er groupe, plus faire, aller, dire, venir, pouvoir, voir, vouloir, prendre)
- **Le vocabulaire** : Familles de mots, préfixes, suffixes · Synonymes et contraires · Sens propre, sens figuré, niveaux de langue
- **La lecture** : Comprendre un texte

### CE1, maths (24)
- **Nombres entiers** : Les nombres jusqu'à 1 000 · Comparer, encadrer, ranger
- **Fractions** : Partager en parts égales · Comparer des fractions · Ajouter et soustraire des fractions
- **Calcul mental** : Les tables d'addition · Les tables de multiplication · Dizaines et centaines entières · Multiplier par 10 · Ajouter 9, 19, 29
- **Opérations** : L'addition posée · La soustraction posée · La multiplication · Pairs et impairs
- **Problèmes** : En une étape · En deux étapes
- **Grandeurs et mesures** : Les longueurs · Les masses · La monnaie · L'heure et les durées
- **Géométrie** : Les figures · Les solides · Se repérer et coder un déplacement
- **Données** : Tableaux et diagrammes en barres

### CE1, français (19)
- **La phrase** : La phrase et ses groupes · Les trois types de phrases · Phrases négatives et exclamatives
- **Les mots** : Noms et déterminants · L'adjectif · Le verbe · Le pronom sujet
- **Les accords** : Dans le groupe nominal · Le verbe et son sujet
- **La conjugaison** : Infinitif, radical, terminaison · Le présent · L'imparfait · Le futur · Le passé composé (être, avoir, 1er groupe)
- **Le vocabulaire et l'orthographe** : Familles de mots · Synonymes et contraires · Ranger les mots · L'orthographe des mots
- **La lecture** : Comprendre un texte

### CP, maths (22)
- **Nombres entiers** : Les nombres jusqu'à 20 · Dizaines et unités · Les nombres jusqu'à 59 · Les nombres jusqu'à 100 · Comparer et ranger · Le rang
- **Calcul mental** : Les tables d'addition · Doubles et moitiés · Les compléments à 10 ✅ · Ajouter 10, ajouter 9
- **Opérations** : Additionner · Soustraire · Le sens de la multiplication
- **Problèmes** : Résoudre un problème
- **Grandeurs et mesures** : Les longueurs · Les masses · La monnaie · L'heure
- **Géométrie** : Les formes · Les solides · Se repérer
- **Données** : Tableaux et diagrammes

### CP, français (16)
- **La lecture** : Les premiers sons · Les sons ou, on, an, in, oi · Les lettres qui changent de son (c, g, s) · m devant m, b, p · Les lettres muettes · Comprendre un petit texte
- **La phrase** : La phrase · Les types de phrases et la négation
- **Les mots** : Les boîtes de mots · Masculin et féminin · Singulier et pluriel
- **La conjugaison** : Le verbe change · Être et avoir au présent
- **Le vocabulaire** : Contraires et synonymes · Familles de mots · L'ordre alphabétique

## 8. Les autres matières (sommaire posé le 08/12/2026)

Lucas : « tout le programme ». Thèmes officiels des programmes 2026 (EMC : BO du 13/06/2024 ; langues : BO n° 12 du 19/03/2026 ; histoire-géo : BO n° 22 du 28/05/2026 ; sciences : BO n° 24 du 11/06/2026), pour les cinq classes : le CE1, le CE2 et le CM2 y passent à la rentrée 2027, autant écrire ce qui restera. Un titre = un chapitre.

### Sciences (slug `sciences-technologie`, nom « Sciences et technologie »)
- **CP (7)** — La matière : Solide ou liquide · Chaud ou froid ; Le vivant : Vivant ou pas vivant · Les animaux et les plantes ; Le corps : Mon corps et mes cinq sens · Bien grandir ; Les objets : À quoi ça sert ?
- **CE1 (8)** — La matière : L'eau, la glace et la vapeur · Le circuit électrique ; Le vivant : Ce que mangent les animaux · Les sens des animaux · Protéger la nature ; Le corps : Bien manger · Les os et les muscles ; Les objets : Les objets et leurs matières
- **CE2 (8)** — La matière : Fondre et geler ; Le vivant : Classer les animaux · De la graine à la plante · Naître et grandir · Comment bougent les animaux · Les chaînes alimentaires ; Le corps : Prendre soin de sa santé ; Les objets : Fabriquer un objet
- **CM1 (12)** — Matière et mouvements : Masse et volume · Les mélanges · Les mouvements · Ombre et lumière · La Lune et ses phases ; Le vivant : Classer les êtres vivants · Ovipares et vivipares · Les écosystèmes · La météo ; Le corps : Le cerveau · La puberté ; Les objets : Les objets techniques et le robot
- **CM2 (12)** — Matière et mouvements : Les changements d'état de l'eau · La vitesse et les mouvements · Le système solaire · Le circuit électrique ; Le vivant : Les fossiles et l'évolution ; La Terre : Séismes et volcans · Météo et climat ; Le corps : Devenir adulte · La digestion · Le sang et la respiration ; Les objets : Concevoir un objet · Programmer

### Histoire-géo (slug `histoire-geo`, nom « Histoire-Géo »)
- **CP (5)** — Le temps : Le jour, la nuit, les saisons · Le calendrier · Avant, maintenant, après ; L'espace : Se repérer dans l'école · Les continents et les océans
- **CE1 (6)** — Histoire : Hier et il y a très longtemps · Les grandes périodes · Les traces du passé ; Géographie : Où vivent les humains · Les climats du monde · Montagnes, plaines et fleuves
- **CE2 (8)** — Histoire : Le Paléolithique · Le Néolithique · Vivre à Rome · La Gaule romaine · Les rois de France ; Géographie : Où vivent les Français · Se loger en France · Travailler en France
- **CM1 (11)** — Histoire : Châteaux et villages du Moyen Âge · Villes et églises du Moyen Âge · François Ier et la Renaissance · Louis XIV, le Roi-Soleil · Les grandes découvertes · Les conquêtes et l'esclavage · 1789, la Révolution ; Géographie : Se nourrir dans le monde · Les inégalités dans le monde · Se déplacer · Communiquer avec Internet
- **CM2 (10)** — Histoire : De la République à l'Empire · La IIe et la IIIe République · L'âge industriel · La Première Guerre mondiale · La Seconde Guerre mondiale · Résister, se souvenir · La France depuis 1945 ; Géographie : Le territoire français · L'eau douce en France · L'Union européenne

### Anglais (slug `anglais`, nom « Anglais »)
- **CP (4)** : Dire bonjour · Les couleurs et les nombres · Les animaux · Ma famille
- **CE1 (4)** : Je me présente · Les nombres jusqu'à 20 · Mon corps · J'aime, je n'aime pas
- **CE2 (5)** : Les jours et la météo · Les vêtements · La maison · La nourriture · Où est-ce ?
- **CM1 (6)** : Me présenter en phrases · Dire ce que je sais faire · Ma journée et l'heure · À l'école · Parler de mes goûts · Le Royaume-Uni
- **CM2 (6)** : Décrire quelqu'un · Poser des questions · Dire ce qu'on est en train de faire · Les nombres et les prix · Mon quartier · Fêtes et pays anglophones

### EMC (slug `emc`, nom « EMC »)
- **CP (3)** : Mes émotions · Les règles de l'école · Le drapeau et La Marseillaise
- **CE1 (3)** : Respecter les autres · Attention, danger ! · Les symboles de la République
- **CE2 (3)** : Le bien commun · Le maire et le président · Liberté, Égalité, Fraternité
- **CM1 (4)** : Le civisme · Voter : la démocratie · Tous égaux · Fraternité et empathie
- **CM2 (4)** : Être citoyen · Droits et devoirs · La laïcité et les libertés · Stop au harcèlement

## Les jeux du primaire (09/12/2026)
Dix-sept jeux, un crescendo CP → CM2 par paliers puis la 6e-5e dans l'épreuve ultime. Détail, règles et pièges : `docs/journal/arene.md` (« LES JEUX DU PRIMAIRE »).
