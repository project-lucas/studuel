# Cadrage — La profondeur (25/11/2026)

Demande de Lucas : « fais le maximum pour la profondeur et la durée de vie du jeu. Genshin en a une énorme (artefacts, farm, récolte de fleurs, élévation) : Studuel doit en avoir une aussi. »

La réponse tient en une boucle : **réviser fait tomber des matériaux → les matériaux font grandir le héros → le héros plus fort bat des gardiens plus durs → qui rendent des matériaux plus rares.** Rien de tout cela ne s'achète sans avoir révisé, et rien ne compte en duel classé.

## Ce qui existe

### 1. Le sac et la récolte (migration 626, `lib/profondeur/objets.ts`, `recolte.ts`)
- **Essences** : six familles de matières (Lettres, Nombres, Nature, Monde, Langues, Arts et sport), trois qualités (grise, d'argent, d'or). Réviser une matière fait tomber l'essence de sa famille : une tous les 10 points de travail (les points de la Traque), 120 points au plus par jour et par famille, une essence d'argent à 60 puis à 120 points.
- **Fleurs** du jardin de l'Académie (lys, campanule, edelweiss, rose de givre) : on plante le jour où l'on a travaillé, on cueille 2 fleurs quatre heures plus tard. Deux plantations par parcelle et par jour ; la 3e parcelle s'ouvre au niveau 8, la 4e au niveau 15.
- **Insignes** (bronze, argent, or) : arrachés aux gardiens.
- **Poussière d'étoile** : ce que rend une relique recyclée.
- Fusion (trois d'une qualité → une de la suivante) et transmutation (changer une essence de famille) à l'Atelier.

### 2. Le héros : niveau, élévation, talent (627, `heros.ts`)
- Chaque héros a SON niveau, de 1 à 60, nourri d'essences (celles de sa famille d'affinité valent plus).
- Tous les 10 niveaux, un plafond : il faut l'**élever** (fleurs + insignes + essences) — Novice, Initié, Adepte, Expert, Maître, Grand maître.
- Le **talent** (1 → 6) renforce son super.
- La force du héros ne compte QUE contre les gardiens, dans la Tour et face au Proviseur du mois. Jamais en duel classé.

