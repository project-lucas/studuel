-- =============================================================================
-- 615 — Supprimer un groupe de coach (10/11/2026)
--
-- Lucas (10/11/2026) : « je veux pouvoir supprimer un groupe ». Jusqu'ici, la
-- console n'offrait qu'« Archiver » (560 : le code meurt, le groupe reste).
--
--   · `coach_supprimer_groupe(p_groupe)` efface le groupe du coach CONNECTÉ.
--     Ses rattachements (coach_membres), annonces (588) et documents (613)
--     partent avec lui par leurs ON DELETE CASCADE.
--   · REFUS tant qu'un élève y est ACTIF : on ne sort pas un joueur de son
--     suivi sans le voir. Le coach le retire d'abord (ou archive).
--   · Réponses : 'ok' | 'membres' (élèves actifs) | 'introuvable'.
--   · Les octrois de Studuel+ déjà faits (subscription_grants, référence
--     = l'id du groupe en texte) ne sont pas touchés.
--
-- PRÉREQUIS : 560. Idempotente (CREATE OR REPLACE).
-- À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- =============================================================================

CREATE OR REPLACE FUNCTION public.coach_supprimer_groupe(p_groupe UUID)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id UUID;
BEGIN
  IF auth.uid() IS NULL THEN RETURN 'introuvable'; END IF;

  SELECT id INTO v_id FROM public.coach_groupes
   WHERE id = p_groupe AND coach_id = auth.uid()
   FOR UPDATE;
  IF v_id IS NULL THEN RETURN 'introuvable'; END IF;

  IF EXISTS (
    SELECT 1 FROM public.coach_membres
     WHERE groupe_id = v_id AND statut = 'actif'
  ) THEN RETURN 'membres'; END IF;

  DELETE FROM public.coach_groupes WHERE id = v_id;
  RETURN 'ok';
END;
$$;
REVOKE ALL ON FUNCTION public.coach_supprimer_groupe(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.coach_supprimer_groupe(UUID) TO authenticated;
