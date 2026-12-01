-- =============================================================================
-- 654 — LE CONCOURS DES ÉTABLISSEMENTS (30/11/2026, d'après Wilgo)
-- =============================================================================
-- Dans l'onglet Amis, à côté de la ligue : « Établissement ». L'élève choisit
-- son collège ou son lycée (les écoles existent depuis la 159/242 :
-- `schools`, `set_my_school`, `find_or_create_school`) et voit, pour la
-- SEMAINE EN COURS (lundi 00:00 UTC, comme la ligue) :
--   · les élèves de son établissement classés à l'XP de la semaine ;
--   · les établissements de son cycle classés à la somme de l'XP de leurs
--     élèves — le concours.
--
-- L'XP de la semaine se compte comme celle de la ligue (`xp_events`, sans le
-- bonus d'amis ni le coffre d'équipe). Les anciens classements d'école (159,
-- 162 : trophées, défis du week-end) ne sont plus montrés ; ils restent en base.
--
-- `etablissement_concours()` : aucun paramètre, rend le cercle de la session
-- (prénoms seulement — comme `clan_ranking`). Lue À LA DEMANDE (route GET
-- /api/classement-etablissement, à l'ouverture de l'onglet « Établissement »),
-- jamais sur l'ouverture de l'onglet Amis : elle agrège la semaine de toute la
-- cohorte du cycle. Index `xp_events_user_created_idx` (376).
--
-- PRÉREQUIS : 159, 242, 376. Idempotente. À EXÉCUTER À LA MAIN dans :
-- Supabase Dashboard → SQL Editor.
-- =============================================================================

-- L'XP de la semaine se lit par date : un index sur la date seule évite de
-- parcourir toute la table pour le classement des établissements.
CREATE INDEX IF NOT EXISTS xp_events_created_idx ON public.xp_events (created_at);

CREATE OR REPLACE FUNCTION public.etablissement_concours()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_grade  TEXT;
  v_level  TEXT;
  v_school UUID;
  v_lundi  DATE := public.ligue_lundi(now());
  v_debut  TIMESTAMPTZ;
  v_fin    TIMESTAMPTZ;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  v_debut := v_lundi::timestamp AT TIME ZONE 'utc';
  v_fin   := (v_lundi + 7)::timestamp AT TIME ZONE 'utc';

  SELECT grade_level INTO v_grade FROM public.profiles WHERE id = v_user;
  v_level := CASE
               WHEN v_grade IN ('CP', 'CE1', 'CE2', 'CM1', 'CM2') THEN 'primaire'
               WHEN v_grade IN ('2de', '1re', '1re techno', 'Tle', 'Tle techno') THEN 'lycee'
               ELSE 'college'
             END;
  v_school := public.clan_active_school(v_user);

  IF v_school IS NULL THEN
    RETURN jsonb_build_object('niveau', v_level, 'semaine', v_lundi, 'ecole', NULL);
  END IF;

  RETURN (
    WITH xp_semaine AS (
      SELECT e.user_id, SUM(e.amount)::INTEGER AS xp
        FROM public.xp_events e
       WHERE e.created_at >= v_debut AND e.created_at < v_fin
         AND e.source NOT IN ('bonus_amis', 'coffre_equipe')
       GROUP BY e.user_id
    ),
    membres AS (
      SELECT p.id,
             CASE v_level
               WHEN 'primaire' THEN p.primaire_school_id
               WHEN 'college'  THEN p.college_school_id
               ELSE p.lycee_school_id
             END AS school_id,
             split_part(COALESCE(NULLIF(btrim(p.full_name), ''), 'Élève'), ' ', 1) AS prenom,
             COALESCE(x.xp, 0) AS xp
        FROM public.profiles p
        LEFT JOIN xp_semaine x ON x.user_id = p.id
       WHERE (CASE v_level
                WHEN 'primaire' THEN p.primaire_school_id
                WHEN 'college'  THEN p.college_school_id
                ELSE p.lycee_school_id
              END) IS NOT NULL
    ),
    eleves AS (
      SELECT m.id, m.prenom, m.xp,
             ROW_NUMBER() OVER (ORDER BY m.xp DESC, m.id) AS rang
        FROM membres m
       WHERE m.school_id = v_school
    ),
    ecoles AS (
      SELECT m.school_id,
             SUM(m.xp)::INTEGER                       AS xp,
             COUNT(*)::INTEGER                        AS eleves,
             COUNT(*) FILTER (WHERE m.xp > 0)::INTEGER AS actifs
        FROM membres m
       GROUP BY m.school_id
    ),
    ecoles_classees AS (
      SELECT e.*, ROW_NUMBER() OVER (ORDER BY e.xp DESC, e.actifs DESC, e.school_id) AS rang
        FROM ecoles e
    )
    SELECT jsonb_build_object(
      'niveau', v_level,
      'semaine', v_lundi,
      'ecole', (SELECT jsonb_build_object('id', s.id, 'nom', s.name, 'ville', s.city)
                  FROM public.schools s WHERE s.id = v_school),
      'eleves_total', (SELECT COUNT(*) FROM eleves),
      'mon_rang', (SELECT rang FROM eleves WHERE id = v_user),
      'mon_xp', (SELECT xp FROM eleves WHERE id = v_user),
      'eleves', COALESCE((
        SELECT jsonb_agg(jsonb_build_object(
                 'prenom', t.prenom, 'xp', t.xp, 'rang', t.rang, 'moi', t.id = v_user)
               ORDER BY t.rang)
          FROM (SELECT * FROM eleves WHERE rang <= 50 OR id = v_user) t), '[]'::jsonb),
      'ecoles_total', (SELECT COUNT(*) FROM ecoles_classees),
      'mon_ecole_rang', (SELECT rang FROM ecoles_classees WHERE school_id = v_school),
      'ecoles', COALESCE((
        SELECT jsonb_agg(jsonb_build_object(
                 'nom', s.name, 'ville', s.city, 'xp', t.xp, 'eleves', t.eleves,
                 'actifs', t.actifs, 'rang', t.rang, 'moi', t.school_id = v_school)
               ORDER BY t.rang)
          FROM (SELECT * FROM ecoles_classees WHERE rang <= 20 OR school_id = v_school) t
          JOIN public.schools s ON s.id = t.school_id), '[]'::jsonb)
    )
  );
END;
$$;

REVOKE ALL ON FUNCTION public.etablissement_concours() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.etablissement_concours() TO authenticated;
