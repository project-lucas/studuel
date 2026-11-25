-- =============================================================================
-- Studuel — Migration 628 : LES RANGS DES GARDIENS, LE CARNET DE CHASSE, LA TOUR
--
-- Lucas, 25/11/2026 (docs/CADRAGE-PROFONDEUR.md) : « l'expérience des boss ».
--
-- LES RANGS. Un gardien se combat du rang I au rang V. Le rang n + 1 s'ouvre
-- en le battant au rang n ; plus le rang est haut, plus il a de points de vie
-- (c'est l'écran qui applique la difficulté : lib/profondeur/gardiens.ts) et
-- plus son BUTIN est beau : insignes de bronze, d'argent, d'or, et des
-- reliques de la série de sa matière. La Traque (576) ne change pas : un
-- gardien par jour, sa jauge, sa fenêtre, son XP et ses gemmes — cette
-- migration ENVELOPPE `traque_victoire` et ajoute le butin.
--
-- LE CARNET DE CHASSE. Le plus haut rang battu de chaque gardien (médaille de
-- bronze au rang I, d'argent au III, d'or au V).
--
-- LA TOUR. Douze étages par mois (le 1er, elle repart à zéro), trois étoiles
-- par étage ; un étage s'ouvre quand le précédent a une étoile. Chaque étoile
-- NOUVELLE paie des essences ; les trois étoiles des étages 3, 6, 9, 12
-- donnent une relique (4, 4, 5, 5 étoiles) et celles des étages 4, 8, 12
-- cinq gemmes (la Tour est une épreuve : 15 gemmes par mois au plus).
--
-- PRÉREQUIS : 576 (traque_victoire, boss_gauges), 626, 627. Idempotente. À
-- exécuter à la main : Supabase Dashboard → SQL Editor → Run. Sans elle, les
-- gardiens se combattent comme avant et la Tour dit « bientôt ».
-- =============================================================================

-- ────────────────────────────────── 0. la source de gemmes de la Tour

DO $$
DECLARE
  v_def     TEXT;
  v_sources TEXT[];
  v_neuves  TEXT[] := ARRAY['tour', 'saison', 'raid'];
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

-- Interne : verse des gemmes une seule fois par (source, clé). Rend le montant versé.
CREATE OR REPLACE FUNCTION public.profondeur_gemmes(p_user UUID, p_source TEXT, p_cle TEXT, p_montant INTEGER)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ligne BIGINT;
BEGIN
  IF p_user IS NULL OR COALESCE(p_montant, 0) <= 0 THEN RETURN 0; END IF;
  INSERT INTO public.gem_events (user_id, source, source_key, amount)
  VALUES (p_user, p_source, LEFT(p_cle, 80), p_montant)
  ON CONFLICT (user_id, source, source_key) DO NOTHING
  RETURNING id INTO v_ligne;
  IF v_ligne IS NULL THEN RETURN 0; END IF;
  UPDATE public.profiles SET gems = COALESCE(gems, 0) + p_montant WHERE id = p_user;
  RETURN p_montant;
