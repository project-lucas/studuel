# Cadrage — le tuto bloquant, la dégustation de Marcel et le paiement

> 20/11/2026. Décisions prises avec Lucas en 42 questions (grilling). **Rien de ce document n'est codé** : il se valide d'abord. Ce qui est déjà fait à part : le portail (`/dev/portail`), et l'offre de l'onboarding cachée dans la version des stores.

## 1. Le principe

On fait goûter avant de vendre. Un nouveau compte ne voit plus l'offre Studuel+ pendant l'onboarding : il fait quatre gestes guidés par Marcel, reçoit une vraie fiche et deux cafés, et c'est seulement après qu'on lui propose de payer.

## 2. Le parcours d'un nouveau compte

1. **Le portail** (remplace la cinématique, qui reste le chapitre 1 de la Chronique) : Marcel, les questions, le héros, le rythme.
2. **La création du compte.**
3. **Le tuto**, quatre gestes, sans bouton « Passer » :

| Geste | Ce que fait l'élève | Ce qui s'ouvre ensuite |
|---|---|---|
| 1 | Choisit sa matière, lit un cours | le quiz du chapitre |
| 2 | Fait le quiz | l'onglet Défi |
| 3 | Lance un duel | Marcel |
| 4 | Demande une fiche à Marcel | l'offre, puis tout le reste |

4. **L'offre Studuel+**, qui reprend son blocage et son objectif.

Règles du tuto :
- Un seul bouton allumé à la fois ; le reste est visible sous cadenas (`FeuilleVerrou`), jamais caché.
- Jamais de piège : l'élève peut fermer l'app et reprend au même geste.
- Chaque geste ouvre le suivant sans attendre le niveau. Amis, Boutique et gardiens restent ouverts par niveau (découverte progressive, 601).
- Il remplace le tour « premiers pas » (`TOUR_STEPS`).
- Seuls les comptes créés après la 619 y passent. Les parents n'en ont pas. Toute lecture en échec = tout ouvert, comme la 601.

## 3. La dégustation de Marcel

**Ce que reçoit chaque nouveau compte** : 1 fiche existante offerte + 2 cafés.

- Au geste 4, le champ est pré-rempli : « Fais-moi une fiche de révision sur <le chapitre lu> ». L'élève envoie, ou efface et demande autre chose.
- **Il envoie** : Marcel répond « J'ai justement ta fiche », la fiche PDF du chapitre est débloquée pour de bon dans sa bibliothèque. Aucun appel à l'IA.
- **Il demande autre chose** : la fiche offerte reste en réserve, la demande prend 1 café.
- **Après la fiche offerte**, une fiche qui existe se montre floutée : 30 gemmes pour la débloquer, ou une version texte écrite par Marcel pour 1 café.
- **Sans café** : l'offre Studuel+ revient.

Fait vérifié dans le code : aujourd'hui, une fiche trouvée au catalogue rend seulement un message et un lien (`app/marcel/actions.ts`, `reponseFicheExistante`), gratuitement et sans rien débloquer. Il faut donc ajouter le vrai déblocage, une seule fois par compte.

## 4. Claude derrière Marcel

| Qui | Modèle | Pourquoi |
|---|---|---|
| Les 2 cafés offerts | Claude Opus 5.5 | la meilleure dégustation possible |
| Les abonnés | Claude Sonnet 5.5 | qualité et coût tenables sur 200 cafés |

- Coût estimé d'une fiche (1 500 jetons lus, 1 500 écrits) : environ 3,6 centimes avec Opus, 1,8 avec Sonnet. Soit au plus 7 centimes par nouveau compte.
- Si Claude ne répond pas : repli sur le moteur actuel. Le café n'est débité que si une réponse arrive.
- Rien qui identifie l'élève ne part vers Claude (ni nom, ni e-mail, ni identifiant), comme pour la console coach.
- **Anthropic s'ajoute à `lib/legal/editeur.ts` avant la mise en ligne.**
- Variable : `ANTHROPIC_API_KEY` (déjà utilisée par la console coach).

