# Le lore de Studuel — « On se bat avec ce qu'on sait » (19/11/2026)

> Lucas, le matin : « j'ai l'impression que Studuel manque d'un lore, je veux faire attacher le user à cette app ». Puis : « ok implémente tout ça, utilise Google Flow pour créer ce dont tu as besoin en cinématiques ».
>
> Le soir, sur le dernier tableau du générique : « je ne suis pas convaincu du lore actuel, du générique, des mots employés… que suggères-tu ? ». Sur la proposition (§ 2) : « je suis d'accord avec toi, allez go », puis, devant le générique refait : « oui termine tout ça ».

## 1. L'idée en une phrase

**À Hautecime, on ne se bat pas avec des épées. On se bat avec ce qu'on sait.**

C'est ce que le jeu fait déjà : une bonne réponse frappe, en duel classé comme contre un prof-boss ; la ligue classe les élèves ; le héros grandit de recrue à légende. Le lore est une **promesse de puissance** (la langue d'un ado), pas une morale (« révise, sinon tu oublies », la langue d'un parent). Rien n'est inventé à côté de l'app : chaque élément habille un geste qui existe.

| Ce qui existe | Ce que c'est dans le lore |
|---|---|
| Le duel classé, la Traque | On se bat avec ce qu'on sait : une bonne réponse frappe |
| Les gardiens (boss) | Les profs de Hautecime : chacun garde une aile de l'Académie, l'un d'eux sort chaque jour, le Proviseur le dimanche (chapitre 2) |
| La série (flamme orange, bleue dès 5 jours) | Ta flamme : « la couleur de ceux qui ne lâchent rien » (chapitre 3) |
| Le gel de série | Mettre ta flamme à l'abri |
| Les niveaux, les stades du héros | Recrue → apprenti → champion → légende |
| Imperator, le latin et le grec | L'Empire qui se battait avec des épées : il n'en reste que ses mots (chapitre 4) |
| Le brevet, le bac, les contrôles de juin | Avant les épreuves (chapitre 5) |
| « Mes erreurs » | « Revois-les, tu frapperas plus fort » |

**La brume** n'est plus la promesse : c'est le **mystère de la saison 1**, vu du coin de l'œil — Marcel la voit sans la voir (P.-S. du chapitre 3), Imperator ne la connaissait pas (chapitre 4), et le dernier tableau de la saison la fait monter de la vallée : « Même moi, je ne sais pas d'où elle vient », dit le Proviseur. C'est l'intrigue de la saison 2. Les tableaux de la saison, peints le matin, gardent un peu de brume au sol : elle devient un indice, pas un décor.

## 2. Pourquoi le premier fil (« L'Oubli ») a été abandonné le soir même

Le matin, le lore était : chaque nuit, une brume grise (l'Oubli) pâlit les pages de la Grande Bibliothèque ; les élèves qui révisent sont les « veilleurs ». Le diagnostic du soir :

- **des devoirs déguisés en conte** : « révise, sinon tu oublies », la phrase d'un parent ;
- **il ne racontait pas l'app** : rien sur les duels, l'arène, les profs-boss, la ligue, les héros ;
- **l'élève n'y avait pas de rôle** ; six tableaux d'exposé et deux noms propres d'entrée (Aurélande, Hautecime) ;
- **des mots doux et adultes** : veilleur, pâlir, raviver, « rallumer une page » ;
- **une chute administrative** (« Dis-moi ta classe ») et **pas d'adversaire**.

Le ton choisi à la place : **Marcel drôle** plutôt que l'épopée solennelle — les apps qui tiennent les ados ont des personnages à caractère plutôt qu'un monde, et nos profs en ont (le dragon qui lit tous les bulletins, l'ogre et son thé, la tortue capitaine).

## 3. Les noms (tous dans `lib/lore/monde.ts`)

- **Un seul nom propre à retenir : Hautecime**, l'Académie (« l'Académie » dans l'usage). Aurélande est retiré.
- La saison : **Saison 1 · La première année** (`SAISON`).
- Dans le récit : « les profs » plutôt que « les gardiens » (l'interface du jeu garde « gardien » là où il nomme la fonctionnalité : la Traque, « Après ton premier gardien vaincu »).
- Le parcours : **recrue → apprenti → champion → légende** (les stades du héros, `docs/CADRAGE-EVOLUTION-HEROS.md`).
- **Plus jamais** : veilleur, page qui « pâlit », « raviver », la Grande Bibliothèque (les tests de `lib/lore` et de `lib/welcome/cinematique` le vérifient).

## 4. Les règles de ton (non négociables)

1. **Le sens avant le décor** : un bouton reste compris sans connaître le lore. Le lore se pose en sous-titre, jamais à la place du mot clair.
2. **La promesse avant la morale** : on se bat avec ce qu'on sait ; jamais « révise, sinon… ». Une défaite ne retire jamais rien.
3. **Aucun reproche** : jamais « tu as laissé… », « tu as oublié… » (le test de `lib/lore/chronique.test.ts` le vérifie).
4. **Pas de peur** : la brume est grise et mystérieuse, sans visage, sans monstre ; le Proviseur « s'en occupe ». Les profs ont un petit travers drôle.
5. **Pas de calque** d'une œuvre existante (ni château de sorciers célèbre, ni maisons, ni baguettes). Pas d'anachronisme dans les images.
6. **Les peuples se respectent** : orcs, gobelins, trolls, nains, elfes sont des élèves et des profs comme les autres.

## 5. La Chronique — saison 1 « La première année »

Une histoire en **chapitres**, débloqués par ce que l'élève fait déjà (niveau, gardiens vaincus, date). Un chapitre = une courte **cinématique** (3 à 5 tableaux peints, le moteur de la cinématique d'ouverture) puis une **lettre** d'un personnage qui finit sur un P.-S. (l'envie de revenir). Aucune récompense : un chapitre se lit, il ne se paie pas. Les ids sont FIGÉS (recopiés dans la 618) ; titres et textes ont changé le 19/11 au soir.

| # | Id | Titre | Narrateur | S'ouvre | Ce qu'il raconte |
|---|---|---|---|---|---|
| 1 | `page-blanche` | Le premier jour | Marcel | toujours (le générique de l'onboarding) | La promesse : arrivée des peuples, le duel, les profs, Marcel « ton coach », l'élève qui entre en recrue. Bouton « J'entre » |
| 2 | `ailes` | Les profs de Hautecime | le Proviseur | niveau 4 (quand les gardiens s'ouvrent) | Chaque prof garde une aile ; chaque jour l'un d'eux sort ; bats-le, il te paie ; un prof qui gagne te montre quoi travailler. P.-S. : « Le dimanche, c'est moi qui sors. » |
| 3 | `lanterne` | La flamme | Marcel | niveau 6 | La série : ta flamme grandit, bleue à cinq jours, le gel de série la met à l'abri. P.-S. : la brume dans les couloirs (« Moi non plus. Enfin… si. ») |
| 4 | `ruines` | L'Empire des épées | Imperator | niveau 9 et un premier gardien vaincu | L'Empire avait les meilleures épées ; il n'en reste que ses mots. *Fortuna favet fortibus*. P.-S. : la brume n'était pas là de son temps |
| 5 | `nuit` | Avant les épreuves | le Proviseur | le 1er juin 2027 | Toutes les fenêtres allumées ; « relisez une dernière fois, puis dormez » ; le Proviseur devant sa porte ; la brume monte de la vallée. P.-S. : « Vous le saurez à la saison prochaine. » |

**La réponse au générique, à l'onboarding** : après « C'est mon héros », LA CONSÉCRATION — la scène du héros seule, « Recrue de Hautecime », son surnom en grand, « Ton histoire commence. » (2,6 s, un tap l'abrège ; `ChoixHeros`, aperçu `/dev/heros`).

## 6. Le grimoire des profs (`lib/lore/grimoire.ts`)

Une page par prof (les 17 du catalogue, Proviseur compris), ouverte la première fois qu'on le bat (`boss_gauges.victories > 0`) : son peuple, son aile, son travers, et **« Pour le battre »** — un VRAI conseil de méthode dans sa matière, dit à sa façon (Grammatork : « Cherche le sujet avant d'accorder le verbe. Il ne pardonne rien, mais toujours poliment. »). Le lore sert la révision sans la moraliser.

## 7. Où ça vit dans le code

- `lib/lore/monde.ts` — le nom de l'Académie, la saison, les règles de ton. `lib/lore/chronique.ts` — chapitres, conditions, statuts (pur, testé). `lib/lore/grimoire.ts` — les pages des profs. `lib/lore/chronique-server.ts` — la lecture en une vague (portefeuille, `boss_gauges`, `ma_chronique`). `lib/lore/chronique-vus.ts` — le repli navigateur.
- **Migration 618** (`supabase/schema/618_chronique.sql`, exécutée le 19/11/2026) : `chronique_vus`, `chronique_marquer` (bornée aux cinq ids, recopiés — le test relit le SQL), `ma_chronique`. Sans elle, les chapitres vus ne sont retenus que dans le navigateur.
- Écrans : `/chronique` (liste + grimoire, `EcranChronique`), `/chronique/<id>` (plein écran : `LecteurChapitre` = `Cinematique` avec les tableaux du chapitre puis la lettre ; `?lettre=1` rouvre la lettre seule). Entrée « La Chronique » dans le menu de l'arène, pastille corail tant qu'un chapitre ouvert n'est pas vu (`components/chronique/store`). La bulle « Nouveau chapitre » (`VeilleChronique`, dans le layout) monte une fois par chapitre au-dessus de la barre d'onglets, après l'écran de chargement, sur les cinq onglets seulement.
- La cinématique d'ouverture (`lib/welcome/cinematique.ts`) **est** le chapitre 1 ; vue à l'onboarding (`libelleFin="J'entre"`), elle n'est pas reproposée.
- Aperçus : `/dev/cinematique?tableau=N`, `/dev/heros` (la consécration), `/dev/chronique` (`?niveau=`, `?gardiens=`, `?vus=`, `?jour=`, `?chapitre=<id>`, `&lettre=1`).

## 8. Les images

Tout est peint dans **Google Flow** (Nano Banana Pro, compte potierlucas77, projet « Studuel - Chronique L'Oubli », 0 crédit).

- **Le générique** : deux tableaux neufs du soir, l'arrivée des peuples (`/images/cinematique/arrivee.webp`) et l'élève de dos capuche relevée, garçon ou fille (`entree.webp`) — `assets-sources/lore/generique/` (`prompts.md`, `brut/`, `convertir.py`) ; le duel (`03`), les profs (`04`) et Marcel (`02`) sont ceux d'octobre. `01.webp` et `05.webp` ne sont plus servis.
- **Les chapitres 2 à 5** : neuf tableaux du matin (`public/images/chronique/s1/`, `assets-sources/lore/saison-1/`) et trois tableaux des boss (Proviseur, Grammatork au thé, Imperator déçu). La tablette garde le PREMIER essai (« FORTUNA FAVET FORTIBUS », vrai latin). `bibliotheque.webp` et `oubli.webp` (l'ancien générique) sont rangés dans `assets-sources/lore/saison-1/retire/`, hors de `public/`.

## 9. La suite (rien n'est codé)

- **Saison 2 — la brume** : d'où vient-elle ? que garde le Proviseur derrière sa porte ? C'est là que l'ancien fil de l'Oubli peut revenir, comme une intrigue (jamais comme une morale). Un chapitre de plus = un id de plus dans `CHAPITRE_IDS` ET une nouvelle migration qui élargit le `NOT IN` de `chronique_marquer`.
- Habiller d'autres gestes en douceur : une ligne sur la carte de série (« ta flamme »), le stade du héros (recrue, apprenti…) sur `/joueur`.
- Le son : un motif de la brume pour la saison 2 (cadrage `docs/CADRAGE-SON.md`).
- Les huit décisions du cadrage de l'ambiance (`docs/CADRAGE-AMBIANCE.md`) restent ouvertes pour les libellés.
