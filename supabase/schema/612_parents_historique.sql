-- =============================================================================
-- 612 — L'HISTORIQUE DU SUIVI POUR LE PARENT (10/11/2026)
--
-- Lucas : « mets en valeur ce que veut savoir le parent en un clic : un temps
-- de travail total qui s'actualise chaque semaine, le temps de la semaine, sa
-- matière en focus, le record d'une journée — et un récap semaine par semaine,
-- concis, ligne par ligne, historisé ».
--
-- `child_dashboard` (319, 560) ne donne que les 4 dernières semaines, sans
-- record ni matière. Cette migration ajoute UNE lecture, à côté :
--
--   `child_semaines(p_child, p_nb)` → {
--      record_jour : { day, seconds } | null      -- la meilleure journée, depuis toujours
--      semaines    : [ {                          -- de la plus RÉCENTE à la plus ancienne
--        start, seconds, active_days,
--        meilleur_jour : { day, seconds } | null,
--        focus : { subject, quiz } | null          -- la matière la plus travaillée en quiz
--      } ]
--   }
--
-- Même porte que `child_dashboard` : un parent LIÉ (parent_children), sinon
-- NULL. Le corps est interne (`eleve_semaines`), fermé à tous, pour qu'une
-- porte coach puisse le servir plus tard sans le recopier.
--
-- Semaines civiles UTC, lundi en tête (règle des dates du projet), 12 par
-- défaut, 52 au plus. Idempotente, lecture seule.
-- =============================================================================

CREATE OR REPLACE FUNCTION public.eleve_semaines(p_child UUID, p_nb INT)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_today  DATE := (now() AT TIME ZONE 'utc')::date;
  v_monday DATE := (now() AT TIME ZONE 'utc')::date
                   - (EXTRACT(ISODOW FROM (now() AT TIME ZONE 'utc')::date)::int - 1);
  v_nb     INT  := GREATEST(1, LEAST(COALESCE(p_nb, 12), 52));
  v_debut  DATE;
BEGIN
  v_debut := v_monday - ((v_nb - 1) * 7);

  RETURN jsonb_build_object(
    'record_jour', (
      SELECT jsonb_build_object('day', to_char(wd.day, 'YYYY-MM-DD'), 'seconds', wd.seconds)
        FROM public.work_daily wd
       WHERE wd.user_id = p_child AND wd.seconds > 0
       ORDER BY wd.seconds DESC, wd.day DESC
       LIMIT 1
    ),
    'semaines', COALESCE((
      WITH semaines AS (
        SELECT v_monday - (i * 7) AS lundi
          FROM generate_series(0, v_nb - 1) AS i
      ),
      jours AS (
        SELECT wd.day, wd.seconds,
               wd.day - (EXTRACT(ISODOW FROM wd.day)::int - 1) AS lundi
          FROM public.work_daily wd
         WHERE wd.user_id = p_child
           AND wd.day >= v_debut
           AND wd.day <= v_today
           AND wd.seconds > 0
      ),
      quiz AS (
        SELECT q.subject,
               (ts.created_at AT TIME ZONE 'utc')::date
                 - (EXTRACT(ISODOW FROM (ts.created_at AT TIME ZONE 'utc')::date)::int - 1) AS lundi
          FROM public.test_sessions ts
          JOIN public.quizzes q ON q.id = ts.quiz_id
         WHERE ts.user_id = p_child
           AND ts.created_at >= v_debut::timestamp AT TIME ZONE 'utc'
      ),
      focus AS (
        SELECT DISTINCT ON (lundi) lundi, subject, n
          FROM (SELECT lundi, subject, count(*) AS n FROM quiz GROUP BY lundi, subject) c
         ORDER BY lundi, n DESC, subject
      )
      SELECT jsonb_agg(jsonb_build_object(
               'start', to_char(s.lundi, 'YYYY-MM-DD'),
               'seconds', COALESCE((SELECT sum(j.seconds) FROM jours j WHERE j.lundi = s.lundi), 0),
               'active_days', (SELECT count(*) FROM jours j WHERE j.lundi = s.lundi),
               'meilleur_jour', (
                 SELECT jsonb_build_object('day', to_char(j.day, 'YYYY-MM-DD'), 'seconds', j.seconds)
                   FROM jours j
                  WHERE j.lundi = s.lundi
                  ORDER BY j.seconds DESC, j.day DESC
                  LIMIT 1
               ),
               'focus', (
                 SELECT jsonb_build_object('subject', f.subject, 'quiz', f.n)
                   FROM focus f WHERE f.lundi = s.lundi
               )
             ) ORDER BY s.lundi DESC)
        FROM semaines s
    ), '[]'::jsonb)
  );
END;
$$;
REVOKE ALL ON FUNCTION public.eleve_semaines(UUID, INT) FROM PUBLIC, anon, authenticated;

-- La porte du PARENT : la même vérification que `child_dashboard` (560).
CREATE OR REPLACE FUNCTION public.child_semaines(p_child UUID, p_nb INT DEFAULT 12)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN RETURN NULL; END IF;
  IF NOT EXISTS (
    SELECT 1 FROM public.parent_children
     WHERE parent_id = auth.uid() AND child_id = p_child
  ) THEN RETURN NULL; END IF;
  RETURN public.eleve_semaines(p_child, p_nb);
END;
$$;
REVOKE ALL ON FUNCTION public.child_semaines(UUID, INT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.child_semaines(UUID, INT) TO authenticated;
