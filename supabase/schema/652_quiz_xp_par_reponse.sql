-- =============================================================================
-- 652 — LE QUIZ PAIE CHAQUE RÉPONSE : 10 XP JUSTE, 5 XP FAUX (30/11/2026)
-- =============================================================================
-- Le quiz façon Wilgo : à chaque réponse, la pastille « 1/5 » reçoit « +10 »
-- (juste) ou « +5 » (faux) — on ne repart jamais les mains vides. Le barème
-- du quiz passe de « 10 + 2 par bonne réponse, +10 sans faute, 50 au plus » à
-- « 5 par question jouée + 5 par bonne réponse, +10 sans faute, 120 au plus »,
-- et son plafond du jour de 250 à 300.
--
-- `xp_activite_bareme` prend une SIXIÈME colonne, « par question » (0 pour
-- toutes les autres activités, inchangées). MIROIR de BAREME_XP
-- (lib/economie.ts), vérifié par lib/economie.test.ts.
--
-- `xp_quiz_reponse(juste)` rend ce qu'une réponse fait monter à l'écran
-- (lib/economie.xpReponseQuiz) — elle sert aussi de sonde à cette migration.
--
-- PRÉREQUIS : 557. Idempotente. À EXÉCUTER À LA MAIN dans :
-- Supabase Dashboard → SQL Editor.
-- =============================================================================

CREATE OR REPLACE FUNCTION public.xp_activite_bareme(p_source TEXT, p_points INTEGER, p_total INTEGER)
RETURNS INTEGER
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_base INTEGER; v_par INTEGER; v_parfait INTEGER; v_max INTEGER; v_par_q INTEGER;
  v_p INTEGER := GREATEST(0, COALESCE(p_points, 0));
  v_t INTEGER := GREATEST(0, COALESCE(p_total, 0));
BEGIN
  -- base · par point · parfait · max par partie · par question jouée
  SELECT b, p, f, m, q INTO v_base, v_par, v_parfait, v_max, v_par_q FROM (VALUES
    ('quiz',          0, 5, 10, 120, 5),
    ('revision',      0, 2,  0,  40, 0),
    ('examen_blanc', 20, 2, 20, 100, 0),
    ('controle',     20, 2,  0,  60, 0),
    ('dictee',       10, 2,  0,  50, 0),
    ('annale',      150, 0,  0, 150, 0),
    ('capsule',      80, 0,  0,  80, 0),
    ('encyclo',       5, 0,  0,   5, 0),
    ('flashcards',    0, 1,  0,  20, 0),
    ('jeu',           0, 1,  5,  15, 0),
    ('arene',         5, 1,  0,  25, 0),
    ('defi_jour',    30, 0,  0,  30, 0),
    ('duel',         10, 0, 10,  20, 0),
    ('bienvenue',    50, 0,  0,  50, 0)
  ) AS t(s, b, p, f, m, q) WHERE s = p_source;
  IF v_base IS NULL THEN RETURN 0; END IF;
  IF v_t > 0 THEN v_p := LEAST(v_p, v_t); END IF;
  RETURN LEAST(v_max, v_base + v_par_q * v_t + v_par * v_p
                      + CASE WHEN v_t > 0 AND v_p >= v_t THEN v_parfait ELSE 0 END);
END;
$$;

-- Le plafond d'XP de base par jour et par activité (quiz : 250 → 300).
CREATE OR REPLACE FUNCTION public.xp_activite_plafond(p_source TEXT)
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_source
    WHEN 'quiz'         THEN 300
    WHEN 'revision'     THEN 120
    WHEN 'examen_blanc' THEN 200
    WHEN 'controle'     THEN 180
    WHEN 'dictee'       THEN 150
    WHEN 'annale'       THEN 300
    WHEN 'capsule'      THEN 240
    WHEN 'encyclo'      THEN 25
    WHEN 'flashcards'   THEN 60
    WHEN 'jeu'          THEN 60
    WHEN 'arene'        THEN 100
    WHEN 'defi_jour'    THEN 30
    WHEN 'duel'         THEN 100
    WHEN 'bienvenue'    THEN 50
    ELSE 0
  END;
$$;

-- Ce qu'une réponse du quiz fait monter à l'écran : 10 juste, 5 faux.
CREATE OR REPLACE FUNCTION public.xp_quiz_reponse(p_juste BOOLEAN)
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT public.xp_activite_bareme('quiz', CASE WHEN p_juste THEN 1 ELSE 0 END, 1)
         - CASE WHEN p_juste THEN 10 ELSE 0 END;  -- sans le bonus du sans-faute
$$;

GRANT EXECUTE ON FUNCTION public.xp_quiz_reponse(BOOLEAN) TO authenticated, anon;
