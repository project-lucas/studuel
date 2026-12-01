# Studuel sur l'App Store (iPhone)

État au 27/11/2026. La version 1.0 a été refusée par Apple (règle 2.1, « informations manquantes ») :
la coque a été durcie avant le renvoi, voir « La coque depuis le 20/11/2026 », et Studuel+ se vend
désormais par l'App Store (build 3). Le renvoi se prépare avec `docs/apple-notes-revue.md`.

## Ce qui existe

- **Identifiant** : `app.studuel` (Apple Developer, équipe X24JV6VHHM, compte « personne physique »).
- **Fiche App Store Connect** : « Studuel : réviser en jouant », langue française, UGS `studuel-ios`.
- **Coque iPhone** : `natif/ios/` (Capacitor 8, projet à part, ignoré par ESLint, TypeScript et Vercel).
  - Ouvre `https://studuel.app/lancement.html?canal=ios`.
  - iPhone seulement (pas d'iPad : pas de captures iPad à fournir), portrait seulement.
  - Version 1.0.0. `ITSAppUsesNonExemptEncryption = false` (pas de question d'export à chaque envoi).
  - Sans réseau, la page locale `www/hors-ligne.html` s'affiche et propose de réessayer. Elle repart
    seule quand le réseau revient.
  - Icône : l'icône Play (`assets-sources/play-store/icone-512.png`) agrandie à 1024 px. Pour la refaire : `natif/ios/assets/`, puis `npm run icones` dans `natif/ios`.

## Le canal « ios » : Studuel+ par l'App Store, rien en euros (27/11/2026)

Apple exige son propre paiement pour tout contenu numérique, et la règle 3.1.3(b) veut que ce qui se vend
sur le site (Studuel+, Stripe) soit AUSSI vendu dans l'app. `?canal=ios` pose le cookie
`studuel_canal=ios` (`lib/canal.ts`, `public/lancement.html`) : `estAppPlay()` reste vrai (version d'un
store : ni packs de gemmes, ni recharges de Marcel, ni carte bancaire), et `estAppIos()` ouvre Studuel+
par l'achat intégré.

- **Coque** : `@revenuecat/purchases-capacitor` 15 dans `natif/ios` (depuis le build 3). Le site l'appelle
  par `window.Capacitor.Plugins.Purchases` (`lib/natif/achats.ts`). Une coque sans l'extension (build 2)
  reste neutre : ni carte, ni lien, `/plus` renvoie à « Moi » (`PorteAchatsApple`, `SiAchatsApple`).
- **Où l'élève achète** : Boutique → carte Studuel+ (`CartePlusApple`, sans prix) → « Découvrir Studuel+ »,
  ou Moi → Mon compte → « Ce que comprend Studuel+ » (toujours ouvert : la Boutique se découvre au
  niveau 3). `/plus` montre `AchatApple` : formules et prix de l'App Store, essai d'une semaine si
  l'identifiant Apple y a droit, mentions de la règle 3.1.2, CGU, confidentialité, « Restaurer mes achats ».
- **Produits** (groupe « Studuel+ », App Store Connect) : `app.studuel.plus.annuel` (47,99 €/an) et
  `app.studuel.plus.mensuel` (9,99 €/mois), semaine d'essai gratuite, 175 pays. RevenueCat (projet
  « studuel », app « Studuel iOS ») : droit `studuel_plus`, offre `default` (`$rc_annual`, `$rc_monthly`),
  achats du bac à sable ouverts à tous (vérification, TestFlight).
- **Le serveur ne croit jamais l'app** : après l'achat, `synchroniserAchatsApple` relit RevenueCat
  (`GET /v1/subscribers`, `lib/revenuecat/`) et écrit dans `abonnements` (651, fournisseur `revenuecat`) ;
  le webhook `/api/revenuecat/webhook` fait de même à chaque renouvellement, expiration, remboursement ou
  transfert.
- **Mon compte** : « Gérer mon abonnement sur l'App Store » ; supprimer le compte ne résilie pas
  l'abonnement Apple, l'écran le dit. CGU iOS § 6 (EULA standard d'Apple).
- **Variables Vercel** : `REVENUECAT_IOS_PUBLIC_KEY` (appl_…), `REVENUECAT_SECRET_KEY` (clé secrète V1,
  sk_…), `REVENUECAT_WEBHOOK_SECRET` (le même texte que l'en-tête Authorization du webhook). Sans la clé
  publique, rien ne s'affiche : l'app reste neutre.

Le WebView de l'app a ses propres cookies : Safari n'est pas touché.

## Captures iPhone

Les neuf captures 6,9″ (1320 × 2868, PNG sans alpha) sont dans `assets-sources/app-store/iphone-6.9/`
(`01-reviser` → `09-parents`). Ce sont les scènes et les textes du kit Play Store v2 validé par Lucas le
25/10/2026 (`docs/google-play.md`, « Fiche du Store »), refaites au format iPhone : même fond à rayons,
même téléphone incliné, mêmes poses de Marcel. Le titre prend la place gagnée en haut. Aucune n'affiche
de prix en euros. On en envoie huit au plus ; « 09-parents » reste en réserve, comme sur Google Play.

Pour les refaire : `node assets-sources/app-store/rendre-iphone.mjs [scène…]` depuis la racine du dépôt
(Playwright et sharp du projet). Les captures d'écran brutes du kit Play n'existent plus : le script
récupère le téléphone dans les PNG de `assets-sources/play-store/v2/`. Il rejoue la scène v2 pour isoler
Marcel et les objets, les retire du PNG, puis redessine en pleine résolution le fond, le titre, Marcel
et les objets. Pour changer l'écran d'une capture, il faut d'abord refaire la capture Play v2.
`assets-sources/` est ignoré par git : ces fichiers ne vivent que sur le PC de Lucas.

## La coque depuis le 20/11/2026

### Les autorisations (sans elles, iOS ferme l'app)

Le site ouvre l'appareil photo, le micro et la dictée. Dans une app, iOS coupe net dès qu'une de ces
fonctions est demandée sans sa phrase d'explication. `ios/App/App/Info.plist` les porte toutes, en
français, et dit ce que l'élève fait avec :

| Clé | Quand iOS la montre |
| --- | --- |
| `NSCameraUsageDescription` | photo d'un exercice ou d'un cours pour Marcel, la bibliothèque, le dossier d'oral |
| `NSMicrophoneUsageDescription` | atelier d'oral de Marcel, dictée d'une question |
| `NSSpeechRecognitionUsageDescription` | dictée d'une question |
| `NSPhotoLibraryUsageDescription` | choix d'une image déjà dans les photos |
| `NSPhotoLibraryAddUsageDescription` | « Enregistrer l'image » (appui long, image de la semaine à partager) |

Capacitor accorde lui-même la demande du site (`requestMediaCapturePermissionFor`) : l'élève ne voit que
la question d'iOS, une fois. L'app est déclarée en français (`CFBundleDevelopmentRegion`,
`CFBundleLocalizations`, région du projet Xcode).

### Le natif (réponse à la règle 4.2)

Trois extensions Capacitor dans `natif/ios/package.json` : `@capacitor/haptics`,
`@capacitor/local-notifications`, `@capacitor/share`. `npx cap sync ios` les inscrit dans
`ios/App/CapApp-SPM/Package.swift` (le fichier se régénère, ne pas l'écrire à la main).

Le site n'installe aucun paquet Capacitor. La coque pose `window.Capacitor.Plugins` dans la page, même
servie par studuel.app, et `lib/natif/coque.ts` s'en sert. Hors de l'app iPhone (web, Android, ancienne
coque), chaque fonction répond « non » et le site garde son comportement.

- **Vibrations** : `uiVibrate` de `lib/sounds.ts` est le point unique de toute l'haptique. Sur iPhone
  (pas de `navigator.vibrate`), il passe par le moteur haptique : appui de bouton, bonne et mauvaise
  réponse, duel (dépassement, victoire), coffre. L'interrupteur du son les coupe aussi.
- **Rappel du soir** : la carte « Rappels » de `/compte` (`components/NotificationsOptIn.tsx`) programme
  une notification locale chaque jour à 18 h 30. iOS demande l'autorisation au premier appui sur
  « Activer les rappels ». Aucun serveur, pas d'APNs. Le rappel part même si l'élève a déjà révisé.
- **Partage** : l'invitation d'un ami (`components/amis/ligue/partager.ts`) ouvre la feuille de partage
  de l'iPhone.

Ces trois branchements vivent dans le site : ils n'arrivent dans l'app qu'une fois le site déployé.

### Vérifié dans le code de Capacitor 8.6

- Un lien vers un autre domaine, un `mailto:` ou un `tel:` sort dans Safari ou l'app concernée. Seuls
  `studuel.app` et ses sous-domaines restent dans l'app (`server.allowNavigation`).
- Connexion : seul l'e-mail est activé dans Supabase aujourd'hui. Si Apple ou Google sont activés un
  jour, leurs pages partiraient dans Safari et la session n'arriverait jamais dans l'app : il faudra
  ajouter l'hôte Supabase et `appleid.apple.com` à `allowNavigation`, et cacher Google dans l'app (Google
  refuse les WebView). Un bouton Google impose aussi « Se connecter avec Apple » (règle 4.8).
- Icône 1024 px sans transparence. `ITSAppUsesNonExemptEncryption = false`.
- Manifeste de confidentialité (`PrivacyInfo.xcprivacy`) : Capacitor fournit le sien, et le code propre
  à l'app n'appelle aucune API à justifier. Pas de fichier à ajouter.
- Numéro de build : `codemagic.yaml` prend le dernier numéro reçu par TestFlight et ajoute un. Le
  prochain envoi portera donc le 2 ou plus, en version 1.0.0.

### À tester sur un iPhone (TestFlight)

Rien de ce qui suit n'a pu être essayé sans Mac ni iPhone.

1. L'app s'ouvre, se connecte, et tient hors ligne (mode avion, puis retour du réseau).
2. Marcel → photo d'un exercice : la question d'iOS s'affiche en français, la photo part, l'app ne se
   ferme pas. Pareil en refusant. Même essai dans la bibliothèque (cours à partir d'une photo) et le
   dossier d'oral.
3. Atelier d'oral : le micro s'ouvre après la question d'iOS.
4. Dictée d'une question à Marcel : soit elle marche, soit le bouton n'apparaît pas. Jamais de
   fermeture.
5. Appui long sur une image → « Enregistrer dans Photos » : pas de fermeture.
6. Un quiz : une vibration à chaque réponse. Interrupteur du son coupé : plus rien.
7. Compte → Rappels → « Activer les rappels » : question d'iOS, puis notification à 18 h 30.
   « Désactiver » la retire. Notifications refusées : la carte renvoie vers les Réglages.
8. Amis → inviter : la feuille de partage de l'iPhone s'ouvre.
9. Un lien externe (e-mail de contact, site tiers) : il sort dans Mail ou Safari.
10. Annales → bouton « PDF » d'un sujet (et l'icône en haut de la page « Le sujet ») : la feuille de
    partage s'ouvre sur le lien du sujet, et l'app reste en place quand on la referme. « Ouvrir dans
    Safari » montre le PDF.
11. Une fiche de révision en PDF (Réviser → un chapitre → Fiche) : pas d'icône de téléchargement en
    haut à droite. La fiche se lit et se zoome dans l'app.
12. Un cours : pas de bouton d'imprimante en haut à droite.
13. Connexion et création de compte : ni « Continuer avec Apple » ni « Continuer avec Google », pas
    de ligne « ou avec un e-mail ». Le formulaire e-mail est ouvert d'emblée.
14. Créer un compte par l'accueil : à l'écran « On te rappelle de réviser ? », « Activer les
    rappels » fait apparaître la question d'iOS ; accepter ou refuser, l'accueil continue. Accepté :
    Compte → Rappels dit « Désactiver les rappels ».
15. Défi → duel en direct ou équipe → appui sur le code : « Copié ! » s'affiche, ou la feuille de
    partage s'ouvre. Jamais un appui sans effet. Même essai avec Amis → « Mon QR code » → partager.
16. Inscription avec un prénom grossier : refus poli, le formulaire reste rempli.
17. Bloquer un joueur de sa ligue (sa fiche → Bloquer), puis revenir sur Amis : sa ligne affiche
    « Joueur masqué », sans portrait, et ne s'ouvre plus. Les rangs n'ont pas bougé.

### Ce que le site fait autrement dans l'app iPhone (20/11/2026, deuxième passe)

Tout passe par `estAppliIos()` (`lib/natif/coque.ts`), lu côté écran par le crochet
`components/natif/useAppliIos.ts` : faux au rendu serveur, vrai une fois la page montée dans l'app.
Le site et l'app Android ne changent pas.

- **Téléchargement d'un PDF** : la WebView n'a pas de gestionnaire de téléchargement. Un seul bouton,
  `components/natif/BoutonTelecharger.tsx`. Le sujet d'une annale est public (`/api/annales/<id>/sujet`) :
  le bouton ouvre la feuille de partage sur son adresse complète. La fiche de révision demande d'être
  connecté (`/api/fiches/<chapitre>`), Safari n'a pas la session de l'app : le bouton disparaît. Le
  repli du lecteur (`LecteurPdf`, quand pdf.js échoue) suit la même règle.
  À savoir : la feuille de partage reçoit un LIEN, pas le fichier. Elle propose donc d'envoyer, de
  copier ou d'ouvrir dans Safari (qui enregistre et imprime), pas « Enregistrer dans Fichiers ». Pour
  partager le fichier lui-même, il faudrait l'écrire sur le téléphone avec `@capacitor/filesystem`
  (une extension de plus dans la coque, donc un nouveau build).
- **Imprimer le cours** (`LessonPrintButton`) : `window.print()` ne fait rien dans la WebView, le
  bouton n'est pas rendu.
- **Connexion** : `BoutonsOAuth` ne rend aucune porte Apple / Google, même si elles sont activées un
  jour dans Supabase. `/login` retire aussi « ou avec un e-mail », et l'accueil ouvre directement le
  formulaire e-mail.
- **Copier un code** : `copierTexte` (`lib/natif/presse-papier.ts`) essaie le presse-papier, puis la
  feuille de partage de l'iPhone, et ne lève jamais. « Copié ! » ne s'affiche que si la copie a eu
  lieu (code de duel, code d'équipe, lien du QR code, message aux parents).
- **Rappels** : l'écran « Notifications » de l'accueil programme le rappel local de 18 h 30
  (`HEURE_RAPPEL_SOIR`), comme la carte du compte. La carte « Rappels » ne dit plus « ajoute Studuel
  à ton écran d'accueil » dans l'app : dans une coque sans l'extension de rappels, elle se tait.

Deux règles valent partout, pas seulement dans l'app :

- **Prénom** : à l'inscription (`/login` et `/bienvenue`), le prénom passe par le filtre du pseudo
  (`lib/moderation/prenom.ts`). « Marcel », « Marcelle » et « Marcelin » restent de vrais prénoms.
- **Joueur bloqué dans la ligue** : l'onglet Amis lit la ligue par `lireLigueSansBloques`
  (`lib/ligue-server.ts`). Le joueur bloqué garde sa ligne et son rang, mais sans nom, sans portrait et
  sans fiche (« Joueur masqué »). Il n'est pas retiré : le rang de chacun et les zones de promotion se
  calculent sur le groupe entier. Sans la migration 619, la ligue s'affiche comme avant.
- **Pseudo et prénom en lettres latines** (`lib/moderation/alphabet.ts`) : lettres de A à Z, accents
  du français et de ses voisins, Œ et œ ; chiffres, espace, tiret et underscore pour le pseudo ; espace,
  tiret et apostrophe pour le prénom (donc plus de chiffres dans un prénom). Une lettre cyrillique ou
  grecque qui ressemble à la nôtre, un signe invisible : refus poli, « Utilise seulement des lettres de
  notre alphabet ». Les pseudos et prénoms déjà en base ne sont pas revus.
- **Le pseudo s'écrit par le serveur** : `updateGamertag` (`app/defi/profile-actions.ts`) filtre, puis
  écrit avec la clé de service (`lib/supabase/service-server.ts`). Il marche avant comme après la
  migration 621 ; après elle, il a BESOIN de `SUPABASE_SERVICE_ROLE_KEY` sur le serveur (sinon :
  « Le changement de pseudo est en pause »).

### Les migrations de la revue Apple (à exécuter à la main, dans cet ordre)

Supabase Dashboard → SQL Editor → Run. Toutes rejouables. L'app marche avant et après chacune.

| Fichier | Ce qu'elle apporte | Tant qu'elle manque |
|---|---|---|
| `619_signaler_bloquer_joueur.sql` | Signaler et bloquer un joueur (règle 1.2), la page `/admin/signalements-joueurs`, « Joueurs bloqués » dans Mon compte. | « Signaler » et « Bloquer » répondent « bientôt disponible » ; la revue Apple ne peut pas les voir fonctionner. |
| `620_consentement_ia.sql` | L'accord avant l'IA gardé sur le compte (règle 5.1.2(i)). | L'accord est gardé dans un cookie de l'appareil, lié au compte ; il est redemandé sur un autre téléphone et après une déconnexion. |
| `621_noms_proteges.sql` | L'élève ne peut plus écrire son pseudo ni son prénom par une requête directe à l'API ; un déclencheur refuse un pseudo hors alphabet et nettoie le prénom ; un joueur bloqué ne rejoint plus une salle de duel ou d'équipe par son code, n'est plus proposé comme rival rejoué, et ne peut pas parrainer. | Le filtre du pseudo reste contournable par l'API ; le blocage ne couvre pas les salles ni les rivaux rejoués. Rien ne casse à l'écran. |

- La 621 refuse de s'exécuter si la 619 n'est pas en base (elle le dit).
- Après la 621 : vérifier que `SUPABASE_SERVICE_ROLE_KEY` est bien définie sur Vercel (elle sert déjà
  aux notifications), puis changer de pseudo une fois pour s'en assurer.
- Rejouer une des vieilles migrations 003, 007, 008, 010, 016 ou 200 redonne à l'élève le droit
  d'écrire `full_name` / `gamertag` : rejouer la 621 juste après.
- Ce qui reste hors de portée de la base : un prénom grossier écrit en lettres latines, posé en
  appelant directement l'API d'inscription de Supabase (sans passer par le formulaire). La liste de
  mots vit dans l'application, pas en base. Parade : le signalement, puis « Retirer » côté admin — à
  noter, `joueur_moderer` retire le pseudo ou l'avatar, pas encore le prénom.

## Reste à faire

1. **Renvoi à Apple avec Studuel+** : tout le déroulé (variables Vercel, webhook, build 3, vidéo, notes,
   abonnements joints à la version) est dans `docs/apple-notes-revue.md`.
2. **Le compte de démonstration est GRATUIT** (27/11/2026, `supabase/outils/compte-demo-apple.sql`) :
   l'examinateur doit pouvoir acheter Studuel+ dans le bac à sable ; un compte déjà abonné ne voit ni la
   carte ni le bouton d'achat. Ne plus rejouer la requête enregistrée « demoapple.sql » du SQL Editor :
   elle le repasse en tier3.
3. **Contrat « Apps payantes »** (App Store Connect → Business) : actif depuis le 18/11/2026 (banque et
   fiscalité actives).
4. **Fiche** : captures iPhone prêtes (ci-dessus), description (reprendre `docs/google-play.md`),
   URL de confidentialité `https://studuel.app/confidentialite`, catégorie Éducation, classification d'âge,
   questionnaire de confidentialité (données collectées). Ne pas cocher la catégorie « Enfants » : elle
   interdit tout outil d'analyse tiers.
5. **Écran « Notifications » de l'accueil** : fait le 20/11/2026 (rappel local dans l'app).
6. **PDF des annales** : fait le 20/11/2026 (feuille de partage, test 10). Reste possible : partager le
   fichier et non le lien, avec `@capacitor/filesystem`.
7. **Liens des e-mails** (confirmation, mot de passe oublié) : ils s'ouvrent dans Safari, pas dans l'app.
   L'élève doit ensuite se connecter dans l'app avec son mot de passe.
8. Les notifications poussées par le serveur (`lib/push-client.ts`) n'existent toujours pas dans l'app
   iPhone : il faudrait APNs. Le rappel local du soir les remplace pour l'instant.
