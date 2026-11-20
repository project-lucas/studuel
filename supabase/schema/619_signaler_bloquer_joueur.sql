-- =============================================================================
-- 619 — Signaler et bloquer un joueur (20/11/2026)
--
-- Les pseudos et les avatars sont vus par les autres joueurs (ligue, amis,
-- duels) : c'est du contenu créé par les utilisateurs. La règle 1.2 de
-- l'App Store exige, SANS QUITTER L'APP, de pouvoir signaler un contenu
-- choquant et bloquer un joueur — et les CGU (§3) promettent déjà « Signale-le
-- dans l'app ». Rien de tout cela n'existait.
--
--   · `joueur_signalements` : une ligne par signalement — qui signale, qui est
--     signalé, la raison (pseudo · avatar · comportement · autre), un détail
--     facultatif, et une COPIE du pseudo, du prénom et du portrait tels qu'ils
--     étaient vus (le joueur peut les changer avant que l'admin ne relise).
--   · `joueur_signaler(...)` : la SEULE porte d'écriture, élève connecté,
--     bornée à 10 signalements par élève et par jour, un seul par joueur et
--     par raison dans la journée. Rend 'ok' · 'deja' · 'trop' · 'invalide' ·
--     'anonyme'.
--   · Lecture, traitement, suppression : l'admin seul
--     (/admin/signalements-joueurs). `joueur_moderer(joueur, 'pseudo' |
--     'avatar')` : l'admin retire le pseudo ou l'avatar signalé.
--   · `joueur_blocages` : (bloqueur, bloqué). Lisible par le bloqueur seul ;
--     écrit par `joueur_bloquer` / `joueur_debloquer` seulement.
--   · `joueur_bloquer(p_cible)` : pose le blocage, RETIRE l'amitié et les
--     demandes d'ami entre les deux, et les défis encore sans réponse. Le
--     joueur bloqué n'est prévenu de rien.
--   · Deux déclencheurs ferment la porte au retour : aucune ligne de
--     `friendships` ni de `duels` ne s'écrit entre deux joueurs dont l'un a
--     bloqué l'autre (l'insertion est ignorée en silence : le bloqué voit
--     « demande envoyée », rien n'arrive). Les fonctions d'amitié et de duel
--     existantes (019, 163, 169, 173, 558) ne sont PAS redéfinies.
--   · `mes_blocages()` : la liste du bloqueur, avec le prénom et le pseudo
--     (pour « Joueurs bloqués » de Mon compte).
--   · ON DELETE CASCADE partout : un compte supprimé (596) emporte ses
--     signalements, ceux qui le visent et ses blocages.
--
-- Rien ne casse sans elle : « Signaler » et « Bloquer » répondent « bientôt
-- disponible », la liste des joueurs bloqués n'est pas montrée.
-- PRÉREQUIS : 019 (friendships, duels), 028 (is_admin), 082 (avatar), 200 (gamertag).
-- IDEMPOTENTE. À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. joueur_signalements
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.joueur_signalements (
  id         BIGSERIAL PRIMARY KEY,
  cree_le    TIMESTAMPTZ NOT NULL DEFAULT now(),
  auteur_id  UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  cible_id   UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  raison     TEXT NOT NULL CHECK (raison IN ('pseudo', 'avatar', 'comportement', 'autre')),
  detail     TEXT NOT NULL DEFAULT '' CHECK (char_length(detail) <= 500),
  pseudo     TEXT NOT NULL DEFAULT '' CHECK (char_length(pseudo) <= 80),
  nom        TEXT NOT NULL DEFAULT '' CHECK (char_length(nom) <= 80),
  portrait   TEXT NOT NULL DEFAULT '' CHECK (char_length(portrait) <= 200),
  traite_le  TIMESTAMPTZ,
  CHECK (auteur_id <> cible_id)
);
CREATE INDEX IF NOT EXISTS joueur_signalements_cree_le_idx ON public.joueur_signalements (cree_le DESC);
CREATE INDEX IF NOT EXISTS joueur_signalements_auteur_recent_idx ON public.joueur_signalements (auteur_id, cree_le DESC);
CREATE INDEX IF NOT EXISTS joueur_signalements_cible_idx ON public.joueur_signalements (cible_id);

ALTER TABLE public.joueur_signalements ENABLE ROW LEVEL SECURITY;

-- L'admin lit, marque traité, supprime ; l'élève n'a aucun accès direct.
DROP POLICY IF EXISTS "joueur_signalements_lecture_admin" ON public.joueur_signalements;
CREATE POLICY "joueur_signalements_lecture_admin" ON public.joueur_signalements
  FOR SELECT TO authenticated
  USING ((SELECT public.is_admin()));

DROP POLICY IF EXISTS "joueur_signalements_maj_admin" ON public.joueur_signalements;
CREATE POLICY "joueur_signalements_maj_admin" ON public.joueur_signalements
  FOR UPDATE TO authenticated
  USING ((SELECT public.is_admin()))
  WITH CHECK ((SELECT public.is_admin()));

DROP POLICY IF EXISTS "joueur_signalements_suppression_admin" ON public.joueur_signalements;
CREATE POLICY "joueur_signalements_suppression_admin" ON public.joueur_signalements
  FOR DELETE TO authenticated
  USING ((SELECT public.is_admin()));

REVOKE ALL ON public.joueur_signalements FROM PUBLIC, anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.joueur_signalements TO authenticated;

-- -----------------------------------------------------------------------------
-- 2. joueur_signaler : 'ok' · 'deja' · 'trop' · 'invalide' · 'anonyme'
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.joueur_signaler(
  p_cible  UUID,
  p_raison TEXT,
  p_detail TEXT
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid     UUID := (SELECT auth.uid());
  v_p       public.profiles%ROWTYPE;
  v_du_jour INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN 'anonyme'; END IF;
  -- Un signalement à la fois par élève : deux appels lancés en même temps ne
  -- peuvent pas compter chacun « 9 » et dépasser la limite du jour.
  PERFORM pg_advisory_xact_lock(hashtext('joueur_signaler:' || v_uid::text));
  IF p_cible IS NULL OR p_cible = v_uid
     OR COALESCE(p_raison, '') NOT IN ('pseudo', 'avatar', 'comportement', 'autre') THEN
    RETURN 'invalide';
  END IF;

  SELECT * INTO v_p FROM public.profiles WHERE id = p_cible;
  IF v_p.id IS NULL THEN RETURN 'invalide'; END IF;

  -- Un seul signalement par joueur et par raison dans la journée.
  IF EXISTS (
    SELECT 1 FROM public.joueur_signalements
     WHERE auteur_id = v_uid AND cible_id = p_cible AND raison = p_raison
       AND cree_le > now() - interval '1 day'
  ) THEN
    RETURN 'deja';
  END IF;

  SELECT count(*) INTO v_du_jour
    FROM public.joueur_signalements
   WHERE auteur_id = v_uid AND cree_le > now() - interval '1 day';
  IF v_du_jour >= 10 THEN RETURN 'trop'; END IF;

  INSERT INTO public.joueur_signalements (auteur_id, cible_id, raison, detail, pseudo, nom, portrait)
  VALUES (
    v_uid,
    p_cible,
    p_raison,
    left(btrim(COALESCE(p_detail, '')), 500),
    left(COALESCE(v_p.gamertag, ''), 80),
    left(split_part(COALESCE(NULLIF(btrim(v_p.full_name), ''), 'Élève'), ' ', 1), 80),
    left(COALESCE(v_p.avatar->>'portrait', ''), 200)
  );
  RETURN 'ok';
END;
$$;

REVOKE ALL ON FUNCTION public.joueur_signaler(UUID, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.joueur_signaler(UUID, TEXT, TEXT) TO authenticated;

-- -----------------------------------------------------------------------------
-- 3. joueur_blocages
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.joueur_blocages (
  bloqueur_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  bloque_id   UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  cree_le     TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (bloqueur_id, bloque_id),
  CHECK (bloqueur_id <> bloque_id)
);
CREATE INDEX IF NOT EXISTS joueur_blocages_bloque_idx ON public.joueur_blocages (bloque_id);

ALTER TABLE public.joueur_blocages ENABLE ROW LEVEL SECURITY;

-- Le bloqueur lit SA liste ; personne ne lit qui l'a bloqué. Aucune écriture
-- directe : `joueur_bloquer` et `joueur_debloquer` seulement.
DROP POLICY IF EXISTS "joueur_blocages_lecture_soi" ON public.joueur_blocages;
CREATE POLICY "joueur_blocages_lecture_soi" ON public.joueur_blocages
  FOR SELECT TO authenticated
  USING (bloqueur_id = (SELECT auth.uid()));

REVOKE ALL ON public.joueur_blocages FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.joueur_blocages TO authenticated;

-- -----------------------------------------------------------------------------
-- 4. joueur_bloquer : 'ok' · 'trop' · 'invalide' · 'anonyme'
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.joueur_bloquer(p_cible UUID)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
  v_nb  INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN 'anonyme'; END IF;
  IF p_cible IS NULL OR p_cible = v_uid
     OR NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = p_cible) THEN
    RETURN 'invalide';
  END IF;

  SELECT count(*) INTO v_nb FROM public.joueur_blocages WHERE bloqueur_id = v_uid;
  IF v_nb >= 200 THEN RETURN 'trop'; END IF;

  INSERT INTO public.joueur_blocages (bloqueur_id, bloque_id)
  VALUES (v_uid, p_cible)
  ON CONFLICT (bloqueur_id, bloque_id) DO NOTHING;

  -- L'amitié et les demandes d'ami, dans les deux sens.
  DELETE FROM public.friendships
   WHERE (requester_id = v_uid AND addressee_id = p_cible)
      OR (requester_id = p_cible AND addressee_id = v_uid);

  -- Les défis encore sans réponse entre les deux (un défi joué reste dans
  -- l'historique : il ne demande plus rien à personne).
  DELETE FROM public.duels
   WHERE opponent_score IS NULL
     AND ((challenger_id = v_uid AND opponent_id = p_cible)
       OR (challenger_id = p_cible AND opponent_id = v_uid));

  RETURN 'ok';
END;
$$;

REVOKE ALL ON FUNCTION public.joueur_bloquer(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.joueur_bloquer(UUID) TO authenticated;

-- -----------------------------------------------------------------------------
-- 5. joueur_debloquer : 'ok' · 'anonyme'
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.joueur_debloquer(p_cible UUID)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN RETURN 'anonyme'; END IF;
  DELETE FROM public.joueur_blocages WHERE bloqueur_id = v_uid AND bloque_id = p_cible;
  RETURN 'ok';
END;
$$;

REVOKE ALL ON FUNCTION public.joueur_debloquer(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.joueur_debloquer(UUID) TO authenticated;

-- -----------------------------------------------------------------------------
-- 6. mes_blocages : [{ id, nom, pseudo, le }]
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.mes_blocages()
RETURNS JSONB
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
           'id', b.bloque_id,
           'nom', split_part(COALESCE(NULLIF(btrim(p.full_name), ''), 'Élève'), ' ', 1),
           'pseudo', COALESCE(p.gamertag, ''),
           'le', b.cree_le)
         ORDER BY b.cree_le DESC), '[]'::jsonb)
    FROM public.joueur_blocages b
    JOIN public.profiles p ON p.id = b.bloque_id
   WHERE b.bloqueur_id = (SELECT auth.uid());
$$;

REVOKE ALL ON FUNCTION public.mes_blocages() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mes_blocages() TO authenticated;

-- -----------------------------------------------------------------------------
-- 7. Les déclencheurs : rien ne s'écrit entre deux joueurs dont l'un a bloqué
--    l'autre. RETURN NULL ignore la ligne sans erreur : le joueur bloqué
--    n'apprend pas qu'il l'est.
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.joueur_blocage_existe(p_a UUID, p_b UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.joueur_blocages
     WHERE (bloqueur_id = p_a AND bloque_id = p_b)
        OR (bloqueur_id = p_b AND bloque_id = p_a)
  );
$$;

REVOKE ALL ON FUNCTION public.joueur_blocage_existe(UUID, UUID) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.friendships_refuser_bloque()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF public.joueur_blocage_existe(NEW.requester_id, NEW.addressee_id) THEN
    RETURN NULL;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.friendships_refuser_bloque() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS friendships_refuser_bloque ON public.friendships;
CREATE TRIGGER friendships_refuser_bloque
  BEFORE INSERT OR UPDATE ON public.friendships
  FOR EACH ROW EXECUTE FUNCTION public.friendships_refuser_bloque();

CREATE OR REPLACE FUNCTION public.duels_refuser_bloque()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF public.joueur_blocage_existe(NEW.challenger_id, NEW.opponent_id) THEN
    RETURN NULL;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.duels_refuser_bloque() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS duels_refuser_bloque ON public.duels;
CREATE TRIGGER duels_refuser_bloque
  BEFORE INSERT ON public.duels
  FOR EACH ROW EXECUTE FUNCTION public.duels_refuser_bloque();

-- -----------------------------------------------------------------------------
-- 8. joueur_moderer : l'admin retire un pseudo ou un avatar signalé.
--    'ok' · 'invalide' · 'refus'. Le pseudo redevient le prénom, l'avatar le
--    portrait par défaut ; le joueur peut en choisir un autre (le filtre du
--    pseudo, lib/moderation/pseudo.ts, repasse alors).
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.joueur_moderer(p_user UUID, p_quoi TEXT)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT COALESCE((SELECT public.is_admin()), FALSE) THEN RETURN 'refus'; END IF;
  IF p_user IS NULL OR COALESCE(p_quoi, '') NOT IN ('pseudo', 'avatar') THEN RETURN 'invalide'; END IF;

  IF p_quoi = 'pseudo' THEN
    UPDATE public.profiles SET gamertag = NULL WHERE id = p_user;
  ELSE
    UPDATE public.profiles SET avatar = COALESCE(avatar, '{}'::jsonb) - 'portrait' WHERE id = p_user;
  END IF;
  RETURN 'ok';
END;
$$;

REVOKE ALL ON FUNCTION public.joueur_moderer(UUID, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.joueur_moderer(UUID, TEXT) TO authenticated;
