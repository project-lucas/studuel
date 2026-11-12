-- =============================================================================
-- 611 — LE MODE « SUIVI SCOLAIRE » DES GROUPES DE COACH (09/11/2026)
--
-- Lucas : « l'interface de suivi scolaire pour le joueur doit être différente de
-- l'application Studuel telle quelle » — un joueur du centre de formation n'a
-- que Réviser et « Mon suivi » (ni Défi, ni Amis, ni Boutique). Ce qui se
-- cache se cache dans l'app (lib/suivi/mode, proxy.ts) ; la base ne porte que
-- trois choses :
--
--   1. `coach_groupes.suivi_scolaire` : l'interrupteur, PAR GROUPE, vrai par
--      défaut (tous les groupes existants sont ceux du centre de formation) ;
--   2. `mon_mode_suivi()` : le verdict pour l'élève connecté (lu par le proxy,
--      une fois par heure au plus) ; `coach_groupe_suivi()` : le coach bascule
--      l'interrupteur de SON groupe ;
--   3. les FICHES OFFERTES : sans Boutique, un joueur suivi n'a aucun moyen de
--      gagner les 30 gemmes d'une fiche. `unlock_chapter_with_gem` (miroir
--      EXACT de la 580) lui ouvre le chapitre sans débit, source 'gift'.
--
-- Idempotente. Sans elle, l'app retombe sur `mon_rattachement` (560) : tout
-- élève rattaché est en suivi, mais ses fiches restent payantes.
-- =============================================================================

-- ------------------------------------------------------- 1. l'interrupteur ---
ALTER TABLE public.coach_groupes
  ADD COLUMN IF NOT EXISTS suivi_scolaire BOOLEAN NOT NULL DEFAULT true;

-- -------------------------------------------- 2. le verdict, pour un compte ---
-- Interne : appelée par les deux fonctions SECURITY DEFINER ci-dessous.
CREATE OR REPLACE FUNCTION public.suivi_scolaire_de(p_user UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
      FROM public.coach_membres m
      JOIN public.coach_groupes g ON g.id = m.groupe_id
     WHERE m.eleve_id = p_user
       AND m.statut = 'actif'
       AND g.archive_le IS NULL
       AND g.suivi_scolaire
  );
$$;
REVOKE ALL ON FUNCTION public.suivi_scolaire_de(UUID) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.mon_mode_suivi()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE WHEN auth.uid() IS NULL THEN false ELSE public.suivi_scolaire_de(auth.uid()) END;
$$;
REVOKE ALL ON FUNCTION public.mon_mode_suivi() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mon_mode_suivi() TO authenticated;

-- Le coach bascule l'interrupteur de SON groupe (ou un admin, de tout groupe).
CREATE OR REPLACE FUNCTION public.coach_groupe_suivi(p_groupe UUID, p_actif BOOLEAN)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL OR p_actif IS NULL THEN RETURN false; END IF;
  UPDATE public.coach_groupes
     SET suivi_scolaire = p_actif
   WHERE id = p_groupe
     AND (coach_id = auth.uid() OR public.is_admin());
  RETURN FOUND;
END;
$$;
REVOKE ALL ON FUNCTION public.coach_groupe_suivi(UUID, BOOLEAN) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_groupe_suivi(UUID, BOOLEAN) TO authenticated;

-- --------------------------------------------------- 3. les fiches offertes ---
-- Miroir EXACT de la 580, plus la porte « suivi scolaire » avant le solde.
CREATE OR REPLACE FUNCTION public.unlock_chapter_with_gem(p_chapter_id UUID)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_gems INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN 'not_found'; END IF;

  IF NOT EXISTS (SELECT 1 FROM public.chapters WHERE id = p_chapter_id) THEN
    RETURN 'not_found';
  END IF;

  -- Le verrou vient en premier, avant toute vérification (cf. 183 : TOCTOU).
  SELECT gems INTO v_gems
    FROM public.profiles
   WHERE id = v_user
     FOR UPDATE;

  IF EXISTS (
    SELECT 1 FROM public.chapter_unlocks
     WHERE user_id = v_user AND chapter_id = p_chapter_id
  ) THEN
    RETURN 'already';
  END IF;

  -- 611 : le joueur d'un groupe en suivi scolaire n'a pas de Boutique ; le
  -- centre de formation lui offre ses fiches.
  IF public.suivi_scolaire_de(v_user) THEN
    INSERT INTO public.chapter_unlocks (user_id, chapter_id, source)
    VALUES (v_user, p_chapter_id, 'gift')
    ON CONFLICT DO NOTHING;
    IF NOT FOUND THEN
      RETURN 'already';
    END IF;
    RETURN 'unlocked';
  END IF;

  IF COALESCE(v_gems, 0) < 30 THEN
    RETURN 'no_gems';
  END IF;

  INSERT INTO public.chapter_unlocks (user_id, chapter_id, source)
  VALUES (v_user, p_chapter_id, 'gem')
  ON CONFLICT DO NOTHING;

  IF NOT FOUND THEN
    RETURN 'already';
  END IF;

  UPDATE public.profiles SET gems = gems - 30 WHERE id = v_user;

  RETURN 'unlocked';
END;
$$;
REVOKE ALL ON FUNCTION public.unlock_chapter_with_gem(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.unlock_chapter_with_gem(UUID) TO authenticated;
