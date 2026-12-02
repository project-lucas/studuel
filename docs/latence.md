# Latence — pour des onglets qui s'ouvrent comme chez Clash Royale

Chantier ouvert le 03/09/2026. Lucas testait l'app sur son téléphone : « ce n'est
pas fluide du tout ». Ce document dit ce qui a été **mesuré**, ce qui a été
changé, comment le vérifier, et ce qui reste.

## Ce qui a été mesuré (prod, 03/09/2026)

Mesures prises sur `studuel.vercel.app` depuis un navigateur connecté, fonctions
chaudes (`x-vercel-id: cdg1::cdg1`, donc bien à Paris).

**Temps serveur d'un onglet** (charge utile RSC complète, 6 mesures, médiane) :

| Onglet     | médiane | min → max   | taille |
|------------|---------|-------------|--------|
| /defi      | 412 ms  | 363 → 591   | 65 Ko  |
| /moi       | 315 ms  | 265 → 1 537 | 58 Ko  |
| /reviser   | 206 ms  | 171 → 344   | 61 Ko  |
| /amis      | 193 ms  | 187 → 206   | 26 Ko  |
| /marcel    | 170 ms  | 146 → 198   | 36 Ko  |
| /tresor    | 120 ms  | 108 → 141   | 29 Ko  |

**Démarrage à froid** : la première requête après une pause coûte ~780 ms de
plus (`curl` sur /login : 785 ms puis 115 à 240 ms). Un testeur qui ouvre l'app
par intermittence tombe **souvent** dessus.

**Premier chargement de /defi connecté** : document terminé à 3,9 s, `load` à
4,1 s, 513 Ko de JavaScript compressé (21 morceaux), 803 Ko d'images — dont
**483 Ko pour la favicon** (`app/icon.png` en 512 px), rechargée à chaque page.

**Changement d'onglet** : aucun préchargement (`prefetch={false}` partout, et le
balayage n'en faisait plus non plus, depuis l'épisode des 503 du 22/08). Chaque
premier passage sur un onglet attendait donc le serveur (200 à 600 ms à chaud,
plus à froid), plus 2 ou 3 morceaux de JavaScript, derrière un squelette.

Deux pièges de mesure rencontrés, à connaître :

- Un onglet de navigateur **caché** bride ses minuteurs à 1 par seconde (puis 1
  par minute après 5 min) : tout chrono fondé sur `setTimeout` y lit « 1 000 ms »
  et les `fetch` y restent en attente. Mesurer dans un onglet visible, ou par
  `MutationObserver` + `history.pushState`.
- React 19.2 attend jusqu'à 800 ms que les `<img>` non paresseuses d'une
  transition soient décodées avant de l'afficher (`suspensey images`). Ça ne
  concerne PAS `next/image` (qui pose toujours un `onLoad`), seulement les
  `<img>` bruts sans `loading="lazy"`. Vérifié : pas en cause ici.

## Ce qui a été changé

1. **Le préchargement piloté des onglets** — `lib/precharge-onglets.ts` (la
   règle, pure, testée) + `components/PrechargeurOnglets.tsx` (monté dans le
   layout, connecté seulement). Une fois le premier écran peint, il demande au
   routeur les quatre autres onglets **en entier** (`kind: 'full'`, pas le
   simple squelette), **un par un**, espacés de 400 ms, voisins de balayage en
   tête. Puis une ronde toutes les 45 s ne relance que ce qui a expiré (le cache
   du routeur tranche : `staleTimes.dynamic` = 120 s). Il s'arrête hors des
   onglets, app cachée, ou élève inactif depuis 3 min. Les actions serveur qui
   invalident le cache relancent une ronde après 3 s.
   La barre d'onglets relance aussi l'onglet visé dès que le doigt se pose
   (`onPointerDown`), au cas où son entrée a expiré — sans coût si elle est
   fraîche.
   Coût serveur : 4 rendus à l'ouverture, puis au plus 4 rendus par 2 min par
   élève actif et visible. C'est ce qui rend un tap instantané.