END;
$$;
REVOKE ALL ON FUNCTION public.profondeur_gemmes(UUID, TEXT, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- ─────────────────────────────────────────────── 1. les rangs des gardiens

-- La famille de matières d'un gardien (NULL = le Proviseur : au hasard).
-- MIROIR : lib/profondeur/gardiens.ts (FAMILLE_DU_GARDIEN), relu par son test.
CREATE OR REPLACE FUNCTION public.gardien_famille(p_boss TEXT)
RETURNS TEXT
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_boss
    WHEN 'delta'        THEN 'nombres'
    WHEN 'bugzilla'     THEN 'nombres'
    WHEN 'mecatron'     THEN 'nombres'
    WHEN 'grammatork'   THEN 'lettres'
    WHEN 'imperator'    THEN 'lettres'
    WHEN 'sphinx'       THEN 'lettres'
    WHEN 'chronos'      THEN 'monde'
    WHEN 'krach'        THEN 'monde'
    WHEN 'fiscus'       THEN 'monde'
    WHEN 'themistor'    THEN 'monde'
    WHEN 'psyche'       THEN 'monde'
    WHEN 'bigben'       THEN 'langues'
    WHEN 'eltoro'       THEN 'langues'
    WHEN 'kaiser-fang'  THEN 'langues'
    WHEN 'plasma'       THEN 'nature'
    WHEN 'mitochondrix' THEN 'nature'
    WHEN 'nova'         THEN 'nature'
    WHEN 'asclepion'    THEN 'nature'
    WHEN 'coach-turbo'  THEN 'arts'
    ELSE NULL END
$$;
REVOKE ALL ON FUNCTION public.gardien_famille(TEXT) FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS public.gardien_rangs (
  user_id   UUID     NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  boss_id   TEXT     NOT NULL,
  rang_max  SMALLINT NOT NULL DEFAULT 0 CHECK (rang_max BETWEEN 0 AND 5),
  victoires INTEGER  NOT NULL DEFAULT 0 CHECK (victoires >= 0),
  PRIMARY KEY (user_id, boss_id)
);

ALTER TABLE public.gardien_rangs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "gardien_rangs_select_own" ON public.gardien_rangs;
CREATE POLICY "gardien_rangs_select_own" ON public.gardien_rangs
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.gardien_rangs FROM anon, authenticated;
GRANT SELECT ON public.gardien_rangs TO authenticated;

-- Le carnet de chasse : {boss_id: rang_max}. LE PASSÉ COMPTE : un gardien
-- déjà vaincu avant cette migration (boss_gauges.victories) vaut le rang I.
CREATE OR REPLACE FUNCTION public.carnet_chasse()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN COALESCE((
    SELECT jsonb_object_agg(boss_id, rang)
      FROM (SELECT boss_id, max(rang) AS rang
              FROM (SELECT boss_id, rang_max::int AS rang FROM public.gardien_rangs WHERE user_id = v_user
                    UNION ALL
                    SELECT boss_id, 1 FROM public.boss_gauges WHERE user_id = v_user AND victories > 0) t
             GROUP BY boss_id) u
     WHERE rang > 0), '{}'::jsonb);
END;
$$;
REVOKE ALL ON FUNCTION public.carnet_chasse() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.carnet_chasse() TO authenticated;

-- La victoire sur un gardien, À UN RANG. Appelle `traque_victoire` (576) —
-- elle seule décide si le combat comptait — puis verse le butin du rang.
-- Rend ce que rend traque_victoire, plus {rang_joue, rang_max, premiere,
-- butin: [{objet, quantite} | {relique: …}]}.
CREATE OR REPLACE FUNCTION public.traque_victoire_rang(p_boss_id TEXT, p_rang INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user     UUID := auth.uid();
  v_boss     TEXT := NULLIF(LEFT(COALESCE(p_boss_id, ''), 40), '');
  v_res      JSONB;
  v_max      INTEGER;
  v_rang     INTEGER;
  v_premiere BOOLEAN;
  v_butin    JSONB := '[]'::jsonb;
  v_famille  TEXT;
  v_relique  INTEGER := 0;   -- rareté de la relique tombée (0 = aucune)
  v_tir      DOUBLE PRECISION := random();
  v_obj      RECORD;
BEGIN
  IF v_user IS NULL OR v_boss IS NULL THEN
    RETURN jsonb_build_object('won', false, 'butin', '[]'::jsonb);
  END IF;

  -- Le rang autorisé : au plus le rang battu + 1 (le passé vaut le rang I).
  SELECT GREATEST(COALESCE((SELECT rang_max FROM public.gardien_rangs
                             WHERE user_id = v_user AND boss_id = v_boss), 0),
                  CASE WHEN EXISTS (SELECT 1 FROM public.boss_gauges
                                     WHERE user_id = v_user AND boss_id = v_boss AND victories > 0)
                       THEN 1 ELSE 0 END)
    INTO v_max;
  v_rang := GREATEST(1, LEAST(COALESCE(p_rang, 1), v_max + 1, 5));

  v_res := public.traque_victoire(v_boss);
  IF COALESCE((v_res ->> 'won')::boolean, false) IS NOT TRUE THEN
    RETURN v_res || jsonb_build_object('butin', '[]'::jsonb, 'rang_joue', v_rang, 'rang_max', v_max);
  END IF;

  v_premiere := v_rang > v_max;
  INSERT INTO public.gardien_rangs (user_id, boss_id, rang_max, victoires)
  VALUES (v_user, v_boss, v_rang, 1)
  ON CONFLICT (user_id, boss_id) DO UPDATE
    SET rang_max = GREATEST(public.gardien_rangs.rang_max, EXCLUDED.rang_max),
        victoires = public.gardien_rangs.victoires + 1;

  -- Les insignes du rang. MIROIR : BUTIN_DU_RANG (lib/profondeur/gardiens.ts).
  FOR v_obj IN
    SELECT * FROM (VALUES
      (1, 'insigne_1', 1),
      (2, 'insigne_1', 2),
      (3, 'insigne_1', 1), (3, 'insigne_2', 1),
      (4, 'insigne_2', 2),
      (5, 'insigne_2', 1), (5, 'insigne_3', 1)) AS b(rang, objet, quantite)
     WHERE b.rang = v_rang
  LOOP
    PERFORM public.sac_ajouter(v_user, v_obj.objet, v_obj.quantite);
    v_butin := v_butin || jsonb_build_object('objet', v_obj.objet, 'quantite', v_obj.quantite);
  END LOOP;

  -- La relique : sûre la première fois qu'on bat un rang ≥ II, au hasard ensuite.
  v_relique := CASE
    WHEN v_rang = 1 THEN 0
    WHEN v_rang = 2 THEN CASE WHEN v_premiere OR v_tir < 0.30 THEN 3 ELSE 0 END
    WHEN v_rang = 3 THEN CASE WHEN v_premiere THEN 4 WHEN v_tir < 0.20 THEN 4 WHEN v_tir < 0.60 THEN 3 ELSE 0 END
    WHEN v_rang = 4 THEN CASE WHEN v_tir < 0.05 THEN 5 WHEN v_premiere OR v_tir < 0.70 THEN 4 ELSE 3 END
    ELSE CASE WHEN v_premiere OR v_tir < 0.25 THEN 5 ELSE 4 END END;
  IF v_relique > 0 THEN
    v_famille := public.gardien_famille(v_boss);
    v_butin := v_butin || jsonb_build_object('relique', public.relique_creer(v_user, v_famille, v_relique));
  END IF;

  PERFORM public.profondeur_noter(v_user, 'gardien', v_boss, v_rang);
  RETURN v_res || jsonb_build_object('rang_joue', v_rang, 'rang_max', GREATEST(v_max, v_rang),
                                     'premiere', v_premiere, 'butin', v_butin);
END;
$$;
REVOKE ALL ON FUNCTION public.traque_victoire_rang(TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.traque_victoire_rang(TEXT, INTEGER) TO authenticated;

-- ─────────────────────────────────────────────────────────────── 2. la Tour

CREATE TABLE IF NOT EXISTS public.tour_etages (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  mois    TEXT        NOT NULL CHECK (mois ~ '^\d{4}-\d{2}$'),
  etage   SMALLINT    NOT NULL CHECK (etage BETWEEN 1 AND 12),
  etoiles SMALLINT    NOT NULL DEFAULT 0 CHECK (etoiles BETWEEN 0 AND 3),
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, mois, etage)
);

ALTER TABLE public.tour_etages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "tour_etages_select_own" ON public.tour_etages;
CREATE POLICY "tour_etages_select_own" ON public.tour_etages
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.tour_etages FROM anon, authenticated;
GRANT SELECT ON public.tour_etages TO authenticated;

-- {mois, etages: [{etage, etoiles}]} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.tour_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_mois TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'mois', v_mois,
    'etages', COALESCE((SELECT jsonb_agg(jsonb_build_object('etage', etage, 'etoiles', etoiles) ORDER BY etage)
                          FROM public.tour_etages WHERE user_id = v_user AND mois = v_mois), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.tour_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tour_etat() TO authenticated;

-- Enregistre un étage réussi avec `p_etoiles` étoiles (1 à 3) et paie chaque
-- étoile NOUVELLE. {ok, etage, etoiles, nouvelles, butin, gemmes} ou
-- {ok:false, raison: anonyme | etage | ferme}.
-- MIROIR du butin : butinDeLEtoile (lib/profondeur/tour.ts), relu par son test.
CREATE OR REPLACE FUNCTION public.tour_valider(p_etage INTEGER, p_etoiles INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user     UUID := auth.uid();
  v_mois     TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
  v_etoiles  INTEGER := GREATEST(1, LEAST(COALESCE(p_etoiles, 1), 3));
  v_avant    INTEGER;
  v_famille  TEXT;
  v_objet    TEXT;
  v_qte      INTEGER;
  v_butin    JSONB := '[]'::jsonb;
  v_gemmes   INTEGER := 0;
  v_rarete   INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_etage IS NULL OR p_etage < 1 OR p_etage > 12 THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'etage');
  END IF;
  IF p_etage > 1 AND NOT EXISTS (SELECT 1 FROM public.tour_etages
                                  WHERE user_id = v_user AND mois = v_mois
                                    AND etage = p_etage - 1 AND etoiles >= 1) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'ferme');
  END IF;

  INSERT INTO public.tour_etages (user_id, mois, etage) VALUES (v_user, v_mois, p_etage)
  ON CONFLICT (user_id, mois, etage) DO NOTHING;
  SELECT etoiles INTO v_avant FROM public.tour_etages
   WHERE user_id = v_user AND mois = v_mois AND etage = p_etage FOR UPDATE;

  IF v_etoiles > v_avant THEN
    UPDATE public.tour_etages SET etoiles = v_etoiles, le = now()
     WHERE user_id = v_user AND mois = v_mois AND etage = p_etage;

    -- Chaque étoile nouvelle : des essences de la famille de l'étage
    -- (qualité 1 aux étages 1-4, 2 aux étages 5-8, 3 aux étages 9-12).
    v_famille := (public.profondeur_familles())[1 + (p_etage - 1) % 6];
    v_objet := 'ess_' || v_famille || '_' || (1 + (p_etage - 1) / 4);
    v_qte := (v_etoiles - v_avant) * CASE WHEN p_etage <= 4 THEN 4 WHEN p_etage <= 8 THEN 2 ELSE 1 END;
    PERFORM public.sac_ajouter(v_user, v_objet, v_qte);
    PERFORM public.sac_ajouter(v_user, 'poussiere', 10 * (v_etoiles - v_avant));
    v_butin := v_butin || jsonb_build_object('objet', v_objet, 'quantite', v_qte)
                       || jsonb_build_object('objet', 'poussiere', 'quantite', 10 * (v_etoiles - v_avant));

    -- Les trois étoiles : une relique aux étages 3, 6, 9, 12 ; 5 gemmes aux 4, 8, 12.
    IF v_etoiles = 3 THEN
      IF p_etage % 3 = 0 THEN
        v_rarete := CASE WHEN p_etage >= 9 THEN 5 ELSE 4 END;
        v_butin := v_butin || jsonb_build_object('relique', public.relique_creer(v_user, NULL, v_rarete));
      END IF;
      IF p_etage % 4 = 0 THEN
        v_gemmes := public.profondeur_gemmes(v_user, 'tour', v_mois || ':' || p_etage, 5);
      END IF;
    END IF;
    PERFORM public.profondeur_noter(v_user, 'tour_etoile', v_mois || ':' || p_etage, v_etoiles - v_avant);
  END IF;

  RETURN jsonb_build_object('ok', true, 'etage', p_etage, 'etoiles', GREATEST(v_avant, v_etoiles),
                            'nouvelles', GREATEST(0, v_etoiles - v_avant),
                            'butin', v_butin, 'gemmes', v_gemmes);
END;
$$;
REVOKE ALL ON FUNCTION public.tour_valider(INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tour_valider(INTEGER, INTEGER) TO authenticated;

DO $$
BEGIN
  IF public.gardien_famille('grammatork') <> 'lettres' THEN
    RAISE EXCEPTION 'Migration 628 : la famille des gardiens est inattendue';
  END IF;
  RAISE NOTICE 'Migration 628 OK : les rangs I à V des gardiens et leur butin, le carnet de chasse, la Tour (12 étages par mois).';
END $$;