## 5. Le stock de fiches écrites par Claude

Une fiche écrite n'est jamais produite deux fois.

- **Clé** : classe + matière + sujet normalisé. Claude donne lui-même le titre de sujet (« Théorème de Pythagore ») en écrivant la fiche.
- Une demande qui tombe sur un chapitre du programme rend toujours la fiche PDF, jamais une fiche de Claude.
- Une fiche resservie coûte 1 café à l'élève et rien à produire.
- **Garde-fous** : mention « Écrite par Marcel » ; liste dans l'admin pour corriger ou retirer ; un signalement d'élève sort la fiche du stock jusqu'à vérification.
- **Vie privée** : on n'enregistre ni la demande de l'élève ni qui l'a faite. Claude reçoit la consigne d'écrire une fiche générale.
- Ces fiches sont du texte dans le fil de Marcel, à part des 2 947 PDF.

## 6. Le paiement

- **Prix partout** : 9,99 €/mois, 47,99 €/an, famille 14,99 €/mois (3 comptes), offre de sortie 27,99 €/an. La grille de `lib/premium.ts` (4,99 €) s'aligne sur celle de `lib/paywall/conversion.ts`.
- **Plus d'essai 7 jours promis** : il n'existe pas (la demande part dans `subscription_interest`, l'admin accorde à la main). Le bouton devient « Je veux Studuel+ » tant qu'aucun vrai paiement n'est branché.
- **Stores** : aucune offre en euros (`estAppPlay()`). La dégustation, elle, y est. À la fin du tuto, la version des stores va droit à l'app.
- **Où l'offre apparaît** : fin du tuto ; demande à Marcel sans café ; `/plus` comme aujourd'hui.

Point ouvert, hors de ce cadrage : brancher un vrai paiement (Stripe sur le web, Play Billing et Apple dans les stores).

## 7. La migration 619

Un seul fichier idempotent, à exécuter à la main, inscrit dans `lib/sante.ts` et `_ASSOCIE/sonde-base.mjs`.

1. **L'avancement du tuto** : sur `profiles`, `tuto_depuis` (date, NULL pour les comptes d'avant = pas de tuto) et `tuto_geste` (0 à 4). RPC `tuto_avancer(p_geste)` : n'avance que d'un cran, vérifie côté serveur que le geste est fait (cours lu, quiz fini, duel joué, demande à Marcel).
2. **Les cafés de bienvenue** : 2 cafés crédités à la création du compte (trigger sur `profiles`, une fois). `coach_ask_allowed` les accepte pour un compte gratuit.
3. **La fiche offerte** : `profiles.fiche_offerte_le`, RPC `fiche_offerte_prendre(p_chapitre)` qui débloque le chapitre sans gemmes, une fois par compte.
4. **Le stock** : table `fiches_marcel` (classe, matière, sujet normalisé, contenu, modèle, date, `retiree`), unique sur (classe, matière, sujet). RLS : aucune lecture directe, tout par RPC SECURITY DEFINER ; l'admin lit et retire.

Aucune table n'est liée à un utilisateur, donc rien à ajouter pour la suppression de compte.

## 8. L'ordre de fabrication

1. La 619, testée en local (PGlite), puis exécutée par Lucas.
2. La dégustation : fiche offerte, cafés de bienvenue, Claude avec repli, stock. Vérifiable seule sur `/dev/marcel`.
3. Le tuto en quatre gestes, sur une page `/dev/tuto` d'abord (un modèle avant la série).
4. Le paiement : prix alignés, « Je veux Studuel+ », offre en fin de tuto.
5. Le branchement du portail sur `/bienvenue`.
6. Anthropic dans les pages légales, puis la mise en ligne.

## 9. Ce qui reste à trancher

- Le texte exact de l'offre de fin de tuto selon le blocage et l'objectif (je proposerai les dix variantes).
- La musique d'accueil : une seule version existe, la seconde attend des crédits ElevenLabs.
- Les trois boucles « repos » de Marcel dans Flow.