2. **La transition de page** (`app/template.tsx`) : fondu de 150 ms, plus de
   glissement de 300 ms — avec des onglets déjà en mémoire, l'animation était
   devenue l'attente.
3. **L'arène en 4 vagues au lieu de 7** : `getProfileData()` (badges → stats →
   bannières → école) était attendu APRÈS les deux vagues de la page ; il part
   maintenant en parallèle, et ses bannières ont rejoint sa vague de lectures.
4. **Le client Supabase du navigateur sorti des écrans** : `lib/mastery.ts`
   mélangeait règles pures et lecture serveur ; importé par des composants
   client, il embarquait `lib/catalog` et supabase-js (57 Ko gz) sur /defi,
   /reviser, /marcel, la page matière et le quiz. La lecture vit dans
   `lib/mastery-server.ts`. Les deux modes en direct (`LiveDuelMode`,
   `CoopMode`) se chargent à la demande dans `DefiHome`.
   Résultat (build local, visiteur) : /defi 481 → 422 Ko gz ; /reviser 293,
   /marcel 287, /login 223.
5. **Les icônes** : `app/icon.png` 483 → 17 Ko (192 px, palette),
   `apple-icon` 76 → 15 Ko, `icons/icon-192` 85 → 17 Ko, `icon-512` 483 → 85 Ko.

### Second lot (03/09, soir) — les dossiers de matière

Lucas : « l'ouverture des dossiers de matière est longue au premier clic ».
Cause, lue dans `app/reviser/[subject]/page.tsx` : **cinq allers-retours
Supabase en file indienne** (profil → programme → données personnelles → cours
du carnet → questions du carnet), et parmi eux la lecture la plus lourde du
dossier : les **colonnes complètes de toutes les questions de la matière**
(énoncé, options, explication — plusieurs centaines de lignes) pour n'en garder
que 60 au hasard pour le boss. Et rien ne préchargeait un dossier avant le tap.

Changé :

- **3 vagues au lieu de 5** : tout ce qui ne dépend que de l'élève et de la
  matière (avancement, file SRS, classement, axes, annales, gardien, cours du
  carnet) part PENDANT la lecture du programme ; la vague finale ne garde que
  ce qui dépend des quiz ou du carnet.
- **Le boss tire au sort 10 quiz** et ne lit en entier que leurs questions ;
  le compte par quiz et le rattachement SRS ne lisent que les identifiants.
- **`PrechargeurDossiers`** (monté par la grille de Réviser) : les 3 premiers
  dossiers de la grille sont préchargés en entier, un par un, une fois les
  onglets servis (`DELAI_PREMIER_DOSSIER_MS`). Et le doigt qui se pose sur un
  dossier relance celui-là (`onPointerDown`).

### Troisième lot (05/09) — framer-motion quitte quatre onglets

`components/carnet/BottomSheet.tsx` (la feuille montante des volets de
Réviser, Moi et Marcel) et les deux modales d'Amis (`FriendAddButton`,
`FriendQrButton`) jouaient leur entrée et leur sortie avec framer-motion —
~45 Ko gz embarqués sur chaque onglet pour un voile qui apparaît et un panneau
qui monte. Réécrits en CSS (`@keyframes feuille-*` et `modale-*`,
globals.css) ; la sortie garde le panneau monté jusqu'à `animationend`
(`components/useSortieAnimee.ts`), avec un filet de 400 ms.

JavaScript client par onglet (build local, chunks non différés du manifeste
RSC, gzip) :

| Onglet   | avant  | après  |
|----------|--------|--------|
| /reviser | 126 Ko | 81 Ko  |
| /moi     | 215 Ko | 170 Ko |
| /marcel  | 120 Ko | 75 Ko  |
| /amis    | 119 Ko | 74 Ko  |
| /defi    | 255 Ko | 255 Ko (framer-motion y reste nécessaire au premier rendu) |

