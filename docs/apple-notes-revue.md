# Studuel : le renvoi à Apple (règle 2.1) avec Studuel+ en achat intégré

Version du 27/11/2026, relue écran par écran. Demande d'Apple (19/11) : une vidéo sur un VRAI iPhone, sous
le dernier iOS, qui commence au lancement de l'app et montre l'inscription, la connexion, la suppression
du compte, le contenu des joueurs avec Signaler / Bloquer, et l'accès au contenu payant ; plus des notes
(but, mode d'emploi, services, régions, contenus tiers). Apple demande aussi de joindre les achats
intégrés à la version (règle 3.1.1).

## 1. Ce qui est déjà fait (vérifié le 27/11)

- **App Store Connect** : groupe « Studuel+ » avec `app.studuel.plus.annuel` (1 an) et
  `app.studuel.plus.mensuel` (1 mois), prix dans 175 pays, semaine d'essai gratuite, noms affichés,
  capture et note de vérification. État « Finaliser avant soumission » : normal, le premier abonnement
  part AVEC une version de l'app. Contrat des apps payantes, banque et fiscalité : actifs.
  Description de la fiche : paragraphe STUDUEL+ avec les liens CGU et confidentialité.
- **RevenueCat** (projet « studuel ») : app « Studuel iOS » (`app.studuel`), clé d'achat intégré valide,
  les deux produits, droit `studuel_plus`, offre `default` (`$rc_annual`, `$rc_monthly`), achats du bac à
  sable ouverts à tout le monde (examinateurs, TestFlight).
- **Base** : 651 en prod (table `abonnements`). Compte démo `demo.playstore@studuel.app` repassé GRATUIT
  (il était en tier3 : l'examinateur n'aurait vu ni la carte ni le bouton d'achat), tous les onglets
  ouverts, deux amis de test (« Lucas » et « QA Claude ») : `supabase/outils/compte-demo-apple.sql`.
- **Code** : achat intégré complet, commité et en ligne le 01/12 (18bf2909), voir `docs/app-store.md` § « Le canal ios ».
- **Vérifié le 01/12 : les étapes 1 à 3 ci-dessous ne sont PAS faites.** `POST /api/revenuecat/webhook` répond 500
  « webhook non configuré » et `vercel env ls production` ne liste que les variables Stripe. Le build 3 reste à lancer.
  Page de tournage des 3 apps : https://claude.ai/artifact/NyjUtEDYnSWCe2hdimsMBT

## 2. À faire par Lucas AVANT de filmer (dans cet ordre)

1. **Clé secrète du webhook** : la générer, la garder pour les étapes 2 et 3.

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **RevenueCat** (app.revenuecat.com, projet « studuel ») :
   - « API keys » : copier la clé publique de « Studuel iOS » (`appl_…`) ; créer une clé secrète
     (« + New secret API key », version **V1**, `sk_…`).
   - « Integrations » → « Webhooks » → nouveau : URL `https://studuel.app/api/revenuecat/webhook`,
     « Authorization header value » = la clé de l'étape 1, environnement « Both ».
   - Conseillé : « Apps » → « Studuel iOS » → copier l'« Apple Server Notification URL », puis dans App
     Store Connect → Studuel → Informations sur l'app → « Notifications du serveur de l'App Store » : la
     coller en production ET en bac à sable (version 2).
3. **Vercel** (Production) : `REVENUECAT_IOS_PUBLIC_KEY` = `appl_…`, `REVENUECAT_SECRET_KEY` = `sk_…`,
   `REVENUECAT_WEBHOOK_SECRET` = la clé de l'étape 1. Sans la clé publique, l'app iPhone ne montre rien
   de Studuel+.
4. **Redéployer** pour que les variables soient lues : Vercel → Deployments → le dernier déploiement Production →
   ⋯ → « Redeploy ». Pas de `vercel deploy` depuis le PC si le dossier contient du travail non commité (il partirait
   en production). Contrôle : `POST /api/revenuecat/webhook` sans en-tête doit répondre 401, plus 500.

5. **Codemagic : build 3** (`natif/ios` a changé : extension RevenueCat). Attendre TestFlight, l'installer
   sur l'iPhone. iPhone à jour (dernier iOS), « Ne pas déranger » activé, batterie chargée.
6. **Répétition sans filmer**, avec le compte démo : Boutique → carte Studuel+ → « Découvrir Studuel+ » →
   les deux formules s'affichent avec « 47,99 € » et « 9,99 € ». Ne rien acheter, ne pas toucher
   « Restaurer mes achats ». Si « L'App Store ne répond pas pour l'instant » : la clé publique manque sur
   Vercel ou le site n'est pas redéployé. Puis se déconnecter (Moi → Mon compte → Se déconnecter).
7. **Fermer l'app** (balayer vers le haut) pour que la vidéo parte d'un lancement à froid.

## 3. Le tournage (une seule vidéo, 5 à 7 minutes)

Centre de contrôle → Enregistrement de l'écran (micro coupé). On part de l'écran d'accueil de l'iPhone.
Prévoir une adresse neuve pour chaque prise, par exemple `apple.video.1@studuel-qa.fr` (la confirmation
par e-mail est désactivée, l'adresse n'a pas besoin d'exister).

### Partie A : un nouveau compte (inscription, achat, contenu payant, suppression)

| # | Geste | Ce qui doit s'afficher |
|---|---|---|
| A1 | Toucher l'icône Studuel. | Écran de chargement, puis le paysage de l'académie et « Entrer ». |
| A2 | « Entrer », répondre aux questions de Marcel, choisir une classe et un héros. | Le parcours d'accueil. |
| A3 | Saisir prénom et nom, e-mail neuf, mot de passe → « Créer mon compte ». Accepter ou refuser les notifications. | L'app s'ouvre sur Réviser (passer les bulles des premiers pas). |
| A4 | Réviser → une matière → un chapitre → lire le cours → faire le quiz (3 ou 4 questions). | Les vibrations, le score, l'XP gagnée. |
| A5 | Moi → roue dentée en haut à droite (Mon compte) → « Ce que comprend Studuel+ ». | L'écran Studuel+ : ce qu'il comprend, puis « Choisis ta formule ». La Boutique d'un compte neuf s'ouvre au niveau 3 : ce lien de Mon compte est le chemin toujours ouvert. |
| A6 | Faire défiler doucement jusqu'en bas. | Annuel coché (« Le plus avantageux »), mensuel, « Essai gratuit : 1 semaine », le texte des conditions (prix et période, renouvellement automatique, 24 h, Réglages), « Conditions d'utilisation · Confidentialité · Restaurer mes achats ». |
| A7 | « Restaurer mes achats ». | « Aucun abonnement Studuel+ trouvé sur ton identifiant Apple. » |
| A8 | « Commencer l'essai gratuit ». | La feuille d'achat d'Apple (TestFlight : aucun débit). Confirmer. |
| A9 | Attendre. | « Bienvenue dans Studuel+ ! », l'écran devient « Ce que ton abonnement fait pour toi ». Si la bourse de la rente du jour s'ouvre, la toucher : c'est aussi Studuel+. |
| A10 | Toucher « Marcel, ton guide » → « J'accepte » (accord IA) → poser une question, par exemple « Explique-moi le théorème de Pythagore ». | Marcel répond : le contenu payant est ouvert. Montrer « Signaler » sous sa réponse, sans l'envoyer. |
| A11 | Moi → roue dentée (Mon compte). | « Abonnement : Studuel+ » et « Gérer mon abonnement sur l'App Store ». Le toucher : la page des abonnements de l'App Store s'ouvre. Revenir dans Studuel. |
| A12 | En bas : « Supprimer mon compte ». | L'avertissement, dont « Un abonnement pris sur l'App Store ne s'arrête pas avec le compte… ». |
| A13 | Écrire SUPPRIMER → « Supprimer définitivement ». | Retour à l'accueil, déconnecté. |

### Partie B : le compte démo (connexion, joueurs, Signaler / Bloquer, où se vend Studuel+)

| # | Geste | Ce qui doit s'afficher |
|---|---|---|
| B1 | « J'ai déjà un compte » → e-mail et mot de passe du compte démo → se connecter. | L'app s'ouvre (Léa, 3e). |
| B2 | Défi → jouer un duel jusqu'au bout. | Le combat, le résultat. |
| B3 | Amis → « Mes amis » : toucher « QA Claude ». | Sa fiche, avec « Signaler ce joueur » et « Bloquer ce joueur » en bas. |
| B4 | « Signaler ce joueur » → choisir une raison. | Le message de confirmation. |
| B5 | « Bloquer ce joueur » → « Bloquer ». | QA Claude sort des amis ; « Lucas » reste. |
| B6 | Moi → roue dentée (Mon compte) → « Joueurs bloqués ». | QA Claude, avec « Débloquer » (ne pas le toucher). |
| B7 | Boutique. | La carte Studuel+ en tête, « Découvrir Studuel+ » : c'est là que l'examinateur achètera. NE PAS la toucher (voir le piège 1). Arrêter l'enregistrement. |

### Les pièges

1. **Partie B : ni achat, ni « Restaurer mes achats », ni écran Studuel+.** L'abonnement de test de la
   partie A appartient à l'identifiant Apple de l'iPhone : restaurer, ou laisser RevenueCat voir ce
   compte, le ferait passer au compte démo, qui doit rester gratuit pour l'examinateur.
2. **L'essai ne se prend qu'une fois par identifiant Apple.** À la deuxième prise, le bouton dit
   « M'abonner à Studuel+ » au lieu de « Commencer l'essai gratuit » : c'est normal et la vidéo reste
   valable. Répéter la partie A sans l'étape A8 avant de filmer pour de bon.
3. **Une prise ratée** : recommencer avec une nouvelle adresse (`apple.video.2@…`), puis recoller
   `supabase/outils/compte-demo-apple.sql` si QA Claude a déjà été bloqué (le script ne remet pas en ami
   un joueur bloqué : le débloquer d'abord dans Mon compte).
4. Le compte démo ne doit jamais repasser en tier3 : ne plus rejouer la requête enregistrée
   « demoapple.sql » du SQL Editor de Supabase.

## 4. Après le tournage

1. Recoller `supabase/outils/compte-demo-apple.sql` dans le SQL Editor : la dernière ligne doit dire
   `free`, `NULL`, au moins 1 ami. Si le palier n'est pas `free`, ne pas soumettre.
2. Se déconnecter du compte démo dans l'app de l'iPhone.
3. App Store Connect → Studuel → version 1.0 :
   - « Build » : remplacer le build 2 par le **build 3** ;
   - « Achats intégrés et abonnements » : ajouter `Studuel+ annuel` et `Studuel+ mensuel` ;
   - « Informations sur la revue de l'app » : compte démo dans « Identifiant » et « Mot de passe »
     (`Documents/cles/studuel-compte-demo-MOTDEPASSE.txt`), les **Notes** ci-dessous, la vidéo en
     « Pièce jointe » (si elle est trop lourde, l'exporter en 1080p) ;
   - « Soumettre à nouveau à l'équipe de vérification des apps ».

## 5. Les notes à coller (champ « Notes », moins de 4 000 caractères)

```
Hello, thank you for the review. Here is the information requested under Guideline 2.1.

1. SCREEN RECORDING (attached: physical iPhone, latest iOS, starts at app launch)
Part A, new account: registration (email), a revision quiz, purchase of the Studuel+ subscription with In-App Purchase (sandbox), "Restaurer mes achats", the unlocked content (Marcel, AI tutor), "Gérer mon abonnement sur l'App Store", then account deletion.
Part B, demo account: login, a duel, Report and Block a friend, the blocked players list, and the Studuel+ card in the Boutique tab.

2. PURPOSE AND AUDIENCE
Studuel is a gamified revision app for French-speaking students, from middle school (age 11+) to university. Students revise the French national curriculum with short lessons, quizzes, past exam papers and revision sheets, earn XP, and play duels and leagues with friends. Marcel, an AI tutor, explains lessons and checks exercises. It makes daily revision regular and motivating.

3. HOW TO USE IT
Demo account: credentials in the Sign-in information fields. It is a free account with every tab open (new accounts unlock tabs as they level up).
- Réviser: choose a subject and a chapter, read the lesson, take the quiz.
- Défi: play a duel.
- Amis: friends and league. Tap a friend, then "Signaler ce joueur" (report) or "Bloquer ce joueur" (block).
- Moi > gear icon (Mon compte): reminders, blocked players ("Débloquer"), AI consent, account deletion ("Supprimer mon compte", type SUPPRIMER).

4. PAID CONTENT: STUDUEL+ (auto-renewable subscription, In-App Purchase)
Where: Boutique tab > Studuel+ card > "Découvrir Studuel+", or Moi > gear icon (Mon compte) > "Ce que comprend Studuel+".
Products (group "Studuel+"): app.studuel.plus.annuel (1 year) and app.studuel.plus.mensuel (1 month), one-week free trial for new subscribers. Prices come from the App Store.
Before purchase the screen shows the price and period, the trial, auto-renewal and how to cancel, links to the Terms of Use (with Apple's standard EULA) and the Privacy Policy, and "Restaurer mes achats".
It unlocks Marcel (AI tutor), the exam mode, corrected past papers and a daily gem allowance. The demo account is free, so you can buy in the sandbox.
Studuel is also a website (studuel.app) that sells the same subscription. Under 3.1.3(b), a subscription bought there also works in the app, and the app offers it with In-App Purchase. The app never shows web prices and never links to an outside purchase.
Deleting the account does not cancel an App Store subscription: the app says so and links to the App Store subscriptions page.

5. USER-GENERATED CONTENT
Nicknames, avatars, league and duels between players. Every player card has Report and Block. A blocked player leaves the blocker's friends and league and can no longer invite or challenge them. We review reports within 24 hours. Nicknames go through a profanity filter. Marcel's answers can also be reported.

6. EXTERNAL SERVICES
- Apple In-App Purchase: payment of Studuel+.
- RevenueCat: subscription status (receives only the account ID and Apple receipts).
- Supabase: authentication (email) and database (Frankfurt).
- Vercel: hosting of the web service the app loads.
- Cloudflare: storage of revision sheets (PDF).
- DeepSeek: Marcel's text answers (no name or email sent).
- OpenAI: reading photos sent to Marcel (no name or email sent).
- ElevenLabs: voice calls with Marcel (microphone used only during a call).
- Google Gemini: drawing the avatar.
- Apple local notifications for the daily reminder.
No advertising.

7. REGIONAL DIFFERENCES
The app works the same in every region (French curriculum, French interface). Mainland China is excluded from distribution.

8. REGULATED INDUSTRY / THIRD-PARTY MATERIAL
Not a regulated service. Lessons and quizzes are written by us. Past exam papers are official French national exam subjects (Ministry of Education), reproduced with their source.

Thank you,
Lucas Potier
```
