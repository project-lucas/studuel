// Santé de la base : la carte des migrations en attente et de ce qu'elles
// éteignent, MESURABLE à la clé anon.
//
// Le mode de panne n°1 du projet est l'ÉCHEC SILENCIEUX : le code tolère
// volontairement l'absence de ses migrations (déployer avant d'exécuter ne
// doit rien casser), donc une migration oubliée ne produit aucune erreur —
// les cartes disparaissent, les compteurs tombent à zéro, et personne ne le
// voit. Dix jours de features ont dormi ainsi en juillet 2026.
//
// Ce module est la SOURCE UNIQUE de la sonde : /admin/sante exécute ces
// descripteurs côté serveur, et `_ASSOCIE/sonde-base.mjs` (CLI, hors build TS)
// en tient une copie — le test miroir de lib/sante.test.ts vérifie que la
// copie couvre bien toutes les migrations listées ici.

/** Comment vérifier qu'une migration est passée, avec la clé anon. */
export type Sonde =
  /** La table répond (une relation absente renvoie 42P01). */
  | { type: 'table'; table: string }
  /** La colonne répond (absente : 42703). */
  | { type: 'colonne'; table: string; colonne: string }
  /** Une ligne précise existe (seed : présence de données, pas d'erreur). */
  | { type: 'ligne'; table: string; colonne: string; valeur: string }
  /** La RPC existe (PGRST202 = absente ; tout autre retour = présente). */
  | { type: 'rpc'; fn: string; args: Record<string, unknown> }
  /**
   * La ligne a DISPARU — la sonde à l'envers, pour les migrations qui
   * SUPPRIMENT.
   *
   * Une migration de ménage ne crée rien : elle retire. Une sonde 'ligne'
   * ordinaire y répondrait « absente » avant comme après, donc ne dirait rien.
   * Ici l'absence est justement la PREUVE que la migration a tourné — à
   * condition de viser une ligne qu'aucune autre migration ne retire, sans quoi
   * on mesurerait le travail du voisin.
   */
  | { type: 'ligne-absente'; table: string; colonne: string; valeur: string }
  /**
   * La RPC est FERMÉE à la clé anon — la sonde à l'envers, pour les migrations
   * qui ne font que révoquer un droit.
   *
   * Une migration de REVOKE ne crée ni table ni colonne ni fonction : il n'y a
   * rien à observer, et c'est pourquoi la 324 est restée marquée « non
   * sondable » alors même que son effet est parfaitement mesurable. Ce qu'elle
   * change, c'est la RÉPONSE : un appel anonyme qui rendait 200 doit désormais
   * être refusé. On mesure donc une porte qui ne s'ouvre plus.
   */
  | { type: 'rpc-ferme'; fn: string; args: Record<string, unknown> }
  /**
   * La TABLE a DISPARU — la sonde à l'envers, pour une migration de ménage
   * qui supprime des relations entières (375).
   *
   * Une sonde 'table' y répondrait « présente » avant et « absente » après :
   * elle lirait la migration à l'envers. Ici, c'est la relation inconnue
   * (42P01 / PGRST205) qui prouve le passage ; une lecture qui aboutit ou un
   * accès refusé (42501 : la relation existe, elle est seulement fermée)
   * prouvent qu'elle est toujours là.
   */
  | { type: 'table-absente'; table: string }

export type MigrationSante = {
  /** Numéro de la migration ('188'). */
  id: string
  /** Nom du fichier dans supabase/. */
  fichier: string
  /** La feature qu'elle allume. */
  feature: string
  /** Ce que l'élève (ou l'admin) voit TANT QU'ELLE DORT. */
  siAbsente: string
  /**
   * null = non sondable à la clé anon (CREATE OR REPLACE d'une fonction déjà
   * existante, changement de clé primaire, forme des policies…) : à rejouer
   * par sécurité, le rejeu est idempotent.
   */
  sonde: Sonde | null
  /** Présente = une décision de Lucas est requise AVANT de l'exécuter. */
  decision?: string
  /**
   * Présente = la migration est REMPLACÉE : une plus récente a RETIRÉ à dessein
   * ce qu'elle écrivait (le ménage du Sport, 565 → 568, sur la 339). Sa sonde
   * ne veut plus rien dire — elle dirait « absente » pour toujours et la
   * réclamerait à coller —, et la REJOUER serait une erreur : un `ON CONFLICT
   * (id) DO NOTHING` sur un id absent est une insertion, l'ancien contenu
   * reviendrait à côté du neuf. Elle reste au catalogue (chaque fichier du dépôt
   * est surveillé), avec `sonde: null`, et `restantes` l'écarte TOUJOURS.
   */
  remplaceePar?: string
}

/**
 * Les migrations en attente au 2026-07-28, dans l'ORDRE D'EXÉCUTION.
 * Une migration confirmée exécutée en prod se RETIRE de cette liste.
 */
export const MIGRATIONS_SANTE: readonly MigrationSante[] = [
  // 187 et 189 ont longtemps manqué à ce catalogue, qui commençait à 188 : leur
  // état réel était donc INCONNU (audit du 31/07/2026). Elles sont sondables,
  // il n'y avait aucune raison de les laisser dehors.
  {
    id: '187',
    fichier: '187_moi_capacite.sql',
    feature: 'Onglet Moi : moyennes trimestrielles saisies + habitude « Questions »',
    siAbsente:
      'La carte « Ta trajectoire au bac » perd son repli : sans note réelle saisie, elle ne peut afficher aucune moyenne, et le levier « Questions » n’existe pas dans le catalogue d’habitudes.',
    sonde: { type: 'table', table: 'term_grades' },
  },
  {
    id: '188',
    fichier: '188_tour_guide.sql',
    feature: 'Tour guidé post-onboarding',
    siAbsente: 'Le tour guidé ne se lance jamais après l’onboarding.',
    sonde: { type: 'colonne', table: 'profiles', colonne: 'tutorial_completed' },
  },
  {
    id: '189',
    fichier: '189_avatar_vestiaire.sql',
    feature: 'Vestiaire d’avatar (catalogue, achats, déblocages)',
    siAbsente:
      '/moi/avatar est vide : aucun item à acheter ni à débloquer, et les deux RPC d’achat/déblocage n’existent pas — l’écran se charge mais ne propose rien.',
    sonde: { type: 'table', table: 'avatar_items' },
  },
  {
    id: '192',
    fichier: '192_economie_progression.sql',
    feature: 'Portefeuille XP / niveaux / gemmes (économie v2)',
    siAbsente:
      'XP et niveau retombent sur l’ancien calcul dérivé ; aucun événement XP n’est enregistré ; gemmes de série et de niveau jamais versées.',
    sonde: { type: 'table', table: 'user_wallet' },
  },
  {
    id: '194',
    fichier: '194_rotation_boss_miroir.sql',
    feature: 'Rotation des boss réalignée (17 boss)',
    siAbsente:
      'Le trophée du boss de la semaine n’est JAMAIS crédité : la rotation SQL (14 boss) désigne un autre boss que l’app (17).',
    sonde: null,
  },
  {
    id: '195',
    fichier: '195_push_send_log.sql',
    feature: 'Journal d’envoi des rappels push',
    siAbsente:
      'Un rejeu du cron re-notifie tout le monde ; aucun envoi n’est journalisé ni rattrapable.',
    sonde: { type: 'table', table: 'push_send_log' },
  },
  {
    id: '196',
    fichier: '196_push_appareil_familial.sql',
    feature: 'Push sur appareil familial (clé endpoint + user)',
    siAbsente:
      'Sur une tablette partagée, le dernier compte connecté écrase l’abonnement push du précédent.',
    sonde: null,
  },
  {
    id: '197',
    fichier: '197_parents_miroir_maitrise.sql',
    feature: 'Maîtrise côté parent = meilleur score (miroir élève)',
    siAbsente:
      'Le parent voit une maîtrise pessimiste (moyenne de TOUTES les tentatives) : 90 % côté élève peut s’afficher « à renforcer » côté parent.',
    sonde: null,
  },
  {
    id: '198',
    fichier: '198_quota_ia_carnet.sql',
    feature: 'Quota quotidien des appels IA du carnet',
    siAbsente:
      '⚠️ LA SEULE QUI COÛTE DE L’ARGENT : la génération IA du carnet est un relais LLM sans quota, rejouable en boucle sur la clé du projet.',
    sonde: { type: 'table', table: 'ai_call_attempts' },
  },
  {
    id: '199',
    fichier: '199_parents_matieres_classe_courante.sql',
    feature: 'Moyennes parent bornées à la classe courante',
    siAbsente:
      'La moyenne par matière côté parent mélange les classes passées (les quiz de 6e pèsent à vie).',
    sonde: null,
  },
  {
    id: '200',
    fichier: '200_profil_defi.sql',
    feature: 'Profil de jeu Défi (pseudo, badges, bannières)',
    siAbsente:
      'La carte de profil de /defi est dégradée : pas de pseudo de jeu, aucun badge attribuable, aucune bannière.',
    sonde: { type: 'colonne', table: 'profiles', colonne: 'gamertag' },
  },
  {
    id: '201',
    fichier: '201_profile_stats.sql',
    feature: 'Stats de la modale de profil',
    siAbsente: 'La modale de profil affiche des stats à zéro.',
    sonde: { type: 'rpc', fn: 'profile_stats', args: {} },
  },
  {
    id: '202',
    fichier: '202_bronze_loss_shield.sql',
    feature: 'Filet de perte Bronze (classé)',
    siAbsente:
      'Un débutant Bronze perd des trophées dès sa première défaite (le filet n’existe pas).',
    sonde: null,
  },
  {
    id: '203',
    fichier: '203_plan_preparation.sql',
    feature: 'Plan de préparation (contrôle-objet-unique)',
    siAbsente:
      'Ajouter un contrôle ne crée AUCUN plan : la carte de préparation de /reviser reste vide.',
    sonde: { type: 'table', table: 'controles' },
  },
  {
    id: '204',
    fichier: '204_clan_hebdo.sql',
    feature: 'Clan hebdo (contributions, classement, coffre)',
    siAbsente:
      'Le clan hebdo est invisible : un duel 90 s ne crédite rien, aucun classement d’écoles, aucun coffre.',
    sonde: { type: 'table', table: 'clan_week_contributions' },
  },
  {
    id: '205',
    fichier: '205_quetes_journalieres.sql',
    feature: 'Quêtes du jour',
    siAbsente:
      'Les quêtes du jour n’enregistrent aucune progression et ne paient jamais.',
    sonde: { type: 'table', table: 'daily_quests' },
  },
  {
    id: '206',
    fichier: '206_retention.sql',
    feature: 'Tableau de rétention D1/D7/D30',
    siAbsente: '/admin/retention affiche « migration non exécutée ».',
    sonde: { type: 'rpc', fn: 'retention_dashboard', args: { p_days: 30 } },
  },
  {
    id: '207',
    fichier: '207_saison_pass.sql',
    feature: 'Saison mensuelle + Pass (piste de récompenses)',
    siAbsente:
      'La piste de saison est vide : aucune couronne créditée, aucun palier réclamable, aucun titre.',
    sonde: { type: 'table', table: 'season_progress' },
  },
  {
    id: '208',
    fichier: '208_perf_rls_initplan.sql',
    feature: 'Perf RLS (auth.uid() en InitPlan, 225 policies)',
    siAbsente:
      'Aucun impact visible — les policies sont réévaluées ligne à ligne (latence qui grandit avec les tables).',
    sonde: null,
  },
  {
    id: '209',
    fichier: '209_reprise_hardening_192_207.sql',
    feature: 'Reprise du durcissement de l’audit (192·200·203·204·205·207)',
    siAbsente:
      'Les correctifs de l’audit e7aca3a ne sont PAS en base (192→207 déjà exécutées quand ils ont été écrits) : l’XP des quêtes/du clan n’est jamais versée au portefeuille, le pseudo de jeu n’a aucune borne SQL, create_controle est inondable.',
    sonde: null,
  },
  {
    id: '210',
    fichier: '210_fix_clan_active_school_grade_level.sql',
    feature: 'Clan : école active lue sur grade_level',
    siAbsente:
      'La carte de clan et les contributions hebdo sont mortes : clan_active_school lit une colonne `grade` qui n’existe pas.',
    sonde: null,
  },
  {
    id: '211',
    fichier: '211_reprise_controles_depuis_upcoming_exams.sql',
    feature: 'Reprise des contrôles hérités (087 → 203)',
    siAbsente:
      'Les contrôles annoncés AVANT la 203 dorment dans profiles.upcoming_exams : ils n’ouvrent aucune carte de préparation sur Réviser (le Défi et les dossiers, eux, les voient déjà — les deux sources sont fusionnées côté code).',
    // Pas de sonde à la clé anon : la 211 ne crée aucun objet, elle recopie des
    // lignes protégées par RLS (on ne voit que les siennes, et l'agent n'a pas
    // de session élève). Rejeu idempotent — un groupe déjà repris est ignoré.
    sonde: null,
  },
  {
    id: '212',
    fichier: '212_traque_boss.sql',
    feature: 'La Traque — boss débusqués en révisant',
    siAbsente:
      'Aucune jauge de traque : le bandeau des gardiens du jour et la tuile Boss de /defi n’apparaissent pas, réviser ne débusque jamais personne.',
    sonde: { type: 'table', table: 'boss_gauges' },
  },
  {
    id: '213',
    fichier: '213_traque_defaite_fenetre.sql',
    feature: 'La Traque : une défaite ne referme plus la fenêtre d’une heure',
    siAbsente:
      'Perdre un combat de traque efface le gardien débusqué et la moitié de la jauge : la promesse « il disparaît dans 1 h » vaut en réalité UN essai. Le compteur de tentatives affiché à l’écran reste à zéro.',
    // La colonne `attempts` est le marqueur : une colonne absente répond 42703
    // même sous RLS « soi uniquement » (zéro ligne ≠ erreur). Le CREATE OR
    // REPLACE de traque_defaite, lui, n'est pas sondable — mais il arrive dans
    // le même fichier, donc la colonne suffit.
    sonde: { type: 'colonne', table: 'boss_gauges', colonne: 'attempts' },
  },
  {
    id: '214',
    fichier: '214_prep_session_une_par_jour.sql',
    feature: 'Plan de prépa : une session cochée par chapitre et par jour',
    siAbsente:
      'Rejouer le même quiz plusieurs fois dans la journée coche toutes les sessions du chapitre d’un coup : le plan passe « terminé » sans aucune répétition espacée (pédagogie contournée, pas de sur-crédit).',
    // CREATE OR REPLACE d'une fonction de la 203 : non sondable à la clé anon.
    sonde: null,
  },
  {
    id: '215',
    fichier: '215_marcel_jetons.sql',
    feature: 'Marcel : quota d’IA et jetons de Prof',
    siAbsente:
      'La porte de « Demander à Marcel » n’existe pas côté serveur : l’action REFUSE tout appel (fail closed), donc aucun coût ne peut fuir — mais la fonction est simplement indisponible pour les élèves.',
    sonde: { type: 'table', table: 'coach_tokens' },
  },
  {
    id: '193',
    fichier: '193_matieres_completes.sql',
    feature: 'Catalogue de matières complet (+6 matières)',
    siAbsente:
      '6 matières du programme officiel absentes du catalogue — MAIS les exécuter aujourd’hui ajoute 6 coquilles vides cliquables (11 matières sans contenu sur 31).',
    sonde: { type: 'ligne', table: 'subjects', colonne: 'slug', valeur: 'snt' },
    decision:
      'Exécutée. La réserve qui l’accompagnait (« +6 coquilles vides ») est levée par les migrations 216 → 219, qui apportent le contenu des 11 matières vides.',
  },
  // --- Contenu des 11 matières vides (généré par scripts/seed-contenu.mjs) ---
  // Découpé en quatre fichiers : l'éditeur SQL de Supabase devient poussif
  // au-delà de ~300 Ko, et un script à moitié collé est pire qu'un script
  // absent. Les quatre sont indépendants et peuvent s'exécuter dans l'ordre.
  {
    id: '216',
    fichier: '216_contenu_emc_sport.sql',
    feature: 'Contenu EMC + Sport (42 chapitres, 336 questions)',
    siAbsente:
      'EMC reste une coquille cliquable : l’élève ouvre la matière et voit un programme vide, à tous les niveaux. (Sa part Sport n’existe plus : les 565 → 568 l’ont remplacée par la culture sportive.)',
    // SONDE RECIBLÉE (14/10/2026) sur un chapitre d'EMC — « La justice en
    // France », 5e. Depuis le 31/08 elle visait le Sport de lycée, « la seule
    // part du seed que rien ne réécrit » : le ménage des 565 → 568 l'a retirée,
    // et la sonde réclamait la 216 à coller. ⚠️ NE PAS REJOUER la 216 telle
    // quelle : ses 21 chapitres de Sport reviendraient (ON CONFLICT DO NOTHING
    // sur un id absent = insertion) à côté de la culture sportive.
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'ec2defd4-5347-5a9a-8544-ed19d556b2c1' },
  },
  {
    id: '217',
    fichier: '217_contenu_musique_arts.sql',
    feature: 'Contenu Musique + Arts plastiques (42 chapitres, 336 questions)',
    siAbsente:
      'Musique et Arts plastiques restent des coquilles cliquables, du CM2 au lycée.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Les paramètres du son' },
  },
  {
    id: '218',
    fichier: '218_contenu_allemand_grec.sql',
    feature: 'Contenu Allemand + Grec (30 chapitres, 240 questions)',
    siAbsente:
      'Allemand (LV2) et Grec restent vides : deux matières choisies à l’inscription qui ne proposent rien.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Se présenter et saluer' },
  },
  {
    id: '219',
    fichier: '219_contenu_lycee.sql',
    feature: 'Contenu SNT, HLP, LLCER, SI, Maths complémentaires (27 chapitres, 216 questions)',
    siAbsente:
      'Les 5 matières du lycée créées par la 193 restent vides — dont SNT, tronc commun de 2de que TOUS les élèves de seconde ont.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Internet' },
  },
  {
    id: '220',
    fichier: '220_contenu_espagnol_latin_lycee.sql',
    feature: 'Contenu Espagnol + Latin au LYCÉE (18 chapitres, 144 questions)',
    siAbsente:
      'Espagnol et Latin s’arrêtent en 3e alors que leurs `levels` vont jusqu’en Tle : un lycéen qui les choisit ouvre un programme vide — un trou invisible, puisque la matière, elle, a du contenu au collège.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Les temps du passé' },
  },
  {
    id: '221',
    fichier: '221_abonnements_v0.sql',
    feature: 'La caisse v0 : demandes d’abonnement + octroi manuel tracé',
    siAbsente:
      'AUCUN compte ne peut devenir payant (subscription_tier n’est écrit par personne), et cliquer « Choisir cette offre » sur Trésor n’enregistre rien — pas même le fait qu’une famille ait voulu payer. Tout le gating premium reste du code mort.',
    sonde: { type: 'table', table: 'subscription_interest' },
    decision:
      'v0 ASSUMÉE : le paiement se fait hors de l’app (virement, lien externe), Lucas accorde ensuite depuis /admin/abonnements. Aucun prestataire n’est choisi à sa place — le jour venu, son webhook appellera `grant_subscription`.',
  },
  {
    id: '222',
    fichier: '222_oral_echelle.sql',
    feature: 'L’échelle de l’oral (4 barreaux) + le barreau 4 sur l’onglet Amis',
    siAbsente:
      'L’atelier d’oral de Marcel s’ouvre mais ne compte rien, et « demander à un ami de m’écouter » est impossible — les deux écrans le disent franchement au lieu de faire semblant. Aucun audio n’est concerné : il ne quitte jamais l’appareil, migration ou pas.',
    sonde: { type: 'table', table: 'oral_sessions' },
  },
  {
    id: '223',
    fichier: '223_percentile_niveau.sql',
    feature:
      'Le classement en pourcentage par niveau (« Top 2 % des 3e ») sur Défi, Moi et les pages matière',
    siAbsente:
      'Les compteurs restent bruts : « 3 000 trophées » sans sa traduction, et aucune ligne de classement sur Moi ni sur les matières. Rien ne casse et rien de faux ne s’affiche — la ligne est simplement absente, par construction (le lecteur retombe sur « aucun classement »).',
    sonde: { type: 'rpc', fn: 'my_grade_standings', args: {} },
    decision:
      'La RPC est SECURITY DEFINER par OBLIGATION : la RLS de `profiles` ne laisse voir à l’élève que sa propre ligne, donc une jointure classerait tout le monde « 1er sur 1 ». Elle ne renvoie que des rangs et des effectifs, jamais un nom.',
  },
  {
    id: '224',
    fichier: '224_chapitres_vus.sql',
    feature:
      'Les chapitres « vus en cours » — le dénominateur des pourcentages de matière',
    siAbsente:
      'Les cases à cocher du tableau Progrès répondent « le suivi des chapitres n’est pas encore ouvert » et rien n’est enregistré. Les pourcentages ne portent alors que sur ce qui a été travaillé DANS l’app : un chapitre fait en classe mais jamais révisé ici reste compté « pas encore vu ». Rien ne casse, rien de faux ne s’affiche — l’app retombe exactement sur son comportement d’avant le 01/08.',
    sonde: { type: 'table', table: 'chapitres_vus' },
    decision:
      'L’élève déclare le PÉRIMÈTRE (ce que le prof a traité), jamais son NIVEAU : la maîtrise reste mesurée par les quiz et les leçons. Sans cette séparation, l’écran deviendrait un formulaire d’auto-évaluation, et le pourcentage ne vaudrait plus rien.',
  },
  {
    id: '225',
    fichier: '225_contenu_philosophie_tle.sql',
    feature:
      'Le programme de philosophie Tle : les 17 notions du bac, la liberté en trois chapitres (19 chapitres, 152 questions)',
    siAbsente:
      'La philosophie garde ses 5 chapitres d’origine, taillés dans un découpage maison (« La conscience et l’inconscient », « La vérité et la raison ») : un élève qui révise « le devoir », « la technique » ou « le temps » — des sujets tombables au bac — ne trouve rien. Rien ne casse : le programme est seulement incomplet, et faussement rassurant.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Le libre arbitre' },
    decision:
      'La migration SUPPRIME les 5 anciens chapitres au lieu de les compléter : deux d’entre eux portaient exactement le titre d’une notion nouvelle, et `chapters` est UNIQUE(subject_id, level, title) — les garder faisait échouer la migration à mi-parcours. Le contenu perdu est intégralement recouvert par les 19 notions.',
  },
  {
    id: '226',
    fichier: '226_contenu_anglais_grammaire_tle.sql',
    feature:
      'Les 24 fiches de grammaire anglaise en Tle (groupe nominal, groupe verbal, temps, phrase) — 192 questions',
    siAbsente:
      'L’anglais de Terminale n’a que ses 4 axes thématiques : l’app parle des thèmes du bac sans jamais donner l’outil de langue. Un élève bloqué sur le present perfect, les modaux ou le discours indirect ne trouve rien. Rien ne casse — la matière a du contenu, il est seulement incomplet.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Les auxiliaires modaux' },
    decision:
      'Les 4 axes thématiques déjà en base sont CONSERVÉS (ce sont les axes du programme de LV, ils restent au bac) : la grammaire vient derrière, à partir de la position 5. Rien n’est supprimé, contrairement à la 225.',
  },
  {
    id: '227',
    fichier: '227_contenu_histoire_tle.sql',
    feature:
      'Histoire Tle, chapitres 7 à 11 : le monde depuis 1989, la France de 1974 à 1988, l’Europe et la Ve République (13 chapitres, 104 questions)',
    siAbsente:
      'L’histoire-géo de Terminale s’arrête à la Guerre froide : tout le programme d’après 1989 est absent. Rien ne casse, mais un élève de Tle révise un programme amputé de sa seconde moitié.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: '1989, une année de bouleversement géopolitique et économique' },
    decision:
      'PARTIELLE ET ASSUMÉE : les chapitres 1 à 6 du programme n’ont pas encore été transmis. Le bloc démarre donc à la position 26, laissant les positions 6 à 25 libres pour eux — un INSERT gardé par ON CONFLICT DO NOTHING ne met jamais à jour la position d’une ligne existante, donc la place se réserve d’avance ou plus du tout.',
  },
  {
    id: '228',
    fichier: '228_contenu_enseignement_scientifique_tle.sql',
    feature:
      'Le programme d’enseignement scientifique Tle : les 16 fiches des 6 chapitres du BO (climat, énergies, vivant) — 128 questions',
    siAbsente:
      'L’enseignement scientifique de Terminale garde ses 4 fiches de synthèse, qui résument tout le programme en quatre cours : un élève qui révise le transport de l’électricité, les modèles démographiques, les cycles de Milankovitch ou la lignée humaine ne trouve rien. Rien ne casse — la matière a du contenu, il est seulement quatre fois trop gros.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Le transport de l’électricité' },
    decision:
      'La migration SUPPRIME les 4 anciens chapitres, comme la 225 : ce sont des composites que les 16 fiches recouvrent entièrement, et les garder afficherait deux fois le même cours sur la page matière. Le ménage vise les LEÇONS génériques (« L’essentiel du cours » / « Exercices types »), jamais les titres de chapitre, et il est borné au niveau Tle — la Première, bâtie sur le même modèle, n’est pas touchée.',
  },
  {
    id: '229',
    fichier: '229_contenu_geographie_tle.sql',
    feature:
      'Le programme de géographie Tle : mers et océans, dynamiques territoriales, l’UE et la France (20 chapitres, 160 questions)',
    siAbsente:
      'L’histoire-géo de Terminale n’a que DEUX fiches de géographie, deux synthèses (« Mers et océans dans la mondialisation », « L’Union européenne dans la mondialisation »). Un élève qui révise les détroits, la hiérarchie des centres de décision mondiaux, les territoires transfrontaliers ou les recompositions du territoire français ne trouve rien. Rien ne casse : la moitié géographique du programme est simplement absente.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Les lignes de force du territoire français' },
    decision:
      'Aucune suppression, contrairement à la 228. Les deux fiches de synthèse font pourtant doublon avec les chapitres 1 et 3 — mais elles ont été posées par une migration ancienne, idempotente et REJOUABLE, qui les recréerait au prochain passage : un ménage y serait silencieusement annulé. Le bloc démarre à la position 39, derrière les 13 chapitres d’histoire de la 227.',
  },
  {
    id: '230',
    fichier: '230_contenu_emc_tle.sql',
    feature:
      'Le programme d’EMC Tle « La démocratie » : fondements, élections, laïcité, transparence, engagement (12 chapitres, 96 questions)',
    siAbsente:
      'L’EMC de Terminale n’a que les 3 chapitres du socle lycée, écrits pour la 2de, la 1re et la Tle à la fois. Le programme propre à la Terminale — histoire de la démocratie, modes de scrutin, laïcité, exemplarité des élus, nouvelles formes de participation — est absent. Rien ne casse : la matière a du contenu, mais pas celui de l’année du bac.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Les élections, outils de la démocratie' },
    decision:
      'Les 3 chapitres du socle lycée RESTENT : ils valent aussi pour la 2de et la 1re, et une suppression côté Tle serait de toute façon annulée au prochain rejeu de la 216, qui est idempotente. Le bloc démarre donc à la position 4.',
  },
  {
    id: '231',
    fichier: '231_contenu_espagnol_tle.sql',
    feature:
      'Espagnol Tle : les 34 fiches des 4 chapitres du programme (la phrase, le groupe nominal, le groupe verbal, les temps) — 272 questions',
    siAbsente:
      'L’espagnol de Terminale garde ses 3 fiches maison, les mêmes qu’en 2de et en 1re. Un élève qui révise la négation, l’enclise des pronoms, cuyo, l’apocope, le subjonctif ou la concordance ne trouve rien. Rien ne casse : la matière a du contenu, mais pas celui de l’année du bac.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'L’apocope' },
    decision:
      'TERMINALE SEULE : le programme transmis est celui de l’année du bac. La migration SUPPRIME 2 des 3 anciens chapitres (« Les temps du passé », « Ser, estar et les tournures essentielles »), que les fiches neuves recouvrent entièrement — ménage visant les LEÇONS (« Pretérito, imperfecto, perfecto », « Deux verbes “être”, et tout change »), jamais les titres de chapitre. Le filtre `level = Tle` protège à la fois le collège (qui a son propre programme) ET la 2de et la 1re, qui gardent leurs 3 fiches puisque rien ne vient les remplacer à ces niveaux. La 3e fiche, « Le monde hispanique aujourd’hui », est CONSERVÉE partout : elle porte les axes culturels du bac, qu’aucune fiche de grammaire ne remplace. Un UPDATE la renvoie en position 90 côté Tle, parce qu’un INSERT ne renumérote jamais une ligne déjà en base.',
  },
  {
    id: '232',
    fichier: '232_contenu_hlp_tle.sql',
    feature:
      'HLP Tle : les 18 fiches des 6 chapitres du programme (éducation, sensibilité, moi, création, violence, limites de l’humain) — 144 questions',
    siAbsente:
      'La spécialité HLP de terminale garde ses 2 fiches de semestre — les titres mêmes du programme servis comme cours. Un élève qui révise l’identité et le genre, la pop culture, Foucault, la conscience écologique ou la bioéthique ne trouve rien. Rien ne casse : tout le programme tient en deux fiches.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'L’histoire de la psychiatrie (Foucault)' },
    decision:
      'La migration SUPPRIME les 2 chapitres de semestre (« La recherche de soi », « L’Humanité en question »), que les 18 fiches recouvrent entièrement. Le ménage vise les LEÇONS, jamais les titres de chapitre, et il est borné au niveau Tle — la Première garde ses 3 chapitres. La fiche « Méthode de l’épreuve » est CONSERVÉE (l’interprétation littéraire et l’essai ne relèvent d’aucune entrée du programme) et renvoyée en position 90 par un UPDATE.',
  },
  {
    id: '233',
    fichier: '233_contenu_svt_tle.sql',
    feature:
      'SVT Tle (spécialité) : les 22 fiches des 7 chapitres du programme (diversité génétique, temps des roches, la plante, climats, système nerveux, contraction musculaire, stress) — 176 questions',
    siAbsente:
      'La SVT de Terminale garde ses 5 chapitres composites, un par chapitre du BO. DEUX chapitres du programme n’ont aucune entrée du tout : « Comportements, mouvement et système nerveux » et « Produire le mouvement ». Un élève qui révise le réflexe myotatique, le sarcomère, la régulation de la glycémie, la chronologie absolue ou les paramètres de Milankovitch ne trouve rien.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'title', valeur: 'Les réflexes' },
    decision:
      'La migration SUPPRIME les 5 chapitres composites, que les 22 fiches recouvrent entièrement — ménage visant les LEÇONS génériques posées par 008/142 (« L’essentiel du cours », « Exercices types »), jamais les titres de chapitre, et borné au niveau Tle : les six autres niveaux de SVT portent les mêmes leçons et ne bougent pas. ⚠️ CE QUI EST PERDU : les 5 leçons « Exercices types » de la 142 (2 exercices type bac corrigés par chapitre) partent avec leurs chapitres. Elles étaient adossées au découpage composite ; les réécrire fiche par fiche est un chantier à part. ⚠️ La 142 est REJOUABLE : la recoller un jour recréerait le contenu des 5 anciens chapitres — mais pas les chapitres eux-mêmes, qui viennent de la 008 (elle aussi rejouable). Si les deux repassent, les 5 composites reviennent en doublon des 22 fiches.',
  },
  {
    id: '234',
    fichier: '234_chapitre_axe.sql',
    feature:
      'L’axe du programme sur chaque chapitre : la page matière range ses chapitres en sections repliables (les 6 axes d’anglais Tle, les 7 thèmes de SVT) au lieu d’une liste à plat',
    siAbsente:
      'Les chapitres restent affichés à plat, comme aujourd’hui : 28 lignes d’affilée en anglais de Terminale. Rien ne casse (le select de l’axe est isolé et toléré, et `groupChaptersByTheme` retombe sur un groupe unique), mais le regroupement ne s’allumera pour aucune matière tant que la colonne n’existe pas — puis matière par matière, à mesure que les axes seront remplis.',
    sonde: { type: 'colonne', table: 'chapters', colonne: 'theme' },
  },
  {
    id: '236',
    fichier: '236_annales.sql',
    feature:
      'La table `exam_papers` : les annales (une épreuve d’examen d’une session, décrite partie par partie) que l’onglet Annales des 3e, 1re et Tle promettait sans pouvoir les servir',
    siAbsente:
      'L’onglet « Annales » existe pour les trois années à examen, mais n’a rien à montrer : il affiche l’encart « Pas encore d’épreuve ici » sous l’épreuve blanche. Rien ne casse — le select des annales est isolé et toléré, comme celui de l’axe.',
    sonde: { type: 'table', table: 'exam_papers' },
  },
  {
    id: '237',
    fichier: '237_annales_session_2026.sql',
    feature:
      'Les 17 épreuves de la session 2026 (brevet, épreuves anticipées de 1re, bac), avec durée, coefficient, barème partie par partie et les chapitres que chacune mobilise',
    siAbsente:
      'La table des annales reste vide : l’élève de 3e sait que le brevet arrive sans jamais voir à quoi il ressemble — combien de temps, combien de parties, quel barème, quels chapitres tombent où.',
    // NON SONDABLE À LA CLÉ ANON, et ce n'était pas vu. La sonde cherchait ici
    // une LIGNE (une épreuve de la session 2026), mais `exam_papers` (policy de la 236) n'ouvre son SELECT
    // qu'au rôle `authenticated` : à la clé anon la requête réussit et rend
    // TOUJOURS zéro ligne, migration exécutée ou non. La sonde criait donc au
    // loup en permanence — le second visage du bug du 26/08, après le 42501 :
    // là c'était le GRANT qui manquait, ici c'est la policy RLS qui filtre.
    // Une sonde qui ne PEUT pas être vraie doit valoir `null`, pas « éteinte ».
    sonde: null,
    decision:
      'Ce que la migration apporte est la STRUCTURE OFFICIELLE des épreuves, pas les énoncés des sujets tombés : ceux-là demandent un relevé aux sujets officiels, session par session, et viendront dans d’autres fichiers de `scripts/annales/`. Le modèle est prévu pour — les colonnes `session` et `center` distinguent déjà « 2026 » de « 2025 · Amérique du Nord ». ⚠️ LE GRAND ORAL N’Y EST PAS : il vaut coefficient 10 et se prépare sur les DEUX spécialités à la fois, il n’appartient donc à aucune matière alors que `exam_papers` en exige une. Le rattacher arbitrairement à l’une des deux mentirait sur ce qu’il est.',
  },
  {
    id: '238',
    fichier: '238_route_des_trophees.sql',
    feature:
      'La Route des trophées : un compteur de trophées par couple (matière × jeu) sur une courbe par bandes, sa liste blanche `game_catalog`, le journal `game_matches` et la RPC `apply_game_trophies` qui recalcule tout côté serveur',
    siAbsente:
      'Aucune partie de salon ne rapporte de trophée : l’écran de fin affiche l’XP mais pas la ligne « Trophées », et l’espace duel comme la Route affichent des compteurs à zéro. Rien ne casse — l’action retombe sur `null` et la ligne disparaît — mais toute la boucle compétitive est morte.',
    sonde: { type: 'table', table: 'game_trophies' },
    decision:
      'Le barème vit en DEUX exemplaires — `lib/trophy-road.ts` pour l’affichage (annoncer « +10 » avant la partie) et le SQL pour la persistance — parce que le client ne doit jamais décider du gain : `p_won` vient de lui. Le test `lib/trophy-catalog.test.ts` relit le fichier SQL et bloque la dérive entre les deux. La liste blanche `game_catalog` n’est pas décorative : sans elle, un couple (matière, jeu) inventé démarre à 0 trophée, donc dans la bande +10/−0, et le total global — une somme — se gonflerait sans plafond. ⚠️ LA MIGRATION REMET LES TROPHÉES À ZÉRO : l’ancien barème Elo n’est pas convertible en bandes, le pic est donc conservé dans `profiles.legacy_best_trophies` comme trophée d’honneur et la saison repart à neuf. Elle porte aussi le PIC PAR MATIÈRE (`subject_peaks`) et le vivier d’adversaires du duel classé (`subject_ranked_ghosts`), dont dépend le ladder cloisonné par matière (`lib/subject-rank`).',
  },
  {
    id: '239',
    fichier: '239_moteur_questions.sql',
    feature:
      'Le moteur de sélection de questions : `review_items` passe au modèle de Leitner (boîte 1→5, échéance HORODATÉE `due_at`, compteurs de passages, chapitre et niveau dénormalisés) et la vue `question_scope` rattache chaque question à son chapitre, sa matière et son niveau',
    siAbsente:
      'Le jeu « Ton programme » retombe sur son ancien classement par faiblesse de chapitre (jouable, mais sans mémoire : deux parties d’affilée repiochent dans les mêmes quiz) et l’enregistrement des réponses échoue sur des colonnes inconnues — la file « À revoir » et la Revanche cessent d’avancer. Rien ne casse à l’écran ; la répétition espacée, elle, ne progresse plus.',
    sonde: { type: 'colonne', table: 'review_items', colonne: 'due_at' },
    decision:
      'L’échéance passe de DATE à TIMESTAMPTZ, et c’est la raison d’être de la migration : une erreur doit revenir « dans 10 minutes », DANS la même session. Avec une colonne DATE, « maintenant + 10 min » et « aujourd’hui » sont la même valeur — le rappel court était impossible, quel que soit le code au-dessus. `due_date` SURVIT, dérivée de `due_at` par un trigger : elle est la clé de lecture de la file depuis la 021, et un seul écrivain la maintient (même doctrine que `profiles.trophies` en 238). `question_scope` est une VUE et non une table — la donnée existe déjà, la dupliquer créerait une seconde source de vérité à resynchroniser à chaque import de contenu — et elle est en `security_invoker` pour que le gating premium de `quiz_questions` reste en vigueur.',
  },
  {
    id: '240',
    fichier: '240_vestiaire_open_peeps.sql',
    feature:
      'Le catalogue du vestiaire réécrit pour le moteur Open Peeps : 30 coiffures et couvre-chefs (voile, turban, tresses, locks, twists, afro, bantu knots, bonnet, casquette) au lieu de 6, 8 teintes de peau, la tenue devenue couleur de haut',
    siAbsente:
      'Le vestiaire retombe sur son catalogue de repli embarqué (`fallbackCatalog`) : toutes les options s’affichent et se portent, mais GRATUITEMENT — plus de prix, plus de cadenas, plus de déblocages à mériter. L’avatar lui-même se rend correctement (le moteur vit dans lib/avatar.ts, pas en base) ; c’est l’économie du vestiaire qui s’éteint. Rien ne casse à l’écran.',
    // NON SONDABLE À LA CLÉ ANON, et ce n'était pas vu. La sonde cherchait ici
    // une LIGNE (la pièce « hijab »), mais `avatar_items` (policy de la 189) n'ouvre son SELECT
    // qu'au rôle `authenticated` : à la clé anon la requête réussit et rend
    // TOUJOURS zéro ligne, migration exécutée ou non. La sonde criait donc au
    // loup en permanence — le second visage du bug du 26/08, après le 42501 :
    // là c'était le GRANT qui manquait, ici c'est la policy RLS qui filtre.
    // Une sonde qui ne PEUT pas être vraie doit valoir `null`, pas « éteinte ».
    sonde: null,
    decision:
      'Le moteur de rendu passe d’avataaars (22 coiffures, aucune texture de cheveux, ni voile ni tresses) à Open Peeps. Les IDS DES ITEMS NE CHANGENT PAS : un élève qui avait acheté `coif-locks` le possède toujours, seul son `asset_key` est réécrit — `user_avatar_items` n’est jamais touchée, et rien n’est supprimé (on ne rembourse pas en effaçant). CE QUI SE PERD, ET C’EST ASSUMÉ : la coiffure et la couleur de haut de chaque élève repartent du défaut (aucune valeur d’avataaars n’a d’équivalent), tandis que la PEAU et la COULEUR DE CHEVEUX traversent, les palettes ayant été alignées hex pour hex dans lib/avatar.ts. La catégorie `outfit` ne porte plus une coupe de vêtement mais une COULEUR : Open Peeps n’a qu’une silhouette, la variété a déménagé côté coiffures. La catégorie `hair_color` DISPARAÎT — Open Peeps peint la chevelure et les contours du visage d’un même tracé noir, une teinte y serait invisible ; ses sept articles deviennent des coiffures de même prix, ids et possessions inchangés. Le voile, le turban, les tresses et l’afro sont GRATUITS — ce ne sont pas des cosmétiques, ce sont des têtes.',
  },
  {
    id: '241',
    fichier: '241_classes_primaire_et_techno.sql',
    feature:
      'Sept classes de plus : le primaire (CP → CM2) et la voie technologique (1re techno, Tle techno). Le catalogue des matières s’ouvre à ces quatorze classes, et deux matières naissent — « Sciences et technologie » (l’unique science du primaire) et « Grand oral »',
    siAbsente:
      'Les sept classes neuves existent dans l’app — le menu « Ma classe » les propose, un élève peut s’y inscrire — mais AUCUNE matière ne déclare leur niveau. Résultat : un CP, un CM2 ou un 1re techno ouvre Réviser sur une grille VIDE, sans même la mention « Bientôt » (elle suppose une matière à annoncer). Le lycéen de la voie générale et le collégien, eux, ne voient aucune différence. C’est le seul écran cassé, mais il l’est complètement.',
    sonde: {
      type: 'ligne',
      table: 'subjects',
      colonne: 'slug',
      valeur: 'sciences-technologie',
    },
    decision:
      'La voie techno est une CLASSE (« 1re techno »), pas une filière à côté de la classe : c’est ce que demandait la maquette, et ça garde un seul champ à renseigner à l’inscription. Mais son CONTENU n’est pas dupliqué — son tronc commun EST celui de la voie générale, et il reste rangé aux niveaux « 1re » / « Tle ». L’app replie la classe sur son niveau général pour lire les chapitres (`contentLevelFor`, lib/grades.ts) : un 1re techno a donc TOUT le français, l’histoire-géo et les maths de la 1re dès l’exécution de cette migration, sans une ligne de contenu recopiée. Les spécialités technologiques (STMG, STI2D, ST2S…) ne sont PAS déclarées : elles dépendent d’une série que le profil ne demande pas encore, et proposer les spés de la voie générale à un STMG serait pire que ne rien proposer. Le primaire, lui, n’a pas d’alias : son programme lui est propre, ses matières s’affichent « Bientôt » jusqu’à ce que son contenu soit écrit.',
  },
  {
    id: '242',
    fichier: '242_ecole_primaire_clan.sql',
    feature:
      'L’ÉCOLE PRIMAIRE devient un cycle de clan : `schools.level` accepte « primaire », `profiles.primaire_school_id` existe, et les six fonctions qui décidaient du cycle passent de deux branches à trois',
    siAbsente:
      'Un élève du primaire est rattaché à un clan de COLLÈGE : l’app lui demande de chercher SON COLLÈGE, le classe avec des 3e et l’inscrit au tournoi des collèges. Rien ne plante — le `ELSE` des anciennes fonctions envoyait au collège tout ce qui n’était pas le lycée, il continue de répondre. C’est un écran qui ment, pas une erreur. Le collège et le lycée ne voient aucune différence. La lecture du profil, elle, est protégée : `readRowTolerant` réessaie sans la colonne absente (app/defi/profile-actions.ts), donc pseudo, classe et avatar restent affichés.',
    sonde: {
      type: 'colonne',
      table: 'profiles',
      colonne: 'primaire_school_id',
    },
    decision:
      'Un troisième cycle plutôt que ranger le primaire avec le collège : le clan est l’ÉTABLISSEMENT, et une école primaire n’est pas un collège — les mélanger ferait s’affronter des CP et des 3e dans le même classement. `clan_active_school` est réécrite au passage pour DEUX oublis, pas un : le primaire, et la voie technologique (elle lisait `grade_level IN (2de,1re,Tle)`, donc un 1re techno tombait côté collège alors qu’il est au lycée). Les six fonctions sont redéfinies par CREATE OR REPLACE, en repartant de leur dernière version connue (166 pour le tournoi, 210 pour le clan hebdo) : les migrations d’origine ne sont pas modifiées. Côté TypeScript, le ternaire `cycle === college ? … : lycee_school_id` qui traînait à trois endroits devient `activeSchoolId` — c’est ce ternaire, écrit pour deux cycles, qui envoyait un CM1 chercher son lycée.',
  },
  {
    id: '243',
    fichier: '243_anglais_tle_programme_officiel.sql',
    feature:
      'Anglais Tle rendu à son programme : les 4 chapitres hors programme (« Faire société : unité et pluralité », « Environnements en mutation », « Art et débats d’idées », « Innovations et responsabilité ») sont supprimés, et les 24 fiches de langue déjà en base se rangent sous leurs 4 chapitres — Le groupe nominal, Le groupe verbal, Les temps, La phrase',
    siAbsente:
      'L’anglais de Terminale ouvre sur 4 chapitres qui ne sont à aucun programme : ils viennent du tout premier jeu de données (008), qui les donnait pour « les axes du programme de LV » — deux d’entre eux appartiennent en réalité à la spécialité « Anglais, monde contemporain ». L’élève lit donc quatre intitulés absents de son cours avant d’atteindre ses fiches de langue, alignées derrière eux sur 24 lignes à plat.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Le groupe verbal',
    },
    decision:
      'La migration SUPPRIME les 4 chapitres hors programme (leurs leçons partent par cascade) et leurs 4 quiz — `quizzes.lesson_id` étant ON DELETE SET NULL, les quiz survivraient sinon à leur chapitre, orphelins mais toujours tirables par le moteur de questions. Elle REPREND l’ALTER TABLE de la 234 en ADD COLUMN IF NOT EXISTS : 234 n’étant pas jouée en production, sans cette reprise la migration échouerait à mi-parcours, les 4 chapitres déjà supprimés et les fiches pas encore rangées. Les positions des 24 fiches sont RÉÉCRITES UNE À UNE (1 à 24) et non décalées d’un « -4 » : un décalage relatif rejoué décalerait une seconde fois. ⚠️ CE QUI EST PERDU : les cours, fiches de révision, cartes mentales et 12 questions des 4 chapitres supprimés (migrations 043, 067, 141) — tous adossés à des intitulés hors programme.',
  },
  {
    id: '244',
    fichier: '244_espagnol_tle_programme_officiel.sql',
    feature:
      'Espagnol Tle rangé sous les 4 chapitres de son programme (La phrase · Le groupe nominal · Le groupe verbal · Les temps), et la fiche culturelle « Le monde hispanique aujourd’hui » retirée du niveau Tle',
    siAbsente:
      'Les 34 fiches du programme (migration 231) s’affichent à plat, sur 35 lignes d’affilée — la dernière étant une fiche culturelle hors programme renvoyée en fin de liste. L’élève ne retrouve pas les quatre chapitres de son cours, et doit lire les 35 intitulés pour situer le sien.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Le groupe nominal',
    },
    decision:
      'La fiche « Le monde hispanique aujourd’hui » est SUPPRIMÉE côté Terminale (leçon en cascade, plus son quiz et les lignes « À revoir » qui pointaient ses questions) : la 231 l’avait conservée au motif que « les axes du bac ne sont pas de la grammaire », mais une fiche unique qui prétend tenir tous les axes culturels d’une année n’est pas un chapitre du programme — c’est la cinquième ligne qui rouvre le doute sur les quatre autres. Le ménage est borné au niveau Tle : la 2de et la 1re gardent la leur. ⚠️ Le sondage porte sur « Le groupe nominal », un thème que l’anglais (243) porte AUSSI : jouer la 243 seule ferait passer cette ligne au vert à tort. Les deux migrations se collent ensemble.',
  },
  {
    id: '245',
    fichier: '245_contenu_histoire_geo_1re.sql',
    feature:
      'Histoire-Géographie 1re : le programme complet — 43 fiches rangées sous 15 chapitres (6 d’histoire, de la Révolution française à la sortie de la Grande Guerre ; 9 de géographie : métropolisation, espaces productifs, espaces ruraux, France et Chine), 344 questions',
    siAbsente:
      'La Première n’a que CINQ chapitres, hérités du premier jeu de données (« L’Europe face aux révolutions », « La Troisième République », « La Grande Guerre et la fin des empires », « La métropolisation », « Les espaces productifs français »), avec deux leçons génériques chacun. Un élève de 1re qui révise le Second Empire, la question sociale, les sociétés coloniales, les espaces ruraux ou la Chine ne trouve rien : quinze chapitres du programme sur quinze sont absents ou réduits à un titre.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'Le Second Empire (1852-1870) : un régime autoritaire au vernis démocratique',
    },
    decision:
      'La migration SUPPRIME les 5 chapitres hérités (leçons en cascade, plus leurs 5 quiz et les lignes « À revoir » qui pointaient leurs questions) : deux d’entre eux deviennent des CHAPITRES du programme (« L’Europe face aux révolutions », « La Troisième République »), et les garder ferait deux objets du même nom à deux places différentes — un en-tête de section et une ligne de liste. ⚠️ CE QUI EST PERDU : les 10 leçons génériques (« L’essentiel du cours », « Exercices types ») et les questions de ces 5 quiz, écrites pour un découpage que les 43 fiches recouvrent entièrement. ⚠️ Les DELETE sont bornés aux CINQ TITRES EXACTS : sans cette borne, un rejeu effacerait les quiz des 43 fiches neuves, le ménage tournant avant les insertions à chaque passage. Elle reprend enfin l’ALTER TABLE de la 234, jamais exécutée.',
  },
  {
    id: '246',
    fichier: '246_contenu_histoire_tle_1_6.sql',
    feature:
      'Histoire Tle : les chapitres 1 à 6 du programme (1929 → 1969) — crise de 1929, régimes totalitaires, Seconde Guerre mondiale, ordre bipolaire, guerre froide et décolonisation, France de la IVe et de la Ve République : 20 fiches et 160 questions. La migration range aussi TOUT le dossier sous ses 15 chapitres (11 d’histoire, 4 de géographie) et retire les 5 fiches héritées, dont les 2 doublons de géographie connus depuis la 229',
    siAbsente:
      'L’histoire de Terminale commence à « L’influence de la chute de l’URSS sur l’Europe » : tout ce qui précède 1989 manque, sauf trois fiches génériques héritées du premier jeu de données. Un élève qui révise le nazisme, Vichy, la Shoah, la crise de Cuba ou la guerre d’Algérie ne trouve rien. Et les 33 fiches déjà en base (13 d’histoire, 20 de géographie) restent affichées à plat, sans chapitre.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'Le modèle nazi : en Allemagne, Hitler et la montée du nazisme',
    },
    decision:
      'La migration SUPPRIME les 5 chapitres hérités du premier jeu de données. Ce n’est pas seulement un choix : la fiche « La Seconde Guerre mondiale » de ce module porte le MÊME TITRE que l’un d’eux, et `chapters` a un UNIQUE(subject_id, level, title) — sans le ménage, l’insertion serait ignorée et sa leçon tomberait sur une clé étrangère absente, migration arrêtée à mi-parcours. ⚠️ LE POINT DÉLICAT est la garde `theme IS NULL` du ménage : celui-ci tourne AVANT les insertions à chaque rejeu, et borner par le titre seul ferait viser, au second passage, la fiche NEUVE qui porte le même titre. Les chapitres hérités n’ont jamais eu d’axe, les fiches de ce module en portent un dès l’INSERT : la garde les sépare. ⚠️ CE QUI EST PERDU : les leçons génériques et les quiz des 5 chapitres supprimés — dont « Mers et océans dans la mondialisation » et « L’Union européenne dans la mondialisation », les deux doublons que la 229 avait signalés et laissés en place. Deux UPDATE posent enfin leur chapitre sur les 13 fiches de la 227 et les 20 de la 229, qui sont antérieures à la colonne `theme`.',
  },
  {
    id: '247',
    fichier: '247_chapitre_discipline.sql',
    feature:
      'La discipline portée par le chapitre (`chapters.discipline`) : « Histoire-Géo » cesse d’être une liste de 15 chapitres et se lit en DEUX onglets, « Histoire » et « Géographie », chacun avec ses chapitres, sa progression et son bouton « Reprendre »',
    siAbsente:
      'Le dossier Histoire-Géo garde un onglet « Programme » unique, où les 15 chapitres se suivent — les 11 d’histoire puis les 4 de géographie en Terminale, 6 puis 9 en Première. L’élève qui révise la géo remonte tout le programme d’histoire pour l’atteindre. Rien ne casse (le select de la discipline est isolé et toléré, et il retombe sur `id, theme` seul), mais le filtre ne s’allume pour aucune matière tant que la colonne n’existe pas.',
    sonde: { type: 'colonne', table: 'chapters', colonne: 'discipline' },
    decision:
      'Une COLONNE et non deux matières : le bulletin, l’emploi du temps et le bac disent « Histoire-Géographie ». Séparer les deux matières dédoublerait la moyenne, le classement, le boss et la vignette pour une distinction qui n’existe qu’À L’INTÉRIEUR du dossier — c’est un problème d’affichage, il se règle à l’affichage. Le remplissage passe par le THÈME (30 lignes) et non par le titre des 96 fiches : chaque chapitre du programme appartient à une discipline et à une seule. PRÉREQUIS 245 et 246 : sans les thèmes qu’elles posent, l’UPDATE ne trouve rien à remplir.',
  },
  {
    id: '248',
    fichier: '248_enseignement_scientifique_tle_chapitres.sql',
    feature:
      'Enseignement scientifique Tle rangé sous les 6 chapitres de son programme (Science climat et société · Le futur des énergies × 2 · Une histoire du vivant × 3)',
    siAbsente:
      'Les 16 fiches du programme (migration 228) s’affichent à plat, sur 16 lignes d’affilée dont plusieurs intitulés longs et jumeaux (« L’énergie électrique au cours des deux derniers siècles : le XIXe siècle », puis « … : le XXe siècle »). L’élève ne retrouve pas les chapitres de son cours et doit lire les seize titres pour situer le sien.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Le futur des énergies : choix de développement et futur climatique',
    },
    decision:
      'Migration d’ÉCRITURE PURE : un seul UPDATE, aucune suppression — les 4 fiches de synthèse héritées du premier jeu de données sont déjà parties avec la 228, et la sonde confirme que le dossier ne contient que les 16 fiches du programme. Le découpage est en SIX chapitres et non en quatre thèmes du BO : « Le futur des énergies » pèse 6 fiches et « Une histoire du vivant » 6 aussi — les laisser d’un bloc rendrait l’en-tête inutile. Le thème 2 se lit donc en deux chapitres (l’électricité ; les choix de développement) et le thème 3 en trois (biodiversité ; théorie de l’évolution ; technologies et vivant), comme dans les manuels ; le « projet expérimental et numérique » du BO n’est pas un chapitre de cours et n’a aucune fiche. Aucune fiche n’est déplacée : l’ordre du BO est conservé, seules les frontières de sections sont posées. La colonne `theme` (234, jamais exécutée) est reprise en ADD COLUMN IF NOT EXISTS avec ses GRANT par colonne, comme dans les 243 à 246.',
  },
  {
    id: '249',
    fichier: '249_contenu_allemand_tle.sql',
    feature:
      'Allemand Tle : le programme officiel — 36 fiches rangées sous 5 chapitres (La phrase · Le groupe nominal · Les groupes prépositionnels · Le groupe verbal · Les temps), 288 questions',
    siAbsente:
      'L’allemand de Terminale n’a que TROIS chapitres, hérités du bloc lycée de la 218 et identiques en 2de, en 1re et en Tle (« Raconter au passé », « Le datif et les prépositions », « L’Allemagne d’aujourd’hui »). Un élève de Terminale qui révise la déclinaison de l’adjectif épithète, le passif, la relative, le subjonctif II, les verbes à préverbe séparable ou le génitif ne trouve rien.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'L’adjectif épithète et ses déclinaisons',
    },
    decision:
      'TERMINALE SEULE : le programme transmis est celui de l’année du bac. La migration SUPPRIME les 3 chapitres hérités au seul niveau Tle (leçons en cascade, plus leurs quiz et les lignes « À revoir » qui pointaient leurs questions) — deux sont des composites que les fiches neuves recouvrent entièrement (« Raconter au passé » se lit désormais en « Le prétérit » et « Le parfait », « Le datif et les prépositions » en trois fiches du chapitre 3), le troisième est la fiche de civilisation « L’Allemagne d’aujourd’hui », hors programme de langue : même décision que pour « Le monde hispanique aujourd’hui » (244), un dossier de matière ne montre QUE son programme. Le filtre `level = Tle` protège le collège (qui a son propre bloc) ET la 2de et la 1re, qui gardent leurs 3 fiches puisque rien ne vient les remplacer à ces niveaux. ⚠️ CE QUI EST PERDU : les 3 leçons et les 24 questions de ces chapitres, écrites pour un découpage que les 36 fiches recouvrent. ⚠️ La 218 est REJOUABLE : la recoller un jour ferait revenir les 3 anciennes fiches au niveau Tle. Elle reprend enfin l’ALTER TABLE de la 234, jamais exécutée, avec ses GRANT par colonne.',
  },
  {
    id: '250',
    fichier: '250_emc_tle_programme_officiel.sql',
    feature:
      'EMC Tle rangé sous les 2 chapitres de son programme (Fondements et expériences de la démocratie · Repenser et faire vivre la démocratie), et les 3 fiches du socle lycée retirées côté Terminale',
    siAbsente:
      'Les 12 fiches du programme (migration 230) s’affichent à plat, sur 15 lignes d’affilée — les trois premières étant les fiches du socle lycée (« La liberté d’expression et ses limites », « Démocratie et État de droit », « Enjeux du numérique et de l’information »), écrites pour la 2de, la 1re et la Tle à la fois. L’élève ne retrouve pas les deux chapitres de son cours et lit trois intitulés hors programme avant d’arriver au sien.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Fondements et expériences de la démocratie',
    },
    decision:
      'Les 3 fiches du socle sont SUPPRIMÉES au seul niveau Tle (leçons en cascade, plus leurs quiz et les lignes « À revoir » qui pointaient leurs questions) : la 230 les avait conservées et démarrait son bloc à la position 4, au motif qu’un rejeu de la 216 les recréerait — mais trois lignes hors programme en TÊTE de liste rouvrent le doute sur les douze autres, comme les quatre faux axes d’anglais (243) et la fiche culturelle d’espagnol (244). La 2de et la 1re gardent les leurs : elles n’ont pas encore de programme propre. ⚠️ CE QUI EST PERDU : les 3 leçons et les questions de leurs quiz, côté Terminale seulement — le même contenu reste servi en 2de et en 1re. ⚠️ LA 216 EST REJOUABLE : la recoller ferait revenir les trois fiches au niveau Tle. Les positions des 12 fiches sont réécrites une à une (1 à 12) et non décalées d’un « -3 » : un décalage relatif rejoué décalerait une seconde fois.',
  },
  {
    id: '251',
    fichier: '251_svt_tle_chapitres.sql',
    feature:
      'SVT Tle rangée sous les 7 chapitres de son programme (diversité génétique · passé géologique · la plante · climats · système nerveux · contraction musculaire · stress)',
    siAbsente:
      'Les 22 fiches du programme (migration 233) s’affichent à plat, sur 22 lignes d’affilée dont plusieurs intitulés longs et jumeaux (« La chronologie relative : décrypter le temps des roches par l’observation », puis « La chronologie absolue : … par des mesures »). L’élève doit lire les vingt-deux titres pour situer le sien, alors que son cours est écrit en sept chapitres.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'De la plante sauvage à la plante domestiquée',
    },
    decision:
      'Migration d’ÉCRITURE PURE : un seul UPDATE, aucune suppression — les 5 fiches composites héritées de 008/142 sont déjà parties avec la 233, et la sonde confirme que le dossier ne contient plus que les 22 fiches du programme. Le découpage est en SEPT chapitres et non en trois thèmes du BO : « Corps humain et santé » pèserait à lui seul 8 fiches, et ce sont les chapitres, pas les thèmes, que l’élève lit sur le cahier de son professeur — même arbitrage que pour l’enseignement scientifique (248). Aucune fiche n’est déplacée : l’ordre du BO est déjà celui de la base, seules les frontières de sections sont posées. La colonne `theme` (234, jamais exécutée) est reprise en ADD COLUMN IF NOT EXISTS avec ses GRANT par colonne, comme dans les 243 à 250.',
  },
  {
    id: '252',
    fichier: '252_contenu_physique_chimie_tle.sql',
    feature:
      'Physique-Chimie Tle (spécialité) : le programme officiel — 31 fiches rangées sous 7 chapitres (composantes d’un système chimique · évolution temporelle · état final · synthèse organique · mouvements et interactions · énergie · ondes et signaux), 248 questions',
    siAbsente:
      'La spécialité physique-chimie de Terminale n’a que CINQ chapitres, taillés dans un découpage maison hérité des migrations 008 et 143 (« Cinétique chimique », « Acides et bases », « Mécanique : lois de Newton », « Ondes lumineuses : diffraction », « Énergie et thermodynamique »), chacun résumant un pan entier du programme en UNE fiche de dix questions. Des chapitres entiers du BO n’ont aucune entrée : radioactivité et décroissance radioactive, piles et électrolyse, équilibre chimique et quotient de réaction, toute la synthèse organique, champ de gravitation et lois de Kepler, écoulement des fluides, premier principe, transferts thermiques, intensité sonore, effet Doppler, interférences, lunette astronomique, photon, condensateur. Sur une spécialité à coefficient 16, l’élève ne trouve rien sur les deux tiers de son année.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Stratégies en synthèse organique',
    },
    decision:
      'TERMINALE SEULE : le ménage est borné au niveau Tle — les six autres niveaux de physique-chimie portent les mêmes leçons génériques (« L’essentiel du cours », « Exercices types ») et ne bougent pas. La migration SUPPRIME les 5 chapitres composites, que les 31 fiches recouvrent (leçons en cascade, plus leurs quiz et les lignes « À revoir » qui pointaient leurs questions) ; le ménage vise les TITRES DE CHAPITRE exacts, aucun d’eux ne portant d’apostrophe — pas de piège typographique ici, contrairement à la 249. Le découpage est en SEPT chapitres et non en quatre thèmes du BO : le premier thème (« Constitution et transformations de la matière ») pèserait à lui seul 15 fiches sur 31, soit la moitié du dossier sous un seul en-tête — même arbitrage que pour l’enseignement scientifique (248) et la SVT (251). ⚠️ CE QUI EST PERDU : les 5 leçons « Exercices types » de la 143 (elles n’ont aucun quiz en base, sondé le 20/08/2026) et les 50 questions des 5 leçons « L’essentiel du cours ». ⚠️ LES 008 ET 143 SONT REJOUABLES : les recoller ferait revenir les 5 composites en doublon des 31 fiches. La colonne `theme` (234, jamais exécutée) est reprise en ADD COLUMN IF NOT EXISTS avec ses GRANT par colonne, comme dans les 243 à 251.',
  },
  {
    id: '253',
    fichier: '253_contenu_ses_tle.sql',
    feature:
      'SES Tle (spécialité) : le programme officiel — 31 fiches rangées sous les 12 chapitres du BO (croissance · commerce international · chômage · crises financières · politiques européennes · structure sociale · École · mobilité sociale · travail et emploi · engagement politique · justice sociale · environnement), 248 questions',
    siAbsente:
      'La spécialité SES de Terminale n’a que QUATRE chapitres, hérités des migrations 008 et 145 (« Croissance et environnement », « Le commerce international », « Les mutations du travail », « La justice sociale »). Sur les douze chapitres du programme, HUIT n’ont aucune entrée : le chômage, les crises financières, les politiques économiques européennes, la structure sociale, l’École, la mobilité sociale, l’engagement politique, l’action publique pour l’environnement. Toute la sociologie, hormis un chapitre sur le travail, est absente — sur une spécialité à coefficient 16 dont l’épreuve dure 4 heures.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Quelle action publique pour l’environnement ?',
    },
    decision:
      'TERMINALE SEULE : le ménage est borné au niveau Tle — la 2de et la 1re portent les mêmes leçons génériques et ne bougent pas. La migration SUPPRIME les 4 chapitres composites, que les 31 fiches recouvrent (leçons en cascade, plus leurs quiz et les lignes « À revoir » qui pointaient leurs questions) ; aucun des quatre titres ne porte d’apostrophe, donc pas de piège typographique ici. Le découpage est en DOUZE chapitres et non en trois parties du BO : « science économique » pèserait à elle seule 14 fiches, et ce sont les questionnements, formulés en question comme le veut la discipline, que l’élève lit sur le cahier de son professeur — même arbitrage que pour l’enseignement scientifique (248), la SVT (251) et la physique-chimie (252). ⚠️ CE QUI EST PERDU : les 4 leçons « Exercices types » de la 145 (aucun quiz en base, sondé le 20/08/2026) et les 40 questions des 4 leçons « L’essentiel du cours ». ⚠️ LES 008 ET 145 SONT REJOUABLES : les recoller ferait revenir les 4 composites en doublon.',
  },
  {
    id: '254',
    fichier: '254_contenu_nsi_tle.sql',
    feature:
      'NSI Tle (spécialité) : le programme officiel — 20 fiches rangées sous 5 chapitres (appareils en réseaux · structures de données · bases de données · génie logiciel · algorithmique), 160 questions',
    siAbsente:
      'La spécialité NSI de Terminale n’a que QUATRE chapitres, hérités des migrations 008 et 146 (« Structures de données », « Bases de données et SQL », « Réseaux et protocoles », « Algorithmique : les graphes »). Des parties entières du BO n’ont AUCUNE entrée : tout le génie logiciel (paradigmes, modularité, tests, mise au point), la programmation orientée objet, les arbres, la programmation dynamique, la recherche de sous-chaîne, la modélisation d’une base de données et le rôle d’un SGBD.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Génie logiciel',
    },
    decision:
      'TERMINALE SEULE : la Première, qui a son propre programme, n’est pas touchée. ⚠️ LE MÉNAGE EST INDISPENSABLE, pas seulement souhaitable : le chapitre neuf « Structures de données » porte EXACTEMENT le titre d’un chapitre existant, et `chapters` est UNIQUE(subject_id, level, title) — sans suppression préalable, l’INSERT tomberait dans son ON CONFLICT DO NOTHING et ses quatre leçons échoueraient sur une clé étrangère absente, la migration s’arrêtant à mi-parcours. ⚠️ CE QUI EST PERDU : les 4 leçons « Exercices types » de la 146 (aucun quiz en base) et les 40 questions des 4 leçons « L’essentiel du cours ». ⚠️ LES 008 ET 146 SONT REJOUABLES. Les cours ne contiennent aucun bloc de code délimité par des accents graves : le contenu est écrit dans des littéraux de gabarit JavaScript, où l’accent grave fermerait la chaîne — les extraits sont donnés en ligne. ⚠️ LES EXTRAITS SQL DES COURS SONT ÉCRITS EN GRAS ET SANS POINT-VIRGULE, à dessein : une première version de cette migration a échoué le 20/08/2026 dans l’éditeur Supabase sur « 42P01 : la relation eleve n’existe pas », alors que le fichier était sain (`node _ASSOCIE/verifie-chaines.mjs` le découpe selon les règles de Postgres — 12 instructions, zéro « eleve » hors chaîne). C’est le seul module du dépôt dont les cours citent de vraies requêtes : écrites en début de ligne avec leur point-virgule, il suffit qu’un maillon de la chaîne rompe le littéral qui porte le cours pour qu’elles deviennent des instructions réelles — et comme elles sont valides, l’erreur désigne une table fantôme au lieu de la vraie cause. L’éditeur jouant le script dans une transaction, un échec n’applique rien.',
  },
  {
    id: '255',
    fichier: '255_contenu_maths_tle.sql',
    feature:
      'Maths Tle : le programme officiel sur les TROIS matières — 19 fiches de spécialité (algèbre et géométrie · analyse · probabilités), 12 de mathématiques expertes (nombres complexes · arithmétique · graphes et matrices) et 11 de mathématiques complémentaires (analyse · probabilités et statistique), 336 questions',
    siAbsente:
      'La spécialité maths de Terminale n’a que CINQ chapitres pour QUINZE sections au BO : manquent EN ENTIER la géométrie dans l’espace, la combinatoire, le raisonnement par récurrence, les limites de suites, la dérivation des composées, les fonctions trigonométriques, le calcul intégral et toute la chaîne probabiliste. C’est l’écart le plus grave du dépôt (audit du 07/08/2026, priorité n° 1) : une spécialité à coefficient 16 et 4 heures d’épreuve, couverte à un tiers. Les deux options ne valent guère mieux : 3 chapitres en expertes, 4 en complémentaires.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Algèbre et géométrie',
    },
    decision:
      'TROIS MATIÈRES, UNE SEULE MIGRATION. La maquette de référence range les 8 chapitres sous un dossier unique « Maths Tle », dont 5 relèvent des options ; l’app sépare `maths`, `maths-expertes` et `maths-complementaires` depuis l’origine, chacune cochable dans « Ma classe ». Les fusionner montrerait à un élève de spécialité seule un programme qu’il ne suit pas, et contredirait la règle « un dossier ne montre QUE son programme » — les fiches d’option restent donc dans leur matière, et le préfixe « Option mathématiques expertes : … » disparaît des en-têtes. ⚠️ LE MÉNAGE EST INDISPENSABLE côté spécialité : deux fiches neuves (« Limites de fonctions », « Primitives et équations différentielles ») portent EXACTEMENT le titre d’un chapitre existant, et le filtre level = Tle est tout aussi nécessaire — `maths` existe sur SEPT niveaux. ⚠️ APOSTROPHE TYPOGRAPHIQUE côté complémentaires : le titre « Suites et modèles d’évolution » porte le U+2019 de la 219 ; écrit droit, le DELETE ne trouverait rien sans rien signaler (piège de la 249). ⚠️ CE QUI EST PERDU : les 12 leçons « Exercices types » des 139 et 149 (aucun quiz en base) et les questions des leçons « L’essentiel du cours ». ⚠️ LES 008, 139 ET 149 SONT REJOUABLES, et la 219 est un fichier GÉNÉRÉ donc rejouable aussi.',
  },
  {
    id: '256',
    fichier: '256_contenu_hggsp_tle.sql',
    feature:
      'HGGSP Tle (spécialité) : le programme officiel — 24 fiches rangées sous les 6 thèmes du BO (nouveaux espaces de conquête · faire la guerre, faire la paix · histoire et mémoires · patrimoine · environnement · enjeu de la connaissance), 192 questions',
    siAbsente:
      'La spécialité HGGSP de Terminale n’a que QUATRE chapitres composites, hérités des migrations 008, 054, 075 et 147 (« Environnement : exploiter, préserver », « Guerres et paix », « L’enjeu de la connaissance », « Le patrimoine »), là où le programme en compte SIX. Deux thèmes entiers n’ont AUCUNE entrée : « De nouveaux espaces de conquête » (droit de la mer, conquête spatiale, câbles sous-marins, stratégie maritime chinoise) et « Histoire et mémoires » (guerre d’Algérie, responsabilités de 1914, génocide des Juifs et des Tsiganes, jugement des crimes de masse au Rwanda et dans les Balkans). Un tiers d’une spécialité à coefficient 16 est hors d’atteinte.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'De nouveaux espaces de conquête',
    },
    decision:
      'TERMINALE SEULE : la Première garde ses 4 fiches composites — il lui manque le thème « Analyser les dynamiques des puissances internationales », c’est un chantier à part. Le ménage est donc borné à level = Tle, sans quoi il emporterait les deux leçons génériques du niveau 1re, qui portent les mêmes titres. AUCUNE COLLISION DE TITRE cette fois : les 24 fiches neuves ont été comparées une à une aux 4 chapitres composites, aucune ne reprend leur intitulé — le ménage relève de la règle « un dossier ne montre QUE son programme », pas d’une contrainte d’unicité. La garde `theme IS NULL` rend le rejeu inoffensif : les composites sont antérieures à la 234 et n’ont jamais eu d’axe, les fiches neuves en portent un dès l’INSERT. ⚠️ CE QUI EST PERDU : les 4 leçons « Exercices types » de la 147 (2 exercices type bac corrigés chacune, aucun quiz en base) et les 40 questions des 4 leçons « L’essentiel du cours ». ⚠️ LES 008, 054, 075 ET 147 SONT REJOUABLES : les recoller ferait revenir les 4 fiches composites en doublon.',
  },
  {
    id: '257',
    fichier: '257_hlp_tle_chapitres.sql',
    feature:
      'HLP Tle rangé sous ses 6 chapitres : les 18 fiches de la 232 reçoivent le thème du programme (éducation et émancipation · expressions de la sensibilité · métamorphoses du moi · création, continuités et ruptures · histoire et violence · l’humain et ses limites)',
    siAbsente:
      'La page HLP de Terminale aligne 19 lignes à plat au lieu d’afficher les six chapitres du programme. Les 18 fiches sont pourtant là, dans le bon ordre depuis la 232 : il ne manque que la colonne `theme` qui les coiffe.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Les métamorphoses du moi',
    },
    decision:
      'ÉCRITURE PURE, aucune suppression — c’est le geste de la 248 (enseignement scientifique), pas celui des 243/251/256. LES SIX THÈMES DEVIENNENT LES CHAPITRES, ET NON LES DEUX SEMESTRES : le BO découpe l’année en deux semestres de trois thèmes, mais deux blocs de neuf fiches n’aideraient personne — c’est aussi le découpage de la maquette. ⚠️ LA FICHE « MÉTHODE DE L’ÉPREUVE » RESTE À `theme IS NULL`, délibérément : elle ne relève d’aucune entrée du BO, la 232 l’a renvoyée en position 90, et l’épreuve de la 237 la désigne comme son chapitre de rattachement. Vérifié dans le code avant d’écrire : `groupChaptersByTheme` la rend dans un groupe SANS en-tête à sa place d’apparition, et `ChapterList` ne lui fait pas consommer de numéro — les six chapitres restent numérotés 1 à 6. ⚠️ LES 18 TITRES ONT ÉTÉ EXTRAITS DE LA BASE, PAS RECOPIÉS (apostrophes typographiques et guillemets français de la 232, un fichier généré) : une apostrophe droite ne ferait pas échouer l’UPDATE, elle ne trouverait pas la ligne EN SILENCE — piège de la 249, d’où le filet de fin de fichier.',
  },
  {
    id: '258',
    fichier: '258_contenu_enseignement_scientifique_1re.sql',
    feature:
      'Enseignement scientifique 1re : les 22 fiches du programme rangées sous leurs 5 chapitres (matière · Soleil · Terre · son et musique · mathématiques) — 176 questions',
    siAbsente:
      'L’enseignement scientifique de Première garde ses 4 fiches de synthèse, qui résument tout le programme en quatre cours — et la partie MATHÉMATIQUES, entrée dans la matière à la rentrée 2023 pour les élèves sans spécialité maths, n’existe nulle part. Un élève qui révise les cristaux, la loi de Wien, l’albédo, Ératosthène, la radiochronologie, la gamme tempérée, l’échantillonnage d’un son, le taux d’évolution ou le nombre dérivé ne trouve rien. Rien ne casse : le tiers mathématique du programme est simplement absent.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Son et musique, porteurs d’informations',
    },
    decision:
      'PREMIÈRE SEULE : le ménage est borné à level = 1re — la Terminale de la même matière est déjà rangée (228 + 248) et ne bouge pas. LE MÉNAGE VISE `theme IS NULL`, PAS LES TITRES, et c’est un choix : le chapitre « Le Soleil, source d’énergie » porte en base une apostrophe DROITE (relevé caractère par caractère le 20/08/2026) là où le contenu récent porte l’apostrophe typographique — un DELETE par titre ne trouverait pas la ligne EN SILENCE (piège de la 249) et laisserait une fiche composite en tête du dossier. Le critère « pas de chapitre de programme » vise exactement les mêmes quatre lignes sans dépendre d’un caractère, et il est sûr au rejeu : les 22 fiches neuves portent leur chapitre dès l’INSERT, le ménage tourne avant les insertions. LE DÉCOUPAGE EST CELUI DE LA MAQUETTE : quatre thèmes du BO plus les mathématiques ; le « projet expérimental et numérique » n’est pas un chapitre de cours mais un travail d’année, sans fiche à réviser — même arbitrage qu’en Terminale (248). ⚠️ CE QUI EST PERDU : les 4 leçons « Exercices types » (aucun quiz en base) et les 40 questions des 4 leçons « L’essentiel du cours ». ⚠️ LES 008 ET 142 SONT REJOUABLES : les recoller ferait revenir les 4 composites en doublon.',
  },
  {
    id: '259',
    fichier: '259_contenu_francais_1re.sql',
    feature:
      'Français 1re : les 18 fiches des quatre objets d’étude du bac (poésie, littérature d’idées, roman, théâtre) et les 10 fiches de grammaire du BO — 224 questions, et le dossier passe à trois rayons',
    siAbsente:
      'Le français de Première garde ses 5 fiches composites : AUCUNE œuvre au programme n’a sa fiche — ni les Cahiers de Douai, ni Manon Lescaut, ni La Peau de chagrin, ni Colette, ni Le Menteur. Un élève qui prépare son oral ou sa dissertation ne trouve rien, et la question de grammaire, qui vaut 2 points sur 20 à l’oral, n’a aucune entrée. Rien ne casse : la matière la plus lourde du bac de 1re est simplement vide.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'discipline',
      valeur: 'grammaire',
    },
    decision:
      'LE DOSSIER PREND TROIS RAYONS, et c’est le vrai changement : la colonne `chapters.discipline` (migration 247), jusque-là réservée aux deux disciplines de l’histoire-géo, porte désormais aussi « programme » / « fiches » / « grammaire » pour le français. Le besoin est identique — couper une liste que personne ne parcourt en entier — et le mécanisme aussi (`disciplinesOf` → `modesFor`, testés) : la page rend un onglet par rayon, avec son propre compte et son propre « Reprendre ». Une colonne `section` en doublon n’aurait rien réglé de plus, d’où le choix d’élargir celle qui existe (commentaires mis à jour dans lib/subject-template.ts). LE MÉNAGE VISE `theme IS NULL` : la fiche de synthèse neuve « La poésie du XIXe au XXIe siècle » porte le titre EXACT de l’ancien chapitre composite, et `chapters` est UNIQUE(subject_id, level, title) — sans le ménage joué avant, l’INSERT tomberait dans le ON CONFLICT DO NOTHING et la leçon échouerait sur une clé étrangère absente. PREMIÈRE SEULE : le français existe sur six niveaux, tous bâtis sur le même modèle de cinq composites. ⚠️ CE QUI EST PERDU : les 5 leçons « Exercices types » et les 50 questions des 5 leçons « L’essentiel du cours ». ⚠️ LES 008 ET 142 SONT REJOUABLES.',
  },
  {
    id: '260',
    fichier: '260_contenu_francais_1re_anciens.sql',
    feature:
      'Français 1re : les 30 fiches du chapitre « Anciens programmes » (Phèdre, Figaro, Les Fleurs du mal, Gargantua, Olympe de Gouges…) — 240 questions',
    siAbsente:
      'Le rayon Programme du français s’arrête aux 18 fiches des quatre objets d’étude en cours. Les œuvres des programmes précédents — celles que gardent les descriptifs d’oral, les devoirs et les concours blancs — n’ont pas de fiche.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'theme',
      valeur: 'Anciens programmes',
    },
    decision:
      'SÉPARÉE DE LA 259 POUR UNE RAISON DE TAILLE : les 58 fiches réunies produisaient 339 Ko, au-delà des ~300 Ko que l’éditeur SQL de Supabase tient sans devenir poussif, et un script à moitié collé est pire qu’un script absent. La coupe suit la seule ligne qui ait un sens : les objets d’étude au programme d’un côté, les œuvres sorties du programme de l’autre. ⚠️ ORDRE : LA 259 D’ABORD — c’est elle qui pose les colonnes `theme` et `discipline` et qui fait le ménage ; cette migration n’écrit que des fiches neuves. Les positions démarrent à 19 (`positionDepart`), derrière les 18 fiches des quatre objets d’étude : repartir de 1 mêlerait les deux migrations dans un ordre indéfini, la page matière triant par position.',
  },
  {
    id: '261',
    fichier: '261_contenu_francais_fiches_a.sql',
    feature:
      'Français 1re, rayon « Fiches de lecture » (1/5) : 52 fiches, de « Art » de Yasmina Reza à Cyrano de Bergerac — 312 questions',
    siAbsente:
      'Le troisième rayon du dossier de français reste vide : un élève qui cherche la fiche d’une œuvre précise pour un devoir, une dissertation ou une lecture cursive ne trouve rien. L’onglet « Fiches » n’apparaît même pas, faute de chapitre portant `discipline = fiches`.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'discipline',
      valeur: 'fiches',
    },
    decision:
      'FORMAT COURT ASSUMÉ, différent de celui du rayon Programme : l’histoire, les personnages, ce qu’il faut retenir, une phrase à citer, et six questions — on vient chercher une fiche, on ne la révise pas pour l’oral. LES TITRES PORTENT L’AUTEUR (« Manon Lescaut, abbé Prévost ») comme dans la maquette, ce qui n’est pas décoratif : `chapters` est UNIQUE(subject_id, level, title), et c’est ce qui permet à une même œuvre d’exister dans le rayon Programme (titre nu) et dans le rayon Fiches. CINQ MIGRATIONS (261 → 265) par tranches alphabétiques : réunies, les 260 fiches feraient près d’un mégaoctet, quand l’éditeur SQL de Supabase devient poussif au-delà de ~300 Ko ; chaque tranche pèse ~205 Ko. Les positions se suivent d’un module à l’autre (100 → 359) pour que l’ordre alphabétique de la maquette soit celui de la page. ⚠️ ORDRE : LA 259 D’ABORD (colonnes `theme` et `discipline`, ménage des composites). ⚠️ UNE ŒUVRE DE LA MAQUETTE MANQUE : « Le Gora, Georges Courteline » — aucune œuvre de Courteline ne porte ce titre, erreur d’attribution probable de la source ; écrire la fiche reviendrait à inventer une œuvre.',
  },
  {
    id: '262',
    fichier: '262_contenu_francais_fiches_b.sql',
    feature:
      'Français 1re, fiches de lecture (2/5) : 52 fiches, d’Eugénie Grandet à La Curée — 312 questions',
    siAbsente:
      'Le rayon « Fiches » s’arrête à Cyrano : les œuvres d’Eugénie Grandet à La Curée n’ont pas de fiche.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'Germinal, Émile Zola',
    },
    decision:
      'Deuxième tranche alphabétique. Positions 152 → 203, derrière celles de la 261. Aucun ménage : il est joué par la 259, à exécuter avant.',
  },
  {
    id: '263',
    fichier: '263_contenu_francais_fiches_c.sql',
    feature:
      'Français 1re, fiches de lecture (3/5) : 52 fiches, de La Ferme des animaux au Tartuffe — 312 questions',
    siAbsente:
      'Le rayon « Fiches » n’a pas les œuvres de La Ferme des animaux au Tartuffe — dont La Peste, Le Cid, Le Père Goriot ou Le Rouge et le Noir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'La Peste, Albert Camus',
    },
    decision:
      'Troisième tranche alphabétique. Positions 204 → 255. Aucun ménage : il est joué par la 259, à exécuter avant.',
  },
  {
    id: '264',
    fichier: '264_contenu_francais_fiches_d.sql',
    feature:
      'Français 1re, fiches de lecture (4/5) : 52 fiches, du Voyage d’Urien aux Mémoires d’Hadrien — 312 questions',
    siAbsente:
      'Le rayon « Fiches » n’a pas les œuvres du Voyage d’Urien aux Mémoires d’Hadrien — dont Les Liaisons dangereuses, Les Misérables ou Madame Bovary.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'Madame Bovary, Gustave Flaubert',
    },
    decision:
      'Quatrième tranche alphabétique. Positions 256 → 307. Aucun ménage : il est joué par la 259, à exécuter avant.',
  },
  {
    id: '265',
    fichier: '265_contenu_francais_fiches_e.sql',
    feature:
      'Français 1re, fiches de lecture (5/5) : 52 fiches, des Mémoires d’outre-tombe à Zazie dans le métro — 312 questions',
    siAbsente:
      'Le rayon « Fiches » s’arrête aux Mémoires d’Hadrien : la fin de l’alphabet manque, dont Rhinocéros, Une Vie, Voyage au bout de la nuit et Zazie dans le métro.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'title',
      valeur: 'Zazie dans le métro, Raymond Queneau',
    },
    decision:
      'Dernière tranche alphabétique. Positions 308 → 359. Aucun ménage : il est joué par la 259, à exécuter avant. Avec elle, le rayon « Fiches » compte 260 fiches et 1 560 questions.',
  },
  {
    id: '266',
    fichier: '266_contenu_anglais_1re_programme.sql',
    feature:
      'Anglais 1re rendu à son programme de LANGUE : les 24 fiches de grammaire rangées sous leurs 4 chapitres (Le groupe nominal · Le groupe verbal · Les temps · La phrase) — 192 questions —, et les 4 axes culturels du seed 008 retirés du niveau 1re',
    siAbsente:
      'L’anglais de Première n’a QUE ses 4 axes culturels — « Identités et échanges », « Espace privé et espace public », « Art et pouvoir », « Citoyenneté et mondes virtuels » — et pas une seule fiche de langue : un élève qui bloque sur le present perfect, les modaux, la voix passive ou le discours indirect ne trouve rien à réviser, alors que la Terminale, elle, est servie depuis la 243.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '6c812d1e-3b57-5c8f-8d6c-edc60516985a',
    },
    decision:
      'SONDE PAR ID, ET NON PAR TITRE OU PAR THÈME : les 24 fiches de 1re portent EXACTEMENT les titres et les chapitres de celles de Terminale (mêmes règles de grammaire), si bien qu’un `eq(title, …)` ou un `eq(theme, …)` répondrait « vivante » grâce à la Terminale seule — un faux vert. L’UUID sondé est celui de la fiche « Les déterminants » DE PREMIÈRE, dérivé de `anglais|1re|Les déterminants` : il n’existe qu’après cette migration. LE CONTENU EST CELUI DE LA TERMINALE, importé et non recopié (`scripts/contenu/anglais-1re.mjs` importe `anglais-tle.mjs`) : les programmes de LV sont écrits pour le CYCLE TERMINAL, la grammaire y est la même, et une correction de règle vaudra pour les deux niveaux. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re, pas les titres : deux des quatre axes portent une apostrophe, et rien ne garantit que la base porte la même que le fichier (piège de la 249) ; le critère « pas de chapitre de programme » vise exactement ces quatre lignes, antérieures à la colonne `theme`, et ne peut jamais mordre sur les 24 fiches neuves, qui en portent un dès l’INSERT. ⚠️ CE QUI EST PERDU : les cours, cartes mentales et quiz des 4 axes de 1re (migrations 043, 067, 132) — mêmes pertes qu’en Terminale avec la 243. ⚠️ LES 008 ET 132 SONT REJOUABLES : les recoller ferait revenir les 4 axes. Si l’on veut un jour leur rendre une place, ce sera un RAYON à eux (`chapters.discipline`, comme le français de 1re), pas la tête du dossier.',
  },
  {
    id: '267',
    fichier: '267_contenu_espagnol_1re_programme.sql',
    feature:
      'Espagnol 1re rendu à son programme de LANGUE : les 34 fiches de grammaire rangées sous leurs 4 chapitres (La phrase · Le groupe nominal · Le groupe verbal · Les temps) — 272 questions —, et les 3 fiches maison du seed 220 retirées du niveau 1re',
    siAbsente:
      'L’espagnol de Première n’a QUE les 3 fiches maison de la migration 220 — « Les temps du passé », « Ser, estar et les tournures essentielles », « Le monde hispanique aujourd’hui » : un élève qui bloque sur la négation, l’enclise des pronoms, cuyo, l’apocope, le subjonctif ou la concordance ne trouve rien à réviser, alors que la Terminale est servie depuis les 231 et 244.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e50c16f0-fd80-5177-b3aa-c857f7ad50a8',
    },
    decision:
      'MÊME MONTAGE QUE LA 266, POUR LA MÊME RAISON : les 34 titres et les 4 chapitres de 1re sont EXACTEMENT ceux de la Terminale, donc un `eq(title, …)` ou un `eq(theme, …)` répondrait « vivante » grâce à la Terminale seule — un faux vert. L’UUID sondé est celui de la fiche « Les questions » DE PREMIÈRE, dérivé de `espagnol|1re|Les questions`. LE CONTENU EST IMPORTÉ, PAS RECOPIÉ (`scripts/contenu/espagnol-1re.mjs` importe `espagnol-tle.mjs`) : les programmes de LV sont écrits pour le CYCLE TERMINAL, la grammaire y est la même, et une correction faite une fois vaut pour les deux niveaux. ⚠️ TROIS MODULES PORTENT LE SLUG `espagnol` (220, 231, 267) : générer avec `--slugs espagnol` les fusionnerait et réécrirait deux migrations déjà exécutées — toujours `--modules espagnol-1re`. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re : « Le monde hispanique aujourd’hui » porte une apostrophe, dont rien ne garantit la forme en base (piège de la 249). LA FICHE CULTURELLE PART AUSSI, comme en Terminale avec la 244 : une fiche unique qui prétend tenir tous les axes d’une année n’est pas un chapitre du programme. ⚠️ LA 220 EST REJOUABLE : la recoller ferait revenir les 3 fiches. La 2de, elle, garde les siennes — le ménage est borné à `level = 1re`.',
  },
  {
    id: '268',
    fichier: '268_contenu_ses_1re_programme.sql',
    feature:
      'SES 1re (spécialité) : les 23 fiches du programme rangées sous leurs 7 chapitres (marché · monnaie et financement · socialisation · liens sociaux · déviance · vote et opinion publique · regards croisés) — 184 questions —, et les 4 fiches composites retirées du niveau 1re',
    siAbsente:
      'La spécialité SES de Première n’a que 4 fiches composites — « Le marché et ses défaillances », « La monnaie et le financement », « Socialisation et groupes sociaux », « L’opinion publique ». La moitié des questionnements du programme n’a aucune entrée : marchés imparfaitement concurrentiels, financement des agents, création monétaire, liens sociaux, déviance et contrôle social, vote, protection sociale, entreprise et gouvernance.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '9d54ed6e-8234-52d8-8672-caa4a6dea667',
    },
    decision:
      'SONDE PAR ID (fiche « Qu’est-ce qu’un marché ? » de 1re, dérivé de `ses|1re|Qu’est-ce qu’un marché ?`) : le titre porte une apostrophe typographique, et une sonde par titre dépendrait de la forme exacte stockée. LE DÉCOUPAGE EST CELUI DE LA MAQUETTE — 7 chapitres, ni les 3 parties du BO (trois en-têtes pour 23 fiches ne rangeraient presque rien) ni les 12 questionnements (des sections d’une seule fiche). ⚠️ LES FICHES « (suite) » DE LA MAQUETTE ONT ÉTÉ RENOMMÉES : la source découpe quatre questionnements longs en deux pages dont la seconde s’appelle « … (suite) » — un titre qui ne dit rien dans une liste de fiches, alors que `chapters` est UNIQUE(subject_id, level, title). Le compte de fiches et l’ordre du programme sont inchangés. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re, pas les titres (« L’opinion publique » porte une apostrophe). ⚠️ CE QUI EST PERDU : les cours et les quiz des 4 fiches composites, adossés à un découpage que les 23 fiches recouvrent. La Terminale a reçu son programme avec la 253, la 2de garde ses fiches.',
  },
  {
    id: '269',
    fichier: '269_contenu_svt_1re_programme.sql',
    feature:
      'SVT 1re (spécialité) : les 21 fiches du programme rangées sous leurs 4 chapitres (patrimoine génétique · dynamique interne de la Terre · enjeux contemporains de la planète · corps humain et santé) — 168 questions —, et les 4 fiches composites retirées du niveau 1re',
    siAbsente:
      'La spécialité SVT de Première n’a que 4 fiches composites — « Expression du patrimoine génétique », « La dynamique interne de la Terre », « Écosystèmes et services », « Variation génétique et santé ». La réplication de l’ADN, la mitose et la méiose, la sismologie, les trois types de frontières de plaques, la cancérisation, l’immunité innée, l’immunité adaptative et la vaccination n’ont aucune entrée : l’essentiel de l’année, et le socle de la Terminale.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'de8ed94b-796f-5073-b843-116097058972',
    },
    decision:
      'SONDE PAR ID (fiche « La réplication de l’ADN » de 1re, dérivé de `svt|1re|La réplication de l’ADN`) : le titre porte une apostrophe typographique, et une sonde par titre dépendrait de la forme exacte stockée. LE DÉCOUPAGE EST CELUI DES 4 THÈMES DU BO, qui coïncident ici avec les chapitres du cahier — à la différence des SES, aucun arbitrage n’était nécessaire. ⚠️ POINT À CONNAÎTRE : « La dynamique interne de la Terre » existait en base comme TITRE de fiche et revient ici comme THÈME de sept fiches ; la fiche part, le chapitre reste. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re, jamais les titres (piège de l’apostrophe, cf. 249). ⚠️ CE QUI EST PERDU : les cours et les quiz des 4 fiches composites. Les autres niveaux ne bougent pas : la Terminale a reçu son programme avec la 233, rangée sous ses chapitres par la 251.',
  },
  {
    id: '270',
    fichier: '270_contenu_physique_chimie_1re.sql',
    feature:
      'Physique-chimie 1re (spécialité) : les 22 fiches du programme rangées sous leurs 6 chapitres (mouvements et interactions · lumière, images et couleurs · énergie · constitution et transformations de la matière · structure de la matière · propriétés physico-chimiques) — 176 questions —, et les 5 fiches composites retirées du niveau 1re',
    siAbsente:
      'La spécialité de Première n’a que 5 fiches composites héritées des migrations écrites à la main (037 → 143) — « Suivi d’une transformation chimique », « Structure des entités chimiques », « Mouvement et interactions », « L’énergie mécanique », « Ondes mécaniques ». Le dosage par titrage, la relation de conjugaison, le champ électrique, la représentation de Lewis, l’électronégativité, la nomenclature, la synthèse organique et les combustions n’ont aucune entrée : la moitié du programme, et l’essentiel de ce qui se joue en travaux pratiques.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '4db5d1ee-5647-5dd3-9e48-619d3a3908f6',
    },
    decision:
      'SONDE PAR ID (fiche « La statique des fluides » de 1re, dérivé de `physique-chimie|1re|La statique des fluides`), comme les 266 à 269 : une sonde par titre dépendrait de la forme exacte des apostrophes stockées. LE DÉCOUPAGE EST CELUI DE LA MAQUETTE — 6 chapitres, là où le BO en compte 4 : la maquette scinde la chimie en trois blocs qui suivent les trois moments de l’année (quantité de matière et suivi de réaction · structure et cohésion · chimie organique) et sort l’optique des ondes. Six en-têtes pour 22 fiches rangent mieux que quatre, et c’est ce découpage que l’élève a sur son cahier. ⚠️ PAS DE LATEX dans le contenu : le composant de rendu ne le connaît pas — les formules sont écrites en texte (« p = F / S », « E = U / d »). LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re : deux des cinq titres portent une apostrophe. ⚠️ CE QUI EST PERDU : les cours et les quiz des 5 fiches composites. Les six autres niveaux ne bougent pas ; la Terminale a reçu son programme avec la 252.',
  },
  {
    id: '271',
    fichier: '271_contenu_maths_1re.sql',
    feature:
      'Maths 1re (spécialité) : les 11 fiches du programme rangées sous leurs 4 chapitres (algèbre · analyse · géométrie · probabilités et statistiques) — 88 questions —, et les 5 fiches héritées retirées du niveau 1re',
    siAbsente:
      'La spécialité de Première n’a que 5 fiches alignées à plat, sans chapitre — « Suites numériques », « Second degré », « Dérivation », « Produit scalaire », « Probabilités conditionnelles ». La fonction exponentielle, les fonctions trigonométriques, l’étude des variations et des courbes, la géométrie repérée et les variables aléatoires n’ont aucune entrée : cinq des onze fiches du programme, dont l’exponentielle, qui commande toute la Terminale.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e6b74138-8a5a-5b0b-8d07-3e2b40009735',
    },
    decision:
      'SONDE PAR ID (fiche « Fonction exponentielle » de 1re, dérivé de `maths|1re|Fonction exponentielle`) : elle n’existe qu’après cette migration, alors qu’une sonde par thème (« Analyse ») pourrait un jour répondre grâce à un autre niveau. ⚠️ UNE COLLISION DE TITRE VOULUE : la fiche « Dérivation » existe DÉJÀ en base au niveau 1re, sans thème, et revient dans ce module. Le ménage tournant AVANT les insertions, l’ancienne ligne part d’abord et la neuve prend sa place — sans lui, l’INSERT tomberait sur son ON CONFLICT DO NOTHING, la fiche neuve ne serait jamais posée et sa leçon échouerait sur une clé étrangère absente. Au rejeu, la « Dérivation » neuve porte le thème « Analyse » et n’est pas visée par le ménage. ⚠️ PAS DE LATEX : les formules sont écrites en texte (« x² », « √n », « u(n+1) = u(n) × q »), comme dans `maths-tle.mjs`. ⚠️ DEUX MODULES PORTENT LE SLUG `maths` (255 Tle, 271 1re) : toujours `--modules maths-1re`. La Terminale ne bouge pas.',
  },
  {
    id: '272',
    fichier: '272_contenu_si_1re.sql',
    feature:
      'Sciences de l’ingénieur 1re : les 23 fiches du programme rangées sous leurs 6 chapitres (analyse du besoin · statique du solide indéformable · théorie des mécanismes · cinématique · transfert de l’information · électrocinétique) — 184 questions —, et les 3 fiches composites du seed 219 retirées du niveau 1re',
    siAbsente:
      'La spécialité Sciences de l’ingénieur de Première n’a que 3 fiches composites héritées de la migration 219 — « Analyser un système », « Énergie et mécanique », « Information, capteurs et programmation ». Le SysML, la modélisation des actions, le principe fondamental de la statique, la cinématique du point, les opérateurs logiques, l’algèbre de Boole, la simplification des expressions logiques, les réseaux de données et les composants électriques n’ont aucune entrée : tout ce que l’élève manipule en travaux pratiques.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e21baaf4-ca31-5110-8d2b-e4dd335cbafa',
    },
    decision:
      'SONDE PAR ID (fiche « Le SysML » de 1re, dérivé de `si|1re|Le SysML`). LE DÉCOUPAGE EST CELUI DE LA MAQUETTE — 6 chapitres suivant la chaîne du système (le besoin, les actions mécaniques, l’énergie, le mouvement, l’information, le circuit qui la porte). Le programme officiel s’organise, lui, autour de quatre COMPÉTENCES (analyser, modéliser, expérimenter, concevoir) : on ne range pas des fiches sous des verbes. ⚠️ DEUX MODULES PORTENT LE SLUG `si` (219 via `si.mjs`, 272 via `si-1re.mjs`) — mais la 219 est générée par `--modules snt,hlp,llcer-anglais,si,maths-complementaires`, donc par FICHIER : l’ajout ne la touche pas (vérifié identique à l’octet près). ⚠️ LA 219 EST REJOUABLE : la recoller ferait revenir les 3 fiches composites en doublon. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re. La Terminale garde les fiches de la 219, faute de programme écrit pour elle.',
  },
  {
    id: '273',
    fichier: '273_contenu_nsi_1re.sql',
    feature:
      'NSI 1re (spécialité) : les 19 fiches du programme rangées sous leurs 6 chapitres (au cœur de l’ordinateur · l’ordinateur de bureau · réseaux · interagir sur le web · génie logiciel · algorithmique et programmation) — 152 questions —, et les 4 fiches composites retirées du niveau 1re',
    siAbsente:
      'La spécialité NSI de Première n’a que 4 fiches composites — « Types de données et représentation », « Python : bases de la programmation », « Tableaux et dictionnaires », « Le web : HTML, CSS, HTTP ». L’architecture machine, les systèmes d’exploitation, les protocoles réseau, le bit alterné, la complexité, les algorithmes gloutons et l’apprentissage n’ont aucune entrée : la moitié des thèmes du programme, et ceux qui fondent la Terminale.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '53b26f6c-f960-5e34-adc7-f3714b4fff47',
    },
    decision:
      'SONDE PAR ID (fiche « Une machine à calculer : le bit » de 1re). ⚠️ RÈGLE APPRISE SUR LA 254, APPLIQUÉE ICI : jamais d’extrait SQL exécutable dans un cours de NSI — le contenu voyage dans des littéraux SQL échappés, et une rupture de littéral ferait repartir le texte à l’exécution, produisant une erreur qui parle d’une table fantôme. Aucune ligne du module ne commence par un mot-clé SQL nu ; le lexeur `_ASSOCIE/verifie-chaines.mjs` le confirme. ⚠️ UN PIÈGE D’ÉCRITURE RENCONTRÉ ET CORRIGÉ : un backquote dans un cours (« renommer une image en .txt ») rompait le littéral de gabarit JavaScript du module — les extensions et le code s’écrivent désormais entre guillemets français. LE DÉCOUPAGE EST CELUI DE LA MAQUETTE (6 chapitres). LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re. La Terminale a reçu son programme avec la 254.',
  },
  {
    id: '274',
    fichier: '274_contenu_hlp_1re.sql',
    feature:
      'HLP 1re : les 19 fiches du programme rangées sous leurs 6 chapitres (l’art de la parole · l’autorité de la parole · les séductions de la parole · découverte du monde · décrire, figurer, imaginer · l’homme et l’animal) — 152 questions —, et les 3 fiches héritées retirées du niveau 1re',
    siAbsente:
      'La spécialité HLP de Première n’a que 3 fiches — « Les pouvoirs de la parole », « Les représentations du monde », « Lire, analyser, écrire ». Les deux premières résument chacune un SEMESTRE entier en une fiche ; la troisième est une fiche de méthode. La rhétorique, le mythe, le discours amoureux, la découverte de l’autre, la perspective, l’encyclopédie et la question animale n’ont aucune entrée propre.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'dc33abee-1469-56af-9ba1-7ce5a63ab276',
    },
    decision:
      'SONDE PAR ID (fiche « Qu’est-ce que la rhétorique ? » de 1re) : le titre porte deux apostrophes typographiques, une sonde par titre dépendrait de leur forme exacte en base. ⚠️ TROISIÈME MODULE DU SLUG `hlp` (219 via `hlp.mjs`, 232 via `hlp-tle.mjs`, 274 via `hlp-1re.mjs`) — la 219 étant générée par `--modules snt,hlp,llcer-anglais,si,maths-complementaires`, donc par FICHIER, l’ajout ne la touche pas (vérifié identique à l’octet près, comme la 232). ⚠️ LA FICHE DE MÉTHODE « Lire, analyser, écrire » PART AUSSI : ce n’est pas un chapitre du programme mais un mode d’emploi de l’épreuve, et un dossier de matière ne montre que son programme. Arbitrage différent de la 257, qui avait laissé « Méthode de l’épreuve » HORS chapitre en Terminale parce qu’une annale la visait ; aucune annale ne vise celle de 1re. ⚠️ LA 219 EST REJOUABLE : la recoller ferait revenir les 3 fiches en doublon.',
  },
  {
    id: '275',
    fichier: '275_contenu_hggsp_1re.sql',
    feature:
      'HGGSP 1re : les 25 fiches du programme rangées sous ses 5 thèmes (la démocratie · les puissances internationales · les frontières · s’informer · États et religions) — 200 questions —, et les 4 fiches composites retirées du niveau 1re',
    siAbsente:
      'La spécialité HGGSP de Première n’a que 4 fiches composites, chacune résumant un thème entier du BO, et le thème 2 (les puissances internationales) n’a AUCUNE entrée. Surtout, les JALONS du programme — Athènes, Tocqueville, le Chili de 1973, le Portugal et l’Espagne de 1974-1982, l’Empire ottoman, l’affaire Dreyfus, la sécularisation turque — n’existent nulle part, alors que l’épreuve porte précisément sur eux.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'aebabe0c-6a7d-5b05-93fa-a0661d8e1ab8',
    },
    decision:
      'SONDE PAR ID (fiche « Une démocratie directe mais limitée : être citoyen à Athènes au Ve siècle » de 1re) : le titre porte deux-points et apostrophe, une sonde par titre dépendrait de leur forme exacte. LE DÉCOUPAGE EST CELUI DU BO — 5 thèmes, qui sont aussi les 5 chapitres de la maquette : contrairement aux SES (268) et à la physique-chimie (270), aucun arbitrage n’était nécessaire, les intitulés officiels étant ceux du cahier et chaque thème comptant de 3 à 7 fiches. LES FICHES SUIVENT LES JALONS DU PROGRAMME, un par fiche, ce qui est exactement la maille de l’épreuve. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re, jamais les titres composites (deux-points et apostrophes, piège de la 249). ⚠️ DEUX MODULES PORTENT LE SLUG `hggsp` (256 Tle, 275 1re) : toujours `--modules hggsp-1re`. La Terminale ne bouge pas.',
  },
  {
    id: '276',
    fichier: '276_contenu_allemand_1re.sql',
    feature:
      'Allemand 1re : les 36 fiches du programme de langue rangées sous leurs 5 chapitres (la phrase · le groupe nominal · les groupes prépositionnels · le groupe verbal · les temps) — 288 questions —, et les 3 fiches héritées retirées du niveau 1re',
    siAbsente:
      'L’allemand de Première n’a que les 3 fiches du bloc lycée de la 218 — « Raconter au passé », « Le datif et les prépositions », « L’Allemagne d’aujourd’hui » —, les mêmes qu’en 2de et qu’en Terminale avant la 249. La déclinaison de l’adjectif épithète, la place du verbe dans la subordonnée, nicht/kein, le passif, le génitif, les verbes à préverbe séparable et le subjonctif II n’ont aucune entrée.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '72b1d366-a38c-5b17-b988-95c1126e18a3',
    },
    decision:
      'SONDE PAR ID (fiche « Le subjonctif II présent » de 1re). LE CONTENU EST IMPORTÉ DE LA TERMINALE, comme l’anglais (266) et l’espagnol (267) : les programmes de LV sont écrits pour le CYCLE TERMINAL, la grammaire y est la même, et `allemand-1re.mjs` republie les 36 fiches de la 249 sur le niveau 1re sans les recopier — une correction de règle faite une fois vaut pour les deux niveaux. Aucune table d’axes à recopier ici, contrairement à l’anglais et à l’espagnol : `allemand-tle.mjs` porte déjà son chapitre sur chaque fiche. LE MÉNAGE VISE `theme IS NULL` AU NIVEAU 1re et non les titres : « L’Allemagne d’aujourd’hui » porte deux apostrophes typographiques (piège relevé dans la 249), un DELETE par titre pourrait ne rien trouver EN SILENCE. La fiche de civilisation part avec les deux autres — décision de la 249 et de la 244. ⚠️ TROISIÈME MODULE DU SLUG `allemand` (218, 249, 276) : toujours `--modules allemand-1re`. La 2de garde ses 3 fiches. ⚠️ LA 218 EST REJOUABLE : la recoller ferait revenir les 3 fiches au niveau 1re.',
  },
  {
    id: '277',
    fichier: '277_contenu_emc_1re.sql',
    feature:
      'EMC 1re : les 12 fiches du programme « Cohésion et diversité dans une société démocratique » rangées sous ses 2 thèmes (les valeurs et les principes de la République à l’épreuve de la cohésion sociale · la République et la Nation) — 96 questions —, et les 3 fiches du socle lycée retirées du niveau 1re',
    siAbsente:
      'L’EMC de Première n’a que les 3 fiches du socle lycée de la 216 — « La liberté d’expression et ses limites », « Démocratie et État de droit », « Enjeux du numérique et de l’information » —, écrites pour la 2de, la 1re et la Tle à la fois. Deux d’entre elles relèvent, dans le programme de 2024, de la SECONDE. La fraternité, la loi de 1905, la loi Pleven, la décentralisation, le droit du sol et la sécurité nationale n’ont aucune entrée.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '367f457f-4a36-501c-9939-6cda87bc1606',
    },
    decision:
      'SONDE PAR ID (fiche « Laïcité et pluralisme » de 1re). LE TEXTE QUI FAIT FOI EST LE PROGRAMME D’EMC DU BO N° 24 DU 13 JUIN 2024, applicable à TOUS les niveaux à la rentrée 2026-2027 — celle des élèves d’aujourd’hui : la Première y a pour thématique « Cohésion et diversité dans une société démocratique » et pour chapitres ses deux thèmes de 9 heures. LE DÉCOUPAGE 7 + 5 N’AJOUTE RIEN AU PROGRAMME : il sépare en deux fiches révisables ce que le BO écrit en deux contenus d’enseignement sous une même notion (les inégalités sous « solidarité et fraternité », le handicap sous « discriminations et société inclusive »). LES 3 FICHES DU SOCLE PARTENT AU SEUL NIVEAU 1re, décision prise en 250 pour la Terminale ; la 2de les garde, rien ne viendrait les remplacer. LE MÉNAGE VISE `theme IS NULL` (deux des trois titres portent une apostrophe typographique). ⚠️ TROISIÈME MODULE DU SLUG `emc` (216, 230, 277) : toujours `--modules emc-1re`. ⚠️ LA 216 EST REJOUABLE : la recoller ferait revenir les 3 fiches au niveau 1re. ⚠️ CONSÉQUENCE À TRAITER : la Terminale (230 + 250) suit encore le programme de 2019 — le BO de 2024 y installe « La vie démocratique : débat, délibération et prise de décision ».',
  },
  {
    id: '278',
    fichier: '278_matieres_hors_dossier_1re.sql',
    feature:
      'Les dossiers de 1re GÉNÉRALE ne montrent plus que les matières dont l’app tient le programme : EPS, arts plastiques, musique, latin, grec et LLCER anglais quittent ce niveau (les fiches inatteignables du latin, du grec et de LLCER partent avec)',
    siAbsente:
      'La 1re générale affiche six dossiers dont le contenu n’est que 3 fiches passe-partout, identiques de la 6e à la Terminale — le contraire de la règle « un dossier de matière ne montre que son programme ».',
    sonde: null,
    decision:
      '⚠️ EXÉCUTER LA 241 D’ABORD : elle réécrit ENTIÈREMENT le tableau `levels` de l’EPS, des arts plastiques et de la musique ; passée après la 278, elle ramènerait les trois matières en 1re en silence. La 278 refuse de tourner tant que la 241 n’est pas là (garde sur `CP` dans les niveaux de l’histoire-géo). NON SONDABLE À LA CLÉ ANON : cette migration RETIRE des niveaux, aucune sonde d’existence ne le dit — vérifier à la main que `subjects.levels` de `sport` ne contient plus `1re` (mais bien `1re techno`). ⚠️ DEUX FAITS ASSUMÉS, ÉCRITS DANS L’EN-TÊTE DU FICHIER : l’EPS est OBLIGATOIRE en 1re (2 h/sem) et LLCER anglais est une SPÉCIALITÉ de 1re (4 h) — leur retrait est une décision de PRODUIT (on ne révise pas l’EPS, l’app ne tient aucun de ces deux programmes), pas une correction de programme. La 1re TECHNO garde l’EPS, les arts et la musique : sans elles, sa grille — faite du seul tronc commun — tomberait sous les dix matières exigées par `lib/subject-catalogue.test.ts`. Les deux gardes de ce test portent l’exception, commentée. RETOUR EN ARRIÈRE : remettre `1re` dans `levels`, et rejouer 219/220 pour les fiches du latin, du grec et de LLCER.',
  },
  // ---------------------------------------------------------------------------
  // LES 34 SEEDS DE PROGRAMME DU COLLÈGE ET DE LA SECONDE (279 → 312).
  //
  // Ajoutés au catalogue le 26/08/2026, et il était temps : ils en étaient
  // absents depuis leur écriture, donc NI la sonde CLI NI /admin/sante ne les
  // regardaient. Le jour où on les y a mis, sept se sont révélées ÉTEINTES —
  // toute la Cinquième (307 → 312) et la SES de Seconde (280). Un élève de 5e
  // ouvrait donc maths sur 5 chapitres au lieu de 26, anglais sur 5 au lieu de
  // 41, SVT sur 5 au lieu de 31, et personne ne pouvait le savoir : c'est
  // exactement le trou silencieux que ce module existe pour fermer.
  //
  // TOUTES SONDÉES PAR UUID, jamais par titre. « Les questions » (espagnol),
  // « Les noms » (anglais) et « Mélanges et corps purs » (physique-chimie)
  // existent à l'identique sur trois niveaux : un titre ne distingue pas la 5e
  // de la 4e. Les UUID de ces fichiers sont dérivés du CONTENU (SHA-1) — donc
  // stables au rejeu, et propres à une seule migration.
  //
  // Elles sont toutes GÉNÉRÉES par scripts/seed-contenu.mjs, idempotentes
  // (UUID stables + ON CONFLICT DO NOTHING) et autoportantes : chacune pose
  // elle-même en ADD COLUMN IF NOT EXISTS les colonnes dont elle dépend
  // (`chapters.theme` de la 234, `chapters.discipline` de la 247). Aucune ne
  // demande de décision, aucune n'a d'ordre imposé entre elles.
  // ---------------------------------------------------------------------------
  {
    id: '279',
    fichier: '279_contenu_histoire_geo_2de.sql',
    feature:
      'Histoire-géo 2de : les 40 fiches du programme (320 questions) sous 13 chapitres, dans ses deux onglets (Histoire / Géographie)',
    siAbsente:
      'Le dossier Histoire-géo de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 40 fiches du programme (320 questions) manquent, à commencer par « Les grandes périodes de l’histoire ». Les thèmes officiels (Des mobilités humaines généralisées · La Méditerranée antique : les empreintes grecques et romaines…) n’apparaissent nulle part. Le dossier reste aussi sur UN seul rayon : c’est `chapters.discipline` qui le dédouble en Histoire et en Géographie, et sans ces lignes il n’y a rien à dédoubler.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '26155276-3b14-553d-97de-85e5d4e5a28a',
    },
  },
  {
    id: '280',
    fichier: '280_contenu_ses_2de.sql',
    feature:
      'SES 2de : les 23 fiches du programme officiel sous 6 chapitres (184 questions)',
    siAbsente:
      'Le dossier SES de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 23 fiches du programme (184 questions) manquent, à commencer par « Les principes de base de l’économie ». Les thèmes officiels (Comment crée-t-on des richesses et comment les mesure-t-on ? · Comment devenons-nous des acteurs sociaux ?…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '94c8df39-d7f9-5d49-a14f-2309759f8404',
    },
  },
  {
    id: '281',
    fichier: '281_contenu_snt_2de.sql',
    feature:
      'SNT 2de : les 23 fiches du programme officiel sous 7 chapitres (184 questions)',
    siAbsente:
      'Le dossier SNT de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 23 fiches du programme (184 questions) manquent, à commencer par « Internet : le réseau des réseaux ». Les thèmes officiels (Cartographier · Commander…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '8c9d248b-fa2d-5956-885f-076c440901c9',
    },
  },
  {
    id: '282',
    fichier: '282_contenu_maths_2de.sql',
    feature:
      'Maths 2de : les 20 fiches du programme officiel sous 4 chapitres (160 questions)',
    siAbsente:
      'Le dossier Maths de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 20 fiches du programme (160 questions) manquent, à commencer par « Ensemble des nombres réels et intervalles ». Les thèmes officiels (Fonctions · Géométrie…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'fab3ca92-b4d6-53e0-b06b-eb3174505645',
    },
  },
  {
    id: '283',
    fichier: '283_contenu_francais_2de.sql',
    feature:
      'Français 2de : les 24 fiches du programme officiel sous 4 chapitres (192 questions)',
    siAbsente:
      'Le dossier Français de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 24 fiches du programme (192 questions) manquent, à commencer par « Repères : de la poésie médiévale aux Lumières ». Les thèmes officiels (La littérature d’idées et la presse du XIXe siècle au XXIe siècle · La poésie du Moyen Âge au XVIIIe siècle…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '84370f35-aba7-51fd-91e9-cf10e3556e73',
    },
  },
  {
    id: '284',
    fichier: '284_contenu_emc_2de.sql',
    feature:
      'EMC 2de : les 10 fiches du programme officiel sous 3 chapitres (80 questions)',
    siAbsente:
      'Le dossier EMC de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 10 fiches du programme (80 questions) manquent, à commencer par « Qu’est-ce que l’État de droit ? ». Les thèmes officiels (Droit et responsabilité : la protection de l’environnement et la sauvegarde de la biodiversité · Libertés et responsabilité : l’information…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'c3ba5e5b-b29c-50b5-b5cb-9e66d44134ba',
    },
  },
  {
    id: '285',
    fichier: '285_contenu_svt_2de.sql',
    feature:
      'SVT 2de : les 19 fiches du programme officiel sous 6 chapitres (152 questions)',
    siAbsente:
      'Le dossier SVT de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 19 fiches du programme (152 questions) manquent, à commencer par « Les êtres vivants pluricellulaires et la spécialisation des cellules ». Les thèmes officiels (Biodiversité, résultat et étape de l’évolution · Géosciences et compréhension des paysages…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e505ae5b-c90a-53a9-91b9-e31835363b55',
    },
  },
  {
    id: '286',
    fichier: '286_contenu_anglais_2de.sql',
    feature:
      'Anglais 2de : les 24 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 192 questions',
    siAbsente:
      'Le dossier Anglais de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 24 fiches du programme (192 questions) manquent, à commencer par « Les déterminants ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '16e9c918-98a3-5e99-a22f-d8e693511c64',
    },
  },
  {
    id: '287',
    fichier: '287_contenu_espagnol_2de.sql',
    feature:
      'Espagnol 2de : les 34 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 272 questions',
    siAbsente:
      'Le dossier Espagnol de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 34 fiches du programme (272 questions) manquent, à commencer par « Les questions ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '00c82ee7-60a1-546f-a17c-161399cf400b',
    },
  },
  {
    id: '288',
    fichier: '288_contenu_allemand_2de.sql',
    feature:
      'Allemand 2de : les 36 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 5 chapitres, 288 questions',
    siAbsente:
      'Le dossier Allemand de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 36 fiches du programme (288 questions) manquent, à commencer par « La ponctuation ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '890d4c78-95a3-54aa-a1ea-179146d5a587',
    },
  },
  {
    id: '289',
    fichier: '289_contenu_physique_chimie_2de.sql',
    feature:
      'Physique-chimie 2de : les 23 fiches du programme officiel sous 4 chapitres (184 questions)',
    siAbsente:
      'Le dossier Physique-chimie de 2de reste sur les quelques chapitres génériques hérités du premier jeu de données : les 23 fiches du programme (184 questions) manquent, à commencer par « Corps purs et mélanges ». Les thèmes officiels (Constitution et transformation de la matière · Mouvements et interactions…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '0f4c7b7f-4cd7-5f83-a328-7ed3dfa8af40',
    },
  },
  {
    id: '290',
    fichier: '290_contenu_francais_3e.sql',
    feature:
      'Français 3e : les 18 fiches du programme officiel sous 6 chapitres (144 questions)',
    siAbsente:
      'Le dossier Français de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 18 fiches du programme (144 questions) manquent, à commencer par « L’autoportrait ». Les thèmes officiels (Agir sur le monde — Agir dans la cité : individu et pouvoir · Outils d’analyse littéraire…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '258f7c2b-56fe-5aae-8e30-33ac35f44de1',
    },
  },
  {
    id: '291',
    fichier: '291_contenu_histoire_3e.sql',
    feature:
      'Histoire-géo 3e : les 14 fiches du programme (112 questions) sous 3 chapitres, dans l\'onglet Histoire',
    siAbsente:
      'Le dossier Histoire-géo de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 14 fiches du programme (112 questions) manquent, à commencer par « La Première Guerre mondiale : vers une guerre totale ». Les thèmes officiels (Françaises et Français dans une République repensée · Le monde depuis 1945…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '6583dbde-d239-5bcb-a891-6ab8836842bd',
    },
  },
  {
    id: '292',
    fichier: '292_contenu_svt_3e.sql',
    feature:
      'SVT 3e : les 31 fiches du programme officiel sous 14 chapitres (248 questions)',
    siAbsente:
      'Le dossier SVT de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 31 fiches du programme (248 questions) manquent, à commencer par « La Terre et le système solaire ». Les thèmes officiels (Alimentation et digestion · Diversité et stabilité génétique des êtres vivants…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '704037d9-6f2a-5ac4-8824-00e4cff12d6e',
    },
  },
  {
    id: '293',
    fichier: '293_contenu_geographie_3e.sql',
    feature:
      'Histoire-géo 3e : les 12 fiches du programme (96 questions) sous 3 chapitres, dans l\'onglet Géographie',
    siAbsente:
      'Le dossier Histoire-géo de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 12 fiches du programme (96 questions) manquent, à commencer par « Les aires urbaines en France ». Les thèmes officiels (Dynamiques territoriales de la France contemporaine · La France et l’Union européenne…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '2a360b9e-58d4-5d2c-99aa-1ed25cbbb4c8',
    },
  },
  {
    id: '294',
    fichier: '294_contenu_maths_3e.sql',
    feature:
      'Maths 3e : les 14 fiches du programme officiel sous 3 chapitres (112 questions)',
    siAbsente:
      'Le dossier Maths de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 14 fiches du programme (112 questions) manquent, à commencer par « Puissances d’un nombre et écriture scientifique ». Les thèmes officiels (Espace et géométrie · Nombres et calculs…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '0f21911f-5b9f-5109-8ad8-c82a8479ea99',
    },
  },
  {
    id: '295',
    fichier: '295_contenu_physique_chimie_3e.sql',
    feature:
      'Physique-chimie 3e : les 31 fiches du programme officiel sous 7 chapitres (248 questions)',
    siAbsente:
      'Le dossier Physique-chimie de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 31 fiches du programme (248 questions) manquent, à commencer par « Mélanges et corps purs ». Les thèmes officiels (Les circuits électriques · Les signaux…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '3aacaf01-3572-52e7-9ce8-44f95f590b6e',
    },
  },
  {
    id: '296',
    fichier: '296_contenu_technologie_3e.sql',
    feature:
      'Technologie 3e : les 23 fiches du programme officiel sous 8 chapitres (184 questions)',
    siAbsente:
      'Le dossier Technologie de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 23 fiches du programme (184 questions) manquent, à commencer par « Les OST ». Les thèmes officiels (Fabrication/réalisation d’un objet technique · Gérer un projet technique…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '7b9cf9f2-dd75-52e8-b501-e03af97cdc28',
    },
  },
  {
    id: '297',
    fichier: '297_contenu_espagnol_3e.sql',
    feature:
      'Espagnol 3e : les 34 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 272 questions',
    siAbsente:
      'Le dossier Espagnol de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 34 fiches du programme (272 questions) manquent, à commencer par « Les questions ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '17ff294f-2c5c-50d8-acf6-59ab06a050ab',
    },
  },
  {
    id: '298',
    fichier: '298_contenu_anglais_3e.sql',
    feature:
      'Anglais 3e : les 41 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 328 questions',
    siAbsente:
      'Le dossier Anglais de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 41 fiches du programme (328 questions) manquent, à commencer par « Les noms ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'a87e8d79-456a-56fe-9c4c-29ce2316a257',
    },
  },
  {
    id: '299',
    fichier: '299_contenu_allemand_3e.sql',
    feature:
      'Allemand 3e : les 36 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 5 chapitres, 288 questions',
    siAbsente:
      'Le dossier Allemand de 3e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 36 fiches du programme (288 questions) manquent, à commencer par « La ponctuation ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'd4002fe0-91d7-56ae-b36b-981cef0e2b98',
    },
  },
  {
    id: '300',
    fichier: '300_contenu_francais_4e.sql',
    feature:
      'Français 4e : les 18 fiches du programme officiel sous 5 chapitres (144 questions)',
    siAbsente:
      'Le dossier Français de 4e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 18 fiches du programme (144 questions) manquent, à commencer par « La poésie lyrique et amoureuse de l’Antiquité à nos jours ». Les thèmes officiels (Agir sur le monde — Informer, s’informer, déformer ? · Questionnements complémentaires — La ville, lieu de tous les possibles ?…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'a5ca98d8-8b8f-5cfa-b1e9-d855937fa78f',
    },
  },
  {
    id: '301',
    fichier: '301_contenu_maths_4e.sql',
    feature:
      'Maths 4e : les 36 fiches du programme officiel sous 5 chapitres (288 questions)',
    siAbsente:
      'Le dossier Maths de 4e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 36 fiches du programme (288 questions) manquent, à commencer par « Multiplier et diviser des nombres relatifs ». Les thèmes officiels (Cours de l’ancien programme · Espace et géométrie…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'bbc8df26-d175-58d1-affb-8efd8a429819',
    },
  },
  {
    id: '302',
    fichier: '302_contenu_physique_chimie_4e.sql',
    feature:
      'Physique-chimie 4e : les 31 fiches du programme officiel sous 7 chapitres (248 questions)',
    siAbsente:
      'Le dossier Physique-chimie de 4e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 31 fiches du programme (248 questions) manquent, à commencer par « Mélanges et corps purs ». Les thèmes officiels (Les circuits électriques · Les signaux…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e7ee89b1-0355-514c-b695-7f9784c42cc1',
    },
  },
  {
    id: '303',
    fichier: '303_contenu_svt_4e.sql',
    feature:
      'SVT 4e : les 31 fiches du programme officiel sous 14 chapitres (248 questions)',
    siAbsente:
      'Le dossier SVT de 4e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 31 fiches du programme (248 questions) manquent, à commencer par « La Terre et le système solaire ». Les thèmes officiels (Alimentation et digestion · Diversité et stabilité génétique des êtres vivants…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '609ba61d-3349-5905-9f12-36f64a2ab0fa',
    },
  },
  {
    id: '304',
    fichier: '304_contenu_anglais_4e.sql',
    feature:
      'Anglais 4e : les 41 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 328 questions',
    siAbsente:
      'Le dossier Anglais de 4e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 41 fiches du programme (328 questions) manquent, à commencer par « Les noms ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '63a4aa8d-ba12-548f-b8be-114e11d012de',
    },
  },
  {
    id: '305',
    fichier: '305_contenu_espagnol_4e.sql',
    feature:
      'Espagnol 4e : les 34 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 272 questions',
    siAbsente:
      'Le dossier Espagnol de 4e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 34 fiches du programme (272 questions) manquent, à commencer par « Les questions ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '8dc9c965-f57b-5d15-9ba5-2b48bb578de9',
    },
  },
  {
    id: '306',
    fichier: '306_contenu_histoire_geo_5e.sql',
    feature:
      'Histoire-géo 5e : les 21 fiches du programme (168 questions) sous 6 chapitres, dans ses deux onglets (Histoire / Géographie)',
    siAbsente:
      'Le dossier Histoire-géo de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 21 fiches du programme (168 questions) manquent, à commencer par « Empire et civilisation arabo-musulmans ». Les thèmes officiels (Chrétientés et islam (VIe-XIIIe siècles), des mondes en contact · Des ressources limitées, à gérer et à renouveler…) n’apparaissent nulle part. Le dossier reste aussi sur UN seul rayon : c’est `chapters.discipline` qui le dédouble en Histoire et en Géographie, et sans ces lignes il n’y a rien à dédoubler.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'a84a4b01-c102-5366-ad58-5feb28ac9c50',
    },
  },
  {
    id: '307',
    fichier: '307_contenu_francais_5e.sql',
    feature:
      'Français 5e : les 13 fiches du programme officiel sous 5 chapitres (104 questions)',
    siAbsente:
      'Le dossier Français de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 13 fiches du programme (104 questions) manquent, à commencer par « Les grandes découvertes ». Les thèmes officiels (Agir sur le monde — Héros / héroïnes et héroïsme · Questionnements complémentaires — L’être humain est-il maître de la nature ?…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '8f784bec-0277-5d05-b70e-7d47fb81e7bc',
    },
  },
  {
    id: '308',
    fichier: '308_contenu_maths_5e.sql',
    feature:
      'Maths 5e : les 26 fiches du programme officiel sous 4 chapitres (208 questions)',
    siAbsente:
      'Le dossier Maths de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 26 fiches du programme (208 questions) manquent, à commencer par « Passer d’une écriture décimale à une écriture fractionnaire ». Les thèmes officiels (Cours de l’ancien programme · Espace et géométrie…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '5e261956-9f14-5c71-af61-e6c3c4bf7470',
    },
  },
  {
    id: '309',
    fichier: '309_contenu_physique_chimie_5e.sql',
    feature:
      'Physique-chimie 5e : les 31 fiches du programme officiel sous 7 chapitres (248 questions)',
    siAbsente:
      'Le dossier Physique-chimie de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 31 fiches du programme (248 questions) manquent, à commencer par « Mélanges et corps purs ». Les thèmes officiels (Les circuits électriques · Les signaux…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '8bfc7fdd-cb95-55ad-9c0a-a1734702ab1d',
    },
  },
  {
    id: '310',
    fichier: '310_contenu_svt_5e.sql',
    feature:
      'SVT 5e : les 31 fiches du programme officiel sous 14 chapitres (248 questions)',
    siAbsente:
      'Le dossier SVT de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 31 fiches du programme (248 questions) manquent, à commencer par « La Terre et le système solaire ». Les thèmes officiels (Alimentation et digestion · Diversité et stabilité génétique des êtres vivants…) n’apparaissent nulle part.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '0cee6f77-031d-5b08-90df-57494e474572',
    },
  },
  {
    id: '311',
    fichier: '311_contenu_anglais_5e.sql',
    feature:
      'Anglais 5e : les 41 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 328 questions',
    siAbsente:
      'Le dossier Anglais de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 41 fiches du programme (328 questions) manquent, à commencer par « Les noms ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '95f5a069-6fbd-5984-a10f-853c99fba68a',
    },
  },
  {
    id: '312',
    fichier: '312_contenu_espagnol_5e.sql',
    feature:
      'Espagnol 5e : les 34 fiches du programme de LANGUE (grammaire, conjugaison, lexique) sous 4 chapitres, 272 questions',
    siAbsente:
      'Le dossier Espagnol de 5e reste sur les quelques chapitres génériques hérités du premier jeu de données : les 34 fiches du programme (272 questions) manquent, à commencer par « Les questions ». Les thèmes officiels (La phrase · Le groupe nominal…) n’apparaissent nulle part. Le dossier garde ses quelques fiches de culture et de civilisation, sans grammaire : un élève qui cherche un point de langue précis avant un contrôle n’a rien à ouvrir.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '4b107bff-cc5f-50d3-8c67-6a9e54606d90',
    },
  },
  {
    id: '313',
    fichier: '313_temps_paliers_jeux.sql',
    feature:
      'Temps de bouclage d’un palier de jeu et classement de rapidité (« Top 5 % des joueurs »)',
    siAbsente:
      'La carte d’un jeu affiche le chrono gardé en local mais AUCUN pourcentage : le classement demande la distribution de tous les joueurs, elle n’existe nulle part ailleurs. Le reste de l’échelle de paliers (étoiles, déblocage, records de score) marche sans elle — l’appel est toléré, jamais bloquant.',
    sonde: { type: 'table', table: 'game_palier_times' },
    decision:
      'À exécuter après la 312. Dépend de `game_catalog` (238) : la RPC `record_palier_time` refuse tout jeu absent du catalogue, sans quoi un client fabriquerait des `game_id` inédits pour se classer premier d’un jeu dont il serait le seul joueur.',
  },
  {
    id: '314',
    fichier: '314_cote_ultime.sql',
    feature:
      'Épreuve ultime : cote de maîtrise (absolue, tous âges confondus) et classements mondial + par classe',
    siAbsente:
      'L’épreuve ultime se joue et affiche le niveau atteint, mais AUCUNE cote ni classement : ce sont les seuls chiffres qui demandent la distribution de tous les joueurs. Sans elle, un élève ne peut pas se comparer hors de sa classe — la raison d’être de cette épreuve.',
    sonde: { type: 'table', table: 'game_ultime_cotes' },
    decision:
      'À exécuter après la 313. Dépend de `game_catalog` (238) et de `profiles.grade_level` (classement par classe). La formule de la cote (100 + 60 × moyenne des 3 meilleurs niveaux) est un MIROIR de lib/jeux/ultime.coteFor : toute évolution doit toucher les deux, comme lib/trophy-road.ts ↔ apply_game_trophies.',
  },
  {
    id: '315',
    fichier: '315_carnet_moteur_v2.sql',
    feature:
      'Le moteur de révision v2 de Mon carnet : état par carte (échéance, aisance, rechutes, sangsues), plafonds quotidiens par cours, tolérance orthographique et sessions reprenables',
    siAbsente:
      'Le carnet CONTINUE DE MARCHER — c’est le parti pris du code : sans la table, chaque carte est lue comme neuve, donc due, et l’app se comporte comme avant (tout est à revoir, tout le temps). Mais rien n’est mémorisé d’une session à l’autre : aucune échéance ne tient, les couronnes restent à zéro, les plafonds ne s’appliquent pas et une session interrompue repart du début.',
    sonde: { type: 'table', table: 'carnet_question_states' },
    decision:
      'À exécuter après la 314. Dépend de la 186 (carnet_courses, carnet_questions, carnet_review_sessions). Elle REND `carnet_review_sessions.course_id` FACULTATIF pour que la session transverse (« À revoir », tous cours confondus) puisse enfin ouvrir une ligne — c’est la seule modification destructrice du lot, et elle ne fait qu’assouplir une contrainte. Le code retombe silencieusement sur des états neufs tant qu’elle n’est pas passée (code PostgREST 42P01 ignoré), comme le quota IA face à la 198 : déployer avant d’exécuter ne casse rien.',
  },
  {
    id: '316',
    fichier: '316_carnet_personnalisation.sql',
    feature:
      'Carnet personnalisable : étiquettes transverses, date de contrôle, rattachement à une matière, trois types de question de plus (appariement, remise en ordre, réponse chiffrée) et bucket d’images',
    siAbsente:
      'Le carnet marche, en retrait : la feuille « Comment tu veux réviser ? » ne propose aucune étiquette (la liste est lue en isolation et revient vide), l’onglet Paramètres n’enregistre ni la date du contrôle ni la matière, et les trois nouveaux types sont REFUSÉS PAR LA CONTRAINTE de la 186 — les créer échoue en base. Le dossier d’une matière n’affiche aucun cours du carnet.',
    sonde: { type: 'table', table: 'carnet_tags' },
    decision:
      'À exécuter après la 315. Dépend de la 186 et de la 008 (subjects). Elle REMPLACE la contrainte CHECK de `carnet_questions.type` (recherchée par son texte, pas par son nom : la 186 la laissait anonyme) — c’est la seule opération qui touche à l’existant, et elle ne fait qu’élargir la liste. Le bucket `carnet-medias` est PRIVÉ et rangé par élève : les policies s’appuient sur le premier segment du chemin (`<user_id>/…`), donc tout téléversement doit respecter ce préfixe.',
  },
  {
    id: '317',
    fichier: '317_carnet_dans_le_monde.sql',
    feature:
      'La série (flamme) compte les sessions de Mon carnet',
    siAbsente:
      'Réviser une heure sur son carnet ne compte PAS dans la série : l’élève voit sa flamme s’éteindre le soir même d’une vraie séance de travail. L’XP, elle, est versée sans cette migration (elle passe par `wallet_award_xp`, migration 192).',
    sonde: null,
    decision:
      'À exécuter après la 315 (elle rend `carnet_review_sessions.course_id` facultatif, ce qui permet enfin à la session transverse d’exister — et donc d’être comptée). REDÉFINIT `current_streak` : c’est un MIROIR EXACT de la version de la 170, à une cinquième source près (`carnet_review_sessions.started_at`). Toute évolution de la 170 doit être reportée ici, sinon la dernière exécutée gagne. NON SONDABLE À LA CLÉ ANON : une fonction redéfinie ne se distingue pas de l’ancienne par son existence — vérifier à la main qu’une session de carnet seule dans la journée allume bien la flamme.',
  },
  {
    id: '318',
    fichier: '318_dictees.sql',
    feature:
      'Le mode DICTÉE du français : catalogue de dictées, leurs segments, et les tentatives notées sur 20',
    siAbsente:
      'La carte « Les dictées » de l’onglet Mode de jeu mène à une liste VIDE (« Aucune dictée pour l’instant ») et aucune session n’est jouable. Le reste du dossier de français est intact — la lecture des dictées est isolée.',
    sonde: { type: 'table', table: 'dictees' },
    decision:
      'Indépendante des autres migrations du carnet (315 → 317) : elle ne touche à aucune table existante, elle en crée trois. Elle INSÈRE aussi une première dictée (« L’Homme foudroyé ») avec ses six segments — une liste vide donnerait un onglet mort dont on ne saurait pas si c’est le contenu ou le code qui manque. Rejouable : les segments sont supprimés puis réinsérés, la dictée est protégée par ON CONFLICT sur son slug. PAS DE FICHIERS AUDIO : la synthèse vocale du navigateur lit le texte du segment (`components/francais/dictee/LecteurDictee`) ; la colonne `audio_url` attend un enregistrement humain sans qu’une migration soit nécessaire.',
  },
  {
    id: '319',
    fichier: '319_espace_parents_v2.sql',
    feature:
      'Espace parents v2 : les contrôles à venir, la tendance sur 4 semaines, et les réglages du parent (objectif hebdomadaire, seuil d’alerte)',
    siAbsente:
      'Le volet Suivi se TAIT sur ces trois blocs — pas de contrôles à venir, pas de courbe des 4 semaines, pas de jauge d’objectif — et le volet Réglages affiche « pas encore actifs sur ce compte ». Le reste de la carte (temps, série, score par matière) est intact : le repli est volontaire, un « 0 min cette semaine » faux serait pire qu’un bloc absent.',
    sonde: { type: 'table', table: 'parent_prefs' },
    decision:
      'REDÉFINIT `child_dashboard` : miroir EXACT de la 199 (mêmes CTE, même bornage à la classe courante) augmenté de quatre clés — toute évolution de la 199 doit être reportée ici, sinon la dernière exécutée gagne. Les contrôles passent par cette fonction SECURITY DEFINER et NON par une policy sur `controles` : le lien parent↔enfant est vérifié à un seul endroit. Sûre à exécuter avant ou après le déploiement (le code déployé avant ignore les nouvelles clés, celui d’après tolère leur absence).',
  },
  {
    id: '320',
    fichier: '320_rls_initplan_permanent.sql',
    feature:
      'L’optimisation RLS rendue PERMANENTE : `optimiser_policies_rls()` appelable, rattrapage immédiat des policies nues, et un event trigger qui enveloppe toute policy à sa création',
    siAbsente:
      'Rien ne casse et rien ne se voit — c’est tout le problème. Les policies écrites depuis la 208 gardent `auth.uid()` nu : Postgres réévalue la fonction UNE FOIS PAR LIGNE examinée et renonce à l’index sur `user_id`. Invisible sur une table de mille lignes, mortel sur `test_sessions`, qui prendra ~3 M de lignes par jour à cent mille élèves. Au 26/08/2026 : 100 policies nues contre 13 enveloppées.',
    // NON SONDABLE À LA CLÉ ANON, et volontairement. Cette migration ne crée
    // que des fonctions d'exploitation, dont l'EXECUTE est justement RÉVOQUÉ
    // pour tout le monde — les sonder reviendrait à demander si une porte
    // fermée à clé est bien fermée. La vérification se fait à la main, avec la
    // requête laissée en pied du fichier SQL (elle doit rendre 0 ligne).
    sonde: null,
    decision:
      'À REJOUER APRÈS CHAQUE LOT tant que l’event trigger n’est pas posé : `CREATE EVENT TRIGGER` exige le superutilisateur, que Supabase n’accorde pas toujours au rôle `postgres`. La migration RATTRAPE cet échec et réussit quand même — lis le NOTICE qu’elle affiche. S’il dit « Déclencheur NON posé », ajoute `SELECT public.optimiser_policies_rls();` en dernière ligne de chaque migration qui crée une policy. Le garde-fou côté dépôt (`lib/rls-guard.ts`), lui, marche dans tous les cas.',
  },
  {
    id: '321',
    fichier: '321_mastery_agrege.sql',
    feature:
      'La maîtrise s’agrège en base : `mastery_inputs()` rend un meilleur score par quiz JOUÉ au lieu d’une ligne par session jouée',
    siAbsente:
      'Rien ne se voit — la maîtrise reste juste, et les couronnes avec elle : `lib/mastery-inputs.ts` retombe sur l’ancienne lecture complète. Mais chaque affichage de /defi, /reviser, /moi ou Marcel continue de transférer TOUT l’historique de sessions de l’élève (une ligne par session jouée depuis son inscription) pour n’en tirer qu’un maximum par quiz. Invisible sur un compte neuf, premier poste de charge de la base sur des comptes qui ont deux ans.',
    sonde: { type: 'rpc', fn: 'mastery_inputs', args: {} },
  },
  {
    id: '322',
    fichier: '322_arene_accueil.sql',
    feature:
      'L’arène en UN aller-retour : `arene_accueil()` groupe les vingt lectures de la vague 1 de /defi, et calcule le cycle scolaire en base pour supprimer la seconde vague',
    siAbsente:
      'Rien ne se voit — `lib/arene-vague1.ts` refait les vingt lectures d’avant, et l’arène est identique. Mais /defi, page d’ACCUEIL de l’app, redemande ~20 requêtes Postgres par affichage au lieu d’une : à cent mille élèves et ~180 pages/s au pic, ce sont ~4 500 requêtes/s pour cette seule page.',
    // Deux arguments, et ils sont OBLIGATOIRES pour la sonde : une RPC appelée
    // avec de MAUVAIS arguments répond PGRST202 exactement comme une RPC
    // absente — on la croirait éteinte pour toujours.
    sonde: {
      type: 'rpc',
      fn: 'arene_accueil',
      args: { p_today: '2026-01-01', p_prev_week: '2025-12-25' },
    },
  },
  {
    id: '323',
    fichier: '323_jours_actifs.sql',
    feature:
      'La série se calcule en base : `jours_actifs()` rend l’ensemble des jours travaillés au lieu d’une ligne par session',
    siAbsente:
      'Rien ne se voit — `lib/jours-actifs.ts` refait les quatre lectures d’avant (allégées des colonnes que plus rien ne consommait). Mais /reviser continue de transférer une ligne par SESSION JOUÉE sur 400 jours, sur les quatre tables d’activité, pour n’en tirer qu’un ensemble d’au plus 400 dates. Le rapport empire à chaque session que l’élève joue.',
    sonde: {
      type: 'rpc',
      fn: 'jours_actifs',
      args: { p_since: '2025-01-01T00:00:00Z' },
    },
  },
  {
    id: '324',
    fichier: '324_revoquer_outils_rls.sql',
    feature:
      'CORRECTIF DE SÉCURITÉ : ferme réellement les trois outils de DDL créés par la 320, que `REVOKE … FROM PUBLIC` laissait appelables par un visiteur ANONYME',
    siAbsente:
      '⚠️ `optimiser_une_policy`, `optimiser_policies_rls` et `rls_initplan_auto` répondent HTTP 200 à un appel non authentifié. Pas d’élévation de privilège — elles ne changent que la FORME d’une expression de policy — mais un DÉNI DE SERVICE : chaque appel prend un verrou de niveau ALTER, et le rattrapage en prend un sur les ~130 policies de la base. Appelée en boucle, elle bloque les écritures de toute l’application.',
    // SONDÉE À L'ENVERS (31/08/2026). Elle a longtemps été marquée non
    // sondable, au motif qu'un appel anon rend quelque chose avant comme après
    // (200 puis 42501) et qu'une sonde 'rpc' lit les deux comme « vivante ».
    // C'est vrai de la sonde 'rpc' — pas du fait lui-même : 200 et 42501 disent
    // exactement le contraire l'un de l'autre. D'où 'rpc-ferme', qui les
    // distingue. On sonde `optimiser_policies_rls`, la plus dangereuse des
    // trois : elle prend un verrou ALTER sur les ~130 policies d'un seul appel.
    sonde: { type: 'rpc-ferme', fn: 'optimiser_policies_rls', args: {} },
    decision:
      'À EXÉCUTER DÈS QUE POSSIBLE, et avant de laisser la 320 en place sur une base publique. La règle qu’elle établit vaut pour toute fonction future : sur ce projet, `REVOKE … FROM PUBLIC` ne ferme RIEN — Supabase accorde EXECUTE à `anon` et `authenticated` par des GRANT nommés. Il faut écrire `FROM PUBLIC, anon, authenticated`. Un test du dépôt (lib/rls-guard.test.ts) le vérifie désormais sur chaque migration neuve.',
  },
  {
    id: '325',
    fichier: '325_effort_par_matiere.sql',
    feature:
      'Le diagramme « Ton travail » de /moi : `effort_by_subject(p_days)` agrège en base le volume de révision par matière (questions de quiz + leçons lues) sur une fenêtre glissante',
    siAbsente:
      'La carte « Ton travail » DISPARAÎT de /moi — et c’est voulu : un diagramme à zéro contredirait le temps cumulé affiché juste au-dessus, et annoncerait « tu n’as rien travaillé » à un élève assidu. Le reste de l’onglet est intact.',
    sonde: { type: 'rpc', fn: 'effort_by_subject', args: { p_days: 30 } },
    decision:
      'À EXÉCUTER pour allumer le diagramme. Rien d’autre n’en dépend. Attention à la contrepartie assumée du calcul : il ne compte QUE les quiz et les leçons — `study_sessions` (les flashcards) et `challenge_sessions` (le Défi) n’ont aucun rattachement fiable à une matière, la première n’ayant qu’un nom en texte libre et la seconde rien du tout. Le jour où l’une des deux en gagne un, elle s’ajoute à la fonction sans toucher au reste.',
  },
  {
    id: '326',
    fichier: '326_contenu_physique_chimie_6e.sql',
    feature:
      'Physique-chimie 6e : les 10 fiches du programme sous leurs 4 chapitres (80 questions)',
    siAbsente:
      'La physique-chimie de 6e reste à DEUX fiches héritées de la 008 (« États et changements d’état », « Sources et formes d’énergie ») : c’est la matière la plus pauvre de l’app, dans la classe qui accueille les nouveaux collégiens. Mélanges, trajectoire, vitesse, conversions d’énergie et transmission d’un signal restent introuvables.',
    // Sonde par UUID et non par titre : les seeds de contenu dérivent leurs
    // identifiants du contenu (SHA-1), donc un UUID présent prouve que CE lot
    // précis est passé — un titre pourrait venir d'un autre niveau.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '0b0d579c-326a-57ff-a214-05f4f1be73dd',
    },
    decision:
      'À EXÉCUTER pour remplir la SIXIÈME, la classe d’entrée du produit et la plus pauvre du collège. Les cinq migrations 326 → 330 sont indépendantes : chacune traite une matière et peut se coller seule.',
  },
  {
    id: '327',
    fichier: '327_contenu_svt_6e.sql',
    feature:
      'SVT 6e : les 9 fiches du programme sous leurs 3 chapitres (72 questions)',
    siAbsente:
      'Les SVT de 6e restent à 5 titres très larges hérités de la 008, sans découpage. La cellule, la classification, l’évolution, les besoins vitaux des organes, la conservation des aliments et la reproduction humaine n’ont aucune fiche propre.',
    // Sonde par UUID et non par titre : les seeds de contenu dérivent leurs
    // identifiants du contenu (SHA-1), donc un UUID présent prouve que CE lot
    // précis est passé — un titre pourrait venir d'un autre niveau.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'b71f99c4-65f3-5068-976e-9d874d5122ad',
    },
    decision:
      'À EXÉCUTER pour remplir la SIXIÈME, la classe d’entrée du produit et la plus pauvre du collège. Les cinq migrations 326 → 330 sont indépendantes : chacune traite une matière et peut se coller seule.',
  },
  {
    id: '328',
    fichier: '328_contenu_francais_6e.sql',
    feature:
      'Français 6e : les 10 fiches du programme sous leurs 3 questionnements (80 questions)',
    siAbsente:
      'Le français de 6e reste aux 5 fiches de la 008. Un élève qui prépare un contrôle sur les récits de création, sur Molière ou sur la poésie du programme ne trouve rien.',
    // Sonde par UUID et non par titre : les seeds de contenu dérivent leurs
    // identifiants du contenu (SHA-1), donc un UUID présent prouve que CE lot
    // précis est passé — un titre pourrait venir d'un autre niveau.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '8f69c9d1-7cdd-5e7e-b37d-ff57ba7a4e4b',
    },
    decision:
      'À EXÉCUTER pour remplir la SIXIÈME, la classe d’entrée du produit et la plus pauvre du collège. Les cinq migrations 326 → 330 sont indépendantes : chacune traite une matière et peut se coller seule.',
  },
  {
    id: '329',
    fichier: '329_contenu_maths_6e.sql',
    feature:
      'Maths 6e : les 22 fiches du programme sous leurs 6 chapitres (176 questions)',
    siAbsente:
      'Les maths de 6e restent à 5 titres très larges, dans la matière la plus travaillée du collège. Division euclidienne, symétrie axiale, somme des angles, durées, statistiques, probabilités et algorithmique n’ont aucune fiche.',
    // Sonde par UUID et non par titre : les seeds de contenu dérivent leurs
    // identifiants du contenu (SHA-1), donc un UUID présent prouve que CE lot
    // précis est passé — un titre pourrait venir d'un autre niveau.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '59a20ff1-b14d-5cb2-a8fc-7d4a02e3294f',
    },
    decision:
      'À EXÉCUTER pour remplir la SIXIÈME, la classe d’entrée du produit et la plus pauvre du collège. Les cinq migrations 326 → 330 sont indépendantes : chacune traite une matière et peut se coller seule.',
  },
  {
    id: '330',
    fichier: '330_contenu_histoire_geo_6e.sql',
    feature:
      'Histoire-géo 6e : les 30 fiches du programme sous 7 chapitres et DEUX rayons (240 questions)',
    siAbsente:
      'L’histoire-géo de 6e reste à 5 fiches pour DEUX disciplines et une année entière, et le dossier n’a qu’un seul onglet. Néolithique, démocratie athénienne, naissance du judaïsme, romanisation, espaces de faible densité et répartition de la population mondiale sont absents.',
    // Sonde par UUID et non par titre : les seeds de contenu dérivent leurs
    // identifiants du contenu (SHA-1), donc un UUID présent prouve que CE lot
    // précis est passé — un titre pourrait venir d'un autre niveau.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '6673b42e-c53c-5b4f-934a-5036903c6dc9',
    },
    decision:
      'À EXÉCUTER pour remplir la SIXIÈME, la classe d’entrée du produit et la plus pauvre du collège. Les cinq migrations 326 → 330 sont indépendantes : chacune traite une matière et peut se coller seule.',
  },
  {
    id: '331',
    fichier: '331_lecons_exercices_vides.sql',
    feature:
      'Retire les 31 leçons « Exercices types » sans quiz — des coquilles qui invitaient à lancer un quiz inexistant',
    siAbsente:
      '31 leçons de l’app s’ouvrent sur « Les exercices corrigés arrivent bientôt. Lance le quiz pour tester ce que tu sais déjà ! » — et il n’y a aucun quiz. Le trou frappe APRÈS l’effort, au moment précis où l’app promettait un exercice : c’est le mode de départ le plus grave du produit, parce qu’il se lit comme un bug et non comme un manque.',
    // SONDÉE À L'ENVERS. La migration ne crée rien : elle retire. C'est donc
    // l'ABSENCE de la ligne qui prouve son passage — d'où le type
    // 'ligne-absente', symétrique de 'rpc-ferme'.
    // LA CIBLE EST UNE LEÇON DE LATIN, et ce n'est pas indifférent : le latin
    // est la seule matière de ce lot qu'AUCUNE autre migration ne réécrit. Une
    // cible en histoire-géo 4e ou en anglais 6e disparaîtrait aussi avec les
    // migrations 332 et 333 — la sonde mesurerait alors leur travail, pas le
    // sien, et se déclarerait verte sans que la 331 ait tourné.
    sonde: {
      type: 'ligne-absente',
      table: 'lessons',
      colonne: 'id',
      valeur: '499c0024-64c6-45d2-94a4-078a5fc94e7b',
    },
    decision:
      'À EXÉCUTER EN PREMIER de tout le lot : c’est le plus grave par unité et le moins cher — aucune écriture de contenu, une suppression bornée par trois conditions. Les migrations 332 à 335 en retirent 18 d’elles-mêmes (histoire-géo 4e, anglais 6e, technologie 5e et 4e sont réécrites) ; la 331 traite le reste, dont le latin et les SES, qui n’ont pas de réécriture prévue.',
  },
  {
    id: '332',
    fichier: '332_contenu_histoire_geo_4e.sql',
    feature:
      'Histoire-géo 4e : les 18 fiches du programme sous 6 thèmes et DEUX rayons (144 questions)',
    siAbsente:
      'L’histoire-géo de 4e reste à 5 chapitres hérités pour DEUX disciplines et une année entière, et le dossier n’a qu’un seul onglet. Avec l’anglais de 6e, c’est l’un des deux seuls points du tronc commun à cumuler maigreur et leçons sans quiz. Traite négrière, Terreur, révolution industrielle, conquête du droit de vote, Troisième République, migrations et maritimisation sont absents.',
    // Sonde par UUID : les seeds dérivent leurs identifiants du contenu (SHA-1),
    // donc un UUID présent prouve que CE lot précis est passé.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '2b7b7129-b680-5559-83f6-c675d1f5476b',
    },
    decision:
      'À EXÉCUTER : c’est, avec la 333, l’un des deux points les plus dangereux de l’onglet Réviser. Écrite et non importée — chaque niveau d’histoire-géo a sa période, la 4e couvrant le XVIIIe et le XIXe siècle.',
  },
  {
    id: '333',
    fichier: '333_contenu_anglais_6e.sql',
    feature:
      'Anglais 6e : les 21 fiches du programme de langue sous 4 chapitres (168 questions)',
    siAbsente:
      'L’anglais de 6e reste à 5 fiches héritées, dont cinq leçons sans quiz. Un élève qui révise le pluriel, les articles, le génitif, BE, HAVE GOT, DO, CAN, le présent simple, le prétérit, les irréguliers ou le comparatif ne trouve rien.',
    // Sonde par UUID : les seeds dérivent leurs identifiants du contenu (SHA-1),
    // donc un UUID présent prouve que CE lot précis est passé.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'c371d142-8ced-5f94-9a25-77ab3f83fd24',
    },
    decision:
      'À EXÉCUTER : l’autre point noir du tronc commun. ÉCRITE et non importée de la 4e, contrairement à toutes les autres langues du dépôt : le BO rédige les LV pour le cycle 4, or la 6e relève du cycle 3 et vise le niveau A1. Les 41 fiches de 4e portent le present perfect, la voix passive et le discours indirect — devant un élève de onze ans, ce n’est pas de l’avance, c’est un mur.',
  },
  {
    id: '334',
    fichier: '334_contenu_technologie_5e.sql',
    feature:
      'Technologie 5e : les 23 fiches du cycle 4, importées de la 3e (184 questions)',
    siAbsente:
      'La technologie de 5e reste à 4 chapitres hérités, dont quatre leçons sans quiz. Objets techniques, matériaux, chaînes d’information et d’énergie, programmation et démarche de projet sont quasi absents.',
    // Sonde par UUID : les seeds dérivent leurs identifiants du contenu (SHA-1),
    // donc un UUID présent prouve que CE lot précis est passé.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '2b1f010f-4475-5bca-919e-9727c3cb6f78',
    },
    decision:
      'À EXÉCUTER. IMPORT légitime : le BO écrit la technologie pour le CYCLE 4 entier, comme la physique-chimie (309) et les SVT (310) — mêmes thèmes, approfondis d’année en année. Une correction dans technologie-3e.mjs vaut désormais pour les trois niveaux.',
  },
  {
    id: '335',
    fichier: '335_contenu_technologie_4e.sql',
    feature:
      'Technologie 4e : les 23 fiches du cycle 4, importées de la 3e (184 questions)',
    siAbsente:
      'La technologie de 4e reste à 4 chapitres hérités, dont quatre leçons sans quiz — même situation exactement que la 5e.',
    // Sonde par UUID : les seeds dérivent leurs identifiants du contenu (SHA-1),
    // donc un UUID présent prouve que CE lot précis est passé.
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e33eca5c-3ece-585f-876a-056ccad5051c',
    },
    decision:
      'À EXÉCUTER, avec la 334 dont elle est le jumeau. Même import depuis la 3e, même justification par le cycle 4.',
  },
  {
    id: '336',
    fichier: '336_contenu_technologie_6e.sql',
    feature:
      'Technologie 6e : les 10 fiches du cycle 3 sous 4 chapitres (80 questions)',
    siAbsente:
      'La technologie de 6e reste à DEUX chapitres et 20 questions — après la physique-chimie, la matière la plus pauvre du collège. Besoin, fonction d’usage, matériaux, croquis, chaîne d’information et programmation sont quasi absents.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'beb5b557-794c-5051-802f-05a3546b457e',
    },
    decision:
      'À EXÉCUTER. ÉCRITE et non importée de la 3e, contrairement à la 5e (334) et à la 4e (335) : le BO écrit la technologie pour le CYCLE 4, dont la 6e ne fait pas partie. La frontière avec la physique-chimie de 6e (326) est tenue : la 326 traite le SIGNAL, ce module traite l’OBJET qui le produit.',
  },
  {
    id: '337',
    fichier: '337_contenu_emc_6e.sql',
    feature:
      'EMC 6e : les 8 fiches du cycle 3 sous 3 chapitres (64 questions)',
    siAbsente:
      'L’EMC de 6e reste à TROIS chapitres pour une année. Harcèlement, laïcité, devise de la République, différence entre règle et loi et engagement sont absents — alors que le lycée a reçu ses programmes (230, 277, 284).',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'ac90145b-f5e8-5758-a693-20adf8c54b69',
    },
    decision:
      'À EXÉCUTER. Séparée du cycle 4 (338) : le programme d’EMC est écrit par cycle, et la 6e aborde les mêmes notions à partir de l’expérience immédiate de l’élève — la classe, la cour — là où le cycle 4 les reprend au niveau du droit et des institutions.',
  },
  {
    id: '338',
    fichier: '338_contenu_emc_cycle4.sql',
    feature:
      'EMC cycle 4 : 10 fiches × 3 niveaux (5e, 4e, 3e), 240 questions',
    siAbsente:
      'L’EMC de 5e, 4e et 3e reste à TROIS chapitres, les mêmes pour les trois niveaux. Discriminations, limites de la liberté d’expression, vie privée, justice des mineurs, citoyenneté européenne, droit de vote, médias et défense sont absents.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '4d703636-b623-5a04-829c-557edfffd09f',
    },
    decision:
      'À EXÉCUTER. UN SEUL MODULE POUR TROIS NIVEAUX : le BO écrit l’EMC par cycle, les mêmes notions s’y approfondissant sans changer de découpage. ⚠️ Son ménage porte sur un IN (5e, 4e, 3e) : il ne doit border ni la 6e (337) ni le lycée (230, 277, 284), déjà traités.',
  },
  {
    id: '339',
    fichier: '339_contenu_sport_college.sql',
    feature:
      'EPS collège : 8 fiches × 4 niveaux (6e à 3e), 256 questions',
    siAbsente:
      'Rien : ce qu’elle écrivait (32 chapitres d’EPS, 6e → 3e) a été retiré à dessein par les 565 et 566, la culture sportive a pris sa place. La rejouer recréerait les anciens chapitres à côté des nouveaux.',
    // REMPLACÉE (14/10/2026) : les 565 et 566 ont retiré ses 32 chapitres à
    // dessein — le Sport est devenu une culture sportive (docs/CADRAGE-SPORT.md).
    // Sa sonde par id disait « absente » et la réclamait à coller : le rejeu
    // les aurait tous recréés à côté des nouveaux.
    sonde: null,
    remplaceePar: 'les 565 et 566',
  },
  {
    id: '340',
    fichier: '340_cours_determinants_anglais.sql',
    feature:
      'Le cours « A, an, the — et l’article zéro » schématisé : arbre de décision en 3 étapes, tableau à double entrée (identifié × dénombrable), 6 tableaux d’oppositions — servi à l’identique en 2de, 1re et Tle',
    siAbsente:
      'La première fiche de grammaire de l’anglais — le chapitre 1 du groupe nominal, servi sur trois niveaux — reste rédigée en quatre paragraphes de prose. L’élève doit reconstruire lui-même la grille de choix, et l’article zéro (la faute n° 1 au bac) tient en une phrase noyée en milieu de paragraphe.',
    // NON SONDABLE, et c'est la nature du geste qui le veut : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit un `content` de
    // 4 200 signes. La sonde ne sait comparer qu'à l'ÉGALITÉ (`.eq`) : la seule
    // sonde exacte serait le cours entier recopié ici, qui dériverait au premier
    // mot corrigé et mentirait alors dans les deux sens. Le rejeu est
    // idempotent (UPDATE de valeur constante), donc sans risque.
    sonde: null,
    decision:
      'ÉCRITURE PURE : aucune ligne créée ni supprimée, aucun UUID touché — donc aucune progression d’élève perdue. UN SEUL COURS POUR TROIS NIVEAUX, parce que `scripts/contenu/anglais-1re.mjs` et `anglais-2de.mjs` IMPORTENT la fiche de `anglais-tle.mjs` : les trois UUID (466b7a0c… en Tle, 1b3b3b73… en 1re, bee7a60a… en 2de) portent le même texte, et les oublier laisserait deux niveaux sur trois avec l’ancienne prose. ⚠️ L’UPDATE est GARDÉ PAR LE TITRE, apostrophe typographique comprise : si l’un de ces UUID désignait un jour une autre fiche, il ne ferait rien plutôt que d’écraser un cours étranger. Les 8 questions du quiz restent toutes couvertes par le nouveau texte (h muet, university, life is hard, the Netherlands, students’ bags, his sister, these/those, superlatif) — vérifié une par une avant d’écrire. DEPUIS LA CAMPAGNE 341 → 344, ELLE EST REDONDANTE, ET C’EST SANS DANGER : le texte de cette migration a été reporté dans les trois seeds qui portent la fiche (226, 266, 286), si bien que la 341 (Tle), la 342 (1/2, en 1re) et la 343 (2de) réécrivent ces mêmes trois leçons — avec des octets IDENTIQUES, vérifiés au comparateur. Les deux écritures ne peuvent donc pas diverger, et l’ordre d’exécution n’a aucune importance. La 340 reste au dépôt parce qu’elle a été exécutée : on ne réécrit pas une migration passée. Elle n’a simplement plus rien à faire de neuf.',
  },
  {
    id: '341',
    fichier: '341_cours_schematises_terminale.sql',
    feature:
      'Les cours de Terminale schématisés — 419 fiches : tableaux d’oppositions, marches à suivre numérotées et idées clés encadrées, à la place de la prose pleine',
    siAbsente:
      'Les cours de Terminale restent rédigés en paragraphes. La structure `##` et l’idée clé `>` sont là, mais aucune grille : l’élève doit reconstruire lui-même les oppositions (ser/estar, datif/accusatif, rétroaction positive/négative) que la fiche est censée lui donner d’un coup d’œil.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. UN FICHIER PAR NIVEAU, ET NON UN PAR SEED — les cours sont corrigés à la source dans les 65 seeds qui les portent (un clone neuf produit donc la bonne base sans rien exécuter), mais la base EN SERVICE ne les rejouera jamais : leurs INSERT sont gardés par `ON CONFLICT DO NOTHING`. D’où ces UPDATE. Les regrouper par niveau ramène 65 exécutions manuelles à 5 ; un fichier global unique dépasserait 4 Mo et ferait tomber le SQL Editor. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau Tle.',
  },
  {
    id: '342',
    fichier: '342_cours_schematises_premiere_1.sql',
    feature:
      'Les cours de Première schématisés (1/2) — 338 fiches : tableaux d’oppositions, marches à suivre numérotées et idées clés encadrées, à la place de la prose pleine',
    siAbsente:
      'Les cours de Première restent rédigés en paragraphes. La structure `##` et l’idée clé `>` sont là, mais aucune grille : l’élève doit reconstruire lui-même les oppositions (ser/estar, datif/accusatif, rétroaction positive/négative) que la fiche est censée lui donner d’un coup d’œil.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. UN FICHIER PAR NIVEAU, ET NON UN PAR SEED — les cours sont corrigés à la source dans les 65 seeds qui les portent (un clone neuf produit donc la bonne base sans rien exécuter), mais la base EN SERVICE ne les rejouera jamais : leurs INSERT sont gardés par `ON CONFLICT DO NOTHING`. D’où ces UPDATE. Les regrouper par niveau ramène 65 exécutions manuelles à 5 ; un fichier global unique dépasserait 4 Mo et ferait tomber le SQL Editor. ⚠️ LA 1re TIENT EN 2 FICHIERS, ET C’EST UNE LEÇON PAYÉE : en un seul, elle pesait 1,23 Mo et le SQL Editor l’a REFUSÉE (« Query is too large to be run via the SQL Editor »). Le plafond mesuré de l’éditeur est d’environ 1 Mo — la 341, à 0,93 Mo, est passée. Les 2 fichiers sont indépendants l’un de l’autre, mais il faut les exécuter TOUS LES 2, sans quoi une partie des cours de 1re resterait en prose. Celui-ci porte 338 leçons. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 1re.',
  },
  {
    id: '342',
    fichier: '342_cours_schematises_premiere_2.sql',
    feature:
      'Les cours de Première schématisés (2/2) — 347 fiches : tableaux d’oppositions, marches à suivre numérotées et idées clés encadrées, à la place de la prose pleine',
    siAbsente:
      'Les cours de Première restent rédigés en paragraphes. La structure `##` et l’idée clé `>` sont là, mais aucune grille : l’élève doit reconstruire lui-même les oppositions (ser/estar, datif/accusatif, rétroaction positive/négative) que la fiche est censée lui donner d’un coup d’œil.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. UN FICHIER PAR NIVEAU, ET NON UN PAR SEED — les cours sont corrigés à la source dans les 65 seeds qui les portent (un clone neuf produit donc la bonne base sans rien exécuter), mais la base EN SERVICE ne les rejouera jamais : leurs INSERT sont gardés par `ON CONFLICT DO NOTHING`. D’où ces UPDATE. Les regrouper par niveau ramène 65 exécutions manuelles à 5 ; un fichier global unique dépasserait 4 Mo et ferait tomber le SQL Editor. ⚠️ LA 1re TIENT EN 2 FICHIERS, ET C’EST UNE LEÇON PAYÉE : en un seul, elle pesait 1,23 Mo et le SQL Editor l’a REFUSÉE (« Query is too large to be run via the SQL Editor »). Le plafond mesuré de l’éditeur est d’environ 1 Mo — la 341, à 0,93 Mo, est passée. Les 2 fichiers sont indépendants l’un de l’autre, mais il faut les exécuter TOUS LES 2, sans quoi une partie des cours de 1re resterait en prose. Celui-ci porte 347 leçons. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 1re.',
  },
  {
    id: '343',
    fichier: '343_cours_schematises_seconde.sql',
    feature:
      'Les cours de Seconde schématisés — 305 fiches : tableaux d’oppositions, marches à suivre numérotées et idées clés encadrées, à la place de la prose pleine',
    siAbsente:
      'Les cours de Seconde restent rédigés en paragraphes. La structure `##` et l’idée clé `>` sont là, mais aucune grille : l’élève doit reconstruire lui-même les oppositions (ser/estar, datif/accusatif, rétroaction positive/négative) que la fiche est censée lui donner d’un coup d’œil.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. UN FICHIER PAR NIVEAU, ET NON UN PAR SEED — les cours sont corrigés à la source dans les 65 seeds qui les portent (un clone neuf produit donc la bonne base sans rien exécuter), mais la base EN SERVICE ne les rejouera jamais : leurs INSERT sont gardés par `ON CONFLICT DO NOTHING`. D’où ces UPDATE. Les regrouper par niveau ramène 65 exécutions manuelles à 5 ; un fichier global unique dépasserait 4 Mo et ferait tomber le SQL Editor. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 2de.',
  },
  {
    id: '344',
    fichier: '344_cours_schematises_troisieme.sql',
    feature:
      'Les cours de Troisième schématisés — 273 fiches : tableaux d’oppositions, marches à suivre numérotées et idées clés encadrées, à la place de la prose pleine',
    siAbsente:
      'Les cours de Troisième restent rédigés en paragraphes. La structure `##` et l’idée clé `>` sont là, mais aucune grille : l’élève doit reconstruire lui-même les oppositions (ser/estar, datif/accusatif, rétroaction positive/négative) que la fiche est censée lui donner d’un coup d’œil.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. UN FICHIER PAR NIVEAU, ET NON UN PAR SEED — les cours sont corrigés à la source dans les 65 seeds qui les portent (un clone neuf produit donc la bonne base sans rien exécuter), mais la base EN SERVICE ne les rejouera jamais : leurs INSERT sont gardés par `ON CONFLICT DO NOTHING`. D’où ces UPDATE. Les regrouper par niveau ramène 65 exécutions manuelles à 5 ; un fichier global unique dépasserait 4 Mo et ferait tomber le SQL Editor. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 3e.',
  },
  {
    id: '345',
    fichier: '345_cours_college_sixieme.sql',
    feature:
      'Les cours de 6e refaits pour des élèves de collège — 134 fiches dans 11 matières : l’alerte en corail pour l’erreur classique, la chaîne fléchée pour les processus, la frise pour les chronologies, la formule encadrée, en plus des tableaux',
    siAbsente:
      'Les cours de 6e restent ceux d’avant : de la prose, ou des tableaux seuls. L’erreur classique y a la même couleur que l’idée à retenir — un élève de collège ne distingue pas les deux —, les processus (cycle de l’eau, digestion, algorithme) sont à reconstruire de tête, et les dates d’histoire sont noyées dans les phrases au lieu de former une frise.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. ⚠️ CE NIVEAU COUVRE AUSSI LES CONTENUS IMPORTÉS — en anglais, en espagnol, en physique-chimie, en SVT et en technologie, la 4e et la 5e réutilisent les fiches de la 3e, mais sous des UUID qui leur sont propres : les migrations 341 → 344 ne les avaient donc PAS touchées. Un fichier par niveau, comme la 341 : les cours sont corrigés à la source dans les seeds (un clone neuf sort juste), mais la base EN SERVICE ne les rejouera jamais, leurs INSERT étant gardés par `ON CONFLICT DO NOTHING`. Les trois fichiers pèsent 0,24, 0,49 et 0,50 Mo — sous le plafond d’environ 1 Mo du SQL Editor, mesuré à la 342. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 6e.',
  },
  {
    id: '346',
    fichier: '346_cours_college_cinquieme.sql',
    feature:
      'Les cours de 5e refaits pour des élèves de collège — 253 fiches dans 14 matières : l’alerte en corail pour l’erreur classique, la chaîne fléchée pour les processus, la frise pour les chronologies, la formule encadrée, en plus des tableaux',
    siAbsente:
      'Les cours de 5e restent ceux d’avant : de la prose, ou des tableaux seuls. L’erreur classique y a la même couleur que l’idée à retenir — un élève de collège ne distingue pas les deux —, les processus (cycle de l’eau, digestion, algorithme) sont à reconstruire de tête, et les dates d’histoire sont noyées dans les phrases au lieu de former une frise.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. ⚠️ CE NIVEAU COUVRE AUSSI LES CONTENUS IMPORTÉS — en anglais, en espagnol, en physique-chimie, en SVT et en technologie, la 4e et la 5e réutilisent les fiches de la 3e, mais sous des UUID qui leur sont propres : les migrations 341 → 344 ne les avaient donc PAS touchées. Un fichier par niveau, comme la 341 : les cours sont corrigés à la source dans les seeds (un clone neuf sort juste), mais la base EN SERVICE ne les rejouera jamais, leurs INSERT étant gardés par `ON CONFLICT DO NOTHING`. Les trois fichiers pèsent 0,24, 0,49 et 0,50 Mo — sous le plafond d’environ 1 Mo du SQL Editor, mesuré à la 342. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 5e.',
  },
  {
    id: '347',
    fichier: '347_cours_college_quatrieme.sql',
    feature:
      'Les cours de 4e refaits pour des élèves de collège — 265 fiches dans 14 matières : l’alerte en corail pour l’erreur classique, la chaîne fléchée pour les processus, la frise pour les chronologies, la formule encadrée, en plus des tableaux',
    siAbsente:
      'Les cours de 4e restent ceux d’avant : de la prose, ou des tableaux seuls. L’erreur classique y a la même couleur que l’idée à retenir — un élève de collège ne distingue pas les deux —, les processus (cycle de l’eau, digestion, algorithme) sont à reconstruire de tête, et les dates d’histoire sont noyées dans les phrases au lieu de former une frise.',
    // NON SONDABLE, comme la 340 et pour la même raison : une migration
    // d'écriture pure ne crée ni ligne ni colonne, elle réécrit des `content`.
    // La sonde ne compare qu'à l'ÉGALITÉ, et recopier ici un cours entier ferait
    // mentir le catalogue au premier mot corrigé. Le rejeu est idempotent.
    sonde: null,
    decision:
      'ÉCRITURE PURE, aucun UUID touché : la progression des élèves est intacte. ⚠️ CE NIVEAU COUVRE AUSSI LES CONTENUS IMPORTÉS — en anglais, en espagnol, en physique-chimie, en SVT et en technologie, la 4e et la 5e réutilisent les fiches de la 3e, mais sous des UUID qui leur sont propres : les migrations 341 → 344 ne les avaient donc PAS touchées. Un fichier par niveau, comme la 341 : les cours sont corrigés à la source dans les seeds (un clone neuf sort juste), mais la base EN SERVICE ne les rejouera jamais, leurs INSERT étant gardés par `ON CONFLICT DO NOTHING`. Les trois fichiers pèsent 0,24, 0,49 et 0,50 Mo — sous le plafond d’environ 1 Mo du SQL Editor, mesuré à la 342. ⚠️ À exécuter APRÈS tous les seeds de contenu du niveau 4e.',
  },
  {
    id: '348',
    fichier: '348_economie_apprendre_et_jouer.sql',
    feature:
      'L’XP mesure l’APPRIS et non le clic (leçon 5, carte acquise 5, couronnes 30/40/60, chacune payée une seule fois), la série se détache de l’XP (`wallet_touch`), et la fuite de gemmes du défi est colmatée (clé « leçon:jour » → « jour »)',
    siAbsente:
      'L’XP continue de payer le GESTE : un élève qui refait cinquante fois le même quiz facile monte comme celui qui a maîtrisé cinquante chapitres, et le niveau ne dit rien de lui. Surtout, la victoire de défi paye 10 gemmes PAR LEÇON et par jour — soit ~2 500 gemmes quotidiennes possibles pour un élève de 4e, quand un chapitre en coûte 30 : la seule monnaie sans plafond de l’app, et la seule dont la source répétable grandit avec le catalogue.',
    // Sondable par la table du catalogue des hauts faits, qu'elle crée.
    sonde: { type: 'table', table: 'gem_achievements' },
    decision:
      'LE MODÈLE VIENT DE CLASH ROYALE : on n’y gagne pas d’XP en jouant des matchs, on en gagne en améliorant ses cartes — le niveau mesure la collection bâtie, pas le temps passé. Ici, l’XP ne paye plus que l’acquisition, et la clé devient OBLIGATOIRE : l’index `xp_events_once_per_key` (192) fait qu’une notion ne se paye qu’une fois. ⚠️ EFFET DE BORD LE PLUS DANGEREUX, ET TRAITÉ : la série stockée n’avançait QUE dans `wallet_award_xp` — couper l’XP du jeu aurait tué la gemme des 7 jours pour qui ne fait que jouer. D’où `wallet_touch()`, que toute activité appelle. ⚠️ SOCLE GELÉ : l’XP déjà gagnée reste acquise, les sources historiques renvoient 0 au lieu d’échouer — personne ne redescend d’un niveau. La doctrine de lib/gems.ts est inchangée : aucune conversion écus → gemmes.',
  },
  {
    id: '349',
    fichier: '349_marcel_conversations.sql',
    feature:
      'Les conversations avec Marcel sont GARDÉES : un fil par sujet (nommé par sa première question, renommable, supprimable), retrouvable par la pastille d’historique — et c’est ce fil qui rend possibles « explique autrement » et « envoie ça dans mon carnet »',
    siAbsente:
      'Chaque question à Marcel repart de zéro : la réponse s’affiche, puis disparaît au rechargement. L’élève ne peut pas la retrouver le lendemain, « explique autrement » n’a aucun « quoi » à reprendre, et « envoie ça dans mon carnet » ne trouve rien à ranger — les trois manquent pour la même raison. L’écran, lui, continue de fonctionner : les questions partent et les réponses s’affichent, elles ne sont juste pas gardées.',
    // Sondable par la table des fils, qu'elle crée.
    sonde: { type: 'table', table: 'coach_conversations' },
    decision:
      'RLS ORDINAIRE, PAS DE FONCTION DEFINER — la différence avec la 215 tient en une phrase : là-bas on écrivait des COMPTEURS, qui décident de ce qui est payant ; ici on écrit le texte de l’élève, dans ses propres lignes (modèle du carnet, 186). ⚠️ LE COÛT NE BOUGE PAS : la porte reste `coach_ask_allowed`, et le fil ne repart PAS en entier au modèle — deux tours tronqués (lib/coach/conversations.ts, testé), pas trente, sinon un fil de trente messages se repaierait trente fois. Un ordre « range ça dans mon carnet » ne passe par AUCUN modèle : il est reconnu en pur (lib/coach/vers-carnet.ts) et ne décompte rien. Longueurs bornées EN BASE et pas seulement dans le code.',
  },
  {
    id: '350',
    fichier: '350_questions_a_trous.sql',
    feature:
      'La TROISIÈME FORME de question du quiz devient visible : 100 questions d’espagnol et d’anglais passent au texte à trous (Tle, 1re et 2de) — la phrase s’affiche avec un creux, et l’option touchée vient s’y poser',
    siAbsente:
      'La forme à trous reste morte. Le lecteur existe pourtant depuis le 01/09 (lib/quiz-trous.ts + components/quiz/EnonceATrou), mais il s’active sur un `___` dans l’énoncé et AUCUNE des ~3 300 questions du catalogue n’en portait un : la fonctionnalité était livrée sans qu’un seul élève puisse la rencontrer. Sans cette migration, le quiz continue d’alterner deux formes seulement, QCM et vrai/faux, sur huit écrans d’affilée.',
    // Rien à sonder par table : c'est une ÉCRITURE. La sonde ne compare qu'à
    // l'égalité, et un énoncé recopié ici mentirait au premier mot corrigé.
    sonde: null,
    decision:
      'ÉCRITURE PURE, AUCUN UUID TOUCHÉ — et c’est ce qui a demandé le vrai travail. L’UUID d’une question se dérivait de SON ÉNONCÉ (`uuid(chapitre|qN|texte)`) : reformuler la déplaçait, le seed rejoué aurait inséré un DOUBLON, et les `review_items` des élèves — qui portent cet id sans clé étrangère — auraient pointé dans le vide, le compteur « X à revoir » comptant alors des questions mortes. Le générateur dérive désormais l’UUID d’une CLÉ D’ORIGINE (5e élément du tuple : l’énoncé sous lequel la question a été semée) ; vérifié, les 374 identifiants du seed 231 sont inchangés. La migration se régénère par `node scripts/seed-trous.mjs --num 350 --modules espagnol-tle`, et le seed 231 par `npm run contenu` — les deux lisent le même module et doivent être régénérés ENSEMBLE. Le choix des questions n’est pas mécanique : on ne troue que là où la réponse est un MOT qui se pose dans une phrase (*Quiero que ___ mañana*), jamais une question de raisonnement — et l’option devient la forme réelle, ce qui fait passer l’exercice du métalangage (« le verbe est au subjonctif ») à la production.',
  },
  {
    id: '351',
    fichier: '351_duel_course.sql',
    feature:
      'LA COURSE : le duel classé d’une matière devient une course à deux barres (première pleine gagne, 90 s max) contre un rival qui répond EN MÊME TEMPS — et ce rival est un VRAI élève du même niveau, dont on rejoue la dernière course sur la matière (table `duel_replays`, RPC `duel_replay_opponents` / `duel_replay_get` / `duel_save_replay`). Chaque course jouée dépose sa trace et devient l’adversaire de quelqu’un.',
    siAbsente:
      'La course se joue quand même — contre un robot du banc (lib/duel/bots, marqué « IA »), jamais contre un élève : le vivier est vide et aucune trace ne se dépose. Les trophées, la série, le clan et les quêtes continuent d’être versés (RPC de la 238, 174, 204, 205). Ce qui manque, c’est le rival réel : le duel reste jouable mais personne ne court contre personne.',
    // Sondable par la table des traces, qu'elle crée.
    sonde: { type: 'table', table: 'duel_replays' },
    decision:
      'LES POINTS NE SONT PAS STOCKÉS, LES PAS LE SONT. Une trace ne garde que (instant, juste/faux, temps de réflexion) : le client comme le serveur RECALCULENT le score avec le barème et la question dorée du duel courant (lib/duel/rival.timelineFromSteps). Un score stocké aurait figé un barème, et un client aurait pu l’inventer. Même périmètre que subject_ranked_ghosts (238) : même niveau de classe, prénom seul, avatar dessiné, aucune donnée de contact. Une trace par (élève, matière), la dernière — on court contre la version actuelle de quelqu’un, pas contre son record d’il y a six mois.',
  },
  {
    id: '352',
    fichier: '352_palmares_modes.sql',
    feature:
      'LE PALMARÈS DES MODES DE JEU : chaque partie de Blitz, Contre-la-montre, Survie, Boss et Duel fantôme laisse son score en base (mode_runs), avec le record de toujours (mode_bests) et le record de LA SEMAINE (mode_weeks). La RPC `record_mode_score` rend en un aller-retour le bilan de l’écran de fin : dernière fois, record d’avant et d’après, place sur l’échelle de la semaine avant et après, et la PROCHAINE MARCHE (le joueur juste au-dessus, prénom + avatar + score à dépasser). `mode_ladder` rend l’échelle (dix premiers de ma classe + moi), `my_mode_palmares` alimente le bloc « Ton palmarès » de /moi.',
    siAbsente:
      'Les cinq modes se jouent et l’écran de fin s’affiche, avec le score et le record LOCAL (localStorage, perdu au changement d’appareil) ; mais ni « vs dernière fois », ni échelle de la semaine, ni prochaine marche — la ligne dit « Connecte-toi pour garder tes records ». Le bloc « Ton palmarès » de /moi montre cinq cases vides « À poser ». L’appel est toléré (app/defi/palmares-actions.ts). Rien ne casse, aucun chiffre n’est inventé.',
    sonde: { type: 'table', table: 'mode_bests' },
    decision:
      'LA COHORTE EST LA CLASSE, LA SEMAINE REPART LE LUNDI. Le rang de la semaine se calcule parmi les élèves de mon grade_level (même périmètre que le percentile de /moi et les rivaux de la 351), et l’échelle de la semaine se vide chaque lundi UTC (clan_week_key, 204) : c’est ce qui garantit qu’il y a toujours une place à prendre. CE QU’ON MONTRE D’UN AUTRE ÉLÈVE : prénom seul, avatar dessiné, score — le périmètre exact de duel_replay_opponents. LES SCORES SONT BORNÉS PAR MODE (mode_catalog, miroir de lib/palmares/epreuves.ts, vérifié par test) et une durée plausible est exigée (min_ms_per_point) : proportionné à l’enjeu, une échelle de jeu. Les records existants en localStorage ne sont PAS migrés : le premier score joué après la migration devient le record serveur (le record local plus haut reste affiché tel quel jusqu’à être dépassé).',
  },
  {
    id: '353',
    fichier: '353_carnet_planning.sql',
    feature:
      'LE PLANNING DU CARNET : table `carnet_plans` — un rendez-vous par DOSSIER (le cours entier ou un chapitre), des jours de la semaine (0 = lundi), une heure facultative, la longueur et le mode de la session. Le bloc « Ma semaine » du volet Mon carnet (sept jours, tenus ✓ / à faire ▶), l’onglet « Planning » d’un cours, et la proposition de planning À REBOURS depuis la date du contrôle (audit du carnet, point 16).',
    siAbsente:
      'Le carnet fonctionne comme avant. « Ma semaine » affiche une semaine vide avec l’invitation, l’onglet Planning d’un cours est vide, et « Poser le rendez-vous » répond « Le planning n’est pas encore disponible ». Rien ne casse.',
    sonde: { type: 'table', table: 'carnet_plans' },
    decision:
      'LE FAIT / PAS FAIT N’EST PAS STOCKÉ : il se déduit des sessions jouées (carnet_review_sessions : même cours, même dossier — ou le cours entier —, même jour UTC). Une session COMMENCÉE compte. UN PLAN PAR DOSSIER (index unique sur owner, cours, chapitre COALESCE) : modifier, pas dupliquer. Les jours suivent la convention de `habits.target` (0 = lundi … 6 = dimanche), l’heure est en heure de l’élève, texte HH:MM.',
  },
  {
    id: '354',
    fichier: '354_catalogue_comptes_questions.sql',
    feature:
      'Le catalogue compte ses questions EN BASE : `catalog_quiz_question_counts()` rend une ligne par quiz. Compagnon du correctif « 1 000 lignes » (lib/postgrest-pages) : PostgREST tronque toute réponse à 1 000 lignes sans le dire, et le catalogue (2 323 chapitres, 2 340 quiz, 18 262 questions) avait franchi le seuil — matières « Bientôt » à tort, maîtrise sur 43 % des quiz.',
    siAbsente:
      'Rien ne se voit : `getQuizQuestionCountsCached` pagine les 18 262 questions en 19 lectures de 1 000 (toutes les 5 min, par instance serveur) au lieu d’un appel. Juste, mais plus lent au premier affichage après expiration du cache.',
    sonde: { type: 'rpc', fn: 'catalog_quiz_question_counts', args: {} },
    decision:
      'SECURITY INVOKER : la fonction lit quiz_questions à travers la RLS anonyme du catalogue (026), elle n’expose que des identifiants de quiz et des entiers. Le comptage vit en base parce que Postgres sait compter et que PostgREST n’a pas les agrégats activés (PGRST123).',
  },
  {
    id: '355',
    fichier: '355_palmares_jeux_salon.sql',
    feature:
      'LE PALMARÈS S’ÉTEND AUX JEUX DE SALON : chaque jeu jouable (calcul mental, orthographe, capitales… un salon par matière) est inscrit à `mode_catalog`, et ses parties laissent leur score dans les tables de la 352 — record de toujours, record de la semaine, place dans la classe. L’écran de fin d’un jeu affiche sa ligne de palmarès, et /moi montre « Jeux par matière » sous les cinq épreuves.',
    siAbsente:
      'Les jeux se jouent comme avant, avec leurs étoiles et leur record local ; `record_mode_score` rend NULL pour un jeu hors catalogue, donc ni ligne de palmarès à l’écran de fin ni place dans /moi (cases « À poser »). Rien ne casse, aucun chiffre n’est inventé.',
    // NON SONDABLE À LA CLÉ ANON — et ça s'est vu (22/09/2026) : après
    // l'exécution du lot, la sonde 'ligne' répondait encore « absente ». La
    // policy `mode_catalog_read` (352) est réservée aux comptes connectés :
    // un visiteur ne verra JAMAIS la ligne, présente ou non. Une sonde qui ne
    // peut répondre que « absente » n'est pas une sonde, c'est un faux positif
    // permanent qui apprend à être ignoré.
    sonde: null,
    decision:
      'MÊME BARÈME, MÊME PLAFOND POUR TOUS LES JEUX (30 000 pts, 1 ms par point) : le moteur lib/jeux/run donne 100 pts par bonne réponse à tous les jeux, les scores sont comparables entre eux. La cohorte reste la classe, la semaine repart le lundi (352). L’épreuve ultime n’est pas classée ici — sans plafond, elle a sa cote (314). Un jeu se classe TOUS PALIERS CONFONDUS : dans une même classe, le plancher de palier est le même pour tous (lib/jeux/paliers), la comparaison reste juste.',
  },
  {
    id: '356',
    fichier: '356_carnet_personnalisation.sql',
    feature:
      'LE CARNET PERSONNALISABLE (page /carnet, 15/09/2026) : les FAVORIS (`carnet_courses.epingle`, l’étoile qui met un dossier en tête), les ARCHIVES (`archive`, rangé sans être supprimé), l’OBJECTIF d’un dossier (`objectif`, 120 caractères — « Partiel du 14 juin ») et les préférences du carnet (`profiles.carnet_prefs`, JSONB : ordre des dossiers, session par défaut, objectif de cartes du jour).',
    siAbsente:
      'La page /carnet s’affiche (relecture réduite sans les trois colonnes), mais l’étoile, « Archiver » et « Mon objectif » répondent « Cette personnalisation arrive bientôt sur ton compte — mise à jour en cours. » et le geste est annulé à l’écran. Les préférences retombent sur leurs défauts (Récents, apprentissage recto → verso).',
    sonde: { type: 'colonne', table: 'carnet_courses', colonne: 'objectif' },
  },
  {
    id: '357',
    fichier: '357_carnet_question_source.sql',
    feature:
      'L’ORIGINE d’une question du carnet (`carnet_questions.source` : manuel · texte · pdf · photo). C’est elle qui teinte les chapitres et les questions d’un dossier : ROUGE dès qu’un PDF y a été inséré, violet pour les flashcards, jaune sinon.',
    siAbsente:
      'Les questions se créent et se génèrent comme avant (l’insertion est retentée sans la colonne), mais l’origine vaut NULL : un chapitre rempli depuis un PDF garde la teinte de ses types. Rien ne casse.',
    sonde: { type: 'colonne', table: 'carnet_questions', colonne: 'source' },
  },
  {
    id: '358',
    fichier: '358_serie_carnet.sql',
    feature:
      'LA SÉRIE COMPTE LE CARNET : `jours_actifs()` (323) lit aussi `carnet_review_sessions.started_at`, comme `current_streak` le fait depuis la 317. Une session de carnet commencée rend le jour actif pour la flamme (Réviser, Moi, Marcel).',
    siAbsente:
      'Un élève qui ne travaille que ses cartes voit sa flamme s’éteindre le soir même — sauf quand la RPC manque tout à fait, où le repli TypeScript (lib/jours-actifs.ts) lit déjà les sessions de carnet. Les amis, eux, voient la bonne série (317).',
    sonde: null,
  },
  {
    id: '359',
    fichier: '359_matieres_prioritaires.sql',
    feature:
      'LES MATIÈRES PRIORITAIRES de l’élève (`profiles.matieres_prioritaires`, tableau de slugs) : l’étoile sur chaque dossier de matière de Réviser. Les matières étoilées passent en tête de la grille, un filet les sépare des autres.',
    siAbsente:
      'Les étoiles s’affichent creuses, un tap répond « Priorités non enregistrées — réessaie. » et la grille garde son ordre. Rien ne casse.',
    sonde: { type: 'colonne', table: 'profiles', colonne: 'matieres_prioritaires' },
  },
  {
    id: '360',
    fichier: '360_exercice_chapitre.sql',
    feature:
      'L’EXERCICE DE CHAPITRE (tuile « Se tester » de l’écran de chapitre) : un faux contrôle rédigé par l’IA depuis le cours et corrigé par elle, noté sur 20. Table `chapter_exercices` (l’épreuve, partagée), `chapter_exercice_reponses` (la copie et sa note, par élève), et le quota IA apprend le type `exercice` (12 par jour).',
    siAbsente:
      'La tuile « Exercice » s’affiche « --/20 » pour tout le monde et la page répond « Le professeur n’a pas réussi à écrire ce sujet » : l’insertion échoue sur une table absente. Rien d’autre ne casse.',
    sonde: { type: 'table', table: 'chapter_exercices' },
  },
  {
    id: '361',
    fichier: '361_avatar_portrait_inscription.sql',
    feature:
      'LE BLASON DE JOUEUR choisi à l’onboarding (écran « Ton avatar », lib/portraits) : le trigger handle_new_user recopie la clé `avatar` du metadata d’inscription dans `profiles.avatar`, même sans session (confirmation d’e-mail).',
    siAbsente:
      'Un élève inscrit par e-mail avec confirmation perd son blason : il retrouve l’avatar composé par défaut et doit rechoisir au vestiaire. Les inscriptions OAuth et les sessions immédiates ne sont pas touchées (applyOnboarding écrit la colonne). Rien ne casse.',
    // Une fonction trigger ne se sonde pas depuis la clé anon (pas de RPC).
    sonde: null,
  },
  {
    id: '362',
    fichier: '362_clan_mates_trophees.sql',
    feature:
      'LE CLASSEMENT DE L’ÉCOLE AUX TROPHÉES (onglet Amis) : `clan_mates` renvoie `trophies` et garde les 50 élèves les mieux classés.',
    siAbsente:
      'Le classement de l’école montre tout le monde à 0 trophée (la RPC renvoie encore le temps de travail). Rien ne casse.',
    // La RPC existe depuis 160 : sa présence ne dit rien de cette version.
    sonde: null,
  },
  {
    id: '363',
    fichier: '363_portraits_amis.sql',
    feature:
      'LES BLASONS DANS L’ONGLET AMIS : `clan_mates` renvoie le `portrait` de chaque camarade, et la nouvelle RPC `friends_portraits` celui des amis et des demandes reçues.',
    siAbsente:
      'Chaque élève garde un blason fixe déduit de son identifiant au lieu de celui qu’il a choisi. Rien ne casse.',
    sonde: { type: 'rpc', fn: 'friends_portraits', args: {} },
  },
  {
    id: '364',
    fichier: '364_exercices_difficulte.sql',
    feature:
      'LES EXERCICES DE CHAPITRE PAR NIVEAU : `chapter_exercices` gagne `difficulte` (1 facile · 2 moyen · 3 difficile) et `origine` (catalogue ou ia) ; l’écran Exercice propose les trois niveaux.',
    siAbsente:
      'Le choix du niveau ne change rien : l’écran ressert le dernier sujet du chapitre, et les sujets rédigés par l’IA sont rangés sans niveau. Rien ne casse.',
    sonde: { type: 'colonne', table: 'chapter_exercices', colonne: 'difficulte' },
  },
  {
    id: '365',
    fichier: '365_exercices_6e.sql',
    feature:
      'LE CATALOGUE D’EXERCICES DE 6e : trois sujets écrits d’avance (facile, moyen, difficile) pour chaque fiche de 6e, toutes matières, avec barème et corrigé type.',
    siAbsente:
      'Chaque premier sujet d’une fiche de 6e est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. Rien ne casse.',
    // Des lignes de contenu : la clé anon ne lit pas chapter_exercices.
    sonde: null,
  },
  {
    id: '366',
    fichier: '366_capsules.sql',
    feature:
      'LES CAPSULES DE LA BOUTIQUE : trois tables (catalogue, contenu, achats), l’achat en gemmes, la demande de paiement par carte (accordée par l’admin avec accorder_capsule), l’ouverture qui éteint la pastille du carnet, et le quiz réussi qui accorde un badge par capsule.',
    siAbsente:
      'La Boutique annonce « Les premières capsules arrivent très bientôt », le carnet n’a pas d’étagère « Mes capsules » et le bouton « Mon carnet » n’a jamais de pastille. Rien ne casse.',
    // Le catalogue est une vitrine : la clé anon le lit.
    sonde: { type: 'table', table: 'capsules' },
  },
  {
    id: '367',
    fichier: '367_capsules_contenu.sql',
    feature:
      'LES SIX CAPSULES DE LANCEMENT : sommeil, nutrition, stress, méthode, argent de poche, orientation — chacune avec son cours, sa fiche récap, son quiz de huit questions et son outil (calculateur, liste à cocher ou planning). Prix provisoires, réglables dans la table capsules.',
    siAbsente: 'Le rayon des capsules reste vide dans la Boutique. À exécuter APRÈS la 366.',
    sonde: { type: 'ligne', table: 'capsules', colonne: 'id', valeur: 'sommeil' },
  },
  {
    id: '368',
    fichier: '368_boutique_gemmes.sql',
    feature:
      'LA BOUTIQUE EN GEMMES : les « Offres du moment » (double XP, gel de série, gemmes ×2 le week-end) ont un EFFET réel. État des boosts dans `user_wallet`, catalogue `boutique_offres`, journal `boutique_achats`, RPC `acheter_offre` et `acheter_objet_profil`, six objets de profil à `avatar_items.prix_gemmes`. Le double XP, les gemmes ×2 et le gel passent par `wallet_touch`, `wallet_award_xp`, `wallet_grant_xp` et `wallet_award_gems` ; `current_streak` compte les jours gelés. Ferme aussi `wallet_grant_xp` aux rôles de l’API.',
    siAbsente:
      'La vitrine s’affiche sans boost actif et chaque achat répond « La boutique en gemmes ouvre très bientôt. » ; la flamme compte comme avant. Et `wallet_grant_xp` reste appelable par n’importe quel élève connecté (XP et gemmes de passage de niveau à volonté).',
    sonde: { type: 'ligne', table: 'boutique_offres', colonne: 'id', valeur: 'gel-serie' },
  },
  {
    id: '369',
    fichier: '369_packs_gemmes.sql',
    feature:
      'LES PACKS DE GEMMES : la section « Gemmes » de la Boutique (trois packs : quelques gemmes, un sac, un baril), la demande d’achat avec le contact d’un parent, et `accorder_pack_gemmes` pour créditer les gemmes une fois le paiement confirmé. Prix provisoires.',
    siAbsente:
      'La section Gemmes s’affiche, mais chaque demande répond « La boutique des gemmes ouvre très bientôt. » Rien ne casse.',
    sonde: { type: 'ligne', table: 'packs_gemmes', colonne: 'id', valeur: 'sac' },
  },
  {
    id: '370',
    fichier: '370_boutique_marche.sql',
    feature:
      'LE MARCHÉ DE LA BOUTIQUE : deux boosts courts et pas chers, toujours en vente — Boost XP · 2 h (20 gemmes) et Trophées ×2 · 2 h (25 gemmes). Le boost trophées est appliqué par `apply_game_trophies`, côté serveur : une victoire rapporte le double de trophées, une défaite coûte le barème normal. Colonne `user_wallet.trophees_x2_jusqua`, `acheter_offre` complétée. Prix provisoires.',
    siAbsente:
      'Le Marché s’affiche, mais acheter un boost répond « Cette offre n’existe pas. » ; les trophées se comptent comme avant. À exécuter APRÈS la 368.',
    sonde: { type: 'ligne', table: 'boutique_offres', colonne: 'id', valeur: 'trophees-x2-2h' },
  },
  {
    id: '371',
    fichier: '371_bouclier_trophees.sql',
    feature:
      'LE BOUCLIER DE TROPHÉES remplace le boost « Trophées ×2 » au Marché (25 gemmes, prix provisoire) : un bouclier en réserve (un seul à la fois, `user_wallet.boucliers_trophees`) annule la perte de trophées de la PROCHAINE défaite, en duel classé comme au salon. Consommé par `apply_game_trophies` côté serveur, jamais gaspillé sur une défaite qui ne coûtait rien.',
    siAbsente:
      'Le Marché affiche le bouclier, mais l’acheter répond « Cette offre n’existe pas. » ; les défaites coûtent leurs trophées comme avant. À exécuter APRÈS la 370 (et ne pas rejouer la 370 ensuite).',
    sonde: { type: 'ligne', table: 'boutique_offres', colonne: 'id', valeur: 'bouclier-trophees' },
  },
  {
    id: '372',
    fichier: '372_cahier_exercices.sql',
    feature:
      'LE CAHIER D’EXERCICES (tuile « Exercice » de l’écran de chapitre) : trois exercices par chapitre faits comme une page de manuel (documents, questions dessous), notés ★ à ★★★, débloqués l’un après l’autre. Tables `exercices` (contenu public), `exercices_cles` (réponses, AUCUNE policy), `exercice_passages`, `exercice_resultats` ; RPC `exercice_commencer`, `exercice_verifier` (deux essais par question, correction une fois la question finie), `exercice_terminer` (réussi à la moitié des points : gemmes 5/10/15 et XP, une seule fois). Ajoute la source `exercice` à gem_events et xp_events.',
    siAbsente:
      'La tuile « Exercice » reste sur le contrôle blanc de la 360 (une copie notée sur 20 par l’IA) pour tous les chapitres. Rien ne casse. À exécuter AVANT les migrations de contenu du cahier (374 et suivantes).',
    // La table existe : la clé anon la voit vide (la policy ne sert que les
    // élèves connectés), ou reçoit 42501 — les deux disent « déployée ».
    sonde: { type: 'table', table: 'exercices' },
  },
  {
    id: '373',
    fichier: '373_boost_jour_gemmes_paliers.sql',
    feature:
      'UN BOOST XP PAR JOUR et LES GEMMES DES PALIERS. `acheter_offre` refuse un second Boost XP le même jour UTC (`deja_aujourdhui`). Chaque étoile décrochée sur un palier d’un jeu de salon rapporte des gemmes UNE fois (palier N → N gemmes par étoile, 45 par jeu) : table `palier_gemmes`, RPC `palier_gemmes_reclamer`, source `palier` dans gem_events.',
    siAbsente:
      'Le Boost XP se rachète dès qu’il finit, sans limite par jour. Les paliers affichent leurs gemmes, mais aucune n’est versée (la réclamation répond « pas encore ouvert »). Rien ne casse. À exécuter APRÈS la 371.',
    sonde: { type: 'table', table: 'palier_gemmes' },
  },
  {
    id: '374',
    fichier: '374_charge_et_course.sql',
    feature:
      'TENIR LA CHARGE. (A) Badges et objets de profil lisibles en anon : le serveur les sert depuis son cache (lib/vitrines-server) au lieu d’une requête par onglet. (B) La fin d’une course classée en UNE transaction idempotente (`duel_course_enregistrer`, `challenge_sessions.course_id` unique) : huit appels deviennent un, et un renvoi ne repaie jamais. (C) Une trace de rival garde sa version précédente : le serveur rejoue celle que l’élève a vraiment courue. (D) Les canaux Realtime privés vérifiés par clé primaire (`realtime_topic_uuid`), live_duels/coop_sessions hors de la publication. (E) Six index en double retirés, quatre ajoutés.',
    siAbsente:
      'Tout marche, plus lentement et moins sûrement : les vitrines retombent sur une lecture par élève, la fin de course repasse par huit appels séparés et NON rejouables (une relance après une réponse perdue peut payer deux fois), un rival qui rejoue pendant ta course fait juger ta course « non vérifiée », et chaque connexion à un duel en direct parcourt toute la table. À exécuter APRÈS la 373.',
    sonde: {
      type: 'rpc',
      fn: 'realtime_topic_uuid',
      args: { p_topic: 'duel-x', p_prefix: 'duel-' },
    },
  },
  {
    id: '375',
    fichier: '375_menage_schema.sql',
    feature:
      'MÉNAGE DU SCHÉMA (audit des migrations, 22/09/2026 — docs/audit-migrations.md) : six index redondants retirés (chacun préfixe d’une clé primaire ou d’une contrainte UNIQUE), cinq tables mortes supprimées (tableau de révision 005, débrief du soir 027, bibliothèque de fiches 158), une fonction morte (`season_crowns_for_tier`). Aucune feature allumée : de l’hygiène, et des écritures un peu moins chères sur les tables concernées.',
    siAbsente:
      'Rien ne casse et rien ne se voit : les index en double continuent d’être entretenus à chaque écriture, les tables mortes gardent leur place. À exécuter APRÈS la 374.',
    sonde: { type: 'table-absente', table: 'library_items' },
  },
  {
    id: '376',
    fichier: '376_ligue_hebdo.sql',
    feature:
      'LA LIGUE DE LA SEMAINE, dans l’onglet Amis (façon Duolingo) : chaque semaine, un groupe de 30 du même échelon (Bronze 4 → Maître, 21 marches), classé à l’XP de la semaine ; les 7 premiers montent, les 5 derniers descendent. Rivaux IA pour compléter les groupes, gemmes de promotion et de podium (source « ligue »), et le MULTIPLICATEUR D’AMIS : +10 % de l’XP de la semaine par ami, jusqu’à ×2, versé à la clôture dans la barre de niveau (source « bonus_amis »). Clôture paresseuse, joueur par joueur (ligue_toucher, ligue_etat, ligue_bilan_vu).',
    siAbsente:
      'L’onglet Amis affiche « La ligue ouvre bientôt » à la place de la ligue : pas de groupe, pas de montée, pas de bonus d’amis. Le reste de l’onglet (stories, amis, groupe, demandes) marche. À exécuter APRÈS la 375.',
    sonde: { type: 'table', table: 'ligue_bilans' },
  },
  {
    id: '377',
    fichier: '377_tirelire_amis.sql',
    feature:
      'LA TIRELIRE D’AMIS (onglet Amis) : chaque ami fait tomber 10 % de MON XP de la semaine ET 10 % de la SIENNE dans ma tirelire (10 amis au plus) ; des paliers dans la semaine — 100 XP → +5 gemmes, 300 → +10, 600 → +20 — à encaisser depuis l’onglet (tirelire_encaisser, source « tirelire ») ou versés à la clôture ; le lundi, la tirelire se casse dans la barre de niveau. Rien sans avoir joué soi-même. Remplace ligue_cloturer et ligue_etat de la 376.',
    siAbsente:
      'La ligue garde l’ancien bonus d’amis (10 % de mon XP par ami) : la carte « Tirelire » de l’onglet Amis n’a ni part des amis ni paliers, et « Encaisser » ne répond pas. À exécuter APRÈS la 376.',
    sonde: { type: 'rpc', fn: 'tirelire_encaisser', args: {} },
  },
  {
    id: '378',
    fichier: '378_credits_marcel_avatar_ia.sql',
    feature:
      'LES CRÉDITS MENSUELS DE MARCEL ET L’AVATAR DESSINÉ : 200 crédits par mois pour Studuel+ (une question = 1, un avatar = 25), rien pour le gratuit — `coach_ask_allowed` réécrite (rend « credit », « jeton », « abonnement », « plafond », « refuse »). L’avatar dessiné par Nano Banana (onglet Moi) : `avatar_ia_reserver` dépense les crédits AVANT l’appel au modèle, `avatar_ia_terminer` n’accepte qu’une image SIGNÉE (HMAC, secret dans `avatars_ia_cle` = variable AVATAR_IA_SECRET), `avatar_ia_echec` rend les crédits, `avatar_ia_appliquer` fait du dessin le portrait (`ia:<id>`), `avatar_ia_image` le sert à tous.',
    siAbsente:
      'Marcel garde l’ancien quota du jour (3 questions gratuites, 30 abonné) ; le bouton « Nouvel avatar avec Marcel » répond « bientôt ». ⚠️ Après l’avoir exécutée, insérer UNE fois le secret : INSERT INTO public.avatars_ia_cle (cle) VALUES (\'<AVATAR_IA_SECRET>\') — sans lui, les avatars restent indisponibles (aucun crédit dépensé). À exécuter APRÈS la 377, et APRÈS le déploiement du code qui comprend « credit ».',
    sonde: { type: 'rpc', fn: 'credits_etat', args: {} },
  },
  {
    id: '379',
    fichier: '379_coffre_equipe.sql',
    feature:
      'LE COFFRE D’ÉQUIPE (onglet Amis), à la place de la tirelire : toute l’XP de la semaine compte deux fois — dans la barre de niveau et dans le coffre —, et celle des 10 amis qui ont le plus joué aussi, à 100 %. Cinq niveaux (100 → +100 XP +5 gemmes, 250 → +250 +10, 450 → +450 +15, 700 → +700 +25, 1 000 → +1 000 +40), le contenu du niveau ATTEINT. La clôture du lundi ENREGISTRE le coffre (`coffres_equipe`), rien n’est versé ; l’élève l’ouvre quand il veut (`coffre_equipe_ouvrir`, sources « coffre_equipe »). Rien sans XP à soi. `ligue_etat` rend `coffre` et `coffres_prets`, `ligue_toucher` rend `coffre`, `coffre_equipe_etat` nourrit le bandeau, `push_coffre_targets` le push du lundi 8 h (type « coffre »). `tirelire_encaisser` ne paie plus rien.',
    siAbsente:
      'La carte du coffre montre sa jauge calculée par l’app, mais on ne peut pas l’ouvrir ; la tirelire de la 377 continue de verser à la clôture (paliers et XP « bonus_amis »). À exécuter APRÈS la 378.',
    sonde: { type: 'rpc', fn: 'coffre_equipe_etat', args: {} },
  },
  {
    id: '380',
    fichier: '380_multiplicateur_xp.sql',
    feature:
      'LE MULTIPLICATEUR DE GAINS D’XP, bien réel : chaque gain d’XP est multiplié au moment où il tombe — ×1,0 sans ami, +0,1 par ami accepté (10 au plus → ×2,0), et la potion d’XP (Boost XP du Marché) double le tout (×4,0 au plus). `xp_avec_bonus` réécrite (arrondi, puis ×2 sous potion), `xp_amis_comptes` (amis distincts, 10 au plus), et `multiplicateur_xp()` pour le bandeau ({ amis, potion, potion_jusqua, multiplicateur }). L’XP de ligue, les points du coffre d’équipe et l’XP rendue par un coffre en profitent aussi.',
    siAbsente:
      'Les amis ne multiplient rien : seule la potion double l’XP (368). Le « ×1,3 » du bandeau est calculé par l’app et ne correspond pas à ce qui est versé. À exécuter APRÈS la 379.',
    sonde: { type: 'rpc', fn: 'multiplicateur_xp', args: {} },
  },
  {
    id: '381',
    fichier: '381_revision_par_quiz.sql',
    feature:
      'LA RÉVISION PAR QUIZ, agrégée en base (onglet Moi, récap « les matières que je révise le plus ») : `revision_par_quiz()` rend, pour chaque quiz joué par l’élève connecté, le nombre de séances et la somme des questions — une ligne par quiz au lieu d’une par séance. SECURITY INVOKER comme `mastery_inputs` (la RLS de test_sessions reste seule maîtresse), sur l’index `test_sessions_user_quiz_idx` (223). La matière se retrouve côté app par la charpente en cache.',
    siAbsente:
      'Le récap des matières révisées de l’onglet Moi se replie sur les 1 000 dernières sessions. À exécuter APRÈS la 380.',
    sonde: { type: 'rpc', fn: 'revision_par_quiz', args: {} },
  },
  {
    id: '382',
    fichier: '382_rangement_programmes.sql',
    feature:
      'RANGER CE QUI N’EST PAS (OU PLUS) AU PROGRAMME, sans rien supprimer : en français de 1re, les œuvres des anciens programmes — dont Manon Lescaut, La Peau de chagrin et Sido, sorties du programme limitatif du bac 2027 — quittent le rayon Programme pour leur propre rayon « Anciens programmes » ; les fiches de langue d’anglais, d’espagnol et d’allemand forment le rayon « Langue » à côté des axes culturels (rayon « Culture ») ; 24 chapitres de lycée sans chapitre de programme (SNT, espagnol, HLP, SI, maths complémentaires) reçoivent le leur.',
    siAbsente:
      'Le rayon Programme du français de 1re mêle les anciennes œuvres aux objets d’étude du bac 2027, et quelques chapitres de lycée restent dans une liste à plat sous les chapitres rangés. Rien ne casse.',
    // Des UPDATE sur des colonnes existantes : rien que la clé anon distingue.
    sonde: null,
  },
  {
    id: '383',
    fichier: '383_matieres_voie_techno.sql',
    feature:
      'LES ENSEIGNEMENTS PROPRES À LA VOIE TECHNOLOGIQUE : philosophie, mathématiques et histoire-géographie de tronc commun techno, et les spécialités des séries STMG, STI2D, ST2S et STL — 19 matières déclarées pour les seules classes « 1re techno » et « Tle techno », dont le contenu vit au niveau général correspondant (contentLevelFor).',
    siAbsente:
      'La voie technologique continue de lire la philosophie, les maths et l’histoire-géographie de la voie générale, et n’a aucune spécialité. Les migrations de contenu techno qui suivent n’écrivent rien (leurs chapitres se joignent sur des matières absentes). À exécuter AVANT elles.',
    sonde: { type: 'ligne', table: 'subjects', colonne: 'slug', valeur: 'philosophie-techno' },
  },
  {
    id: '384',
    fichier: '384_rangement_options_tle.sql',
    feature:
      'LES ANCIENNES FICHES DES OPTIONS DE TERMINALE (SI, EPS, latin, grec, LLCER anglais, musique) rejoignent le chapitre du programme qui les couvre, à côté du programme officiel apporté par les migrations de contenu. Rien n’est supprimé.',
    siAbsente:
      'Les trois fiches d’origine de chaque option de Tle restent dans une liste à plat sous les chapitres du programme. Rien ne casse.',
    sonde: null,
  },
  {
    id: '385',
    fichier: '385_programmes_maths_francais_anglais.sql',
    feature:
      'PROGRAMMES EN VIGUEUR — 82 fiches : 14 de maths de 3e (Pythagore, transformations, Scratch, pourcentages, grandeurs composées…), 14 de maths de 1re (automatismes de l’épreuve anticipée, statistiques, Python), 9 d’allemand de 3e, 6 sur les œuvres du bac de français 2027 (Le Chevalier de la charrette, Pot-Bouille, Pluie et vent sur Télumée Miracle) et les axes culturels 2025 d’anglais en 2de, 1re et Tle.',
    siAbsente:
      'Ces fiches manquent : la 3e reste à 14 fiches de maths, le français de 1re sans ses œuvres 2027, l’anglais du lycée sans axes culturels. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'b531b475-2e30-50e9-8969-740d7561a192' },
  },
  {
    id: '386',
    fichier: '386_programmes_espagnol_allemand_lycee.sql',
    feature:
      'LANGUES DU LYCÉE, PROGRAMME 2025 — 72 fiches : les axes culturels et une grammaire propre à chaque classe, en espagnol et en allemand de 2de, 1re et Tle.',
    siAbsente:
      'L’espagnol et l’allemand du lycée gardent les mêmes fiches d’une classe à l’autre. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '4113f286-ddf7-57a8-9154-2816837bdad1' },
  },
  {
    id: '387',
    fichier: '387_programmes_options_tle.sql',
    feature:
      'OPTIONS DE TERMINALE — 89 fiches alignées sur les programmes officiels : LLCER anglais, grec, latin, musique, EPS et SI.',
    siAbsente:
      'Chaque option de Tle garde ses trois fiches d’origine. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'dc84aa09-719f-56b9-9821-8231fce0c9d7' },
  },
  {
    id: '388',
    fichier: '388_techno_tronc_commun.sql',
    feature:
      'VOIE TECHNOLOGIQUE, TRONC COMMUN — 81 fiches : philosophie de Tle techno, mathématiques de 1re et Tle techno, histoire-géographie de 1re et Tle techno. À exécuter APRÈS la 383 (matières de la voie technologique) : sans elle, rien ne s’écrit.',
    siAbsente:
      'La voie techno n’a aucune fiche dans ces matières. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '0fa8840b-ea9b-536d-8ea9-d80ae5a10f47' },
  },
  {
    id: '389',
    fichier: '389_techno_stmg.sql',
    feature:
      'VOIE TECHNOLOGIQUE, STMG — 73 fiches : management, sciences de gestion et numérique, droit et économie, management-SGN. À exécuter APRÈS la 383 (matières de la voie technologique) : sans elle, rien ne s’écrit.',
    siAbsente:
      'Les spécialités de STMG restent vides. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '32c42eb9-92a3-5667-b808-7103fc2e356d' },
  },
  {
    id: '390',
    fichier: '390_techno_sti2d.sql',
    feature:
      'VOIE TECHNOLOGIQUE, STI2D — 72 fiches : ingénierie et développement durable, innovation technologique, 2I2D, physique-chimie et mathématiques. À exécuter APRÈS la 383 (matières de la voie technologique) : sans elle, rien ne s’écrit.',
    siAbsente:
      'Les spécialités de STI2D restent vides. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '6cb7aadf-41e1-552f-82c2-e653fd402ea7' },
  },
  {
    id: '391',
    fichier: '391_techno_stl.sql',
    feature:
      'VOIE TECHNOLOGIQUE, STL — 80 fiches : SPCL, biotechnologies, biochimie-biologie, biochimie-biologie-biotechnologie. À exécuter APRÈS la 383 (matières de la voie technologique) : sans elle, rien ne s’écrit.',
    siAbsente:
      'Les spécialités de STL restent vides. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'a59eada7-900e-5ce1-9e48-610535959f4e' },
  },
  {
    id: '392',
    fichier: '392_techno_st2s.sql',
    feature:
      'VOIE TECHNOLOGIQUE, ST2S — 80 fiches : biologie et physiopathologie humaines, physique-chimie pour la santé, sciences et techniques sanitaires et sociales, chimie-biologie-physiopathologie. À exécuter APRÈS la 383 (matières de la voie technologique) : sans elle, rien ne s’écrit.',
    siAbsente:
      'Les spécialités de ST2S restent vides. Rien ne casse.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'cb8a3e6e-8e94-5b73-9ccb-751dfa851a76' },
  },
  {
    id: '393',
    fichier: '393_questions_college.sql',
    feature:
      'QUIZ À 12 QUESTIONS, COLLÈGE ET OPTIONS — 1 164 questions ajoutées aux quiz de 3e (et aux options de latin, grec, musique, arts plastiques de la 3e à la Tle), sans toucher aux questions existantes.',
    siAbsente:
      'Les quiz visés restent à 8 questions. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '394',
    fichier: '394_questions_langues_lycee.sql',
    feature:
      'QUIZ À 12 QUESTIONS, LANGUES — 1 332 questions ajoutées aux fiches d’allemand (3e → Tle), d’anglais et d’espagnol du lycée et de LLCER anglais.',
    siAbsente:
      'Les quiz visés restent à 8 questions. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '395',
    fichier: '395_questions_2de_1re_sciences.sql',
    feature:
      'QUIZ À 12 QUESTIONS, 2de ET SCIENCES DE 1re — 1 228 questions ajoutées.',
    siAbsente:
      'Les quiz visés restent à 8 questions. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '396',
    fichier: '396_questions_1re_humanites.sql',
    feature:
      'QUIZ À 12 QUESTIONS, HUMANITÉS DE 1re — 1 252 questions ajoutées (français, histoire-géo, HGGSP, HLP, SES, EMC), deux par fiche de lecture, et 16 questions fausses corrigées dans les fiches de lecture.',
    siAbsente:
      'Les quiz visés restent à 8 questions et les questions fausses signalées restent en place. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '397',
    fichier: '397_questions_terminale.sql',
    feature:
      'QUIZ À 12 QUESTIONS, TERMINALE — 1 192 questions ajoutées.',
    siAbsente:
      'Les quiz visés restent à 8 questions. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '398',
    fichier: '398_cours_reecrits_1.sql',
    feature:
      'COURS RÉÉCRITS (1/2) — 224 cours allongés ou corrigés : anglais, maths et physique-chimie de 3e, maths de 2de, français de 3e et de 1re, histoire de Tle, fiches de lecture (lot e).',
    siAbsente:
      'Les cours visés restent dans leur version courte ou fautive. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '399',
    fichier: '399_cours_reecrits_2.sql',
    feature:
      'COURS RÉÉCRITS (2/2) — 208 fiches de lecture de 1re allongées et corrigées (lots a à d).',
    siAbsente:
      'Les fiches de lecture gardent leur cours court. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '400',
    fichier: '400_controles_3e_1.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 3e — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : allemand, anglais, arts-plastiques, emc, espagnol.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '401',
    fichier: '401_controles_3e_2.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 3e — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : francais, grec, histoire-geo, latin, maths, musique, physique-chimie, sport.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '402',
    fichier: '402_controles_3e_3.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 3e — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : svt, technologie.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '403',
    fichier: '403_controles_2de_1.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 2de — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : allemand, anglais, arts-plastiques, emc.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '404',
    fichier: '404_controles_2de_2.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 2de — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : espagnol, francais, grec, histoire-geo, latin.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '405',
    fichier: '405_controles_2de_3.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 2de — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : maths, musique, physique-chimie, ses, snt, sport, svt.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '406',
    fichier: '406_controles_1re_1.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : allemand, anglais, arts-plastiques, biochimie-biologie, biologie-physiopathologie.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '407',
    fichier: '407_controles_1re_2.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : biotechnologies, droit-economie, emc, enseignement-scientifique, espagnol.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '408',
    fichier: '408_controles_1re_3.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : francais, hggsp.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '409',
    fichier: '409_controles_1re_4.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : histoire-geo, histoire-geo-techno, hlp, ingenierie-dd.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '410',
    fichier: '410_controles_1re_5.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : innovation-technologique, latin, llcer-anglais, management, maths, maths-techno, musique, nsi, physique-chimie.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '411',
    fichier: '411_controles_1re_6.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : physique-chimie-maths, physique-chimie-sante, sciences-gestion-numerique, sciences-sanitaires-sociales, ses, si.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '412',
    fichier: '412_controles_1re_7.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 1re — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : spcl, sport, svt.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '413',
    fichier: '413_controles_tle_1.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : allemand, anglais, arts-plastiques, biochimie-biologie-biotechnologie, chimie-biologie-physiopathologie.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '414',
    fichier: '414_controles_tle_2.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : droit-economie, emc, enseignement-scientifique, espagnol, grec.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '415',
    fichier: '415_controles_tle_3.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : hggsp, histoire-geo, histoire-geo-techno.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '416',
    fichier: '416_controles_tle_4.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : hlp, i2d, latin, llcer-anglais, management-sgn.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '417',
    fichier: '417_controles_tle_5.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : maths, maths-complementaires, maths-expertes, maths-techno, musique, nsi, philosophie.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '418',
    fichier: '418_controles_tle_6.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : philosophie-techno, physique-chimie, physique-chimie-maths, sciences-sanitaires-sociales, ses.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '419',
    fichier: '419_controles_tle_7.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, Tle — trois sujets par fiche (facile, moyen, difficile), barème sur 20 et corrigé type : si, spcl, sport, svt.',
    siAbsente:
      'Le premier sujet de chaque fiche visée est rédigé par l’IA à la demande (un appel du quota), sans corrigé de référence. À exécuter APRÈS les migrations de contenu 385 → 392 : un sujet dont la fiche manque est sauté. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas (quiz_questions, lessons, chapter_exercices).
    sonde: null,
  },
  {
    id: '420',
    fichier: '420_corrections_cours_et_quiz.sql',
    feature:
      'ERREURS DE COURS ET DE QUIZ CORRIGÉES — 127 fragments faux ou approximatifs relevés par les relecteurs des contrôles blancs (Arctique, traité de Paris de 1783, Schengen à 29, métropoles, élection des maires en 1882, hélicase, Univers observable, tension du secteur, estar, « Mignonne » qui est une ode…), remplacés à l’endroit exact où ils sont. À exécuter APRÈS 385 → 399.',
    siAbsente:
      'Les cours et les quiz visés gardent leurs erreurs. Rien ne casse.',
    // Des remplacements dans lessons et quiz_questions : rien que la clé anon distingue.
    sonde: null,
  },
  {
    id: '421',
    fichier: '421_exercices_6e.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 6e, PREMIÈRE VAGUE — 51 exercices faits comme une page de manuel (★, ★★, ★★★) pour 17 chapitres (maths, histoire-géo, français, anglais, EMC, EPS), écrits le 18/09/2026 et jamais versés en base jusque-là.',
    siAbsente:
      'La tuile « Exercice » de ces 17 chapitres reste sur le contrôle blanc (copie notée sur 20). Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '422',
    fichier: '422_cours_mal_affiches.sql',
    feature:
      'COURS MAL AFFICHÉS CORRIGÉS — relevé du 29/09/2026 sur les 2 969 cours : deux tableaux collés qui fusionnaient à l’écran (1re et Tle physique-chimie-maths), une ligne et deux cellules vides (4e français, roman policier), un tableau de 16 colonnes coupé en deux (3e maths, racine carrée), une balise <sup> affichée telle quelle (3e latin), et 12 programmes (Python, pseudo-code, SQL) présentés en tableau avec une indentation simulée par des points, devenus de vrais blocs de code (maths 1re et techno, SPCL, I2D, management).',
    siAbsente: 'Ces quinze cours gardent leur défaut d’affichage. Rien ne casse.',
    // Des remplacements dans lessons : rien que la clé anon distingue.
    sonde: null,
  },
  {
    id: '423',
    fichier: '423_questions_fiches_de_lecture.sql',
    feature:
      'QUESTIONS EN PLUS — LES 260 FICHES DE LECTURE DE 1re : quatre questions de plus par œuvre (8 → 12), 1 040 questions.',
    siAbsente: 'Les quiz des fiches de lecture restent à 8 questions. Rien ne casse.',
    sonde: null,
  },
  {
    id: '424',
    fichier: '424_questions_college_jumelles.sql',
    feature:
      'QUESTIONS EN PLUS — FICHES JUMELLES DU COLLÈGE : les fiches de 6e, 5e et 4e qui ont le même titre et le même cours qu’une fiche de 3e reçoivent ses 4 questions ajoutées (944 questions, 236 fiches : anglais, espagnol, SVT, technologie, EMC, EPS, arts, musique).',
    siAbsente: 'Ces fiches de collège restent à 8 questions quand leur jumelle de 3e en a 12. Rien ne casse.',
    sonde: null,
  },
  {
    id: '425',
    fichier: '425_corrections_erreurs_de_cours.sql',
    feature:
      'ERREURS DE COURS CORRIGÉES, DEUXIÈME VAGUE — 17 fragments relevés par les relecteurs des contrôles du 29-30/09/2026 : la fin d’Œdipe roi (cours et quiz), Micromégas, la mort de Nana, Rimbaud (5e), les gants près des machines tournantes (technologie 6e, consigne dangereuse), le mouvement rectiligne uniforme (5e), et trois approximations d’anglais de collège (but négatif, a few / a little, pluriel en -o).',
    siAbsente: 'Ces cours et cette question gardent leur erreur. Rien ne casse.',
    sonde: null,
  },
  {
    id: '426',
    fichier: '426_questions_college_5e_4e.sql',
    feature:
      'QUESTIONS EN PLUS — COLLÈGE 5e ET 4e : quatre questions de plus par fiche (8 → 12) en français, maths, histoire-géo, anglais, physique-chimie, allemand et latin (1 124 questions, les fiches communes à 5e et 4e comptées une fois par niveau).',
    siAbsente: 'Ces quiz de 5e et de 4e restent à 8 questions. Rien ne casse.',
    sonde: null,
  },
  {
    id: '427',
    fichier: '427_questions_6e.sql',
    feature:
      'QUESTIONS EN PLUS — 6e : quatre questions de plus par fiche (8 → 12) dans les dix matières de 6e qui n’en avaient que huit (504 questions).',
    siAbsente: 'Ces quiz de 6e restent à 8 questions. Rien ne casse.',
    sonde: null,
  },
  {
    id: '428',
    fichier: '428_controles_5e.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 5e — trois sujets par fiche (Facile · Moyen · Difficile) avec leur corrigé type : 408 sujets, 136 fiches (anglais, français, histoire-géo, maths, physique-chimie, allemand, latin).',
    siAbsente:
      'Le contrôle blanc de ces fiches de 5e est rédigé par l’IA à la demande, sans corrigé de référence. Rien ne casse.',
    sonde: null,
  },
  {
    id: '429',
    fichier: '429_controles_4e.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE, 4e — trois sujets par fiche avec leur corrigé type : 225 sujets, 75 fiches (maths, français, histoire-géo, latin).',
    siAbsente:
      'Le contrôle blanc de ces fiches de 4e est rédigé par l’IA à la demande, sans corrigé de référence. Rien ne casse.',
    sonde: null,
  },
  {
    id: '430',
    fichier: '430_controles_fiches_de_lecture.sql',
    feature:
      'CONTRÔLES BLANCS ÉCRITS D’AVANCE — LES 260 FICHES DE LECTURE DE 1re : question d’interprétation, étude d’un procédé, plan de dissertation, avec leur corrigé type (780 sujets).',
    siAbsente:
      'Le contrôle blanc des fiches de lecture est rédigé par l’IA à la demande, sans corrigé de référence. Rien ne casse.',
    sonde: null,
  },
  {
    id: '431',
    fichier: '431_exercices_3e_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (1/4) — 54 exercices faits comme une page de manuel (★, ★★, ★★★) pour 18 chapitres : français.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '432',
    fichier: '432_exercices_3e_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (2/4) — 78 exercices faits comme une page de manuel (★, ★★, ★★★) pour 26 chapitres : histoire-géo.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '433',
    fichier: '433_exercices_3e_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (3/4) — 84 exercices faits comme une page de manuel (★, ★★, ★★★) pour 28 chapitres : maths.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '434',
    fichier: '434_exercices_3e_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (4/4) — 93 exercices faits comme une page de manuel (★, ★★, ★★★) pour 31 chapitres : physique-chimie.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '435',
    fichier: '435_exercices_1re.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re — 93 exercices faits comme une page de manuel (★, ★★, ★★★) pour 31 chapitres : français.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '436',
    fichier: '436_exercices_tle_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (1/20) — 75 exercices faits comme une page de manuel (★, ★★, ★★★) pour 25 chapitres : allemand, anglais.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '437',
    fichier: '437_exercices_tle_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (2/20) — 99 exercices faits comme une page de manuel (★, ★★, ★★★) pour 33 chapitres : espagnol, LLCER anglais.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '438',
    fichier: '438_exercices_tle_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (3/20) — 90 exercices faits comme une page de manuel (★, ★★, ★★★) pour 30 chapitres : grec, latin.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '439',
    fichier: '439_exercices_tle_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (4/20) — 99 exercices faits comme une page de manuel (★, ★★, ★★★) pour 33 chapitres : histoire-géo (lots k154, k155, k156).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '440',
    fichier: '440_exercices_tle_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (5/20) — 60 exercices faits comme une page de manuel (★, ★★, ★★★) pour 20 chapitres : histoire-géo (lots k157, k158).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '441',
    fichier: '441_exercices_tle_6.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (6/20) — 108 exercices faits comme une page de manuel (★, ★★, ★★★) pour 36 chapitres : EMC, HGGSP.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '442',
    fichier: '442_exercices_tle_7.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (7/20) — 87 exercices faits comme une page de manuel (★, ★★, ★★★) pour 29 chapitres : histoire-géo (voie techno), philosophie (voie techno).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '443',
    fichier: '443_exercices_tle_8.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (8/20) — 99 exercices faits comme une page de manuel (★, ★★, ★★★) pour 33 chapitres : HLP, musique.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '444',
    fichier: '444_exercices_tle_9.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (9/20) — 87 exercices faits comme une page de manuel (★, ★★, ★★★) pour 29 chapitres : philosophie, EPS.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '445',
    fichier: '445_exercices_tle_10.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (10/20) — 93 exercices faits comme une page de manuel (★, ★★, ★★★) pour 31 chapitres : maths expertes, maths.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '446',
    fichier: '446_exercices_tle_11.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (11/20) — 90 exercices faits comme une page de manuel (★, ★★, ★★★) pour 30 chapitres : maths complémentaires, maths (voie techno).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '447',
    fichier: '447_exercices_tle_12.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (12/20) — 93 exercices faits comme une page de manuel (★, ★★, ★★★) pour 31 chapitres : physique-chimie.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '448',
    fichier: '448_exercices_tle_13.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (13/20) — 96 exercices faits comme une page de manuel (★, ★★, ★★★) pour 32 chapitres : I2D, physique-chimie et maths (STI2D, STL).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '449',
    fichier: '449_exercices_tle_14.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (14/20) — 66 exercices faits comme une page de manuel (★, ★★, ★★★) pour 22 chapitres : SVT.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '450',
    fichier: '450_exercices_tle_15.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (15/20) — 108 exercices faits comme une page de manuel (★, ★★, ★★★) pour 36 chapitres : enseignement scientifique, NSI.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '451',
    fichier: '451_exercices_tle_16.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (16/20) — 93 exercices faits comme une page de manuel (★, ★★, ★★★) pour 31 chapitres : SES.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '452',
    fichier: '452_exercices_tle_17.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (17/20) — 96 exercices faits comme une page de manuel (★, ★★, ★★★) pour 32 chapitres : droit et économie, management, sciences de gestion et numérique.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '453',
    fichier: '453_exercices_tle_18.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (18/20) — 66 exercices faits comme une page de manuel (★, ★★, ★★★) pour 22 chapitres : sciences de l’ingénieur.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '454',
    fichier: '454_exercices_tle_19.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (19/20) — 96 exercices faits comme une page de manuel (★, ★★, ★★★) pour 32 chapitres : biochimie-biologie-biotechnologie, SPCL.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '455',
    fichier: '455_exercices_tle_20.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (20/20) — 96 exercices faits comme une page de manuel (★, ★★, ★★★) pour 32 chapitres : chimie, biologie et physiopathologie, sciences et techniques sanitaires et sociales.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes d’`exercices` : la policy ne les sert qu’aux élèves connectés.
    sonde: null,
  },
  {
    id: '456',
    fichier: '456_actualite_cours_quiz_controles.sql',
    feature:
      'COURS, QUIZ ET CONTRÔLES REMIS À JOUR (3e → Tle) — 48 passages périmés ou inexacts : ASEAN à onze États (Timor oriental, 2025), zone euro à 21 (Bulgarie, 2026), 44 pays les moins avancés, Grand oral de la session 2027 (deux temps de dix minutes, coefficient 8), ordonnance du 21 avril 1944 rendue au CFLN, Objectifs de développement durable (17 objectifs, pas 17 cibles), web versé au domaine public en 1993, majorité à 18 ans (2,4 millions d’électeurs), réchauffement de l’Arctique, 8 milliards d’habitants dépassés.',
    siAbsente:
      'Ces cours, ces questions et ces corrigés de contrôle gardent leurs chiffres périmés. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '457',
    fichier: '457_exercices_3e_retouche.sql',
    feature:
      'CAHIER DE 3e, RETOUCHE — l’exercice « Les Françaises deviennent électrices » (histoire) attribue l’ordonnance du 21 avril 1944 au Comité français de libération nationale. Le lot histoire-geo.k012 est reversé en entier (27 exercices, identifiants inchangés).',
    siAbsente:
      'Le document de cet exercice attribue encore l’ordonnance au gouvernement provisoire. Rien ne casse. À exécuter APRÈS la 432.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '458',
    fichier: '458_exercices_tle_retouche.sql',
    feature:
      'CAHIER DE Tle, RETOUCHE — les exercices de SI sur le Grand oral suivent le format de la session 2027 (deux temps de dix minutes, plus de partie sur l’orientation). Le lot si.k195 est reversé en entier (33 exercices, identifiants inchangés).',
    siAbsente:
      'La frise de l’exercice montre encore trois temps de cinq, dix et cinq minutes. Rien ne casse. À exécuter APRÈS la 453.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '459',
    fichier: '459_explications_de_quiz.sql',
    feature:
      'EXPLICATIONS DE QUIZ RÉÉCRITES (3e → Tle) — les 71 explications de moins de 15 caractères (« Symbole N. », « Créé en 1894. », un calcul nu) redisent la méthode en une ou deux phrases ; deux fiches jumelles de 5e et de 4e suivent.',
    siAbsente:
      'Ces questions gardent une explication d’un mot. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '460',
    fichier: '460_questions_autonomes.sql',
    feature:
      'QUESTIONS DE QUIZ RENDUES AUTONOMES (1re, Tle) — 23 questions renvoyaient à « cette fonction » ou à « l’exemple de la fiche » : posées seules (flashcards, file « À revoir », duel), elles n’avaient pas de réponse possible. Chacune porte maintenant ses données.',
    siAbsente:
      'Ces questions restent sans réponse possible hors de leur quiz. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '461',
    fichier: '461_exercices_3e_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (5/7) — SVT, première partie : 66 exercices faits comme une page de manuel (★, ★★, ★★★) pour 22 chapitres.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '462',
    fichier: '462_exercices_3e_6.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (6/7) — SVT (fin) et EMC : 57 exercices pour 19 chapitres.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '463',
    fichier: '463_exercices_3e_7.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (7/7) — technologie : 69 exercices pour 23 chapitres. Avec les 461 et 462, toutes les matières des épreuves écrites du brevet ont leur cahier.',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '464',
    fichier: '464_phrases_d_un_autre_niveau.sql',
    feature:
      'PHRASES ÉCRITES POUR UN AUTRE NIVEAU — des cours et des sujets de contrôle partagés entre le collège et le lycée (fiches jumelles) parlaient du bac à un élève de 3e ou de 5e, et du brevet à un élève de Terminale : 24 passages (allemand, espagnol, anglais) reçoivent une formulation valable à tous les niveaux.',
    siAbsente:
      'Ces cours gardent « au bac » en 3e et ces sujets « du brevet » au lycée. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '465',
    fichier: '465_classement_amis.sql',
    feature:
      'LE CLASSEMENT ENTRE AMIS (onglet Moi, bloc « Toi et tes amis », qui remplace « Tes matières ») : `classement_amis()` rend, pour l’élève connecté et chacun de ses amis ACCEPTÉS, le prénom, le blason, le total de trophées, les trophées gagnés dans la semaine (somme des `game_matches.delta` depuis le lundi UTC), le temps de travail de la semaine (`work_daily`) et le cumul. SECURITY DEFINER sans paramètre : le périmètre — soi et ses amis — est dans la fonction, rien à falsifier.',
    siAbsente:
      'Le bloc ne montre que la colonne de l’élève (ses propres trophées et son temps de la semaine) et annonce que le classement de ses amis arrive. Rien ne casse. À exécuter APRÈS la 464.',
    sonde: { type: 'rpc', fn: 'classement_amis', args: {} },
  },
  {
    id: '466',
    fichier: '466_corrections_cahier.sql',
    feature:
      'ERREURS DE COURS RELEVÉES PAR LE CAHIER D’EXERCICES — 22 fragments corrigés dans les cours, les quiz et les contrôles, chacun vérifié à une source : 96 % (et non 99 %) de la masse du corps en O, C, H, N ; acide α-linolénique ; Dias passe le cap en 1488 ; Bagdad fondée en 762 ; citations de Zola, Racine (« sur vos têtes ») et La Fayette rétablies ; Zadig → Candide onze ans ; Vrilles → Sido vingt-deux ans.',
    siAbsente: 'Ces cours, quiz et contrôles gardent l’erreur. Rien ne casse.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '467',
    fichier: '467_exercices_6e_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 6e (1/5) — anglais, arts-plastiques, emc : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '468',
    fichier: '468_exercices_6e_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 6e (2/5) — francais, histoire-geo : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '469',
    fichier: '469_exercices_6e_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 6e (3/5) — histoire-geo, maths, musique : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '470',
    fichier: '470_exercices_6e_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 6e (4/5) — physique-chimie, sport, svt : 78 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '471',
    fichier: '471_exercices_6e_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 6e (5/5) — technologie : 30 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '472',
    fichier: '472_exercices_5e_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (1/10) — allemand, anglais : 75 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '473',
    fichier: '473_exercices_5e_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (2/10) — anglais, arts-plastiques, emc : 96 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '474',
    fichier: '474_exercices_5e_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (3/10) — espagnol : 102 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '475',
    fichier: '475_exercices_5e_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (4/10) — francais, histoire-geo : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '476',
    fichier: '476_exercices_5e_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (5/10) — histoire-geo, latin, maths : 93 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '477',
    fichier: '477_exercices_5e_6.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (6/10) — maths, musique, physique-chimie : 66 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '478',
    fichier: '478_exercices_5e_7.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (7/10) — physique-chimie, sport : 84 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '479',
    fichier: '479_exercices_5e_8.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (8/10) — svt : 66 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '480',
    fichier: '480_exercices_5e_9.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (9/10) — svt, technologie : 63 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '481',
    fichier: '481_exercices_5e_10.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 5e (10/10) — technologie : 33 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '482',
    fichier: '482_exercices_4e_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (1/12) — allemand, anglais : 45 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '483',
    fichier: '483_exercices_4e_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (2/12) — anglais, arts-plastiques : 96 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '484',
    fichier: '484_exercices_4e_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (3/12) — emc, espagnol : 48 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '485',
    fichier: '485_exercices_4e_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (4/12) — espagnol : 84 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '486',
    fichier: '486_exercices_4e_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (5/12) — francais, histoire-geo : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '487',
    fichier: '487_exercices_4e_6.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (6/12) — histoire-geo, latin, maths : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '488',
    fichier: '488_exercices_4e_7.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (7/12) — maths, musique : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '489',
    fichier: '489_exercices_4e_8.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (8/12) — physique-chimie : 24 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '490',
    fichier: '490_exercices_4e_9.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (9/12) — physique-chimie : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '491',
    fichier: '491_exercices_4e_10.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (10/12) — sport, svt : 42 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '492',
    fichier: '492_exercices_4e_11.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (11/12) — svt : 75 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '493',
    fichier: '493_exercices_4e_12.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 4e (12/12) — technologie : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '494',
    fichier: '494_exercices_3e_8.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (1/5) — allemand : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '495',
    fichier: '495_exercices_3e_9.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (2/5) — allemand, anglais : 99 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '496',
    fichier: '496_exercices_3e_10.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (3/5) — anglais, arts-plastiques : 96 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '497',
    fichier: '497_exercices_3e_11.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (4/5) — espagnol : 102 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '498',
    fichier: '498_exercices_3e_12.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 3e (5/5) — grec, latin, musique, sport : 51 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '499',
    fichier: '499_exercices_2de_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (1/14) — allemand : 21 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '500',
    fichier: '500_exercices_2de_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (2/14) — allemand : 87 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '501',
    fichier: '501_exercices_2de_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (3/14) — allemand, anglais : 96 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '502',
    fichier: '502_exercices_2de_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (4/14) — anglais, arts-plastiques, emc : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '503',
    fichier: '503_exercices_2de_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (5/14) — espagnol : 102 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '504',
    fichier: '504_exercices_2de_6.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (6/14) — espagnol, francais : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '505',
    fichier: '505_exercices_2de_7.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (7/14) — francais, grec, histoire-geo : 75 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '506',
    fichier: '506_exercices_2de_8.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (8/14) — histoire-geo : 60 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '507',
    fichier: '507_exercices_2de_9.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (9/14) — histoire-geo, latin, maths : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '508',
    fichier: '508_exercices_2de_10.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (10/14) — maths, musique, physique-chimie : 75 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '509',
    fichier: '509_exercices_2de_11.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (11/14) — physique-chimie, ses : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '510',
    fichier: '510_exercices_2de_12.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (12/14) — ses, snt : 63 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '511',
    fichier: '511_exercices_2de_13.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (13/14) — snt, sport : 63 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '512',
    fichier: '512_exercices_2de_14.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 2de (14/14) — svt : 57 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '513',
    fichier: '513_exercices_1re_1.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (1/36) — allemand : 21 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '514',
    fichier: '514_exercices_1re_2.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (2/36) — allemand : 87 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '515',
    fichier: '515_exercices_1re_3.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (3/36) — allemand : 36 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '516',
    fichier: '516_exercices_1re_4.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (4/36) — anglais : 93 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '517',
    fichier: '517_exercices_1re_5.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (5/36) — anglais, arts-plastiques, biochimie-biologie : 78 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '518',
    fichier: '518_exercices_1re_6.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (6/36) — biologie-physiopathologie, biotechnologies : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '519',
    fichier: '519_exercices_1re_7.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (7/36) — biotechnologies, droit-economie : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '520',
    fichier: '520_exercices_1re_8.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (8/36) — emc, enseignement-scientifique : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '521',
    fichier: '521_exercices_1re_9.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (9/36) — enseignement-scientifique, espagnol : 60 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '522',
    fichier: '522_exercices_1re_10.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (10/36) — espagnol : 84 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '523',
    fichier: '523_exercices_1re_11.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (11/36) — espagnol, francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '524',
    fichier: '524_exercices_1re_12.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (12/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '525',
    fichier: '525_exercices_1re_13.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (13/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '526',
    fichier: '526_exercices_1re_14.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (14/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '527',
    fichier: '527_exercices_1re_15.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (15/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '528',
    fichier: '528_exercices_1re_16.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (16/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '529',
    fichier: '529_exercices_1re_17.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (17/36) — francais : 87 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '530',
    fichier: '530_exercices_1re_18.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (18/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '531',
    fichier: '531_exercices_1re_19.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (19/36) — francais : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '532',
    fichier: '532_exercices_1re_20.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (20/36) — francais : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '533',
    fichier: '533_exercices_1re_21.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (21/36) — francais, hggsp : 90 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '534',
    fichier: '534_exercices_1re_22.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (22/36) — hggsp, histoire-geo-techno : 87 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '535',
    fichier: '535_exercices_1re_23.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (23/36) — histoire-geo : 66 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '536',
    fichier: '536_exercices_1re_24.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (24/36) — histoire-geo : 63 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '537',
    fichier: '537_exercices_1re_25.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (25/36) — hlp, ingenierie-dd : 87 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '538',
    fichier: '538_exercices_1re_26.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (26/36) — ingenierie-dd, innovation-technologique, latin, llcer-anglais : 72 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '539',
    fichier: '539_exercices_1re_27.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (27/36) — management, maths-techno : 84 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '540',
    fichier: '540_exercices_1re_28.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (28/36) — maths, musique : 84 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '541',
    fichier: '541_exercices_1re_29.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (29/36) — nsi, physique-chimie-maths : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '542',
    fichier: '542_exercices_1re_30.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (30/36) — physique-chimie-maths, physique-chimie-sante : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '543',
    fichier: '543_exercices_1re_31.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (31/36) — physique-chimie : 66 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '544',
    fichier: '544_exercices_1re_32.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (32/36) — sciences-gestion-numerique, sciences-sanitaires-sociales : 84 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '545',
    fichier: '545_exercices_1re_33.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (33/36) — ses : 69 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '546',
    fichier: '546_exercices_1re_34.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (34/36) — si : 54 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '547',
    fichier: '547_exercices_1re_35.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (35/36) — si, spcl, sport : 78 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '548',
    fichier: '548_exercices_1re_36.sql',
    feature:
      'LE CAHIER D’EXERCICES DE 1re (36/36) — svt : 63 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '549',
    fichier: '549_exercices_tle_21.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (1/6) — allemand : 21 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '550',
    fichier: '550_exercices_tle_22.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (2/6) — allemand : 87 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '551',
    fichier: '551_exercices_tle_23.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (3/6) — anglais, arts-plastiques : 81 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '552',
    fichier: '552_exercices_tle_24.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (4/6) — espagnol : 27 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '553',
    fichier: '553_exercices_tle_25.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (5/6) — espagnol, grec, latin : 102 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '554',
    fichier: '554_exercices_tle_26.sql',
    feature:
      'LE CAHIER D’EXERCICES DE Tle (6/6) — musique, sport : 18 exercices faits comme une page de manuel (★, ★★, ★★★).',
    siAbsente:
      'La tuile « Exercice » de ces chapitres reste sur le contrôle blanc (copie notée sur 20), et le manuel numérique saute leurs pages. Rien ne casse. À exécuter APRÈS la 372.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '555',
    fichier: '555_quetes_trois_gestes.sql',
    feature:
      'LES QUÊTES DU JOUR AUTOUR DES TROIS GESTES — le catalogue SQL (`quest_catalog`) connaît les nouvelles quêtes : terminer 1 ou 2 cours, terminer un quiz, en réussir un à 80 %, trouver 20 bonnes réponses, réussir un exercice du cahier, jouer ou gagner un duel, jouer 2 parties. Les anciennes restent dedans pour payer une journée commencée avant le déploiement.',
    siAbsente:
      'Les nouvelles quêtes s’affichent mais n’avancent pas (la progression refuse un id inconnu) et ne se paient pas ; seuls « Jouer 1 duel » et « Gagner 1 duel » avancent. Rien ne casse. À exécuter APRÈS la 209.',
    // La fonction existe déjà (205) : la clé anon ne distingue pas sa version.
    sonde: null,
  },
  {
    id: '556',
    fichier: '556_niveau_paliers.sql',
    feature:
      'LES COFFRES DE PALIER DE NIVEAU — tous les 5 niveaux, un coffre que l’élève ouvre lui-même : 10 gemmes par niveau du palier, plafonné à 250 (`niveau_palier_gemmes`, `niveau_palier_reclamer`, source de gemmes `niveau_palier`). Les 15 gemmes de chaque niveau franchi restaient versées d’office (368) ; la 557 les retire et ramène le coffre à 10 gemmes (25 tous les 25 niveaux).',
    siAbsente:
      'La fête de niveau et la bulle du niveau annoncent le coffre, mais « Ouvrir » répond que le coffre arrive bientôt. Rien ne casse. À exécuter APRÈS la 379.',
    sonde: { type: 'rpc', fn: 'niveau_palier_gemmes', args: { p_niveau: 5 } },
  },
  {
    id: '557',
    fichier: '557_economie_xp_partout.sql',
    feature:
      'L’XP PARTOUT, LES GEMMES RARES (lib/economie) — chaque geste de travail verse de l’XP au barème, dans un plafond par jour (`xp_activite` : quiz, révision, capsule, encyclopédie, flashcards, jeux, arène, défi du jour, duel, première partie) ; les ÉPREUVES (`epreuve_recompenser` : dictée, contrôle blanc, examen blanc, annale — `annale_commencer` lance le chrono) versent XP et, au-dessus d’un seuil, des gemmes, 40 par semaine au plus. Plus de gemmes au passage de niveau, à la série, au chapitre à 3 couronnes, aux quêtes, aux étoiles de jeu, au coffre d’équipe, au clan ni à la Traque (ils paient en XP) ; coffre de palier de niveau à 10 gemmes (25 tous les 25 niveaux) ; leçon à 10 XP.',
    siAbsente:
      'Les nouvelles activités ne versent pas d’XP (l’écran de fin n’annonce rien), les annales ne se valident pas, et l’ancienne économie continue de verser ses gemmes. Rien ne casse. À exécuter APRÈS la 556.',
    sonde: { type: 'rpc', fn: 'xp_activite_bareme', args: { p_source: 'quiz', p_points: 1, p_total: 1 } },
  },
  {
    id: '558',
    fichier: '558_amis_competition_defis.sql',
    feature:
      'LES AMIS EN COMPÉTITION — `classement_amis()` rend aussi l’XP et l’XP de la semaine (la course de la semaine du carnet de Moi : XP, trophées et niveaux gagnés) ; un duel entre amis porte un MODE DE JEU (`creer_defi_ami`, un duel par ami et par jour, score jusqu’à 100 000), les défis reçus (`defis_recus`) et la notification push de l’ami défié (`defi_ami_cibles_push`, rôle service seulement) ; `fiche_joueur` : le résumé d’un ami ou d’un membre de la ligue (victoires, défaites, records, badges).',
    siAbsente:
      'La course de la semaine ne montre que les trophées, le bouton Défier répond que le défi arrive bientôt, et toucher un ami n’ouvre pas sa fiche. Rien ne casse. À exécuter APRÈS la 557.',
    sonde: { type: 'rpc', fn: 'defis_recus', args: {} },
  },
  {
    id: '559',
    fichier: '559_erreurs_app.sql',
    feature:
      'LA REMONTÉE DES ERREURS — la table `erreurs_app` (une ligne par plantage, navigateur ou serveur : message, nom, pile, page, `digest` de Next, contexte, navigateur, élève) et la RPC `erreur_signaler`, seule porte d’écriture (SECURITY DEFINER, ouverte à anon et authenticated, bornée : 60 par élève par 10 min, 2 000 par heure, ménage à 30 jours). Lues par l’admin seul sur /admin/erreurs.',
    siAbsente:
      'Les rapports d’erreur sont perdus (la RPC répond « inconnue », journalisé sur la sortie du serveur) et /admin/erreurs dit que la migration manque. Rien ne casse pour l’élève : les pages d’erreur s’affichent quand même.',
    sonde: { type: 'table', table: 'erreurs_app' },
  },
  {
    id: '560',
    fichier: '560_coaching.sql',
    feature:
      'LA COUCHE COACHING — le rôle `coach` (profile_type), `coach_groupes` (nom, catégorie, code à 8 caractères régénérable, archivable), `coach_membres` (le rattachement d’un élève, un seul actif, révocable par l’élève ou le coach), les RPC du coach (créer, renommer, régénérer le code, archiver, retirer, `coach_mes_groupes`, `coach_tableau` — une lecture pour cent élèves —, `coach_fiche_eleve`) et de l’élève (`coach_code_apercu`, ouverte à anon pour « J’ai un code » dans l’onboarding ; `rattachement_par_code`, `mon_rattachement`, `rattachement_quitter`) ; `child_dashboard` refactorisée sur `eleve_tableau_de_bord`, même JSON.',
    siAbsente:
      '« J’ai un code » répond « code inconnu », /coach dit que la migration manque, Mon compte ne montre pas de coach. Rien ne casse pour le grand public ; l’espace parents garde le `child_dashboard` de la 319.',
    sonde: { type: 'table', table: 'coach_groupes' },
  },
  {
    id: '561',
    fichier: '561_bascule_studuel_plus_test.sql',
    feature:
      'LA BASCULE STUDUEL+ D’UN COMPTE COACH — `basculer_studuel_plus_test()` : un coach ou un admin bascule SON abonnement entre gratuit et Studuel+ (journalisé dans subscription_grants, source test), pour vérifier les deux faces de l’app avec un seul compte (le bouton de Mon compte).',
    siAbsente:
      'Le bouton « Activer Studuel+ (compte coach) » de Mon compte ne fait rien. Rien d’autre ne change.',
    // Appelée sans session elle lève « connexion_requise » : tout retour autre
    // que PGRST202 vaut « présente ».
    sonde: { type: 'rpc', fn: 'basculer_studuel_plus_test', args: {} },
  },
  {
    id: '562',
    fichier: '562_ligue_echelon_de.sql',
    feature:
      'LA DIVISION DE LIGUE PARTOUT (13/10/2026) — `ligue_echelon_du_rival(p_replay)` (la division du rival rejoué, pour sa bannière sur l’écran de fin de duel), `ligue_ma_place()` (mon échelon et ma place en une lecture : « Mon rang » du Classement de l’arène, la fiche de profil, la page de garde de Moi) et `fiche_joueur` qui rend l’échelon.',
    siAbsente:
      'Le rang se lit « Bronze 4 » sans place partout ; sur l’écran de fin de duel, un rival rejoué n’a pas d’étiquette de rang (un robot prend la mienne). Rien ne casse.',
    // Appelée sans session elle rend NULL ; une trace inconnue aussi : tout
    // retour autre que PGRST202 vaut « présente ».
    sonde: { type: 'rpc', fn: 'ligue_echelon_du_rival', args: { p_replay: '00000000-0000-0000-0000-000000000000' } },
  },
  {
    id: '563',
    fichier: '563_fiches_pdf_storage.sql',
    feature:
      'LES FICHES DE RÉVISION EN PDF (13/10/2026) — le bucket privé `fiches` (un PDF par chapitre, `<chapter_id>.pdf`), le bucket public `fiches-apercus` (l’illustration en 360 px) et `fiche_pdf_acces(p_nom)` : les trois portes de la 184 (administrateur, abonnement, chapitre déverrouillé en gemmes) qui gardent la lecture du PDF. Les fichiers sont déposés par `node scripts/fiches-deposer.mjs`.',
    siAbsente:
      'La page Fiche d’un chapitre vend et débloque comme avant, mais « Ouvrir la fiche » répond que la fiche n’a pas pu être chargée, et l’aperçu de la fiche est vide.',
    // Appelée sans session elle rend FALSE : tout retour autre que PGRST202
    // vaut « présente ».
    sonde: { type: 'rpc', fn: 'fiche_pdf_acces', args: { p_nom: '' } },
  },
  {
    id: '564',
    fichier: '564_quetes_trio_minimal.sql',
    feature:
      'LE TRIO MINIMAL DES QUÊTES DU JOUR (13/10/2026) — `quest_catalog()` réécrite : lire 1 cours (`lecon1`), répondre à 10 questions (`reponses10`), faire 1 partie (`partie1`) ; les variantes dures (2 cours, 80 %, gagner un duel…) passent aux retirées.',
    siAbsente:
      'Les quêtes « Répondre à 10 questions » et « Faire 1 partie » restent à zéro : `quest_save_progress` ignore un id absent du catalogue. « Lire 1 cours » avance.',
    // Non sondable : `quest_catalog()` existe depuis la 205, seule sa table
    // change (CREATE OR REPLACE). Contrôle à la main :
    //   select * from quest_catalog() where id = 'reponses10';
    sonde: null,
  },
  {
    id: '565',
    fichier: '565_sport_6e_5e.sql',
    feature:
      'SPORT, LA CULTURE SPORTIVE — bloc 6e · 5e « Découvrir » (14/10/2026, docs/CADRAGE-SPORT.md) : 10 fiches × 2 niveaux (règles des grands sports, le corps qui étonne, les légendes), 224 questions ; le ménage retire les anciens chapitres d’EPS de la 6e et de la 5e (cascade : leçons, quiz, questions, cahier, contrôles, déblocages).',
    siAbsente:
      'Le dossier Sport de 6e et de 5e garde les 8 fiches du programme officiel (champs d’apprentissage, rôles sociaux…) ; les fiches PDF, le cahier et les contrôles de la nouvelle matière ne trouvent pas leurs chapitres (569, 570 sautent leurs lignes).',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'e5bbb0ea-b126-5c6c-9af6-b681ac7487a9',
    },
  },
  {
    id: '566',
    fichier: '566_sport_4e_3e.sql',
    feature:
      'SPORT, LA CULTURE SPORTIVE — bloc 4e · 3e « Comprendre » : 10 fiches × 2 niveaux (les fondamentaux de l’entraînement — force, hypertrophie, endurance, récupération, blessures —, l’histoire du sport en France — Coubertin, le Tour, les Bleus, Paris olympique —, l’arbitre et le fair-play), 240 questions ; ménage des anciens chapitres de 4e et de 3e.',
    siAbsente:
      'Le dossier Sport de 4e et de 3e garde les 8 fiches du programme officiel ; 571 et 572 sautent leurs lignes.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '3ccd9d5a-5b68-522f-8e8c-ca671bf86ead',
    },
  },
  {
    id: '567',
    fichier: '567_sport_2de_1re.sql',
    feature:
      'SPORT, LA CULTURE SPORTIVE — bloc 2de · 1re « S’entraîner » : 10 fiches × 2 niveaux (la science de l’effort — filières, programme, musculation, nutrition, blessures —, le sport une histoire — l’invention anglaise, la politique, les femmes, le business, le dopage), 240 questions ; ménage des anciens chapitres de 2de et de 1re, et LA 1re GÉNÉRALE EST ROUVERTE (`subjects.levels` reçoit `1re`, que la 278 avait retirée).',
    siAbsente:
      'La 2de garde ses 3 anciennes fiches, la 1re générale n’a pas de dossier Sport (le test du catalogue, qui n’a plus l’exception, échoue) ; 573 et 574 sautent leurs lignes.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: '3fd26c43-30b4-5268-8f9a-7652df6d5fea',
    },
  },
  {
    id: '568',
    fichier: '568_sport_tle.sql',
    feature:
      'SPORT, LA CULTURE SPORTIVE — bloc Tle « Performer » : 10 fiches (périodisation, mesurer et analyser, le mental, surentraînement, santé publique, le sport fait social, l’olympisme, les métiers et STAPS, le bac d’EPS gardé tel quel, l’option et la spécialité EPPCS), 119 questions ; ménage des anciens chapitres de Tle (le bac d’EPS garde son identifiant).',
    siAbsente:
      'La Tle garde ses 13 anciennes fiches (CA1 → CA5, AFL) ; 575 saute ses lignes.',
    sonde: {
      type: 'ligne',
      table: 'chapters',
      colonne: 'id',
      valeur: 'eb6d3920-c666-56aa-8d95-3c40ddf8b34f',
    },
  },
  {
    id: '569',
    fichier: '569_sport_cahier_controles_6e.sql',
    feature:
      'SPORT 6e — le cahier d’exercices (30 exercices ★ / ★★ / ★★★, trois par fiche) et les contrôles blancs (30 sujets, trois niveaux par fiche) de la culture sportive.',
    siAbsente:
      'La tuile Exercice des fiches de Sport de 6e reste sur le contrôle blanc rédigé par l’IA, le manuel numérique n’a pas de pages. Rien ne casse. À exécuter APRÈS la 565.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '570',
    fichier: '570_sport_cahier_controles_5e.sql',
    feature:
      'SPORT 5e — cahier (30 exercices) et contrôles (30 sujets), jumeaux de la 6e sur les chapitres de 5e.',
    siAbsente:
      'Même effet qu’une 569 absente, pour la 5e. À exécuter APRÈS la 565.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '571',
    fichier: '571_sport_cahier_controles_4e.sql',
    feature:
      'SPORT 4e — cahier (30 exercices, dont les 3 du modèle « L’hypertrophie ») et contrôles (30 sujets).',
    siAbsente:
      'Même effet qu’une 569 absente, pour la 4e. À exécuter APRÈS la 566.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '572',
    fichier: '572_sport_cahier_controles_3e.sql',
    feature:
      'SPORT 3e — cahier (30 exercices) et contrôles (30 sujets), jumeaux de la 4e sur les chapitres de 3e.',
    siAbsente:
      'Même effet qu’une 569 absente, pour la 3e. À exécuter APRÈS la 566.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '573',
    fichier: '573_sport_cahier_controles_2de.sql',
    feature:
      'SPORT 2de — cahier (30 exercices) et contrôles (30 sujets).',
    siAbsente:
      'Même effet qu’une 569 absente, pour la 2de. À exécuter APRÈS la 567.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '574',
    fichier: '574_sport_cahier_controles_1re.sql',
    feature:
      'SPORT 1re — cahier (30 exercices) et contrôles (30 sujets), jumeaux de la 2de sur les chapitres de 1re.',
    siAbsente:
      'Même effet qu’une 569 absente, pour la 1re. À exécuter APRÈS la 567.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '575',
    fichier: '575_sport_cahier_controles_tle.sql',
    feature:
      'SPORT Tle — cahier (30 exercices) et contrôles (30 sujets).',
    siAbsente:
      'Même effet qu’une 569 absente, pour la Tle. À exécuter APRÈS la 568.',
    // Des lignes de contenu que la clé anon ne distingue pas.
    sonde: null,
  },
  {
    id: '576',
    fichier: '576_traque_rarete_gemmes.sql',
    feature:
      'LA RARETÉ DES GARDIENS ET LEURS GEMMES (14/10/2026, Lucas : « comme Genshin Impact ») — `traque_en_chasse` devient la DISPONIBILITÉ (un jour de semaine par gardien, les seize du catalogue ; le week-end tous ; Nox le dimanche) ; `traque_credit` ne crédite la jauge QUE ce jour-là et la remet à zéro chaque nuit (« pas de boss rempli à l’avance ») ; `traque_victoire` verse une XP fixe (30 · 45 · 60, Nox 90, plus de ×2) ET des gemmes (5 · 8 · 10, Nox 20) dans un plafond de 40 par semaine (`traque_gems_week_cap`).',
    siAbsente:
      'La base crédite encore la jauge tous les jours et la garde d’un jour à l’autre, alors que l’app affiche « Indisponible aujourd’hui » et des points remis à zéro : un gardien peut sortir en base un jour où l’écran le dit au repos (le combat reste jouable par la tuile de l’arène). La victoire paie l’XP doublée du jour de chasse et aucune gemme, alors que la feuille Boss annonce des gemmes.',
    // Non sondable : les quatre fonctions existent depuis la 212, seul leur corps
    // change (CREATE OR REPLACE). Contrôle à la main :
    //   select public.traque_en_chasse('coach-turbo', date '2026-10-16'), public.traque_gems_week_cap();
    //   → true, 40 (avant la 576 : false, 90)
    sonde: null,
  },
  {
    id: '577',
    fichier: '577_quete_connexion.sql',
    feature:
      'LA MISSION « SE CONNECTER » (14/10/2026, Lucas : « autre mission journalière : se connecter, facile, rapide et gain de récompenses ») — `quest_catalog()` gagne `connexion1` (1, 10 XP) en tête des quatre quêtes du jour, et `quest_claim` accepte QUATRE identifiants et n’ouvre le coffre du jour qu’au bout des quatre. La route GET /api/quetes fait avancer la quête au premier passage du jour.',
    siAbsente:
      'La quête « Se connecter » s’affiche mais reste à 0/1 (quest_save_progress ignore un id absent du catalogue) et LE COFFRE DU JOUR NE S’OUVRE PLUS : l’app envoie quatre identifiants, la quest_claim de la 557 en refuse plus de trois. La 577, elle, peut passer AVANT le déploiement (le coffre s’ouvre quand toutes les quêtes demandées sont finies, trois ou quatre).',
    // Non sondable : les deux fonctions existent depuis la 205, seul leur corps
    // change. Contrôle à la main :
    //   select * from public.quest_catalog() where id = 'connexion1';  → connexion1 1 10 0
    sonde: null,
  },
  {
    id: '578',
    fichier: '578_jeux_musique_sport.sql',
    feature:
      'LES JEUX DE MUSIQUE ET DE SPORT (14/10/2026, Lucas : « trouve-moi des modes de jeu pour le sport, la musique ») — `game_catalog` (238, la liste blanche des trophées) et `mode_catalog` (355, le palmarès) connaissent `classe-instrument`, `qui-a-compose`, `muscles-express` et le « programme » de Musique et de Sport.',
    siAbsente:
      'Les trois jeux se jouent, mais `apply_game_trophies` refuse leurs trophées et leurs scores ne se classent pas au palmarès (ni record de la semaine, ni Top %).',
    // game_catalog n’est lisible que connecté, mode_catalog aussi : non sondable
    // avec la clé anonyme. Contrôle à la main :
    //   select * from public.game_catalog where subject_slug in ('musique', 'sport');  → 5 lignes
    sonde: null,
  },
  {
    id: '579',
    fichier: '579_jeu_le_musee.sql',
    feature:
      'LE MUSÉE, LE JEU DES ARTS PLASTIQUES (14/10/2026, Lucas : « faire comme l’histoire de l’art […] un mode de jeu avec plusieurs paliers, complet et addictif ») — `game_catalog` (238) et `mode_catalog` (355) connaissent `le-musee` et le « programme » des arts plastiques.',
    siAbsente:
      'Le Musée se joue, mais `apply_game_trophies` refuse ses trophées et ses scores ne se classent pas au palmarès.',
    // Non sondable à la clé anonyme. Contrôle à la main :
    //   select * from public.game_catalog where subject_slug = 'arts-plastiques';  → 2 lignes
    sonde: null,
  },
  {
    id: '580',
    fichier: '580_studuel_plus_rente_fiches.sql',
    feature:
      'LA RENTE DE GEMMES DE STUDUEL+, ET LES FICHES EN GEMMES POUR TOUT LE MONDE (15/10/2026, Lucas : « les users seront des rentiers de gemmes : 60 gemmes par semaine, soit 2 fiches de révision offertes ») — `rente_gemmes`, `rente_etat` et `rente_recolter` (une gemme toutes les 2 h 48, coffre plafonné à une semaine, plein au premier passage) ; `unlock_chapter_with_gem`, `lesson_revision_sheet`, `chapter_mind_map` et `fiche_pdf_acces` perdent la porte « abonnement » : un abonné achète ses fiches avec sa rente.',
    siAbsente:
      'Le coffre de rente de /plus répond « bientôt » et ne verse rien. Les fiches restent OUVERTES à tout abonné en base alors que l’app les montre verrouillées (elle n’ouvre plus que les chapitres débloqués) : un abonné qui touche « Débloquer » reçoit « premium » et aucune gemme n’est débitée.',
    sonde: { type: 'rpc', fn: 'rente_etat', args: {} },
  },
  {
    id: '581',
    fichier: '581_marcel_recharges_usage.sql',
    feature:
      'LES RECHARGES DE MARCEL ET LA MESURE DE SON COÛT (15/10/2026, Lucas : « comme pour Claude, des recharges de crédit ; Marcel doit dormir »). `recharges_marcel` (catalogue en euros), `demander_recharge_marcel` / `accorder_recharge_marcel` (même circuit que les packs de gemmes ; le crédit va au solde de recharge `coach_tokens`), `coach_buy_tokens` fermée (les gemmes n’achètent plus de temps d’IA), `marcel_usage` + `marcel_usage_noter` + `marcel_usage_mois` (jetons par appel, lus par /admin/marcel).',
    siAbsente:
      'Les recharges de la Boutique répondent « bientôt », /admin/marcel est vide, et l’ancienne conversion de 5 gemmes en 10 jetons reste ouverte en base (l’app ne la propose plus).',
    sonde: { type: 'table', table: 'recharges_marcel' },
  },
  {
    id: '582',
    fichier: '582_prepa_sup_interet.sql',
    feature:
      'LA PRÉPA DU SUPÉRIEUR — CE QUI INTÉRESSE LES ÉLÈVES (15/10/2026) : `prepa_sup_interet`, `prepa_sup_basculer` (l’élève coche les filières qui l’intéressent) et `prepa_sup_votes` (l’admin lit le décompte, qui ordonnera le remplissage).',
    siAbsente: 'La page /prepa-sup s’affiche, mais « Ça m’intéresse » ne garde rien.',
    sonde: { type: 'rpc', fn: 'prepa_sup_basculer', args: { p_piste: '' } },
  },
  {
    id: '583',
    fichier: '583_coach_verrou.sql',
    feature:
      'PERSONNE NE SE DÉCLARE COACH SOI-MÊME (15/10/2026, faille trouvée à la relecture du chantier Studuel+) : le déclencheur `profiles_garde_coach` refuse qu’un compte devienne `coach` par l’API (élève ou visiteur), sauf un administrateur ; le SQL Editor et la clé service restent libres. Sans lui, la 048 (`GRANT UPDATE (profile_type)`), la 560 (`est_coach()` = la colonne) et la 561 (`basculer_studuel_plus_test`) laissaient un élève s’offrir Studuel+ à vie.',
    siAbsente:
      'FAILLE OUVERTE : un élève qui écrit `profile_type = coach` sur sa ligne, puis appelle `basculer_studuel_plus_test()`, a Studuel+ gratuitement — crédits de Marcel, rente de gemmes (580), annales — et l’espace /coach. À EXÉCUTER EN PREMIER.',
    // Un déclencheur ne se sonde pas à la clé anonyme. Contrôle à la main :
    //   select tgname from pg_trigger where tgname = 'profiles_garde_coach';  → 1 ligne
    sonde: null,
  },
  {
    id: '584',
    fichier: '584_marcel_carnet.sql',
    feature:
      'LE CARNET DE MARCEL (16/10/2026, Lucas : « Marcel doit connaître le user, très bien même ») — `marcel_carnet` (la carte d’identité de la première rencontre, valeurs de listes fermées) et `marcel_notes` (ce que l’élève a confié, 30 au plus), écrites seulement par `marcel_identite_enregistrer`, `marcel_notes_ajouter` et `marcel_note_effacer`. Lues par l’onglet « Toi » du bureau de Marcel.',
    siAbsente:
      'L’onglet « Toi » propose la première rencontre mais ne garde rien (« Je n’ai pas pu l’enregistrer ») ; aucune note n’est montrée. Le reste du bureau marche.',
    sonde: { type: 'rpc', fn: 'marcel_note_effacer', args: { p_id: '00000000-0000-0000-0000-000000000000' } },
  },
  {
    id: '585',
    fichier: '585_examen_dossier.sql',
    feature:
      'LE MODE EXAMEN DANS LE BUREAU DE MARCEL (16/10/2026, Lucas : « il doit devenir à terme indispensable ») — `examen_oral` (le dossier d’oral : le projet du brevet, la liste de textes du bac de français, les deux questions du Grand oral, chacun avec ses étapes et ses oraux blancs) et `examen_notes` (les notes du simulateur « Ce qu’il te faut en juin »), écrites seulement par leurs fonctions ; reprise de l’ancien descriptif (`profiles.oral_texts`, 156).',
    siAbsente:
      'L’onglet Examen marche, mais le dossier d’oral dit « ouvre très bientôt » et le simulateur ne garde pas les notes tapées.',
    sonde: { type: 'rpc', fn: 'examen_oral_retirer', args: { p_id: '00000000-0000-0000-0000-000000000000' } },
  },
  {
    id: '586',
    fichier: '586_examen_dossier_garde.sql',
    feature:
      'LE DOSSIER D’ORAL, RÉSERVÉ À STUDUEL+ JUSQU’EN BASE (16/10/2026, relecture de la 585) : ajouter, modifier, cocher et compter un oral blanc exigent l’abonnement (`rente_abonne`, 580) ; un oral blanc ne coche plus l’étape « oral blanc » à la place de l’élève.',
    siAbsente:
      'Un élève gratuit peut écrire son dossier d’oral en appelant les fonctions lui-même, et finir la préparation d’un oral blanc suffit à rendre une pièce « prête ».',
    // Les fonctions existent déjà avec la 585 : la 586 ne se voit pas à la clé
    // anonyme. Contrôle à la main : prosrc de examen_oral_passage sans « oral ».
    sonde: null,
  },
  {
    id: '587',
    fichier: '587_messagerie.sql',
    feature:
      'LA MESSAGERIE DU COACH (16/10/2026) : fils coach ↔ élève, coach ↔ parent et élève + parent, ouverts par le coach (consentement : parent lié dans l’app, ou consentement écrit / majorité cochés et tracés), archivés sans effacement, lus en direct (Realtime), pièces jointes dans le bucket privé `messagerie`, signalements, supervision de tous les fils par l’admin, envoi groupé, notification push.',
    siAbsente:
      'La console dit « La messagerie n’est pas encore prête », la page /messages aussi ; les actions groupées « Écrire » du tableau échouent.',
    sonde: { type: 'rpc', fn: 'messagerie_non_lus', args: {} },
  },
  {
    id: '588',
    fichier: '588_annonces_sondages.sql',
    feature:
      'LA DIFFUSION ET LES SONDAGES (16/10/2026) : un message ou un sondage (choix unique, multiple, note, réponse libre) envoyé à un public — mes coachés, un groupe (coach) ; gratuits, Studuel+, élèves, parents, tout le monde, par classe (admin) — montré en fenêtre au lancement de l’app, avec notification push ; portée mesurée (vus, fermés, clics, réponses), résultats agrégés.',
    siAbsente:
      'La page Diffusion et sondages de la console dit qu’elle n’est pas prête ; aucune annonce ne s’affiche dans l’app.',
    sonde: { type: 'rpc', fn: 'annonces_pour_moi', args: {} },
  },
  {
    id: '589',
    fichier: '589_insights_admin.sql',
    feature:
      'LES INSIGHTS (16/10/2026) : `admin_insights` (audience, activité jour par jour, usage de chaque fonctionnalité, matières, jeux, Marcel, heures, achats) et `admin_contenu_a_traiter` (questions les plus ratées, quiz aux scores bas, chapitres jamais ouverts, erreurs) — admin seulement.',
    siAbsente:
      'Les pages Insights et « À traiter » de la console disent qu’elles ne sont pas prêtes.',
    sonde: { type: 'rpc', fn: 'admin_insights', args: { p_jours: 7 } },
  },
  {
    id: '590',
    fichier: '590_evenements_app.sql',
    feature:
      'LE JOURNAL D’USAGE (16/10/2026) : écrans vus et temps passé, recherches sans résultat, appareils — envoyés par lots (`/api/evenements`, `evenements_signaler`, ouverte à anon), rien de personnel (pages normalisées), ménage à 90 jours ; lu par `admin_usage`.',
    siAbsente:
      'Le navigateur envoie les lots, la base les refuse sans bruit ; la page « Usage des écrans » dit qu’elle n’est pas prête.',
    sonde: { type: 'rpc', fn: 'evenements_signaler', args: { p_session: 'sondesonde', p_lot: [] } },
  },
  {
    id: '591',
    fichier: '591_coach_suivi.sql',
    feature:
      'LE SUIVI DU COACH (16/10/2026) : la fiche d’entrée d’un élève (point de départ, moyennes, objectif, contraintes), les notes privées, l’objectif de la semaine (visible par l’élève dans Mon coach), le détail sur huit semaines, le cache de l’assistant IA, et la gestion des coachs par l’admin (`admin_coachs`, `admin_nommer_coach`, `admin_retirer_coach`).',
    siAbsente:
      'La fiche d’un élève n’a ni point de départ, ni notes, ni objectif, ni assistant ; la page Coachs dit qu’elle n’est pas prête ; le tri du matin ne garde rien en cache.',
    sonde: { type: 'rpc', fn: 'mon_suivi_coach', args: {} },
  },
  {
    id: '592',
    fichier: '592_scolaria_demandes.sql',
    feature:
      'LES DEMANDES DE BILAN DU SITE SCOLARIA (16/10/2026) : le formulaire de scolaria.fr (statique) appelle `scolaria_demande_enregistrer` avec la clé anonyme — validée, bornée (3 par e-mail par jour, 60 par heure) — et l’admin les lit et les fait avancer dans la console (Scolaria › Demandes de bilan, `scolaria_demande_statut`).',
    siAbsente:
      'Le formulaire du site Scolaria répond « envoi impossible » et propose l’e-mail ; la page « Demandes de bilan » dit qu’elle n’est pas prête.',
    // Un nom vide : la fonction répond {ok:false} sans rien écrire.
    sonde: { type: 'rpc', fn: 'scolaria_demande_enregistrer', args: { p_parent_nom: '', p_email: '' } },
  },
  {
    id: '593',
    fichier: '593_site_fiches_offertes.sql',
    feature:
      'LES FICHES OFFERTES DU SITE STUDUEL (16/10/2026) : le pop-up « 10 fiches sur la matière de ton choix » enregistre la demande par `site_lead_enregistrer` (anon, bornée : 5 par e-mail par jour, 400 par heure) puis la route `/api/fiches-offertes` du site signe dix liens de fiches PDF pour 7 jours ; l’admin lit les demandes dans la console (Studuel › Fiches offertes).',
    siAbsente:
      'Le pop-up du site répond « envoi impossible » ; la page « Fiches offertes » de la console dit qu’elle n’est pas prête.',
    // Un e-mail vide : la fonction répond {ok:false} sans rien écrire.
    sonde: { type: 'rpc', fn: 'site_lead_enregistrer', args: { p_email: '', p_profil: '', p_classe: '', p_matiere: '' } },
  },
  {
    id: '594',
    fichier: '594_coach_studuel_plus.sql',
    feature:
      'REJOINDRE UN GROUPE DE COACH DONNE STUDUEL+ (17/10/2026, l’entrée des joueurs de basket) : `rattachement_par_code` passe un élève encore gratuit en Studuel+ (tier1) pour 12 mois, une seule fois par compte, journalisé dans `subscription_grants` (source coach) ; rattrapage des élèves déjà rattachés.',
    siAbsente:
      'Un joueur qui rejoint un groupe par son code reste gratuit : il faut le basculer à la main dans /admin/abonnements.',
    // Même signature que la 560 : rien à sonder à la clé anonyme. Contrôle à la main :
    //   select prosrc like '%594%' from pg_proc where proname = 'rattachement_par_code';  → true
    sonde: null,
  },
  {
    id: '595',
    fichier: '595_coach_studuel_plus_plafond.sql',
    feature:
      'STUDUEL+ PAR LE COACH : 20 PLACES PAR GROUPE (17/10/2026) : au-delà de 20 octrois coach dans un groupe, le joueur rejoint le groupe mais reste gratuit ; « Nouveau code » garde le même compteur ; la ligne du groupe est verrouillée pendant le rattachement.',
    siAbsente:
      'Un code qui circule donne Studuel+ 12 mois à tout le monde, sans limite.',
    // Même signature que la 560 : contrôle à la main :
    //   select prosrc like '%c_places%' from pg_proc where proname = 'rattachement_par_code';  → true
    sonde: null,
  },
  {
    id: '596',
    fichier: '596_suppression_compte.sql',
    feature:
      'SUPPRIMER SON COMPTE DEPUIS L’APP (25/10/2026, exigé par Apple, Google Play et le RGPD) : `compte_supprimer` (avec le mot « SUPPRIMER ») efface la ligne auth.users de l’appelant, tout suit par les clés étrangères (CASCADE, ou SET NULL pour les messages et journaux, anonymisés) ; refus pour un admin et pour un coach qui a un groupe actif.',
    siAbsente:
      'Le bouton « Supprimer mon compte » de Mon compte répond « impossible pour le moment » : un élève ne peut pas effacer ses données sans écrire à l’équipe — refus assuré à l’App Store.',
    // Révoquée pour anon : l’appel anonyme est refusé (42501), la fonction existe.
    sonde: { type: 'rpc', fn: 'compte_supprimer', args: { p_confirmation: '' } },
  },
  {
    id: '597',
    fichier: '597_ia_signalements.sql',
    feature:
      'SIGNALER UNE RÉPONSE DE L’IA (25/10/2026, exigé par Google Play) : sous chaque réponse de Marcel, « Signaler » (faux · choquant · autre) range la question et la réponse dans `ia_signalements` par `ia_signaler` (élève connecté, 20 par jour) ; l’admin les relit sur /admin/signalements-ia ; un compte supprimé emporte ses signalements.',
    siAbsente:
      'Le bouton « Signaler » répond « impossible pour le moment » et la page Signalements IA de la console dit que la migration manque : refus probable à l’examen de Google Play.',
    // Révoquée pour anon : l’appel anonyme est refusé (42501), la fonction existe.
    sonde: { type: 'rpc', fn: 'ia_signaler', args: { p_outil: '', p_raison: '', p_question: '', p_reponse: '' } },
  },
  {
    id: '598',
    fichier: '598_annales_brevet_histoire_geo.sql',
    feature:
      'LES ANNALES DU BREVET D’HISTOIRE-GÉO (25/10/2026, chantier des annales) : `annale_connue` redéfinie avec les huit sessions de Métropole 2017 → 2026 importées (contenu/annales/histoire-geo-brevet-*.json) — le miroir que lib/economie.test.ts exige.',
    siAbsente:
      'Rien : la 599 reprend ses huit annales avec les 27 du lot 2. La rejouer APRÈS la 599 effacerait ces 27-là.',
    // REMPLACÉE (25/10/2026, même jour) : la 599 redéfinit `annale_connue` avec
    // la liste complète (histoire-géo comprise). Une redéfinition ne se sonde
    // pas, et celle-ci ne doit jamais être rejouée après la 599.
    sonde: null,
    remplaceePar: '599',
  },
  {
    id: '599',
    fichier: '599_annales_brevet_lot2.sql',
    feature:
      'LES ANNALES DU BREVET, LOT 2 (25/10/2026, chantier des annales) : `annale_connue` redéfinie avec les 77 annales du dépôt — les 27 nouvelles de français, maths, physique-chimie et SVT, Métropole 2017 → 2026 (contenu/annales/{francais,maths,physique-chimie,svt}-brevet-*.json), et les 50 de la 598 — le miroir que lib/economie.test.ts exige. Contient la 598.',
    siAbsente:
      'Rien : la 600 reprend ses 77 annales avec les 5 du lot 3. La rejouer APRÈS la 600 effacerait ces 5-là.',
    // REMPLACÉE (25/10/2026, même jour) : la 600 redéfinit `annale_connue` avec
    // la liste complète (lots 1, 2 et 3). Une redéfinition ne se sonde pas, et
    // celle-ci ne doit jamais être rejouée après la 600.
    sonde: null,
    remplaceePar: '600',
  },
  {
    id: '600',
    fichier: '600_annales_bac_francais.sql',
    feature:
      'LES ANNALES DU BAC DE FRANÇAIS, LOT 3 (25/10/2026, chantier des annales) : `annale_connue` redéfinie avec les 82 annales du dépôt — les 5 nouvelles de l’épreuve anticipée de français, Métropole 2021 (session unique, deux documents réunis en huit parties), 2022, 2024, 2025 et 2026 (contenu/annales/francais-20*-metropole.json), et les 77 de la 599 — le miroir que lib/economie.test.ts exige. Contient la 599 (et la 598).',
    siAbsente:
      'Les 40 annales des lots 1, 2 et 3 se lisent, mais « J’ai traité ce sujet » ne lance pas le chrono et ne paie ni XP ni gemmes (annale_commencer et epreuve_recompenser refusent une annale inconnue).',
    // La fonction existe depuis la 557 : une redéfinition ne se sonde pas.
    sonde: null,
  },
  {
    id: '601',
    fichier: '601_decouvertes.sql',
    feature:
      'LA DÉCOUVERTE PROGRESSIVE (25/10/2026, cadrage « le jeu vivant » § E) : `decouvertes` (une ligne par élève et clé du catalogue lib/decouverte/catalogue.ts, CASCADE), `profiles.decouverte_depuis` posé par défaut pour les profils créés APRÈS la migration — les comptes existants reçoivent NULL dans la même migration et voient tout —, `decouverte_marquer(p_cle)` bornée aux huit clés (la seule porte d’écriture) et `mes_decouvertes()`.',
    siAbsente:
      'Rien de visible : la lecture du bandeau tolère l’absence (colonne 42703, RPC PGRST202) et laisse tous les onglets ouverts ; les mini-tours ne sont pas mémorisés en base (le navigateur seul s’en souvient) et un nouveau compte voit l’arène, la ligue et la boutique dès le premier jour.',
    // Révoquée pour anon : l’appel anonyme est refusé (42501), la fonction existe.
    sonde: { type: 'rpc', fn: 'decouverte_marquer', args: { p_cle: '' } },
  },
  {
    id: '602',
    fichier: '602_courrier.sql',
    feature:
      'LE COURRIER (25/10/2026, cadrage « le jeu vivant » § G) : `courrier` (une lettre par destinataire — marcel · cadeau · coach · ami · nouveaute —, `gains` jsonb, lue / encaissée, CASCADE, lisible par soi seul, aucune écriture directe), `courrier_deposer` (service_role seul), la lettre de bienvenue de Marcel avec 50 XP par TRIGGER à la création du profil (jamais pour un parent) et au rattrapage des comptes existants, `courrier_lire`, `courrier_tout_lire`, `courrier_encaisser` (une seule fois : wallet_grant_xp + gem_events à la clé courrier/<id>), `courrier_tout_encaisser`, `courrier_boite` (lettres + diffusions 588 + défis reçus 558, une vague), `courrier_non_lus` ; sources `courrier` ajoutées aux CHECK de xp_events et gem_events.',
    siAbsente:
      'La page /courrier dit que la boîte n’est pas encore ouverte, le bouton flottant reste caché (la route GET /api/courrier répond 0), personne ne reçoit la lettre de bienvenue ; rien d’autre ne casse.',
    // Révoquée pour anon : l’appel anonyme est refusé (42501), la fonction existe.
    sonde: { type: 'rpc', fn: 'courrier_non_lus', args: {} },
  },
  {
    id: '603',
    fichier: '603_palier_temps_xp.sql',
    feature:
      'LES CAPS DE RAPIDITÉ des paliers (26/10/2026) : source `palier_temps` ajoutée à xp_events_source_check, `palier_temps_xp` (top 50 / 30 / 15 / 5 / 1 % → 5 / 10 / 15 / 25 / 40 XP, miroir de lib/economie), `palier_temps_seuils_payes` (lus dans xp_events), `palier_temps_enregistrer` (le temps par record_palier_time de la 313, puis chaque cap franchi payé UNE fois par wallet_grant_xp dès dix joueurs classés), `palier_temps_etat` (les places de palier_standings + les caps payés).',
    siAbsente:
      'La fin de partie retombe sur record_palier_time et la carte du jeu sur palier_standings (313) : la barre de rapidité s’affiche sans cap payé et aucune XP de cap n’est versée ; rien d’autre ne casse.',
    // Révoquée pour anon : l’appel anonyme est refusé (42501), la fonction existe.
    sonde: { type: 'rpc', fn: 'palier_temps_etat', args: { p_game_id: '' } },
  },
  {
    id: '604',
    fichier: '604_quiz_brouillons.sql',
    feature:
      'LA MANCHE INACHEVÉE GARDÉE EN BASE (28/10/2026, effet Zeigarnik) : `quiz_brouillons` (une ligne par élève et quiz — la manche en cours décrite par lib/quiz-brouillon, JSONB borné à 8 Ko —, CASCADE sur le compte et le quiz, RLS : l’élève lit, écrit et efface les siennes seulement), écrite par la route POST /api/quiz/brouillon quand l’élève quitte le quiz, lue par la page du quiz (« Reprendre à la question 7 ») et par Réviser (« Tu t’étais arrêté là ») ; elle ne rapporte rien, le serveur juge la manche à la fin.',
    siAbsente:
      'La manche inachevée reste gardée dans le navigateur seul : la reprise marche sur le même appareil, pas d’un appareil à l’autre ; la route répond 503 sans bruit et les lectures rendent « aucune manche ».',
    // Révoquée pour anon : la lecture anonyme est refusée (42501), la table existe.
    sonde: { type: 'table', table: 'quiz_brouillons' },
  },
  {
    id: '605',
    fichier: '605_classement_photo.sql',
    feature:
      'LE CLASSEMENT DU NIVEAU SANS BALAYER LA COHORTE (30/10/2026) : `my_grade_standings` (223) réécrite, même signature et même réponse — trophées et assiduité comptés en direct par les index de `profiles`, la maîtrise de l’élève calculée en direct sur ses seules sessions et comparée à une PHOTO des autres (`classement_maitrise_photo`, `classement_photo_etat`), reprise par `classement_photo_reprendre` aux heures de révision (semaine 12/17/19/21 h, mercredi et week-end 10/14/17/19/21 h, heure de Paris) via la tâche pg_cron `classement-photo` (`classement_photo_tic`, à 5 de chaque heure).',
    siAbsente:
      'La 223 reste en place : chaque appel agrège les sessions de toute la cohorte (1,4 s mesuré le 30/10/2026, et la base ralentie pendant ce temps). Le dossier de matière ne l’attend plus (ligne « Top X % » lue après l’ouverture), mais Moi et la carte de joueur, si.',
    // Révoquée pour anon : la lecture anonyme est refusée (42501), la table existe.
    sonde: { type: 'table', table: 'classement_maitrise_photo' },
  },
  {
    id: '606',
    fichier: '606_matieres_superieur.sql',
    feature:
      'LES MATIÈRES DU SUPÉRIEUR (03/11/2026) : 60 matières pour les cinq cursus du Pareto Parcoursup — droit (L1-L3), PASS, STAPS, psychologie, économie-gestion (L1-L3) — chacune pour les seules classes du supérieur qui la suivent (`subjects.levels`), générées depuis lib/superieur/cursus.ts. Le contenu vit à la classe exacte, sans alias.',
    siAbsente:
      'Un étudiant qui choisit « L1 droit » ou « PASS » à l’onboarding n’a aucune matière : Réviser est vide. Rien ne casse pour le collège et le lycée. À exécuter AVANT toute migration de contenu du supérieur.',
    sonde: { type: 'ligne', table: 'subjects', colonne: 'slug', valeur: 'droit-civil' },
  },
  {
    id: '607',
    fichier: '607_traque_gardiens_superieur.sql',
    feature:
      'LES GARDIENS DU SUPÉRIEUR DANS LA TRAQUE (03/11/2026) : `traque_en_chasse` réécrite (même signature) avec trois gardiens de secteur de plus — Thémistor (droit) le mardi, Dame Psyché (psychologie) le mercredi, Asclépion (santé) le jeudi. Miroir de lib/traque.CHASSE_BY_WEEKDAY.',
    siAbsente:
      'La 576 reste en place : les trois gardiens ne sont « en chasse » pour la base que le week-end ; la semaine, l’app annonce leur jour mais aucun point ne monte. Rien ne casse pour le collège et le lycée.',
    // Non sondable : la fonction existe depuis la 212, seul son corps change
    // (CREATE OR REPLACE). Contrôle à la main :
    //   select public.traque_en_chasse('themistor', date '2026-11-03');
    //   → true (avant la 607 : false)
    sonde: null,
  },
  {
    id: '608',
    fichier: '608_sup_droit_civil_l1.sql',
    feature:
      'LE PREMIER CONTENU DU SUPÉRIEUR (03/11/2026) : le Droit civil de L1 droit — 11 chapitres (introduction au droit, personnes, famille), 11 cours au niveau licence avec un cas pratique en syllogisme, 11 quiz de 12 questions. Le modèle de la série des matières d’étudiants. À exécuter après la 606.',
    siAbsente:
      'Le Droit civil s’affiche « Bientôt » pour un étudiant de L1 droit : la matière existe (606), sans chapitre.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '47d777f5-7d7a-5bce-9993-ae1ba024bda1' },
  },
  {
    id: '609',
    fichier: '609_jeu_quel_tribunal.sql',
    feature:
      'QUEL TRIBUNAL ?, LE PREMIER JEU DU SUPÉRIEUR (03/11/2026, Lucas : « il faudra également créer les modes de jeu ») — `game_catalog` (238) et `mode_catalog` (355) connaissent `quel-tribunal` et le « programme » des Institutions juridictionnelles (L1 droit). À exécuter après la 606.',
    siAbsente:
      'Quel tribunal ? se joue, mais `apply_game_trophies` refuse ses trophées et ses scores ne se classent pas au palmarès.',
    // Non sondable à la clé anonyme. Contrôle à la main :
    //   select * from public.game_catalog where subject_slug = 'institutions-juridictionnelles';  → 2 lignes
    sonde: null,
  },
  {
    id: '610',
    fichier: '610_jeux_voltaire_et_superieur.sql',
    feature:
      'RÈGLES DE FRANÇAIS (PROJET VOLTAIRE) ET LES MODES DU SUPÉRIEUR — `game_catalog` et `mode_catalog` connaissent `regles-francais` (salon Français) et les jeux de droit pénal, macroéconomie, psychologie cognitive, physiologie et physiologie de l’exercice.',
    siAbsente:
      'Ces jeux se jouent, mais `apply_game_trophies` refuse leurs trophées et leurs scores ne se classent pas au palmarès.',
    // Non sondable à la clé anonyme. Contrôle à la main :
    //   select * from public.game_catalog where game_id = 'regles-francais';  → 1 ligne
    sonde: null,
  },
  {
    id: '611',
    fichier: '611_suivi_scolaire.sql',
    feature:
      'LE MODE SUIVI SCOLAIRE DES GROUPES DE COACH (09/11/2026, un joueur du centre de formation n’a que Réviser et Mon suivi) — `coach_groupes.suivi_scolaire` (l’interrupteur par groupe, vrai par défaut), `mon_mode_suivi()` (lu par proxy.ts), `coach_groupe_suivi()` (le coach bascule son groupe) et `unlock_chapter_with_gem` (miroir de la 580) qui OFFRE ses fiches au joueur suivi, source gift.',
    siAbsente:
      'Tout élève rattaché à un groupe est quand même en suivi (repli sur `mon_rattachement`), mais ses fiches restent à 30 gemmes alors qu’il n’a plus de Boutique, et l’interrupteur de /coach/groupes répond « migration absente ».',
    sonde: { type: 'rpc', fn: 'mon_mode_suivi', args: {} },
  },
  {
    id: '612',
    fichier: '612_parents_historique.sql',
    feature:
      'L’HISTORIQUE DU SUIVI POUR LE PARENT (10/11/2026) — `child_semaines` : les 12 dernières semaines (temps, jours, meilleure journée, matière en focus) et le record d’une journée, derrière la même porte que `child_dashboard`.',
    siAbsente:
      'L’espace parents ne montre que 4 semaines, sans record d’une journée ni matière en focus par semaine (repli sur `child_dashboard`).',
    sonde: { type: 'rpc', fn: 'child_semaines', args: { p_child: '00000000-0000-0000-0000-000000000000' } },
  },
  {
    id: '613',
    fichier: '613_coach_documents.sql',
    feature:
      'LES DOCUMENTS DU COACH (10/11/2026, onglet Contenu du joueur suivi) — `coach_documents` (un PDF, une image ou un lien partagé avec un groupe), bucket privé `coach-documents` (`<groupe>/<fichier>`), `coach_document_ajouter` / `coach_document_retirer` / `coach_documents_liste` pour le coach, `mes_documents_coach` pour l’élève actif du groupe.',
    siAbsente:
      'L’onglet Contenu ne montre que les formations écrites de Studuel ; /coach/contenus répond « migration absente » et rien ne peut être envoyé.',
    sonde: { type: 'rpc', fn: 'mes_documents_coach', args: {} },
  },
  {
    id: '614',
    fichier: '614_coach_six_mois.sql',
    feature:
      'STUDUEL+ PAR LE COACH POUR 6 MOIS (10/11/2026) : la fonction rattachement_par_code redéfinie à l’identique de la 595, l’octroi coach dure 6 mois au lieu de 12.',
    siAbsente: 'Un joueur qui rejoint un groupe de coach reçoit Studuel+ pour 12 mois.',
    // Même signature que la 560 : contrôle à la main :
    //   select prosrc like '%6 months%' from pg_proc where proname = 'rattachement_par_code';  → true
    sonde: null,
  },
  {
    id: '615',
    fichier: '615_coach_supprimer_groupe.sql',
    feature:
      'SUPPRIMER UN GROUPE DE COACH (10/11/2026) : `coach_supprimer_groupe` efface un groupe du coach connecté (rattachements, annonces et documents suivent par cascade), refusé tant qu’un élève y est actif ; bouton « Supprimer » de /coach/groupes.',
    siAbsente: 'Le bouton « Supprimer » de /coach/groupes répond « migration 615 pas encore exécutée » ; seul « Archiver » marche.',
    sonde: { type: 'rpc', fn: 'coach_supprimer_groupe', args: { p_groupe: '00000000-0000-0000-0000-000000000000' } },
  },
  {
    id: '616',
    fichier: '616_rente_du_jour.sql',
    feature:
      'LA RENTE DU JOUR DE STUDUEL+ (11/11/2026) : la bourse qui s’ouvre après l’écran de chargement — `rente_jour_etat` et `rente_jour_recevoir` (9 gemmes par jour UTC, une fois, idempotent par `gem_events` source `rente`) ; `rente_recolter` (580) ne verse plus rien : le coffre continu est remplacé.',
    siAbsente: 'Aucune bourse au lancement et la page Studuel+ dit « Ta rente de gemmes arrive très bientôt » ; l’ancien coffre de la 580 n’est plus affiché.',
    sonde: { type: 'rpc', fn: 'rente_jour_etat', args: {} },
  },
  {
    id: '617',
    fichier: '617_coffre_semaine.sql',
    feature:
      'LE COFFRE DE LA SEMAINE ET LA CONSTELLATION (19/11/2026) : boucler ses quêtes du jour 5 jours sur 7 ouvre un coffre de 20 gemmes (`quete_semaine_etat`, `quete_semaine_reclamer`, une fois par semaine UTC, `gem_events` source `quetes_semaine`) ; chaque coffre allume une étoile, la 8ᵉ verse 200 gemmes (source `constellation`).',
    siAbsente: 'L’entrée « Quêtes de la semaine » du menu de l’arène dit « Le coffre de la semaine arrive très bientôt » ; rien d’autre ne change.',
    sonde: { type: 'rpc', fn: 'quete_semaine_etat', args: {} },
  },
  {
    id: '618',
    fichier: '618_chronique.sql',
    feature:
      'LA CHRONIQUE DE HAUTECIME (19/11/2026, saison 1 « L’Oubli ») : les chapitres de l’histoire déjà vus par l’élève — `chronique_vus` (lisible par soi seul, CASCADE), `chronique_marquer` (seule porte d’écriture, bornée aux cinq ids de `lib/lore/chronique.ts`, aucune récompense), `ma_chronique`.',
    siAbsente: 'Les chapitres vus sont retenus dans le navigateur seulement : un nouveau téléphone repropose le chapitre suivant à voir ; rien d’autre ne change.',
    sonde: { type: 'rpc', fn: 'ma_chronique', args: {} },
  },
  {
    id: '619',
    fichier: '619_signaler_bloquer_joueur.sql',
    feature:
      'SIGNALER ET BLOQUER UN JOUEUR (20/11/2026, règle 1.2 de l’App Store) : `joueur_signalements` + `joueur_signaler` (10 par jour), `joueur_blocages` + `joueur_bloquer` / `joueur_debloquer` / `mes_blocages`, deux déclencheurs qui ignorent toute amitié ou tout défi entre deux joueurs bloqués, `joueur_moderer` (l’admin retire un pseudo ou un avatar), /admin/signalements-joueurs.',
    siAbsente: '« Signaler ce joueur » et « Bloquer ce joueur » répondent « bientôt disponible » ; la liste des joueurs bloqués de Mon compte n’est pas montrée ; la page admin dit que la migration manque.',
    sonde: { type: 'rpc', fn: 'mes_blocages', args: {} },
  },
  {
    id: '620',
    fichier: '620_consentement_ia.sql',
    feature:
      'L’ACCORD AVANT L’IA (20/11/2026, règle 5.1.2(i) de l’App Store) : `profiles.ia_consentement_le`, la date de l’accord donné avant le premier envoi à un prestataire d’IA, retirable dans Mon compte.',
    siAbsente: 'L’accord est gardé dans un cookie de l’appareil : il est redemandé sur un autre téléphone ; rien d’autre ne change.',
    sonde: { type: 'colonne', table: 'profiles', colonne: 'ia_consentement_le' },
  },
  {
    id: '621',
    fichier: '621_noms_proteges.sql',
    feature:
      'LES NOMS PROTÉGÉS (20/11/2026, relecture de sécurité des 619 et 620) : l’élève n’écrit plus `gamertag` ni `full_name` par l’API (droit de colonne retiré ; le pseudo passe par l’action serveur et la clé de service, après le filtre), un déclencheur sur `profiles` refuse un pseudo hors alphabet latin et nettoie le prénom, et le blocage couvre `join_live_duel`, `join_coop`, `duel_replay_opponents` et `claim_referral`.',
    siAbsente: 'Le filtre du pseudo reste contournable par une requête directe à l’API de la base, et un joueur bloqué peut encore rejoindre une salle par son code ou apparaître comme rival rejoué ; rien ne casse à l’écran.',
    sonde: { type: 'rpc', fn: 'pseudo_valide', args: { p_pseudo: 'abc' } },
  },
  {
    id: '622',
    fichier: '622_matieres_sport_business.sql',
    feature:
      'LE CURSUS SPORT BUSINESS DE L’ISG PARIS (23/11/2026) : 16 matières (une par bloc de la maquette de l’école) pour les classes « L1 sportbiz », « L2 sportbiz », « L3 sportbiz », générées depuis lib/superieur/cursus.ts par scripts/superieur-cursus-sql.mjs. Le même fichier s’exécute sur la base de Scolaria.',
    siAbsente: 'Un étudiant qui choisit « Sport Business (ISG) » à l’onboarding n’a aucune matière : Réviser est vide. Rien ne casse pour les autres classes.',
    sonde: { type: 'ligne', table: 'subjects', colonne: 'slug', valeur: 'sb-industrie-culture-sport' },
  },
  {
    id: '623',
    fichier: '623_sup_sport_business_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE SPORT BUSINESS (23/11/2026) : 24 chapitres, 24 cours rédigés avec cas pratique et 288 questions pour les 5 matières de « L1 sportbiz » (Industrie et culture du sport, Marketing et développement commercial, Management et enjeux professionnels, Création et digital, Anglais et prise de parole). Générée par scripts/seed-contenu.mjs depuis scripts/contenu/sup-sb-*-l1.mjs (Studuel) ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de L1 Sport Business affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 622.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '2f9896c4-6b5d-5373-a41a-b3b72193fdf1' },
  },
  {
    id: '624',
    fichier: '624_sup_sport_business_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE SPORT BUSINESS (23/11/2026) : 20 chapitres, 20 cours rédigés avec cas pratique et 240 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-sb-*-l2.mjs (Studuel) ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 622.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '27872bd4-13b4-5621-956e-deca21cb1ac7' },
  },
  {
    id: '625',
    fichier: '625_sup_sport_business_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE SPORT BUSINESS (23/11/2026) : 24 chapitres, 24 cours rédigés avec cas pratique et 288 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-sb-*-l3.mjs (Studuel) ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 622.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '77b1caec-2957-5f0a-bb83-9ec32d250f8a' },
  },
  {
    id: '626',
    fichier: '626_sac_recolte_jardin.sql',
    feature:
      'LA PROFONDEUR, 1/4 (25/11/2026) : le SAC (essences de six familles de matières en trois qualités, fleurs, insignes, poussière d’étoile), la RÉCOLTE (chaque révision fait tomber les essences de sa matière, plafonnée par jour), la fusion 3 → 1 et le change 2 → 1, et le JARDIN (quatre parcelles, une graine fleurit en 4 heures, à planter après avoir révisé). docs/CADRAGE-PROFONDEUR.md.',
    siAbsente:
      'Réviser ne fait tomber aucune essence, /atelier dit « très bientôt ». Rien ne casse : la Traque, les quêtes et l’XP continuent comme avant.',
    sonde: { type: 'rpc', fn: 'jardin_etat', args: {} },
  },
  {
    id: '627',
    fichier: '627_heros_elevation_reliques.sql',
    feature:
      'LA PROFONDEUR, 2/4 (25/11/2026) : chaque HÉROS a son niveau (1 à 60, nourri d’essences), ses cinq ÉLÉVATIONS (fleurs du jardin, insignes des profs) et son TALENT (1 à 6) ; les RELIQUES (quatre emplacements, 3 à 5 étoiles, six séries à bonus 2 et 4 pièces) s’équipent, se renforcent, se recyclent et se forgent. `atelier_etat` lit tout en une fois.',
    siAbsente:
      '/atelier dit « très bientôt » ; les combats de gardiens se jouent aux règles d’avant (rangs I à III, 10 à 18 PV). À passer APRÈS la 626.',
    sonde: { type: 'rpc', fn: 'atelier_etat', args: {} },
  },
  {
    id: '628',
    fichier: '628_gardiens_rangs_tour.sql',
    feature:
      'LA PROFONDEUR, 3/4 (25/11/2026) : les gardiens se combattent du RANG I au RANG V à la force du héros (butin d’insignes et de reliques, carnet de chasse), et LA TOUR ouvre douze étages par mois, trois étoiles chacun.',
    siAbsente:
      'La Traque garde son combat d’avant, sans choix de rang ni butin ; /tour et /chasse disent « très bientôt ». À passer APRÈS la 627.',
    sonde: { type: 'rpc', fn: 'tour_etat', args: {} },
  },
  {
    id: '629',
    fichier: '629_quetes_hebdo_saison_raid.sql',
    feature:
      'LA PROFONDEUR, 4/4 (25/11/2026) : les huit DÉFIS DE LA SEMAINE, le CARNET DE SAISON (30 paliers par mois, voie libre et voie Studuel+), le PROVISEUR DU MOIS (12 000 PV entamés par tout ce que fait l’élève, quatre butins, la part de chaque ami) et `profondeur_dus`, qui pose les pastilles du menu de l’arène.',
    siAbsente:
      '/saison dit « très bientôt » et le menu de l’arène n’a pas de pastille sur « La saison » ni « L’Atelier ». À passer APRÈS la 628.',
    sonde: { type: 'rpc', fn: 'profondeur_dus', args: {} },
  },
  {
    id: '630',
    fichier: '630_tableau_revision.sql',
    feature:
      'LE TABLEAU DE RÉVISION (25/11/2026) : en 3e, 1re et Terminale, les matières d’examen de l’élève avec leurs chapitres (en 1re : les textes de sa liste d’oral), la maîtrise qu’il se donne sur quatre degrés, et la liberté de renommer, supprimer, ajouter un chapitre ou une matière. /examen/tableau.',
    siAbsente: 'La ligne « Mon tableau de révision » de l’accueil Réviser mène à un écran « très bientôt ». Rien d’autre ne change.',
    sonde: { type: 'rpc', fn: 'tableau_revision_etat', args: { p_examen: 'brevet' } },
  },
  {
    id: '631',
    fichier: '631_matieres_superieur_vague_2.sql',
    feature:
      'LA VAGUE 2 DU SUPÉRIEUR (25/11/2026) : six licences de plus — Sciences de la vie, Informatique, Histoire, LEA anglais-espagnol, AES, Sociologie —, 54 matières pour les classes « L1 bio » à « L3 socio », générées depuis lib/superieur/cursus.ts par scripts/superieur-cursus-sql.mjs. Même fichier pour Studuel et Scolaria.',
    siAbsente: 'Un étudiant qui choisit l’une de ces six licences à l’onboarding n’a aucune matière : Réviser est vide. Rien ne casse pour les autres classes.',
    sonde: { type: 'ligne', table: 'subjects', colonne: 'slug', valeur: 'socio-theories' },
  },
  {
    id: '632',
    fichier: '632_sup_bio_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE — SCIENCES DE LA VIE (25/11/2026) : 28 chapitres, 28 cours rédigés avec cas pratique et 336 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-bio-*-l1.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'b9b3ae66-7dda-506b-9151-5b7e80249d26' },
  },
  {
    id: '633',
    fichier: '633_sup_info_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE — INFORMATIQUE (25/11/2026) : 20 chapitres, 20 cours rédigés avec cas pratique et 240 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-info-*-l1.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'ddc0ec1c-d60f-50e9-93a2-a44e8dbb547a' },
  },
  {
    id: '634',
    fichier: '634_sup_histoire_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE — HISTOIRE (25/11/2026) : 26 chapitres, 26 cours rédigés avec cas pratique et 312 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-hist-*-l1.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '591b5f0f-3ee6-53e4-9d51-92875309219a' },
  },
  {
    id: '635',
    fichier: '635_sup_lea_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE — LEA ANGLAIS-ESPAGNOL (25/11/2026) : 24 chapitres, 24 cours rédigés avec cas pratique et 288 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-lea-*-l1.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '7ba72f1a-e2a3-5c28-b857-6942c68518f3' },
  },
  {
    id: '636',
    fichier: '636_sup_aes_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE — AES (25/11/2026) : 20 chapitres, 20 cours rédigés avec cas pratique et 240 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-aes-*-l1.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '17db4613-d118-5f42-97a3-f2cda0979713' },
  },
  {
    id: '637',
    fichier: '637_sup_socio_l1.sql',
    feature:
      'LES COURS DE 1re ANNÉE — SOCIOLOGIE (25/11/2026) : 25 chapitres, 25 cours rédigés avec cas pratique et 300 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-socio-*-l1.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '42a4aa46-5b90-5f5c-ac1b-73c580789896' },
  },
  {
    id: '638',
    fichier: '638_defi_du_jour.sql',
    feature:
      'LE DÉFI DU JOUR (25/11/2026) : un prof par jour, la même grille de questions pour toute la classe, à force égale ; trois étoiles, essences de la famille du jour par étoile nouvelle, 3 gemmes tous les sept jours d’affilée (table defi_jour, RPC defi_jour_etat et defi_jour_valider). Le mutateur de la semaine, lui, ne demande aucune migration.',
    siAbsente: '/defi-du-jour dit « très bientôt ». Rien d’autre ne change. À passer APRÈS les 626 et 628.',
    sonde: { type: 'rpc', fn: 'defi_jour_etat', args: {} },
  },
  {
    id: '639',
    fichier: '639_sup_bio_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE — SCIENCES DE LA VIE (25/11/2026) : 37 chapitres, 37 cours rédigés avec cas pratique et 444 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-bio-*-l2.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'a440e924-86b1-55c8-bff5-3ec0a3ed71b4' },
  },
  {
    id: '640',
    fichier: '640_sup_info_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE — INFORMATIQUE (25/11/2026) : 35 chapitres, 35 cours rédigés avec cas pratique et 420 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-info-*-l2.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '242509eb-7077-50ef-865c-d81c919d8b73' },
  },
  {
    id: '641',
    fichier: '641_sup_bio_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE — SCIENCES DE LA VIE (25/11/2026) : 30 chapitres, 30 cours rédigés avec cas pratique et 360 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-bio-*-l3.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'edbb0e65-0160-5022-af26-6cb0b27b448e' },
  },
  {
    id: '642',
    fichier: '642_sup_info_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE — INFORMATIQUE (25/11/2026) : 34 chapitres, 34 cours rédigés avec cas pratique et 408 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-info-*-l3.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'ec74b9ed-dd57-545f-96e2-c21ab7af5f45' },
  },
  {
    id: '643',
    fichier: '643_sup_histoire_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE — HISTOIRE (25/11/2026) : 29 chapitres, 29 cours rédigés avec cas pratique et 348 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-hist-*-l2.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '72f4b9ea-0fb7-5ed6-b6db-87b55d72b09c' },
  },
  {
    id: '644',
    fichier: '644_sup_lea_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE — LEA ANGLAIS-ESPAGNOL (25/11/2026) : 25 chapitres, 25 cours rédigés avec cas pratique et 300 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-lea-*-l2.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '262c4f15-d069-5b05-a259-7e0e9b02e076' },
  },
  {
    id: '645',
    fichier: '645_sup_histoire_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE — HISTOIRE (25/11/2026) : 22 chapitres, 22 cours rédigés avec cas pratique et 264 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-hist-*-l3.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '162ecf0f-3391-5653-8f9f-c246fff1befa' },
  },
  {
    id: '646',
    fichier: '646_sup_lea_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE — LEA ANGLAIS-ESPAGNOL (25/11/2026) : 25 chapitres, 25 cours rédigés avec cas pratique et 300 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-lea-*-l3.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '1a6f7e21-8892-5226-9f9f-1b2fada1ed48' },
  },
  {
    id: '647',
    fichier: '647_sup_aes_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE — AES (25/11/2026) : 24 chapitres, 24 cours rédigés avec cas pratique et 288 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-aes-*-l2.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '08f5298f-7ea3-55d1-a263-20848687f55b' },
  },
  {
    id: '648',
    fichier: '648_sup_socio_l2.sql',
    feature:
      'LES COURS DE 2e ANNÉE — SOCIOLOGIE (25/11/2026) : 31 chapitres, 31 cours rédigés avec cas pratique et 372 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-socio-*-l2.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'e01478b3-3863-5197-920c-26560bb232c5' },
  },
  {
    id: '649',
    fichier: '649_sup_aes_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE — AES (25/11/2026) : 23 chapitres, 23 cours rédigés avec cas pratique et 276 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-aes-*-l3.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'e6fa657d-f6e2-5b24-81a6-f61ab27eeaac' },
  },
  {
    id: '650',
    fichier: '650_sup_socio_l3.sql',
    feature:
      'LES COURS DE 3e ANNÉE — SOCIOLOGIE (25/11/2026) : 26 chapitres, 26 cours rédigés avec cas pratique et 312 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/sup-socio-*-l3.mjs ; fichier IDENTIQUE dans les deux apps.',
    siAbsente: 'Les matières de cette année affichent le programme avec un cours générique et aucun quiz. À passer APRÈS la 631.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '83a7671c-44ba-5dcf-b83e-0ad5fcf13813' },
  },
  {
    id: '651',
    fichier: '651_abonnements_web_stripe.sql',
    feature:
      'STUDUEL+ SE PAIE SUR LE WEB (27/11/2026) : la table `abonnements` (une ligne par abonnement payé, fournisseur stripe puis revenuecat) et la RPC `abonnement_appliquer`, réservée à service_role, qui en déduit `profiles.subscription_tier` (retombe sur un octroi à la main encore valable) ; appelée par le webhook /api/stripe/webhook et la page /abonnement/retour.',
    siAbsente: 'Un paiement Stripe passe mais le compte reste gratuit : le webhook répond 500 et Stripe rejoue pendant trois jours.',
    sonde: { type: 'table', table: 'abonnements' },
  },
  {
    id: '652',
    fichier: '652_quiz_xp_par_reponse.sql',
    feature:
      'LE QUIZ PAIE CHAQUE RÉPONSE (30/11/2026, d’après Wilgo) : barème du quiz à 10 XP par bonne réponse et 5 par erreur (+10 si tout est juste, 120 au plus par partie, 300 par jour) dans `xp_activite_bareme` (6e colonne « par question ») et `xp_activite_plafond`, et `xp_quiz_reponse` pour l’écran.',
    siAbsente: 'Le quiz annonce +10 / +5 XP par réponse mais la base paie encore l’ancien barème : le bilan montre moins que l’animation.',
    sonde: { type: 'rpc', fn: 'xp_quiz_reponse', args: { p_juste: true } },
  },
  {
    id: '653',
    fichier: '653_questions_signalements.sql',
    feature:
      'SIGNALER UNE QUESTION (30/11/2026) : la table `question_signalements` (une par élève et par question) et la RPC `question_signaler` (30 par jour) ; lue par /admin/signalements-questions.',
    siAbsente: '« Signaler » sous une correction répond une erreur : rien n’arrive à l’admin.',
    sonde: { type: 'table', table: 'question_signalements' },
  },
  {
    id: '654',
    fichier: '654_concours_etablissements.sql',
    feature:
      'LE CONCOURS DES ÉTABLISSEMENTS (30/11/2026) : `etablissement_concours()` rend le classement de la semaine des élèves de mon établissement et celui des établissements du même niveau (XP de la semaine de ligue).',
    siAbsente: 'L’onglet « Établissement » des Amis affiche « Le classement n’est pas encore ouvert ».',
    sonde: { type: 'rpc', fn: 'etablissement_concours', args: {} },
  },
  {
    id: '655',
    fichier: '655_marcel_appel.sql',
    feature:
      'APPELER MARCEL (30/11/2026) : la table `marcel_appel_usage` (secondes d’appel par semaine) et les RPC `marcel_appel_etat` / `marcel_appel_decompter` (30 min par semaine pour Studuel+, 5 min d’essai une fois pour le gratuit).',
    siAbsente: '/marcel/appel dit « L’appel n’est pas encore ouvert » et le bouton Appeler reste grisé.',
    sonde: { type: 'table', table: 'marcel_appel_usage' },
  },
  {
    id: '656',
    fichier: '656_tour_matiere_du_mois.sql',
    feature:
      'LA TOUR DE LA MATIÈRE DU MOIS (03/12/2026) : la matière choisie pour le mois (`tour_matieres`, `tour_matiere_choisir`, un changement), trois paliers de quatre étages ouverts les 1er, 8 et 15, le coffre d’un palier au perfect (`tour_coffres`, `tour_coffre_ouvrir`), `tour_valider` et `tour_etat` réécrites.',
    siAbsente: 'La Tour reste celle de la 628 : tout le programme, aucun palier par semaine, aucun coffre.',
    sonde: { type: 'table', table: 'tour_matieres' },
  },
  {
    id: '661',
    fichier: '661_primaire_cm2_maths.sql',
    feature:
      'LE PRIMAIRE — MATHS CM2 (08/12/2026) : 29 chapitres, 29 cours rédigés et illustrés, 348 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CM2 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '7af7c2e5-938c-504e-9061-1bd57a1e26e3' },
  },
  {
    id: '662',
    fichier: '662_primaire_cm2_francais.sql',
    feature:
      'LE PRIMAIRE — FRANÇAIS CM2 (08/12/2026) : 22 chapitres, 22 cours rédigés et illustrés, 264 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CM2 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '502e03fd-a0f6-5679-a832-5373e370d4d2' },
  },
  {
    id: '663',
    fichier: '663_primaire_cm1_maths.sql',
    feature:
      'LE PRIMAIRE — MATHS CM1 (08/12/2026) : 34 chapitres, 34 cours rédigés et illustrés, 408 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CM1 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '69105d41-48b2-5c2a-beff-996f3171b45b' },
  },
  {
    id: '664',
    fichier: '664_primaire_cm1_francais.sql',
    feature:
      'LE PRIMAIRE — FRANÇAIS CM1 (08/12/2026) : 23 chapitres, 23 cours rédigés et illustrés, 276 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CM1 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '7f9ef6aa-9151-537d-bbf8-17d8b49b1834' },
  },
  {
    id: '665',
    fichier: '665_primaire_cp_maths.sql',
    feature:
      'LE PRIMAIRE — MATHS CP (08/12/2026) : 22 chapitres, 22 cours rédigés et illustrés, 264 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CP n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'd45fc677-4fd6-5351-b0e8-4cdb83a32b4a' },
  },
  {
    id: '666',
    fichier: '666_primaire_cp_francais.sql',
    feature:
      'LE PRIMAIRE — FRANÇAIS CP (08/12/2026) : 16 chapitres, 16 cours rédigés et illustrés, 192 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CP n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '0b883757-a9a6-59b5-8041-80900f72a29f' },
  },
  {
    id: '667',
    fichier: '667_primaire_ce1_francais.sql',
    feature:
      'LE PRIMAIRE — FRANÇAIS CE1 (08/12/2026) : 19 chapitres, 19 cours rédigés et illustrés, 228 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CE1 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '5c185421-4dac-5846-96e9-b79ae59179a1' },
  },
  {
    id: '668',
    fichier: '668_primaire_ce1_maths.sql',
    feature:
      'LE PRIMAIRE — MATHS CE1 (08/12/2026) : 24 chapitres, 24 cours rédigés et illustrés, 288 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CE1 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '8e05bd6a-b444-5d82-8f00-562194e182d4' },
  },
  {
    id: '669',
    fichier: '669_primaire_ce2_maths.sql',
    feature:
      'LE PRIMAIRE — MATHS CE2 (08/12/2026) : 26 chapitres, 26 cours rédigés et illustrés, 312 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CE2 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '33cc7227-3fb9-504f-9a6a-b861f6f8c86c' },
  },
  {
    id: '670',
    fichier: '670_primaire_ce2_francais.sql',
    feature:
      'LE PRIMAIRE — FRANÇAIS CE2 (08/12/2026) : 20 chapitres, 20 cours rédigés et illustrés, 240 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CE2 n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '148cd656-8f68-505b-9001-52f6cd494e8f' },
  },
  {
    id: '671',
    fichier: '671_primaire_cp_decouverte.sql',
    feature:
      'LE PRIMAIRE — SCIENCES, HISTOIRE-GÉO, ANGLAIS, EMC CP (08/12/2026) : 19 chapitres, 19 cours rédigés et illustrés, 228 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CP n’a ni cours ni quiz dans ces matières.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '0d181fa3-5ce1-5548-871f-e0c6bfb1f042' },
  },
  {
    id: '672',
    fichier: '672_primaire_ce1_decouverte.sql',
    feature:
      'LE PRIMAIRE — SCIENCES, HISTOIRE-GÉO, ANGLAIS, EMC CE1 (08/12/2026) : 21 chapitres, 21 cours rédigés et illustrés, 252 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CE1 n’a ni cours ni quiz dans ces matières.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '4aa56407-f5f1-57c5-a9fa-1fc682b08b3d' },
  },
  {
    id: '673',
    fichier: '673_primaire_ce2_decouverte.sql',
    feature:
      'LE PRIMAIRE — SCIENCES, HISTOIRE-GÉO, ANGLAIS, EMC CE2 (08/12/2026) : 24 chapitres, 24 cours rédigés et illustrés, 288 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CE2 n’a ni cours ni quiz dans ces matières.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: 'e38cc1bc-1af8-519d-93b4-fcf4a913b9a8' },
  },
  {
    id: '674',
    fichier: '674_primaire_cm1_decouverte.sql',
    feature:
      'LE PRIMAIRE — SCIENCES, HISTOIRE-GÉO, ANGLAIS, EMC CM1 (08/12/2026) : 33 chapitres, 33 cours rédigés et illustrés, 396 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CM1 n’a ni cours ni quiz dans ces matières.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '721dc428-29ba-5b7b-8aff-73faff92b6c3' },
  },
  {
    id: '675',
    fichier: '675_primaire_cm2_decouverte.sql',
    feature:
      'LE PRIMAIRE — SCIENCES, HISTOIRE-GÉO, ANGLAIS, EMC CM2 (08/12/2026) : 32 chapitres, 32 cours rédigés et illustrés, 384 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève de CM2 n’a ni cours ni quiz dans ces matières.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '9c15d79d-296d-5b69-895b-44eb052f27f7' },
  },
  {
    id: '676',
    fichier: '676_primaire_arts_musique.sql',
    feature:
      'LE PRIMAIRE — ARTS PLASTIQUES ET MUSIQUE, DU CP AU CM2 (08/12/2026) : 20 chapitres, 20 cours rédigés et illustrés, 240 questions, générés par scripts/seed-contenu.mjs depuis scripts/contenu/.',
    siAbsente: 'Un élève du primaire n’a ni cours ni quiz dans cette matière.',
    sonde: { type: 'ligne', table: 'chapters', colonne: 'id', valeur: '3d71e419-4049-5714-a3f7-64abed624103' },
  },
  {
    id: '677',
    fichier: '677_duel_toutes_matieres.sql',
    feature:
      'LE DUEL CLASSÉ DANS TOUTES LES MATIÈRES (08/12/2026) — `game_catalog` (238) connaît le duel (`programme`) de chaque matière : la roulette de l’arène propose tout le programme de la classe (`lib/defi/duel-matieres`).',
    siAbsente:
      'Le duel se joue dans ces matières (sciences, EMC, philosophie, SES…), mais `apply_game_trophies` refuse ses trophées.',
    // Non sondable à la clé anonyme. Contrôle à la main :
    //   select count(*) from public.game_catalog where game_id = 'programme';  → une par matière
    sonde: null,
  },
  {
    id: '678',
    fichier: '678_jeux_primaire.sql',
    feature:
      'LES JEUX DU PRIMAIRE (09/12/2026) — `game_catalog` (238) et `mode_catalog` (355) connaissent les dix-sept jeux du CP au CM2 (`SALONS_PRIMAIRE`, lib/jeux/catalog).',
    siAbsente:
      'Les jeux se jouent et gardent leurs étoiles, mais `apply_game_trophies` refuse leurs trophées et leurs scores ne se classent pas.',
    // Non sondable à la clé anonyme. Contrôle à la main :
    //   select count(*) from public.game_catalog where game_id in ('marchande', 'memory');  → 2
    sonde: null,
  },
] as const

/** Verdict d'une sonde exécutée. */
export type Verdict = 'vivante' | 'eteinte' | 'non-sondable' | 'remplacee'

/**
 * « permission denied for table … » — la relation EXISTE, la clé anon n'y a
 * simplement pas accès. Postgres (et donc PostgREST) rend ce code AVANT de
 * regarder la moindre policy RLS : c'est le GRANT qui manque, pas la table.
 * À distinguer absolument de 42P01 / PGRST205, qui disent « relation absente ».
 */
export const PERMISSION_DENIED = '42501'

/**
 * Interprète le retour Supabase d'une sonde. `rows` ne sert qu'aux sondes de
 * type 'ligne' (présence de données) ; pour les autres, seule l'erreur compte —
 * une table sous RLS répond « 0 ligne » sans erreur, et c'est bien « vivante ».
 */
export function interpreterSonde(
  sonde: Sonde,
  erreur: { code?: string; message?: string } | null,
  rows: number,
): Verdict {
  if (sonde.type === 'ligne-absente') {
    // L'INVERSE de la sonde 'ligne' : ici, trouver la ligne est un ÉCHEC.
    //   lecture refusée (42501) → on ne voit rien, donc on ne conclut rien
    //   aucune ligne             → elle a été supprimée : migration passée
    //   une ligne                → elle est toujours là : migration NON passée
    if (erreur?.code === PERMISSION_DENIED) return 'non-sondable'
    if (erreur) return 'non-sondable'
    return rows === 0 ? 'vivante' : 'eteinte'
  }
  if (sonde.type === 'table-absente') {
    // L'INVERSE de la sonde 'table' : ici, une relation qui répond est un
    // ÉCHEC — et un accès refusé aussi, puisqu'il prouve qu'elle existe.
    //   42P01 / PGRST205 → la relation n'existe plus : migration passée
    //   pas d'erreur      → elle répond encore : migration NON passée
    //   42501             → elle existe, fermée à l'anon : NON passée
    //   autre erreur      → on ne sait pas
    if (!erreur) return 'eteinte'
    if (erreur.code === '42P01' || erreur.code === 'PGRST205') return 'vivante'
    if (erreur.code === PERMISSION_DENIED) return 'eteinte'
    return 'non-sondable'
  }
  if (sonde.type === 'rpc-ferme') {
    // L'INVERSE de la sonde 'rpc' : ici, une réponse est un ÉCHEC.
    //   42501    = la fonction existe, l'accès anon est fermé → migration passée
    //   PGRST202 = elle n'est pas exposée du tout → fermée aussi (la migration
    //              qui la crée n'a pas tourné : sans fonction, pas de porte)
    //   pas d'erreur = un VISITEUR l'exécute → migration NON passée
    return erreur?.code === PERMISSION_DENIED || erreur?.code === 'PGRST202'
      ? 'vivante'
      : 'eteinte'
  }
  if (sonde.type === 'rpc') {
    // PGRST202 = « fonction introuvable ». Tout AUTRE retour (y compris une
    // erreur « not authenticated ») prouve que la fonction est déployée.
    return erreur?.code === 'PGRST202' ? 'eteinte' : 'vivante'
  }
  // 42501 = « permission denied ». La relation EXISTE — on n'a simplement pas
  // le droit de la lire à la clé anon.
  //
  // C'EST LA CORRECTION DU 26/08/2026, ET ELLE COMPTE. Toute erreur était
  // jusqu'ici lue comme « éteinte », si bien que la sonde déclarait mortes
  // exactement les migrations dont les tables sont les mieux protégées :
  // `push_send_log` (journal d'envoi), `ai_call_attempts` (quota IA) et
  // `subscription_interest` (intentions de paiement) n'accordent aucun GRANT à
  // `anon` — par conception, et c'est très bien ainsi. Les trois étaient en
  // base depuis des semaines et la sonde les donnait éteintes ; l'audit qui
  // s'appuyait dessus en a tiré deux priorités « P0 » imaginaires, dont une
  // fuite d'argent inexistante.
  //
  // Un instrument qui se trompe SUR LES SUJETS SENSIBLES est pire qu'une
  // absence d'instrument : il donne la confiance en prime de l'erreur.
  if (erreur?.code === PERMISSION_DENIED) {
    // Nuance sur la sonde 'ligne' : elle ne demande pas « la table existe-t-elle »
    // mais « cette ligne y est-elle ». Un accès refusé ne répond pas à cette
    // question-là — on ne voit rien, donc on ne conclut rien.
    return sonde.type === 'ligne' ? 'non-sondable' : 'vivante'
  }
  if (erreur) return 'eteinte'
  if (sonde.type === 'ligne') return rows > 0 ? 'vivante' : 'eteinte'
  return 'vivante'
}

/** Les migrations restant à exécuter, dans l'ordre, d'après les verdicts. */
export function restantes(
  verdicts: ReadonlyMap<string, Verdict>,
): MigrationSante[] {
  return MIGRATIONS_SANTE.filter((m) => {
    // Remplacée = son contenu a été retiré à dessein : ne se rejoue JAMAIS,
    // quel que soit le verdict qu'on lui prête.
    if (m.remplaceePar) return false
    const v = verdicts.get(m.id)
    // Non sondable = à rejouer par sécurité (idempotent) tant qu'une voisine
    // est éteinte ; sondée vivante = rien à faire.
    return v !== 'vivante' && v !== 'remplacee'
  })
}