Mesure : `node <scratch>/poids.mjs` lit `.next/server/app/<route>/page_client-reference-manifest.js`
et somme les chunks `async: false`. Next 16 n'imprime plus les tailles par
route au build.

Même jour, un défaut qui n'est pas de latence mais de JUSTESSE et qui touchait
tous les onglets : PostgREST plafonne chaque réponse à 1 000 lignes et le
catalogue l'avait dépassé (2 323 chapitres). Voir la règle dans CLAUDE.md et
`lib/postgrest-pages.ts`.

### Quatrième lot (19/09) — une vague par onglet, et le PvP qui tient la charge

Le constat, onglet par onglet : chaque aller-retour Supabase coûte ~60 ms depuis
cdg1, et les pages les enchaînaient.

| Écran | Avant | Après |
|---|---|---|
| Profil de jeu (`getProfileData`, arène ET Moi) | 3 vagues : attribution des badges → lectures → école | 1 vague : l'attribution tourne en parallèle, l'école est chaînée sur le seul profil, catalogue des badges et bannières en cache |
| Moi | 1 vague + 4 tables d'activité lues sur **400 jours** + `my_grade_standings` lue deux fois + une écriture attendue | `jours_actifs()` (1 RPC) ; sessions du JOUR seulement si une habitude se coche seule ; place du niveau lue une fois ; écriture dans `after()` |
| Arène | 2 vagues (la 2e attendait TOUT la 1re) ; maîtrise lue deux fois ; quiz de la classe relus sans cache | 1 vague : ce qui dépend de la classe part dès la lecture groupée ; maîtrise partagée ; quiz par matière en cache |
| Amis | 3 vagues (grande lecture → école → demandes d'écoute) | 1 vague, l'école chaînée sur le profil |
| Marcel | 2 vagues ; 3 tables d'activité sur 400 jours ; lisait `controle_sessions`, **table qui n'existe pas** | 1 vague ; `jours_actifs()` ; `sessions_preparation` (la mission voit enfin les contrôles planifiés) |
| Réviser, Carnet, Revoir | `carnet_questions` lue SANS filtre : la RLS testait chaque question de TOUS les élèves | jointure `carnet_courses!inner(owner_id)` : l'index des cours de l'élève |
| Boutique | objets de profil et capsules relus à chaque rendu | cache serveur (5 min) |
| Carnet | aucun squelette : le tap restait muet | `app/carnet/loading.tsx` |

Et autour de la navigation :

- **Revalidations.** `markLessonActivity` (appelée à chaque leçon) revalidait
  /reviser pour rien ; les réglages de Réviser appellent `refresh()` (ne relit
  que l'écran courant) au lieu de `revalidatePath` (jette TOUS les onglets
  préchargés). Après une invalidation, la ronde de préchargement repart à
  **400 ms** au lieu de 3 s.
- **La course classée** ne revalide plus rien (elle re-rendait la course
  elle-même, ~14 requêtes, puis faisait recharger quatre onglets — à chaque
  revanche) ; le préchargeur se tait pendant tout écran plein écran, et
  rafraîchit UNE fois en sortant de la course. Par course : de ~70-100 requêtes
  à une vingtaine. La fin de course passe par `/api/duel/fin` (interruptible,
  relançable, idempotente) et, avec la migration 374, par UNE transaction au
  lieu de huit appels.
- **Base (migration 374)** : Realtime vérifié par clé primaire (plus de parcours
  complet de `live_duels` à chaque connexion), six index en double retirés
  (chaque écriture les payait), `friendships(addressee_id)` ajouté.

### Cinquième lot (23/09) — les onglets vivants, comme chez Clash Royale

Lucas : « l'app doit être aussi fluide que Clash Royale dans sa navigation du
changement d'icône, c'est bien trop lent ». Mesuré connecté (compte de test), en
production, processeur bridé ×4 (un téléphone moyen), onglets préchargés :

| Tap | Temps jusqu'à l'onglet affiché |
|---|---|
| → Réviser | 303 à 676 ms |
| → Boutique | 257 à 647 ms |
| → Amis | 226 à 622 ms |
| → Arène | 205 à 214 ms |
| → Moi | 173 à 213 ms |

**Aucune requête réseau pendant ces taps** : le préchargeur avait tout servi.
Le temps partait ailleurs, et la trace d'un tap l'a découpé :

1. **La barre ne bougeait pas.** La plaque violette suivait l'URL, qui ne change
   qu'une fois le nouvel écran construit : pendant 150 à 700 ms, le doigt avait
   touché et rien ne répondait. C'est cette immobilité qui se lit « lent ».
2. **Chaque changement d'onglet RECONSTRUISAIT l'écran** (React rend et insère
   toute la page) puis détruisait l'ancien — alors que ré-afficher un onglet
   déjà construit coûte 35 à 130 ms au même processeur.
3. **L'arène occupait le fil principal pendant ce temps** : ses animations
   recalculaient les styles à chaque image (39 % du fil, cf. plus bas), et
   React, qui construit l'écran suivant par tranches de 5 ms, n'avait qu'un
   quart du temps pour avancer.

Ce qui a changé :

- **La sélection part au toucher** (`cheminAffiche`, lib/nav-tabs ; Navigation)
  : la plaque glisse vers l'onglet touché aussitôt, par `transform` — le
  compositeur la joue seul, même quand le fil principal est occupé. Toucher
  l'onglet déjà actif remonte en haut.
- **Les cinq onglets restent montés.** Chaque onglet a son EMPLACEMENT dans la
  mise en page racine (routes parallèles `app/@defi`, `app/@reviser`,
  `app/@amis`, `app/@moi`, `app/@tresor`) ; son contenu vit dans
  `app/<onglet>/onglet.tsx`, et `app/<onglet>/page.tsx` ne porte plus que le
  titre. Lors d'une navigation dans l'app, Next garde un emplacement que l'URL
  ne vise plus ; `components/OngletsVivants` montre celui de l'URL et cache les
  autres avec `<Activity>` de React : DOM et état conservés, effets suspendus,
  portails masqués (le décor de l'arène aussi). Seule la PREMIÈRE visite d'un
  onglet le construit.
- **Chaque onglet garde son défilement** (OngletsVivants le note et le rend).
- **Les écrans transitoires se referment** quand leur onglet a été caché
  (`components/useFermeAuMasquage`) : rideau du DUEL, feuille des modes,
  Classement, menu et feuilles de l'arène, roulette des matières, bannière de
  clan, fenêtres d'ajout d'ami, et les fiches de la Boutique (capsule, objet de
  profil, Marché, gemmes — trouvées par la relecture : leur bouton quitte
  l'onglet sans les refermer). Sans cela, le rideau réapparaissait figé au
  retour d'une course. Les volets pilotés par leur parent (Réviser, Moi) restent
  comme on les a laissés : c'est la conservation voulue.
- **Les animations de l'arène passent au compositeur** : la poussière dorée,
  les flèches de la plaque de matière, les reflets de la cascade, la brume, les
  nuages et rochers de l'arène vivante n'ont plus de `var()` dans leurs
  images-clés ; la flamme n'anime plus son `filter` ; les ondes d'appel de
  Réviser (gardien, carte de tête, « Nouveau contrôle ? ») sont des anneaux dont
  seules l'opacité et l'échelle bougent ; la lueur du DUEL (lot précédent, même
  jour) ne se repeint plus. Et chaque FIN DE CYCLE se paie sur le fil
  principal : la poussière est passée de 30 points aux cycles de 6 à 14 s à 14
  points de 16 à 26 s (4,5 % → 1,7 % du fil au ×4).

Résultat (build de production local, même compte, processeur ×4) :

| Tap | Avant (prod) | 1re visite | Revisites |
|---|---|---|---|
| → Réviser | 303 à 474 ms | 240 à 390 ms | 205 à 241 ms |
| → Amis | 226 ms | 190 à 260 ms | 134 à 191 ms |
| → Moi | 173 ms | 140 à 300 ms | 121 à 150 ms |
| → Boutique | 257 ms | 220 à 870 ms | 207 à 224 ms |
| → Arène | 205 à 214 ms | (construite au chargement) | 173 à 216 ms |

Et, surtout, la barre répond dans l'image qui suit le toucher.

**Ce qu'il faut savoir pour la suite :**

- Un rafraîchissement (`router.refresh()`, une action qui revalide) rafraîchit
  AUSSI les onglets gardés : Next envoie une requête par onglet vivant, en
  arrière-plan. La réponse de l'action, elle, n'attend pas (la promesse est
  résolue avant ; lu dans `server-action-reducer.js`).
- **Un dégradé SVG ne se peint pas s'il est défini dans un onglet caché** : un
  identifiant de dégradé écrit en dur, partagé par deux dessins, peut viser
  celui de l'onglet caché. Toujours `useId()` (CouronneArt, SubjectPlate,
  JaugeCapacite, bannières du vestiaire et languette des modes corrigés).
- **Un `querySelector` peut tomber sur l'exemplaire d'un onglet caché** : viser
  le premier élément VISIBLE (`premierCentreVisible`, lib/hud-gains — le vol des
  récompenses ; la visite guidée le faisait déjà).
- Refermer un écran au MASQUAGE ne marche pas (mise à jour différée dans un
  arbre caché) : on referme au REMONTAGE, avant la première image.
- Un onglet ne doit rien rendre qui dépende de l'URL précise : il est construit
  une fois et vit sous toutes les URL. Les sous-pages (`/reviser/maths`) sont des
  pages ordinaires (`children`).

Reste à gagner : la PREMIÈRE visite de la Boutique (squelette puis contenu,
~870 ms au ×4), et le recalcul de styles du ré-affichage (`display: none` imposé
par `<Activity>` ; `content-visibility` coûterait moitié moins, mais sans la mise
en veille des effets).

## Comment vérifier sur le téléphone (après déploiement)

1. Ouvrir l'app, attendre le hub (rideau levé), **ne rien toucher 3 s**.
2. Toucher chaque onglet de la barre : le contenu doit apparaître **dans la
   foulée du tap**, sans squelette. Revenir dessus : idem.
3. Attendre 2 min sans quitter l'app, toucher un onglet : encore instantané (la
   ronde a rafraîchi ce qui avait expiré).
4. Depuis un ordinateur, onglet **visible**, console :
   `performance.getEntriesByType('resource').filter(r => r.name.includes('_rsc'))`
   après 5 s sur /defi doit lister 4 requêtes (une par onglet), puis aucune lors
   des taps.

Reste vrai : la **première** ouverture après une pause paie le démarrage à froid
de la fonction Vercel (~0,8 s) plus le rideau (450 ms minimum). Ce point n'est
pas réglé par ce chantier (voir ci-dessous).

## Le dossier d'une matière (30/10/2026)

Lucas : « lorsque l'on ouvre n'importe quel dossier d'une matière, il y a de la
latence, quelques secondes ». Mesuré sur son compte, Français de 1re, serveur de
dev, mêmes conditions (son onglet ouvert, rechargé à chaque recompilation) :

| | Code serveur par ouverture |
|---|---|
| Avant | 4,9 à 5,2 s (3,3 à 4,1 s plus tôt dans la soirée) |
| Après | 0,65 à 1,2 s ; les lectures seules se bouclent en 36 à 66 ms |

Ce qui coûtait, chronométré lecture par lecture :
1. **`my_grade_standings` : 1,4 s**, et elle ralentissait tout le reste de la
   vague B (3,4 s) : elle balaie les sessions de quiz de TOUTE la cohorte du
   niveau. Son coût grandit avec le nombre d'élèves : à 50 000 élèves, c'était
   le mur. Elle n'est plus sur le chemin du dossier : la ligne « Top 10 % »
   arrive après l'ouverture (`PlaceDansLaMatiere`, `GET /api/classement-niveau`,
   une lecture pour toutes les matières, gardée 5 min par le navigateur).
