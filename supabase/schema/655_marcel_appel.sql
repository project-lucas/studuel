-- =============================================================================
-- 655 — APPELER MARCEL : LES MINUTES D'APPEL (30/11/2026, d'après Wilgo)
-- =============================================================================
-- « Appeler Marcel » : on lui parle, il répond à voix haute (reconnaissance et
-- voix ElevenLabs, réponse par le modèle de Marcel). Chaque tour se décompte
-- en SECONDES : le temps de parole de l'élève + celui de la réponse de Marcel.
--
--   · Studuel+ (tier1/2/3) : 30 minutes par SEMAINE (lundi 00:00 UTC).
--   · Gratuit : 5 minutes d'ESSAI, une fois pour toutes.
-- MIROIR de lib/coach/appel.ts (APPEL_SECONDES_PLUS, APPEL_SECONDES_ESSAI),
-- vérifié par lib/coach/appel.test.ts.
--
--   · `marcel_appel_usage` : les secondes consommées par élève et par semaine ;
--     ON DELETE CASCADE (compte_supprimer). Aucun accès direct : RPC seulement.
--   · `marcel_appel_etat()` : où en est l'élève (abonné, plafond, utilisé, reste).
--   · `marcel_appel_decompter(secondes)` : ajoute 1 à 120 secondes au compteur
--     de la semaine et rend l'état. Elle ne fait que MONTER : l'élève qui
--     l'appellerait lui-même ne ferait que se retirer des minutes.
--
-- PRÉREQUIS : 376 (ligue_lundi). Idempotente. À EXÉCUTER À LA MAIN dans :
-- Supabase Dashboard → SQL Editor.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.marcel_appel_usage (
  user_id  UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  semaine  DATE NOT NULL,
  secondes INTEGER NOT NULL DEFAULT 0 CHECK (secondes >= 0),
  maj_le   TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, semaine)
);

ALTER TABLE public.marcel_appel_usage ENABLE ROW LEVEL SECURITY;

-- L'élève lit ses propres lignes ; personne n'écrit en direct.
DROP POLICY IF EXISTS "marcel_appel_usage_lecture" ON public.marcel_appel_usage;
CREATE POLICY "marcel_appel_usage_lecture" ON public.marcel_appel_usage
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()) OR (SELECT public.is_admin()));

-- Le plafond, en secondes : par semaine pour Studuel+, une fois pour le gratuit.
CREATE OR REPLACE FUNCTION public.marcel_appel_plafond(p_abonne BOOLEAN)
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE WHEN p_abonne THEN 1800 ELSE 300 END;
$$;

CREATE OR REPLACE FUNCTION public.marcel_appel_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_abonne  BOOLEAN;
  v_lundi   DATE := public.ligue_lundi(now());
  v_utilise INTEGER;
  v_plafond INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  SELECT COALESCE(subscription_tier IN ('tier1', 'tier2', 'tier3'), FALSE)
    INTO v_abonne FROM public.profiles WHERE id = v_user;
  v_abonne := COALESCE(v_abonne, FALSE);
  v_plafond := public.marcel_appel_plafond(v_abonne);

  IF v_abonne THEN
    SELECT COALESCE(SUM(secondes), 0) INTO v_utilise
      FROM public.marcel_appel_usage WHERE user_id = v_user AND semaine = v_lundi;
  ELSE
    -- L'essai se compte sur toute la vie du compte.
    SELECT COALESCE(SUM(secondes), 0) INTO v_utilise
      FROM public.marcel_appel_usage WHERE user_id = v_user;
  END IF;

  RETURN jsonb_build_object(
    'abonne', v_abonne,
    'plafond', v_plafond,
    'utilise', v_utilise,
    'restant', GREATEST(0, v_plafond - v_utilise),
    'semaine', v_lundi
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.marcel_appel_decompter(p_secondes INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  UUID := auth.uid();
  v_lundi DATE := public.ligue_lundi(now());
  v_s     INTEGER := LEAST(120, GREATEST(1, COALESCE(p_secondes, 1)));
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  INSERT INTO public.marcel_appel_usage AS u (user_id, semaine, secondes)
  VALUES (v_user, v_lundi, v_s)
  ON CONFLICT (user_id, semaine) DO UPDATE
    SET secondes = u.secondes + EXCLUDED.secondes, maj_le = now();
  RETURN public.marcel_appel_etat();
END;
$$;

REVOKE ALL ON FUNCTION public.marcel_appel_etat() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.marcel_appel_decompter(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.marcel_appel_etat() TO authenticated;
GRANT EXECUTE ON FUNCTION public.marcel_appel_decompter(INTEGER) TO authenticated;