### 3. Les reliques (627, `reliques.ts`)
- Quatre emplacements par héros : plume, grimoire, sablier, médaillon.
- Six séries (Le Calame, L'Abaque, L'Herbier, L'Atlas, Babel, Les Lauriers) : bonus à deux pièces, second bonus à quatre.
- De 3 à 5 étoiles, une statistique principale qui grandit avec le niveau, des sous-statistiques tirées par le serveur.
- Renforcer (poussière), recycler (rend de la poussière), forger (essences).

### 4. Les gardiens en cinq rangs et le carnet de chasse (628, `gardiens.ts`)
- Un gardien de la Traque se combat du rang I au rang V ; le rang suivant s'ouvre en battant le précédent. Plus de points de vie à chaque rang : c'est l'attaque du héros qui les entame (critique ×1,5, une erreur coûte un cœur).
- Un héros de niveau 1 sans relique bat le rang I en dix bonnes réponses, comme avant.
- Butin par rang (insignes, essences, relique à partir d'un certain rang), première victoire mieux payée.
- **Carnet de chasse** (`/chasse`) : chaque gardien, son meilleur rang, sa médaille.

### 5. La Tour (628, `tour.ts`, `/tour`)
- Douze étages par mois (elle repart à zéro le 1er). Un prof de l'Académie par étage, questions de TOUT le programme de l'élève.
- Trois étoiles par étage : vaincre, vaincre en ayant perdu un cœur au plus, vaincre sans une erreur.

### 6. La saison (629, `saison.ts`, `/saison`)
- **Défis de la semaine** : sept défis à gros compteur, comptés par le serveur du lundi au dimanche ; six réclamés ouvrent le prix de la semaine. (À l'écran « défis » : « Quêtes de la semaine » est déjà le nom du coffre 5/7 jours de la 617.)
- **Carnet de saison** : un mois = une saison, 30 paliers de 140 points, deux voies (libre, Studuel+). Les points se dérivent de ce qui est fait.
- **Le Proviseur du mois** : 12 000 points de vie qu'entame chaque geste du mois, un butin à 25, 50, 75 et 100 %.

### 7. Le défi du jour (638, `defi-jour.ts`, `/defi-du-jour`)
- Un prof par jour, et **la même grille de questions pour toute la classe** (graine = jour + classe). Combat à FORCE ÉGALE : dix bonnes réponses, trois cœurs, ni niveau ni relique ni mutateur.
- Trois étoiles ; chaque étoile nouvelle du jour paie 3 essences grises de la famille du jour et 5 poussières, les trois étoiles une essence d'argent. Sept jours d'affilée : 3 gemmes.
- L'écran dit combien d'élèves de la classe l'ont relevé et combien sans faute.

### 8. Le mutateur de la semaine (`mutateur.ts`, aucune migration)
- Six règles qui tournent chaque lundi (Canon de verre, Profs colosses, Semaine de précision, Longue haleine, Plein élan, Coups d'éclat) ; elles changent les combats de la Traque et de la Tour, jamais le duel classé ni le défi du jour.

### 9. Les portes
- Menu de l'onglet Défi : **La saison**, **La Tour**, **L'Atelier** (héros, reliques, sac, jardin), avec une pastille quand une récompense attend ou qu'une fleur est mûre (`profondeur_dus`, une seule RPC dans la vague de l'onglet).
- La Traque : choix du rang avant le combat, butin à la victoire.

## Les règles tenues
1. **Aucun avantage en duel classé.** Niveau, élévation, talent et reliques ne jouent que contre l'ordinateur (gardiens, Tour, Proviseur).
2. **Tout se gagne en révisant.** Pas d'achat de matériaux en euros ; la voie Studuel+ du carnet donne plus, jamais l'exclusivité de la force.
3. **Le serveur compte et tire.** Récolte, butins, sous-statistiques, compteurs : toujours en RPC `SECURITY DEFINER`, qui répondent `{ok, raison}` (`lib/profondeur/messages.ts` traduit).
4. **Des plafonds par jour** (récolte, plantations) : la profondeur récompense la régularité, pas le marathon.
5. **Le code tolère l'absence des migrations** : tant que 626 → 629 ne sont pas exécutées, les écrans disent « très bientôt » et le reste de l'app ne change pas.

## Fichiers
- Migrations : `supabase/schema/626_sac_recolte_jardin.sql`, `627_heros_elevation_reliques.sql`, `628_gardiens_rangs_tour.sql`, `629_quetes_hebdo_saison_raid.sql`, `638_defi_du_jour.sql` (à exécuter dans cet ordre).
- Logique pure et tests : `lib/profondeur/` (`profondeur.test.ts` relit le SQL).
- Écrans : `app/atelier`, `app/saison`, `app/tour`, `app/chasse` ; composants `components/profondeur/`.
- Combat : `components/BossMode.tsx` (prop `regles`), `components/combat/CombatGardien.tsx`, `lib/combat/coeurs.ts` (cinq cœurs à l'échelle des points de vie).
- Images : `public/images/profondeur/` (26 objets + la scène de la Tour), faites dans Google Flow en planches de neuf — sources `assets-sources/profondeur/`, chaîne `python assets-sources/profondeur/decouper.py` puis `node scripts/profondeur-images.mjs`.

## Ce qui reste
- ⬜ Lucas : exécuter 626 → 629, puis jouer une session complète (réviser, récolter, nourrir, monter un rang) et dire si les barèmes sont trop lents ou trop rapides.
- ✅ Le sceau de Hautecime ANIMÉ dans la cérémonie d'élévation (25/11/2026) : Higgsfield FLUX 3 Video (1:1, 720p, 5 s, la même image au début et à la fin, 30 crédits), détouré par `node scripts/flamme-animee.mjs --source assets-sources/profondeur/anime/sceau.mp4 --sortie public/images/profondeur/sceau-anime --cote 192 --ips 12 --taches 0.002` (WebP animé de 0,4 Mo + image fixe pour le mouvement réduit), servi en `<img>` nu.
- ✅ Une porte vers l'Atelier depuis l'onglet Moi (25/11/2026) : un rond blanc au grimoire à gauche de l'engrenage, dans l'en-tête du bureau (`EcranMoi`, `.atelier` de `Bureau.module.css`) — HORS du carnet, qui reste le design validé. Verdict de Lucas attendu.
- ✅ Cérémonie d'élévation plein écran (`components/profondeur/CeremonieElevation.tsx`, aperçu `/dev/profondeur?vue=elevation`) : décor du héros assombri, rayons, rang, étoiles — en CSS, `transform` et `opacity` seulement.
- ⬜ Ouverture d'un butin : encore une simple rangée de vignettes.