2. **Les identifiants de toutes les questions de la matière : 1,1 à 1,2 s**
   (3 888 lignes en quatre pages à la file pour le français de 1re), lus pour
   compter les questions de chaque quiz. Le compte vient du cache serveur
   partagé `getQuizQuestionCountsCached` (RPC 354) ; le rattachement des
   questions de la file « À revoir » ne lit plus que celles-là (au plus 300,
   par lots de 150).
3. **Trois vagues en file** : la dernière attendait la plus lente de la
   deuxième. Il n'y a plus qu'une vague, chaînée : les sessions s'accrochent au
   programme, les questions du carnet à ses cours.
4. **Le vivier du boss** (questions complètes de dix quiz tirés au sort, à
   chaque ouverture) : un cache serveur par matière et niveau
   (`getBossVivierCached`, vingt quiz tirés une fois par fenêtre de 5 min).

Côté téléphone, Réviser précharge maintenant les **six** premiers dossiers de la
grille (trois avant) : un dossier ne coûte plus qu'une poignée de lectures
filtrées par l'élève.

**La 605 (écrite le même soir, à exécuter)** règle le calcul lui-même, pour Moi
et la carte de joueur aussi : `my_grade_standings` garde sa réponse mais ne
balaie plus la cohorte. L'élève est calculé EN DIRECT sur ses seules sessions
(sa place bouge dès qu'il progresse, demande de Lucas), les autres sont lus
dans une PHOTO reprise aux heures de révision (semaine 12/17/19/21 h, mercredi
et week-end 10/14/17/19/21 h, heure de Paris, pg_cron). Trophées et assiduité
se comptent en direct par index. Sur PGlite : mêmes places que la 223 pour 120
élèves sur 120 au moment de la photo. La route garde la place 30 s, sans cache
HTTP.

## Ce qui reste

- **Démarrage à froid** : un ping externe toutes les 5 min sur `/login`
  (cron-job.org, UptimeRobot) garde la fonction chaude — décision de Lucas, hors
  dépôt. Alternative payante : Fluid Compute / instances réservées Vercel.
- ~~**framer-motion** (43 + 24 Ko gz) sur Réviser, Moi, Marcel et Amis~~ —
  RÉGLÉ. `BottomSheet` et les boutons d'ajout d'ami animent en CSS
  (`useSortieAnimee`) ; le dernier usage d'entrée sur Amis, le balancement du
  blason courant de `RailDivisions`, est passé en CSS le 18/09/2026
  (`float-y`, `motion-safe:`). La librairie ne reste que là où elle sert au
  premier rendu (arène : HUD, bandeau de saison) et dans les sessions de quiz.
- **/moi** pointe à 1,5 s par moments : à profiler sur `pg_stat_statements`
  (voir `supabase/outils/_mesurer-perf.sql`) avant d'y toucher.
- **Niveau 3** (jamais fait) : `cacheComponents` + `<Suspense>` sur les données
  personnelles + `unstable_instant` par route — la coquille statique de chaque
  onglet servie depuis le CDN, les données en flux. C'est le vrai modèle
  « instantané » de Next 16, mais chaque page lit les cookies en tête : gros
  chantier, à mener page par page.

## Les temps morts et le dossier allégé (02/12/2026)

Lucas : « le temps d'ouverture d'une matière est encore beaucoup trop long, et
l'onglet Exercices aussi… exploiter les moments où l'utilisateur est dans un
ascenseur pour lancer un gros téléchargement ».

Mesuré le soir même (production, sans compte — les écrans connectés restent à
chronométrer) :

| | Avant | Après |
|---|---|---|
| Programme d'une matière, médiane (entrée de cache relue à chaque ouverture) | 53 Ko, 70 ms | 10 Ko, 45 ms |
| Programme du français de 1re | 942 Ko, 443 ms | 164 Ko, 89 ms |
| Quiz dont on connaît le nombre de questions | 1 000 sur 3 519 | 3 519 |
| Page Exercices d'un chapitre | 2 vagues + 3 lectures en file dans le manuel | 1 vague |
| Page d'un exercice | 2 vagues | 1 vague |
| Cahier de la porte « Exercices » | lu quand le doigt se pose | lu dès l'ouverture du dossier |
| Une page préchargée reste prête | 2 min | 5 min (`staleTimes.dynamic`) |
| Dossiers préchargés | les 6 premiers depuis Réviser | toute la classe (14 au plus), depuis n'importe quel écran calme |

Ce qui a changé :

1. **Le programme sans le texte des cours** (`getProgrammeFresh`, clé de cache
   `catalog-programme-mots`) : les mots sont comptés à la lecture (`mots`), le
   texte est jeté. La page de la matière ne s'en servait que pour « ~6 min ».
2. **Le compte des questions n'était pas complet** : la RPC 354 rend une ligne
   par quiz, et PostgREST la coupait à 1 000 — 2 519 quiz comptaient 0
   question. Paginée (`toutLire`, `order('quiz_id')`).
3. **Les pages Exercices en une vague** : tout ne dépend que de l'adresse.
4. **Le moteur des temps morts** (`lib/temps-morts.ts`, pur et testé ;
   `lib/temps-morts-client.ts` ; `components/ChargeurTempsMorts.tsx` dans le
   layout ; route `GET /api/reviser/pack`, `lib/reviser/pack.ts`). Une file de
   chargements : les dossiers de la classe (pages), le cahier du dossier ouvert
   (donnée), les vignettes des matières de la classe (images, CDN) — les
   scènes de thème s'y ajouteront avec leur chantier. Hors temps mort : UN chargement à la fois, à l'oisiveté du
   navigateur, jamais depuis un plein écran. Pendant un écran d'attente,
   plusieurs en parallèle :
   - « Prêt ? 3·2·1 » (`PretQuiz`) : 3 ;
   - la recherche d'adversaire (`MatchmakingOverlay`) : 2 (la course se
     précharge à côté) ;
   - le VS (`VsScreen`) : 2 (le combat charge ses poses) ;
   - la lecture d'un cours, une fois sa suite préparée (`PrechargeAuRepos
     tempsMort="lecture"`) : 2.
   Jamais de PAGE depuis un plein écran (la fin de manche revalide et la
   jetterait) ; rien en `saveData` ni en 2G, un seul en 3G.

5. **La bannière au tap** (`BanniereAttendue` dans `app/reviser/[subject]/loading.tsx`,
   `lib/reviser/dossier-touche.ts`) : la grille note la matière touchée, le
   squelette peint aussitôt SA plaque (teinte, objet, nom) au lieu de la plaque
   lavande ; aperçu `/dev/dossier-attendu`.
6. **La fonction chaude** : `.github/workflows/chaud.yml`, un ping toutes les
   5 min de 6 h à minuit (dépôt public : gratuit ; le plan Hobby de Vercel
   n'autorise qu'un cron par jour). Fluid compute était déjà actif.

Mesuré en dev (port 3001, compte de Lucas, serveur chaud) : un dossier se rend
en 340 à 430 ms, le paquet en 225 ms, le cahier du français en 146 ms. ⚠️ Le
serveur de dev ne précharge AUCUNE page (ni onglet ni dossier) : le moteur s'y
vérifie sur les images (22 téléchargées en quelques secondes d'oisiveté), les
pages préchargées seulement en production.

À mesurer, compte connecté, avant/après : le tap sur un dossier, la porte
Exercices, la page Exercices d'un chapitre.

Reste : le « paquet hors ligne » complet (cours et programme gardés sur le téléphone entre
deux lancements) — gros chantier, à n'ouvrir que si les mesures le demandent.
