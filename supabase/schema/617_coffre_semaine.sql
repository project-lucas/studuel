-- =============================================================================
-- Studuel — Migration 617 : LE COFFRE DE LA SEMAINE ET LA CONSTELLATION
--
-- Lucas, 19/11/2026 : « le côté quêtes hebdo comme dans Genshin Impact : le
-- but est de compléter les quêtes journalières au moins 5 fois pour gagner la
-- grosse récompense de la fin de semaine, et ainsi de suite (inspiration :
-- les constellations des persos 5 étoiles, après plusieurs mois de
-- régularité) ». Cadrage : docs/CADRAGE-COFFRE-SEMAINE.md. Décisions du même
-- jour : 20 gemmes le coffre, 8 étoiles la constellation, 200 gemmes au bout.
--
-- LA RÈGLE.
--   · Une semaine = du lundi au dimanche, en jours UTC (comme toute l'app).
--   · Un jour COMPTE quand son coffre du jour a été ouvert : la ligne
--     `quest_id = '__jour__'` de daily_quest_claims (577) — rien de neuf à
--     enregistrer pour le savoir.
--   · À 5 jours sur 7, le COFFRE DE LA SEMAINE s'ouvre : 20 gemmes, une fois
--     par semaine. Un coffre pas ouvert le dimanche soir est perdu ; la semaine
--     suivante repart de zéro (pas de dette de coffres).
--   · Chaque coffre de semaine ouvert ALLUME UNE ÉTOILE. La 8ᵉ complète la
--     constellation : 200 gemmes de plus, versées dans le même geste, et une
--     nouvelle constellation commence. Une semaine ratée n'éteint rien.
--
-- CE QU'ELLE INSTALLE (aucune nouvelle table : gem_events est le registre).
--   1. les sources de gemmes `quetes_semaine` et `constellation` ;
--   2. `quete_semaine_bareme()` — LES montants, à UN endroit ; miroir
--      applicatif lib/quetes-semaine.ts (testé contre ce fichier) ;
--   3. `quete_semaine_etat()` (lecture) : les jours bouclés de la semaine, le
--      coffre déjà ouvert ou non, les étoiles gagnées depuis toujours ;
--   4. `quete_semaine_reclamer()` (versement) : recompte côté serveur, refuse
--      sous 5 jours ; la clé unique de gem_events (`semaine:<lundi>`,
--      `constellation:<n>`) interdit le double versement, même depuis deux
--      onglets. Le client n'annonce aucun montant.
--
-- PRÉREQUIS : 192 (gem_events), 205 + 577 (daily_quest_claims, '__jour__').
-- Idempotente. À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- Sans elle, rien ne casse : l'entrée « Quêtes de la semaine » du menu de
-- l'arène montre la semaine sans coffre à ouvrir (« bientôt »).
-- =============================================================================

-- ───────────────────────────────── 1. les sources de gemmes de la semaine

DO $$
DECLARE
  v_def     TEXT;
  v_sources TEXT[];
  v_neuves  TEXT[] := ARRAY['quetes_semaine', 'constellation'];
  v_s       TEXT;
BEGIN
  SELECT pg_get_constraintdef(c.oid) INTO v_def
    FROM pg_constraint c
   WHERE c.conname = 'gem_events_source_check'
     AND c.conrelid = 'public.gem_events'::regclass;
  IF v_def IS NULL THEN RETURN; END IF;
  SELECT array_agg(DISTINCT btrim(s)) INTO v_sources
    FROM regexp_matches(v_def, '''([^'']+)''', 'g') AS m,
         LATERAL unnest(string_to_array(btrim(m[1], '{}'), ',')) AS s
   WHERE btrim(s) <> '';
  v_sources := COALESCE(v_sources, ARRAY[]::TEXT[]);
  IF v_neuves <@ v_sources THEN RETURN; END IF;
  FOREACH v_s IN ARRAY v_neuves LOOP
    IF NOT (v_s = ANY (v_sources)) THEN v_sources := array_append(v_sources, v_s); END IF;
  END LOOP;
  ALTER TABLE public.gem_events DROP CONSTRAINT gem_events_source_check;
  EXECUTE format('ALTER TABLE public.gem_events ADD CONSTRAINT gem_events_source_check CHECK (source IN (%s))',
                 (SELECT string_agg(quote_literal(x), ', ' ORDER BY x) FROM unnest(v_sources) x));
END $$;

-- ─────────────────────────────────────────── 2. le barème, à un endroit

-- MIROIR : lib/quetes-semaine.ts (BAREME_SEMAINE), relu par son test.
CREATE OR REPLACE FUNCTION public.quete_semaine_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'jours_requis', 5,
    'gemmes', 20,
    'etoiles', 8,
    'gemmes_constellation', 200);
$$;
REVOKE ALL ON FUNCTION public.quete_semaine_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quete_semaine_bareme() TO authenticated;

-- ─────────────────────────────────────────────────────────── 3. l'état

