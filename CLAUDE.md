@AGENTS.md

# Studuel — guide agent

## Ce projet
Studuel : app de soutien scolaire gamifiée grand public (6e → Terminale, plus le supérieur depuis le 03/11/2026), stores + abonnement Studuel+, interface **entièrement en français**.
Next.js 16 App Router (pas le Next.js connu : voir AGENTS.md) + React 19 + Supabase (auth, Postgres, RLS) + Tailwind CSS 4.
**Base Supabase `studuel` (`vbrwpnwvsnvvvozyzqrb`, eu-west-1)**, visée par `.env.local` et Vercel.
**Scolaria** (suivi scolaire) est une AUTRE app (`Documents/Scolaria_v2_app`) sur une AUTRE base (`qbjviwqnrrtwxadlzial`) ; l'ancienne base `fzwcfmwanivtkxsfpsct` n'est plus servie (gardée telle quelle, en secours).

## Commandes
```bash
npm run dev        # serveur de dev (localhost:3000)
npm run build      # build de production
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm test           # Vitest (tests unitaires de lib/)
```

## Arborescence
- `app/` — pages App Router. Les cinq onglets `amis`, `reviser`, `defi` (central), `moi`, `tresor` : contenu dans `app/<onglet>/onglet.tsx`, rendu par `app/@<onglet>/<onglet>/page.tsx` (routes parallèles), `app/<onglet>/page.tsx` ne porte que le titre. Mutations par Server Actions (`actions.ts` à côté de la page) ; `app/api/` pour les rares routes API ; `app/auth/callback` pour le retour d'auth.
- `components/` — composants React clients ; primitives dans `components/ui/` (shadcn/radix).
- `lib/` — **toute la logique métier, pure et testable**, chaque module avec son `*.test.ts` à côté ; clients Supabase `lib/supabase/server.ts` / `client.ts`.
- `supabase/` — migrations SQL numérotées : `schema/` (structure, RPC, RLS), `contenu/` (seeds), `outils/` (diagnostic).
- `proxy.ts` — rafraîchit la session Supabase avant chaque rendu (remplace le middleware).

## Règles non négociables
- **Logique métier dans `lib/`, pas dans les composants** : fonctions pures + tests Vitest. Les pages/actions ne font qu'orchestrer.
- **Sécurité par RLS** : le serveur n'utilise que la clé anonyme Supabase. Toute nouvelle table a ses policies RLS dans sa migration ; une table liée à un utilisateur DOIT avoir ON DELETE CASCADE ou SET NULL (`compte_supprimer` suit les clés étrangères).
- **Migrations exécutées à la main** dans le SQL Editor du dashboard, jamais par un outil. Nouvelle migration = nouveau fichier numéroté **idempotent** ; ne jamais modifier une migration déjà exécutée ; l'inscrire dans `lib/sante.ts` (et `_ASSOCIE/sonde-base.mjs`) ; signaler à Lucas qu'il doit l'exécuter. Ménage et sonde : `.claude/rules/migrations-supabase.md`.
- **Dates** : jours = clés UTC `YYYY-MM-DD`, semaine commence lundi (index 0). Heures « élève » (créneaux de trajet) en Europe/Paris. Helpers dans `lib/time.ts`.
- **UI en français** uniquement (textes, labels, messages d'erreur). Couleurs par les rôles sémantiques de `globals.css`, **pas de hex en dur** hors flamme.
- **PostgREST rend AU PLUS 1 000 lignes** sans le dire : lecture sans filtre ou par classe/matière → `toutLire` (`lib/postgrest-pages.ts`) avec `.order('id')` ; pour compter, une RPC.
- **Une animation en continu n'anime QUE `transform` et `opacity`, en valeurs littérales** (jamais ombre, fond, filtre, ni `var()` dans les images-clés).
- **Les cinq onglets restent montés** (`OngletsVivants` + `<Activity>`) : règles dans `docs/latence.md`.
- **La version Play ne montre AUCUNE offre en euros** : toute nouvelle offre payante en euros se cache derrière `estAppPlay()` (`lib/canal.ts`).
- Un nouveau sous-traitant de données s'ajoute à `lib/legal/editeur.ts` AVANT la mise en production.
- **Pas de commit sans demande explicite** de l'utilisateur.

## Chantiers datés : où ils vivent
Chaque chantier daté tient en UNE ligne dans la règle de son domaine, `.claude/rules/<domaine>.md` (chargée d'office quand on touche ses fichiers) ; son paragraphe complet (décisions de Lucas, pièges, chemins de code) est dans `docs/journal/<domaine>.md`. **Lire le journal du domaine avant de toucher à un écran qu'il décrit.** Nouveau chantier : une ligne dans la règle, le détail dans le journal.
Règles : `migrations-supabase`, `design-ui`, `performance-onglets`, `reviser`, `contenu-pedagogique`, `arene-modes-jeux`, `arene-duel-combat`, `son-musique`, `economie-boutique`, `amis-ligue`, `quetes-bandeau`, `marcel-studuel-plus`, `moi-joueur-heros`, `parcours-onboarding`, `coach-parents-legal`, `illustrations-assets`.

## Navigation du code (graphify, par défaut)
Avant de fouiller le code pour une question d'architecture (« où est géré X », « qui appelle Y », « qu'est-ce qui dépend de Z »), **interroger le graphe** `graphify-out/` (code + docs) au lieu de lire/grep des dizaines de fichiers :
```powershell
& (Get-Content graphify-out\.graphify_python) -m graphify query "ta question"
```
Il se rafraîchit seul après chaque commit (hook `post-commit`, code seul, zéro token) ; à la main : `graphify update .` (code, gratuit) ou `/graphify` (complet, docs compris). Graphe local (`.gitignore`) : après un clone, `graphify hook install` ; s'il manque, `/graphify` une fois.

## À lire selon la tâche (`.claude/docs/`)
- `architecture.md` — l'arborescence complète (bibliothèque `/carnet`, `test`, `studio`, `parents`, `admin`, rangement de `supabase/`, sonde) : avant d'ajouter, déplacer ou renommer une page.
- `references.md` — PRD, README et les guides de `docs/` (template de matière, encyclopédie, annales, cahier, cadrages) : avant d'écrire du contenu ou de reprendre un cadrage.
- `historique-scolaria-suivi.md` — le mode « suivi scolaire » retiré le 11/11/2026 et la séparation Studuel / Scolaria : dès qu'on parle de coach, de groupes, de joueurs suivis ou de Scolaria.
- `chantiers-cadres.md` — le jeu vivant (25/10) et les cadrages du son et de l'ambiance (30/10) : avant de reprendre l'un d'eux.
