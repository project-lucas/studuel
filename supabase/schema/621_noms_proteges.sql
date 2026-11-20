-- =============================================================================
-- 621 — Les noms protégés, et le blocage étendu aux salles (20/11/2026)
--
-- Relecture de sécurité des migrations 619 et 620. Deux trous, fermés ici.
--
-- A. LE PSEUDO ET LE PRÉNOM S'ÉCRIVAIENT SANS FILTRE PAR L'API. Les migrations
--    003 à 016 (`full_name`) et 200 (`gamertag`) donnent à l'élève le droit
--    d'écrire ces deux colonnes : avec son propre jeton, une requête directe à
--    l'API de la base posait n'importe quel pseudo, sans passer par le filtre
--    de l'application (lib/moderation/pseudo.ts). Or ces deux noms sont VUS
--    des autres joueurs (ligue, amis, duels).
--      · Le droit d'écrire `gamertag` et `full_name` est RETIRÉ à l'élève.
--        Le pseudo s'écrit désormais par l'action serveur, après le filtre,
--        avec la clé de service (lib/supabase/service-server.ts) ; le prénom
--        ne s'écrit qu'à l'inscription (`handle_new_user`, 361).
--      · Un déclencheur sur `profiles`, qui ne dépend d'aucune liste de mots :
--        le pseudo doit tenir en 3 à 16 caractères de l'alphabet latin
--        (lettres, chiffres, espace, tiret, underscore), sinon l'écriture est
--        REFUSÉE ; le prénom est NETTOYÉ (tout caractère hors lettres latines,
--        espace, tiret, apostrophe est retiré ; coupé à 60) — nettoyé et non
--        refusé, parce qu'un refus ici empêcherait de créer le compte (une
--        inscription Google au nom écrit dans un autre alphabet arrive sans
--        prénom : l'app affiche « Élève »).
--      · La liste des lettres est `lettres_latines()`. C'est LA MÊME que
--        LETTRES_LATINES de lib/moderation/alphabet.ts : un test
--        (lib/moderation/alphabet.test.ts) casse si les deux divergent.
--      · Les pseudos et prénoms déjà en base ne sont pas revus : le
--        déclencheur ne regarde qu'une valeur qui CHANGE. `joueur_moderer`
--        (619, remise à NULL) et la suppression de compte (596) passent.
--    ⚠️ Rejouer 003, 007, 008, 010, 016 ou 200 REDONNE le droit retiré ici :
--    rejouer alors cette migration ensuite.
--
-- B. LE BLOCAGE (619) NE COUVRAIT NI LES SALLES NI LES RIVAUX REJOUÉS. Les
--    fonctions ci-dessous sont RECOPIÉES À L'IDENTIQUE de leur dernière
--    définition, plus une seule vérification `joueur_blocage_existe` :
--      · `join_live_duel` (046) et `join_coop` (080) : un joueur bloqué (ou
--        qui a bloqué l'hôte) ne rejoint plus la salle par son code — même
--        réponse que « salle introuvable » (NULL), il n'apprend rien ;
--      · `duel_replay_opponents` (374) : les traces d'un joueur bloqué (dans
--        un sens ou l'autre) ne sont plus proposées comme rival ;
--      · `claim_referral` (183) : pas de parrainage — donc pas de gemmes —
--        entre deux joueurs dont l'un a bloqué l'autre (réponse 'not_found').
--
-- Rien ne casse sans elle : le pseudo s'écrit comme avant (le filtre de
-- l'application reste contournable par l'API), et un joueur bloqué peut encore
-- rejoindre une salle par son code.
-- APRÈS elle : `SUPABASE_SERVICE_ROLE_KEY` doit être définie sur le serveur
-- (elle l'est déjà pour les notifications), sinon changer de pseudo répond
-- « en pause ».
-- PRÉREQUIS : 619 (joueur_blocage_existe), 046, 080, 183, 374, 200, 361.
-- IDEMPOTENTE. À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- =============================================================================

-- La 619 d'abord : sans elle, rien de ce qui suit ne peut être créé.
DO $$
BEGIN
  IF to_regprocedure('public.joueur_blocage_existe(uuid, uuid)') IS NULL THEN
    RAISE EXCEPTION 'Migration 621 : execute d''abord 619_signaler_bloquer_joueur.sql';
  END IF;
END;
$$;

-- -----------------------------------------------------------------------------
-- A1. L'alphabet. La même chaîne que LETTRES_LATINES (lib/moderation/alphabet.ts).
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.lettres_latines()
RETURNS TEXT
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿŒœ'::text;
$$;

REVOKE ALL ON FUNCTION public.lettres_latines() FROM PUBLIC, anon, authenticated;
-- `pseudo_valide` (ci-dessous) est ouverte à l'élève et n'est PAS « SECURITY
-- DEFINER » : elle appelle `lettres_latines` avec SES droits. Sans ce GRANT,
-- elle répond « permission denied for function lettres_latines » (42501).
GRANT EXECUTE ON FUNCTION public.lettres_latines() TO authenticated;

-- Un pseudo bien formé : 3 à 16 caractères, lettres latines, chiffres, espace,
-- underscore, tiret (AUTRES_PSEUDO de lib/moderation/alphabet.ts). `translate`
-- retire tout ce qui est permis : s'il reste quelque chose, c'est interdit.
CREATE OR REPLACE FUNCTION public.pseudo_valide(p_pseudo TEXT)
RETURNS BOOLEAN
LANGUAGE sql
IMMUTABLE
SET search_path = public
AS $$
  SELECT p_pseudo IS NOT NULL
     AND char_length(p_pseudo) BETWEEN 3 AND 16
     AND translate(p_pseudo, public.lettres_latines() || '0123456789 _-', '') = '';
$$;

REVOKE ALL ON FUNCTION public.pseudo_valide(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.pseudo_valide(TEXT) TO authenticated;

-- -----------------------------------------------------------------------------
-- A2. Le déclencheur de `profiles` : seulement quand le nom CHANGE.
--     SECURITY DEFINER, comme les déclencheurs de la 619 : un déclencheur
--     s'exécute avec les droits de CELUI QUI ÉCRIT la ligne. Sans cela, chaque
--     écriture de l'élève sur son profil (avatar, classe, accord IA, fin de
--     l'onboarding…) échouait en 42501 dès la déclaration de `v_permis`,
--     `lettres_latines` et `pseudo_valide` n'étant pas ouvertes à tous les
--     rôles. Mesuré sur un Postgres réel avant correction.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.profiles_noms_propres()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  -- AUTRES_PRENOM de lib/moderation/alphabet.ts : espace, tiret, apostrophe
  -- droite, apostrophe courbe (U+2019).
  v_permis TEXT := public.lettres_latines() || ' -''' || chr(8217);
  v_nom    TEXT;
BEGIN
  IF NEW.full_name IS NOT NULL
     AND (TG_OP = 'INSERT' OR NEW.full_name IS DISTINCT FROM OLD.full_name) THEN
    -- Le `translate` intérieur rend les caractères INTERDITS du nom ; celui du
    -- dehors les retire. Nettoyé, jamais refusé : voir l'en-tête.
    v_nom := translate(NEW.full_name, translate(NEW.full_name, v_permis, ''), '');
    v_nom := left(btrim(regexp_replace(v_nom, ' +', ' ', 'g')), 60);
    NEW.full_name := NULLIF(btrim(v_nom), '');
  END IF;

  IF NEW.gamertag IS NOT NULL
     AND (TG_OP = 'INSERT' OR NEW.gamertag IS DISTINCT FROM OLD.gamertag)
     AND NOT public.pseudo_valide(NEW.gamertag) THEN
    RAISE EXCEPTION 'pseudo_invalide' USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.profiles_noms_propres() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS profiles_noms_propres ON public.profiles;
CREATE TRIGGER profiles_noms_propres
  BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.profiles_noms_propres();

-- -----------------------------------------------------------------------------
-- A3. L'élève n'écrit plus ni son pseudo ni son prénom lui-même.
-- -----------------------------------------------------------------------------
REVOKE UPDATE (gamertag, full_name) ON public.profiles FROM PUBLIC, anon, authenticated;

-- -----------------------------------------------------------------------------
-- B1. join_live_duel — recopie de la 046, plus le blocage.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.join_live_duel(p_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_duel public.live_duels%ROWTYPE;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;

  SELECT * INTO v_duel FROM public.live_duels WHERE id = p_id FOR UPDATE;
  IF v_duel.id IS NULL THEN RETURN NULL; END IF;
  IF v_duel.host_id = v_user THEN RETURN NULL; END IF; -- pas contre soi-même
  -- 621 : bloqué dans un sens ou l'autre → comme une salle introuvable.
  IF public.joueur_blocage_existe(v_user, v_duel.host_id) THEN RETURN NULL; END IF;
  IF v_duel.status <> 'waiting' OR v_duel.guest_id IS NOT NULL THEN
    RETURN NULL; -- déjà rejointe
  END IF;

  UPDATE public.live_duels
     SET guest_id = v_user, status = 'active'
   WHERE id = p_id;

  RETURN jsonb_build_object(
    'id', v_duel.id,
    'host_id', v_duel.host_id,
    'subject', v_duel.subject,
    'seed', v_duel.seed,
    'question_ids', to_jsonb(v_duel.question_ids)
  );
END;
$$;

-- Droits inchangés : CREATE OR REPLACE garde ceux de la définition d’origine.

-- -----------------------------------------------------------------------------
-- B2. join_coop — recopie de la 080, plus le blocage.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.join_coop(p_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_sess public.coop_sessions%ROWTYPE;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;

  SELECT * INTO v_sess FROM public.coop_sessions WHERE id = p_id FOR UPDATE;
  IF v_sess.id IS NULL THEN RETURN NULL; END IF;
  IF v_sess.host_id = v_user THEN RETURN NULL; END IF;
  -- 621 : bloqué dans un sens ou l'autre → comme une salle introuvable.
  IF public.joueur_blocage_existe(v_user, v_sess.host_id) THEN RETURN NULL; END IF;
  IF v_sess.status <> 'waiting' OR v_sess.guest_id IS NOT NULL THEN
    RETURN NULL;
  END IF;

  UPDATE public.coop_sessions
     SET guest_id = v_user, status = 'active'
   WHERE id = p_id;

  RETURN jsonb_build_object(
    'id', v_sess.id,
    'host_id', v_sess.host_id,
    'subject', v_sess.subject,
    'seed', v_sess.seed,
    'question_ids', to_jsonb(v_sess.question_ids)
  );
END;
$$;

-- Droits inchangés : CREATE OR REPLACE garde ceux de la définition d’origine.

-- -----------------------------------------------------------------------------
-- B3. duel_replay_opponents — recopie de la 374 (la dernière définition : elle
--     rend aussi `created_at`, et ne filtre plus sur la longueur de la trace),
--     plus le blocage. DROP puis CREATE, comme la 374 : un CREATE OR REPLACE
--     échoue si le type de retour diffère de celui en base.
-- -----------------------------------------------------------------------------
DROP FUNCTION IF EXISTS public.duel_replay_opponents(TEXT, INTEGER);
CREATE FUNCTION public.duel_replay_opponents(
  p_subject_slug TEXT,
  p_limit INTEGER DEFAULT 40
)
RETURNS TABLE (
  replay_id  UUID,
  user_id    UUID,
  name       TEXT,
  avatar     JSONB,
  trophies   INTEGER,
  score      INTEGER,
  steps      JSONB,
  created_at TIMESTAMPTZ
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH moi AS (
    SELECT grade_level FROM public.profiles WHERE id = auth.uid()
  )
  SELECT
    r.id,
    r.user_id,
    COALESCE(NULLIF(split_part(p.full_name, ' ', 1), ''), 'Un élève') AS name,
    COALESCE(p.avatar, '{}'::jsonb) AS avatar,
    r.trophies,
    r.score,
    r.steps,
    r.created_at
  FROM public.duel_replays r
  JOIN public.profiles p ON p.id = r.user_id
  JOIN moi ON moi.grade_level IS NOT DISTINCT FROM p.grade_level
  WHERE r.subject_slug = p_subject_slug
    AND r.user_id <> auth.uid()
    -- 621 : jamais la trace d'un joueur bloqué (dans un sens ou l'autre).
    AND NOT EXISTS (
      SELECT 1 FROM public.joueur_blocages b
       WHERE (b.bloqueur_id = auth.uid() AND b.bloque_id = r.user_id)
          OR (b.bloqueur_id = r.user_id AND b.bloque_id = auth.uid())
    )
  ORDER BY r.created_at DESC
  LIMIT GREATEST(1, LEAST(p_limit, 200));
$$;

REVOKE ALL ON FUNCTION public.duel_replay_opponents(TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.duel_replay_opponents(TEXT, INTEGER) TO authenticated;

-- -----------------------------------------------------------------------------
-- B4. claim_referral — recopie de la 183, plus le blocage.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.claim_referral(p_code TEXT)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user     UUID := auth.uid();
  v_referrer UUID;
  v_created  TIMESTAMPTZ;
BEGIN
  IF v_user IS NULL THEN RETURN 'not_found'; END IF;

  -- Déjà parrainé : c'est définitif.
  IF EXISTS (SELECT 1 FROM public.referrals WHERE referee_id = v_user) THEN
    RETURN 'already';
  END IF;

  SELECT created_at INTO v_created FROM public.profiles WHERE id = v_user;

  -- Profil pas encore créé : le trigger qui le fabrique depuis auth.users n'a
  -- pas fini. On répond 'error' et NON 'too_late' — c'est le seul verdict que
  -- l'app considère comme réessayable, donc le seul qui préserve le cookie du
  -- parrain. Répondre 'too_late' ici perdrait silencieusement le parrainage.
  IF v_created IS NULL THEN RETURN 'error'; END IF;

  IF v_created < now() - INTERVAL '7 days' THEN
    RETURN 'too_late';
  END IF;

  SELECT id INTO v_referrer FROM public.profiles
   WHERE friend_code = upper(trim(p_code));
  IF v_referrer IS NULL THEN RETURN 'not_found'; END IF;
  IF v_referrer = v_user THEN RETURN 'self'; END IF;

  -- 621 : pas de parrainage (ni de gemmes, ni d'amitié) entre deux joueurs
  -- dont l'un a bloqué l'autre. Même réponse qu'un code inconnu.
  IF public.joueur_blocage_existe(v_user, v_referrer) THEN RETURN 'not_found'; END IF;

  INSERT INTO public.referrals (referee_id, referrer_id)
  VALUES (v_user, v_referrer);

  -- Le parrainage crée aussi une RELATION acceptée : le filleul arrive avec au
  -- moins un ami, ce qui est tout l'intérêt. Il n'entre PAS dans le squad du
  -- parrain — c'est un choix explicite, pas une conséquence de l'invitation.
  -- `ON CONFLICT` ne suffirait pas : la clé primaire est le COUPLE ORDONNÉ
  -- (requester, addressee), donc une amitié déjà enregistrée dans l'autre sens
  -- ne déclencherait aucun conflit et on créerait un doublon miroir. On teste
  -- donc les deux sens explicitement.
  IF NOT EXISTS (
    SELECT 1 FROM public.friendships
     WHERE (requester_id = v_referrer AND addressee_id = v_user)
        OR (requester_id = v_user AND addressee_id = v_referrer)
  ) THEN
    INSERT INTO public.friendships (requester_id, addressee_id, status)
    VALUES (v_referrer, v_user, 'accepted');
  END IF;

  RETURN 'claimed';
END;
$$;

-- Droits inchangés : CREATE OR REPLACE garde ceux de la définition d’origine.
