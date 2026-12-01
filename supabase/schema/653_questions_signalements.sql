-- =============================================================================
-- 653 — SIGNALER UNE QUESTION DU QUIZ (30/11/2026)
-- =============================================================================
-- Dans la feuille de retour du quiz, « Signaler » (d'après Wilgo) : l'élève dit
-- qu'une question est fausse, mal posée ou autre chose. Les signalements
-- remontent à l'admin (/admin/signalements-questions).
--
--   · `question_signalements` : une ligne par signalement ; ON DELETE CASCADE
--     sur l'élève (compte_supprimer) ET sur la question (une question retirée
--     emporte ses signalements).
--   · `question_signaler(question, raison, note)` : la SEULE porte d'écriture,
--     élève connecté, 30 signalements par jour au plus, un seul par question
--     et par élève (le second met la note à jour).
--   · Lecture, traitement et suppression : l'admin seul.
--
-- PRÉREQUIS : 028 (is_admin). Idempotente.
-- À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.question_signalements (
  id          BIGSERIAL PRIMARY KEY,
  cree_le     TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_id     UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.quiz_questions (id) ON DELETE CASCADE,
  raison      TEXT NOT NULL CHECK (raison IN ('faux', 'mal_posee', 'autre')),
  note        TEXT NOT NULL DEFAULT '' CHECK (char_length(note) <= 500),
  traite_le   TIMESTAMPTZ,
  UNIQUE (user_id, question_id)
);
CREATE INDEX IF NOT EXISTS question_signalements_cree_le_idx
  ON public.question_signalements (cree_le DESC);
CREATE INDEX IF NOT EXISTS question_signalements_question_idx
  ON public.question_signalements (question_id);

ALTER TABLE public.question_signalements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "question_signalements_lecture_admin" ON public.question_signalements;
CREATE POLICY "question_signalements_lecture_admin" ON public.question_signalements
  FOR SELECT TO authenticated
  USING ((SELECT public.is_admin()));

DROP POLICY IF EXISTS "question_signalements_maj_admin" ON public.question_signalements;
CREATE POLICY "question_signalements_maj_admin" ON public.question_signalements
  FOR UPDATE TO authenticated
  USING ((SELECT public.is_admin()))
  WITH CHECK ((SELECT public.is_admin()));

DROP POLICY IF EXISTS "question_signalements_suppression_admin" ON public.question_signalements;
CREATE POLICY "question_signalements_suppression_admin" ON public.question_signalements
  FOR DELETE TO authenticated
  USING ((SELECT public.is_admin()));

-- -----------------------------------------------------------------------------
-- question_signaler : 'ok' · 'anonyme' · 'invalide' · 'trop'
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.question_signaler(
  p_question UUID,
  p_raison   TEXT,
  p_note     TEXT
)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
  v_du_jour INTEGER;
BEGIN
  IF v_uid IS NULL THEN RETURN 'anonyme'; END IF;
  IF p_question IS NULL
     OR COALESCE(p_raison, '') NOT IN ('faux', 'mal_posee', 'autre')
     OR NOT EXISTS (SELECT 1 FROM public.quiz_questions WHERE id = p_question) THEN
    RETURN 'invalide';
  END IF;

  SELECT count(*) INTO v_du_jour
    FROM public.question_signalements
   WHERE user_id = v_uid AND cree_le > now() - interval '1 day';
  IF v_du_jour >= 30 THEN RETURN 'trop'; END IF;

  INSERT INTO public.question_signalements (user_id, question_id, raison, note)
  VALUES (v_uid, p_question, p_raison, left(btrim(COALESCE(p_note, '')), 500))
  ON CONFLICT (user_id, question_id) DO UPDATE
    SET raison = EXCLUDED.raison, note = EXCLUDED.note, cree_le = now(), traite_le = NULL;
  RETURN 'ok';
END;
$$;

REVOKE ALL ON FUNCTION public.question_signaler(UUID, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.question_signaler(UUID, TEXT, TEXT) TO authenticated;