-- Rend {lundi, aujourdhui, jours: ['AAAA-MM-JJ'…], ouvert, etoiles} ; NULL
-- sans session. Les jours sont ceux de la semaine en cours dont le coffre du
-- jour a été ouvert.
CREATE OR REPLACE FUNCTION public.quete_semaine_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  UUID := auth.uid();
  v_today DATE := (now() AT TIME ZONE 'utc')::date;
  v_lundi DATE := date_trunc('week', (now() AT TIME ZONE 'utc'))::date;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'lundi', to_char(v_lundi, 'YYYY-MM-DD'),
    'aujourdhui', to_char(v_today, 'YYYY-MM-DD'),
    'jours', COALESCE((
      SELECT jsonb_agg(to_char(d.day_key, 'YYYY-MM-DD') ORDER BY d.day_key)
        FROM (SELECT DISTINCT day_key FROM public.daily_quest_claims
               WHERE user_id = v_user AND quest_id = '__jour__'
                 AND day_key BETWEEN v_lundi AND v_lundi + 6) d), '[]'::jsonb),
    'ouvert', EXISTS (SELECT 1 FROM public.gem_events
                       WHERE user_id = v_user AND source = 'quetes_semaine'
                         AND source_key = 'semaine:' || to_char(v_lundi, 'YYYY-MM-DD')),
    'etoiles', (SELECT count(*) FROM public.gem_events
                 WHERE user_id = v_user AND source = 'quetes_semaine'));
END;
$$;
REVOKE ALL ON FUNCTION public.quete_semaine_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quete_semaine_etat() TO authenticated;

-- ─────────────────────────────────────────────────────── 4. le versement

-- Rend {ok, gemmes, constellation, etoiles, solde} ou {ok:false, raison:
-- anonyme | jours | deja, jours}. `gemmes` = le coffre de la semaine,
-- `constellation` = le bonus versé dans le même geste (0 la plupart du temps).
CREATE OR REPLACE FUNCTION public.quete_semaine_reclamer()
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user          UUID := auth.uid();
  v_lundi         DATE := date_trunc('week', (now() AT TIME ZONE 'utc'))::date;
  v_bareme        JSONB := public.quete_semaine_bareme();
  v_requis        INTEGER := (v_bareme ->> 'jours_requis')::int;
  v_gemmes        INTEGER := (v_bareme ->> 'gemmes')::int;
  v_par           INTEGER := (v_bareme ->> 'etoiles')::int;
  v_bonus         INTEGER := (v_bareme ->> 'gemmes_constellation')::int;
  v_jours         INTEGER;
  v_ligne         BIGINT;
  v_etoiles       INTEGER;
  v_constellation INTEGER := 0;
  v_solde         INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;

  SELECT count(DISTINCT day_key) INTO v_jours
    FROM public.daily_quest_claims
   WHERE user_id = v_user AND quest_id = '__jour__'
     AND day_key BETWEEN v_lundi AND v_lundi + 6;
  IF v_jours < v_requis THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'jours', 'jours', v_jours);
  END IF;

  INSERT INTO public.gem_events (user_id, source, source_key, amount)
  VALUES (v_user, 'quetes_semaine', 'semaine:' || to_char(v_lundi, 'YYYY-MM-DD'), v_gemmes)
  ON CONFLICT (user_id, source, source_key) DO NOTHING
  RETURNING id INTO v_ligne;
  IF v_ligne IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'deja', 'jours', v_jours);
  END IF;

  -- L'étoile de cette semaine est allumée : complète-t-elle une constellation ?
  SELECT count(*) INTO v_etoiles FROM public.gem_events
   WHERE user_id = v_user AND source = 'quetes_semaine';
  IF v_etoiles > 0 AND v_etoiles % v_par = 0 THEN
    v_ligne := NULL;
    INSERT INTO public.gem_events (user_id, source, source_key, amount)
    VALUES (v_user, 'constellation', 'constellation:' || (v_etoiles / v_par), v_bonus)
    ON CONFLICT (user_id, source, source_key) DO NOTHING
    RETURNING id INTO v_ligne;
    IF v_ligne IS NOT NULL THEN v_constellation := v_bonus; END IF;
  END IF;

  UPDATE public.profiles SET gems = COALESCE(gems, 0) + v_gemmes + v_constellation
   WHERE id = v_user
  RETURNING gems INTO v_solde;

  RETURN jsonb_build_object('ok', true, 'gemmes', v_gemmes, 'constellation', v_constellation,
                            'etoiles', v_etoiles, 'solde', v_solde);
END;
$$;
REVOKE ALL ON FUNCTION public.quete_semaine_reclamer() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quete_semaine_reclamer() TO authenticated;

-- Vérification (à la main) :
--   select public.quete_semaine_bareme();
--   → {"etoiles": 8, "gemmes": 20, "jours_requis": 5, "gemmes_constellation": 200}
DO $$
BEGIN
  IF (public.quete_semaine_bareme() ->> 'gemmes')::int <> 20 THEN
    RAISE EXCEPTION 'Migration 617 : barème du coffre de la semaine inattendu';
  END IF;
  RAISE NOTICE 'Migration 617 OK : le coffre de la semaine (5 jours sur 7, 20 gemmes), la constellation (8 étoiles, 200 gemmes).';
END $$;
