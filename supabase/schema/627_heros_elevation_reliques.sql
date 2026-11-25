-- =============================================================================
-- Studuel — Migration 627 : LE NIVEAU DU HÉROS, SON ÉLÉVATION, SES RELIQUES
--
-- Lucas, 25/11/2026 (docs/CADRAGE-PROFONDEUR.md) : la profondeur à la Genshin.
-- Chaque héros du catalogue (15 clés figées de lib/heros/eleves.ts) a SON
-- niveau (1 → 60), nourri d'essences ; tous les 10 niveaux, une ÉLÉVATION
-- (fleurs du jardin + insignes des profs + essences) rouvre le plafond ; un
-- TALENT (1 → 6) renforce son super. Quatre RELIQUES par héros (plume,
-- grimoire, sablier, médaillon), en six séries, de 3 à 5 étoiles, que l'on
-- renforce avec de la poussière et que l'on recycle.
--
-- RIEN DE TOUT CELA NE TOUCHE AU DUEL CLASSÉ : la force du héros ne compte
-- que contre les gardiens, dans la Tour et face au Proviseur du mois.
--
-- CE QU'ELLE INSTALLE.
--   1. `heros_progres` + les barèmes (`heros_bareme`, coûts d'élévation et de
--      talent) + `heros_nourrir`, `heros_elever`, `heros_talent_monter` ;
--   2. `reliques` + `relique_creer` (interne, tirage côté serveur) +
--      `relique_equiper`, `relique_renforcer`, `relique_recycler`,
--      `relique_forger` ;
--   3. `recolte_bonus` (la vraie : les reliques du héros actif) ;
--   4. `atelier_etat()` : le sac, les héros, les reliques, le jardin en UNE
--      lecture.
--
-- PRÉREQUIS : 626. Idempotente. À exécuter à la main : Supabase Dashboard →
-- SQL Editor → Run. Sans elle, l'Atelier dit « bientôt ».
-- =============================================================================

-- ─────────────────────────────────────────────────────────── 1. les héros

-- MIROIR : lib/heros/eleves.ts (HEROS_ELEVES) et lib/profondeur/heros.ts
-- (AFFINITES), relus par le test.
CREATE OR REPLACE FUNCTION public.heros_affinite(p_heros TEXT)
RETURNS TEXT
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_heros
    WHEN 'elfe-rodeur'       THEN 'nature'
    WHEN 'demi-elfe-mage'    THEN 'nombres'
    WHEN 'nain-forge'        THEN 'nombres'
    WHEN 'demi-elfe-orage'   THEN 'nature'
    WHEN 'elfe-ombre'        THEN 'lettres'
    WHEN 'elfe-harpon'       THEN 'monde'
    WHEN 'troll-pont'        THEN 'arts'
    WHEN 'orc-classe'        THEN 'langues'
    WHEN 'orc-chien'         THEN 'arts'
    WHEN 'gobeline-mur'      THEN 'monde'
    WHEN 'naine-poney'       THEN 'monde'
    WHEN 'elfe-cerf-volant'  THEN 'nature'
    WHEN 'humaine-luth'      THEN 'arts'
    WHEN 'gobeline-lectrice' THEN 'lettres'
    WHEN 'elfe-course'       THEN 'langues'
    ELSE NULL END
$$;
REVOKE ALL ON FUNCTION public.heros_affinite(TEXT) FROM PUBLIC, anon, authenticated;

CREATE TABLE IF NOT EXISTS public.heros_progres (
  user_id   UUID     NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  heros     TEXT     NOT NULL,
  xp        INTEGER  NOT NULL DEFAULT 0 CHECK (xp >= 0),
  elevation SMALLINT NOT NULL DEFAULT 0 CHECK (elevation BETWEEN 0 AND 5),
  talent    SMALLINT NOT NULL DEFAULT 1 CHECK (talent BETWEEN 1 AND 6),
  PRIMARY KEY (user_id, heros)
);

ALTER TABLE public.heros_progres ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "heros_progres_select_own" ON public.heros_progres;
CREATE POLICY "heros_progres_select_own" ON public.heros_progres
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.heros_progres FROM anon, authenticated;
GRANT SELECT ON public.heros_progres TO authenticated;

-- MIROIR : lib/profondeur/heros.ts (BAREME_HEROS), relu par son test.
CREATE OR REPLACE FUNCTION public.heros_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'niveau_max', 60,
    'niveaux_par_elevation', 10,
    'xp_base', 40,
    'xp_pas', 12,
    'essence_1', 10,
    'essence_2', 40,
    'essence_3', 160,
    'affinite_pour_mille', 1500,
    'talent_max', 6);
$$;
REVOKE ALL ON FUNCTION public.heros_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.heros_bareme() TO authenticated;

-- L'XP cumulée qu'il faut pour ÊTRE au niveau n : somme de (40 + 12 i), i < n.
CREATE OR REPLACE FUNCTION public.heros_xp_cumule(p_niveau INTEGER)
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT 40 * (GREATEST(p_niveau, 1) - 1) + 6 * GREATEST(p_niveau, 1) * (GREATEST(p_niveau, 1) - 1)
$$;
REVOKE ALL ON FUNCTION public.heros_xp_cumule(INTEGER) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.heros_niveau(p_xp INTEGER)
RETURNS INTEGER
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_n INTEGER := 1;
BEGIN
  WHILE v_n < 60 AND public.heros_xp_cumule(v_n + 1) <= COALESCE(p_xp, 0) LOOP
    v_n := v_n + 1;
  END LOOP;
  RETURN v_n;
END;
$$;
REVOKE ALL ON FUNCTION public.heros_niveau(INTEGER) FROM PUBLIC, anon, authenticated;

-- Le coût de l'élévation DEPUIS ce palier (0 → 4). « ess_N » = l'essence de
-- qualité N de la famille d'affinité du héros. MIROIR : COUTS_ELEVATION.
CREATE OR REPLACE FUNCTION public.heros_cout_elevation(p_elevation INTEGER)
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_elevation
    WHEN 0 THEN '{"fleur_lys": 3, "insigne_1": 2, "ess_1": 5}'::jsonb
    WHEN 1 THEN '{"fleur_campanule": 6, "insigne_1": 4, "ess_2": 4}'::jsonb
    WHEN 2 THEN '{"fleur_edelweiss": 6, "insigne_2": 3, "ess_2": 8}'::jsonb
    WHEN 3 THEN '{"fleur_edelweiss": 9, "fleur_givre": 1, "insigne_2": 6, "ess_3": 4}'::jsonb
    WHEN 4 THEN '{"fleur_givre": 3, "insigne_3": 4, "ess_3": 8}'::jsonb
    ELSE NULL END
$$;
REVOKE ALL ON FUNCTION public.heros_cout_elevation(INTEGER) FROM PUBLIC, anon, authenticated;

-- Le coût du talent DEPUIS ce niveau (1 → 5). MIROIR : COUTS_TALENT.
CREATE OR REPLACE FUNCTION public.heros_cout_talent(p_talent INTEGER)
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_talent
    WHEN 1 THEN '{"insigne_1": 3, "ess_1": 6}'::jsonb
    WHEN 2 THEN '{"insigne_1": 6, "ess_2": 4}'::jsonb
    WHEN 3 THEN '{"insigne_2": 4, "ess_2": 8}'::jsonb
    WHEN 4 THEN '{"insigne_2": 8, "ess_3": 4}'::jsonb
    WHEN 5 THEN '{"insigne_3": 6, "ess_3": 9}'::jsonb
    ELSE NULL END
$$;
REVOKE ALL ON FUNCTION public.heros_cout_talent(INTEGER) FROM PUBLIC, anon, authenticated;

-- Interne : remplace « ess_N » par l'essence de la famille du héros.
CREATE OR REPLACE FUNCTION public.heros_cout_resolu(p_cout JSONB, p_heros TEXT)
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT COALESCE(jsonb_object_agg(
           CASE WHEN c.key ~ '^ess_[123]$'
                THEN 'ess_' || public.heros_affinite(p_heros) || '_' || RIGHT(c.key, 1)
                ELSE c.key END,
           c.value), '{}'::jsonb)
    FROM jsonb_each(COALESCE(p_cout, '{}'::jsonb)) c
$$;
REVOKE ALL ON FUNCTION public.heros_cout_resolu(JSONB, TEXT) FROM PUBLIC, anon, authenticated;

-- Nourrit un héros d'essences. Rend {ok, heros, xp, niveau, utilisees} ou
-- {ok:false, raison: anonyme | heros | objet | plafond | manque}. On ne
-- consomme jamais plus d'essences qu'il n'en faut pour atteindre le plafond.
CREATE OR REPLACE FUNCTION public.heros_nourrir(p_heros TEXT, p_objet TEXT, p_quantite INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_bareme  JSONB := public.heros_bareme();
  v_aff     TEXT := public.heros_affinite(p_heros);
  v_row     public.heros_progres;
  v_valeur  INTEGER;
  v_plafond INTEGER;
  v_manque  INTEGER;
  v_nb      INTEGER;
  v_xp      INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF v_aff IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'heros'); END IF;
  IF COALESCE(p_objet, '') !~ '^ess_(lettres|nombres|nature|monde|langues|arts)_[123]$' THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'objet');
  END IF;

  INSERT INTO public.heros_progres (user_id, heros) VALUES (v_user, p_heros)
  ON CONFLICT (user_id, heros) DO NOTHING;
  SELECT * INTO v_row FROM public.heros_progres
   WHERE user_id = v_user AND heros = p_heros FOR UPDATE;

  v_valeur := (v_bareme ->> ('essence_' || RIGHT(p_objet, 1)))::int;
  IF p_objet LIKE 'ess_' || v_aff || '_%' THEN
    v_valeur := v_valeur * (v_bareme ->> 'affinite_pour_mille')::int / 1000;
  END IF;
  v_plafond := public.heros_xp_cumule((v_row.elevation + 1) * (v_bareme ->> 'niveaux_par_elevation')::int);
  v_manque := v_plafond - v_row.xp;
  IF v_manque <= 0 THEN RETURN jsonb_build_object('ok', false, 'raison', 'plafond'); END IF;

  v_nb := LEAST(GREATEST(1, COALESCE(p_quantite, 1)), ceil(v_manque::numeric / v_valeur)::int);
  IF NOT public.sac_retirer(v_user, p_objet, v_nb) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque');
  END IF;
  v_xp := LEAST(v_plafond, v_row.xp + v_nb * v_valeur);
  UPDATE public.heros_progres SET xp = v_xp WHERE user_id = v_user AND heros = p_heros;

  RETURN jsonb_build_object('ok', true, 'heros', p_heros, 'xp', v_xp,
                            'niveau', public.heros_niveau(v_xp), 'utilisees', v_nb);
END;
$$;
REVOKE ALL ON FUNCTION public.heros_nourrir(TEXT, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.heros_nourrir(TEXT, TEXT, INTEGER) TO authenticated;

-- Élève un héros arrivé à son plafond. {ok, heros, elevation} ou {ok:false,
-- raison: anonyme | heros | niveau | max | manque}.
CREATE OR REPLACE FUNCTION public.heros_elever(p_heros TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_par  INTEGER := (public.heros_bareme() ->> 'niveaux_par_elevation')::int;
  v_row  public.heros_progres;
  v_cout JSONB;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF public.heros_affinite(p_heros) IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'heros'); END IF;
  SELECT * INTO v_row FROM public.heros_progres
   WHERE user_id = v_user AND heros = p_heros FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'niveau'); END IF;
  IF v_row.elevation >= 5 THEN RETURN jsonb_build_object('ok', false, 'raison', 'max'); END IF;
  IF public.heros_niveau(v_row.xp) < (v_row.elevation + 1) * v_par THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'niveau');
  END IF;

  v_cout := public.heros_cout_resolu(public.heros_cout_elevation(v_row.elevation), p_heros);
  IF NOT public.sac_payer(v_user, v_cout) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque');
  END IF;
  UPDATE public.heros_progres SET elevation = elevation + 1
   WHERE user_id = v_user AND heros = p_heros;
  PERFORM public.profondeur_noter(v_user, 'elevation', p_heros, v_row.elevation + 1);
  RETURN jsonb_build_object('ok', true, 'heros', p_heros, 'elevation', v_row.elevation + 1);
END;
$$;
REVOKE ALL ON FUNCTION public.heros_elever(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.heros_elever(TEXT) TO authenticated;

-- Monte le talent d'un héros. Le talent n ne s'apprend qu'à l'élévation n − 1.
CREATE OR REPLACE FUNCTION public.heros_talent_monter(p_heros TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_row  public.heros_progres;
  v_cout JSONB;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF public.heros_affinite(p_heros) IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'heros'); END IF;
  INSERT INTO public.heros_progres (user_id, heros) VALUES (v_user, p_heros)
  ON CONFLICT (user_id, heros) DO NOTHING;
  SELECT * INTO v_row FROM public.heros_progres
   WHERE user_id = v_user AND heros = p_heros FOR UPDATE;
  IF v_row.talent >= 6 THEN RETURN jsonb_build_object('ok', false, 'raison', 'max'); END IF;
  IF v_row.talent > v_row.elevation THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'elevation');
  END IF;

  v_cout := public.heros_cout_resolu(public.heros_cout_talent(v_row.talent), p_heros);
  IF NOT public.sac_payer(v_user, v_cout) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque');
  END IF;
  UPDATE public.heros_progres SET talent = talent + 1
   WHERE user_id = v_user AND heros = p_heros;
  RETURN jsonb_build_object('ok', true, 'heros', p_heros, 'talent', v_row.talent + 1);
END;
$$;
REVOKE ALL ON FUNCTION public.heros_talent_monter(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.heros_talent_monter(TEXT) TO authenticated;

-- ────────────────────────────────────────────────────────── 2. les reliques

CREATE TABLE IF NOT EXISTS public.reliques (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  serie       TEXT        NOT NULL CHECK (serie IN ('lettres', 'nombres', 'nature', 'monde', 'langues', 'arts')),
  emplacement TEXT        NOT NULL CHECK (emplacement IN ('plume', 'grimoire', 'sablier', 'medaillon')),
  rarete      SMALLINT    NOT NULL CHECK (rarete BETWEEN 3 AND 5),
  niveau      SMALLINT    NOT NULL DEFAULT 0 CHECK (niveau BETWEEN 0 AND 12),
  principale  TEXT        NOT NULL CHECK (principale IN ('atq', 'crit', 'super', 'recolte', 'pv')),
  -- [{stat, valeur}] : valeurs en dixièmes de pour-cent.
  sous        JSONB       NOT NULL DEFAULT '[]'::jsonb,
  heros       TEXT,
  cree_le     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS reliques_user_idx ON public.reliques (user_id);
CREATE UNIQUE INDEX IF NOT EXISTS reliques_equipee_idx
  ON public.reliques (user_id, heros, emplacement) WHERE heros IS NOT NULL;

ALTER TABLE public.reliques ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "reliques_select_own" ON public.reliques;
CREATE POLICY "reliques_select_own" ON public.reliques
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.reliques FROM anon, authenticated;
GRANT SELECT ON public.reliques TO authenticated;

-- MIROIR : lib/profondeur/reliques.ts (BAREME_RELIQUES), relu par son test.
CREATE OR REPLACE FUNCTION public.relique_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'sac_max', 200,
    'niveaux_par_etoile', 4,
    'renfort_base', 10,
    'recyclage_base', 15,
    'recyclage_rendu_pour_cent', 80,
    'forge_essences', 3,
    'forge_fleurs', 2,
    'forge_5_etoiles_pour_cent', 10);
$$;
REVOKE ALL ON FUNCTION public.relique_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.relique_bareme() TO authenticated;

-- La valeur de la statistique principale (dixièmes de % ; « pv » en quarts de
-- cœur). MIROIR : valeurPrincipale de lib/profondeur/reliques.ts.
CREATE OR REPLACE FUNCTION public.relique_valeur_principale(p_stat TEXT, p_rarete INTEGER, p_niveau INTEGER)
RETURNS INTEGER
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE p_stat
    WHEN 'atq'     THEN 60 + 20 * (p_rarete - 3) + 15 * p_niveau
    WHEN 'crit'    THEN 30 + 10 * (p_rarete - 3) + 8 * p_niveau
    WHEN 'super'   THEN 80 + 20 * (p_rarete - 3) + 20 * p_niveau
    WHEN 'recolte' THEN 50 + 20 * (p_rarete - 3) + 15 * p_niveau
    WHEN 'pv'      THEN 1 + (p_rarete = 5)::int + p_niveau / 4
    ELSE 0 END
$$;
REVOKE ALL ON FUNCTION public.relique_valeur_principale(TEXT, INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;

-- Interne : un tirage de sous-statistique (dixièmes de %).
CREATE OR REPLACE FUNCTION public.relique_tirage_sous(p_stat TEXT)
RETURNS INTEGER
LANGUAGE sql
VOLATILE
AS $$
  SELECT CASE p_stat
    WHEN 'atq'     THEN 20 + floor(random() * 21)::int
    WHEN 'crit'    THEN 10 + floor(random() * 11)::int
    WHEN 'super'   THEN 30 + floor(random() * 21)::int
    WHEN 'recolte' THEN 20 + floor(random() * 21)::int
    ELSE 0 END
$$;
REVOKE ALL ON FUNCTION public.relique_tirage_sous(TEXT) FROM PUBLIC, anon, authenticated;

-- Interne : crée une relique tirée au sort pour l'élève. Sac plein → de la
-- poussière à la place. Rend la relique en JSONB (ou {poussiere: n}).
CREATE OR REPLACE FUNCTION public.relique_creer(p_user UUID, p_serie TEXT, p_rarete INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_bareme JSONB := public.relique_bareme();
  v_rarete INTEGER := GREATEST(3, LEAST(COALESCE(p_rarete, 3), 5));
  v_serie  TEXT := p_serie;
  v_empl   TEXT;
  v_princ  TEXT;
  v_stats  TEXT[];
  v_sous   JSONB := '[]'::jsonb;
  v_s      TEXT;
  v_id     UUID;
  v_pous   INTEGER;
BEGIN
  IF p_user IS NULL THEN RETURN NULL; END IF;
  IF v_serie IS NULL OR NOT (v_serie = ANY (public.profondeur_familles())) THEN
    v_serie := (public.profondeur_familles())[1 + floor(random() * 6)::int];
  END IF;
  IF (SELECT count(*) FROM public.reliques WHERE user_id = p_user) >= (v_bareme ->> 'sac_max')::int THEN
    v_pous := (v_bareme ->> 'recyclage_base')::int * (v_rarete - 2) * (v_rarete - 2);
    PERFORM public.sac_ajouter(p_user, 'poussiere', v_pous);
    RETURN jsonb_build_object('poussiere', v_pous);
  END IF;

  v_empl := (ARRAY['plume', 'grimoire', 'sablier', 'medaillon'])[1 + floor(random() * 4)::int];
  v_princ := CASE v_empl
    WHEN 'plume'    THEN 'atq'
    WHEN 'grimoire' THEN (ARRAY['super', 'crit'])[1 + floor(random() * 2)::int]
    WHEN 'sablier'  THEN (ARRAY['recolte', 'atq'])[1 + floor(random() * 2)::int]
    ELSE (ARRAY['pv', 'crit'])[1 + floor(random() * 2)::int] END;
  SELECT array_agg(s ORDER BY random()) INTO v_stats
    FROM unnest(ARRAY['atq', 'crit', 'super', 'recolte']) s WHERE s <> v_princ;
  FOREACH v_s IN ARRAY v_stats[1 : v_rarete - 2] LOOP
    v_sous := v_sous || jsonb_build_object('stat', v_s, 'valeur', public.relique_tirage_sous(v_s));
  END LOOP;

  INSERT INTO public.reliques (user_id, serie, emplacement, rarete, principale, sous)
  VALUES (p_user, v_serie, v_empl, v_rarete, v_princ, v_sous)
  RETURNING id INTO v_id;
  PERFORM public.profondeur_noter(p_user, 'relique', v_serie, v_rarete);
  RETURN jsonb_build_object('id', v_id, 'serie', v_serie, 'emplacement', v_empl, 'rarete', v_rarete,
                            'niveau', 0, 'principale', v_princ, 'sous', v_sous, 'heros', NULL);
END;
$$;
REVOKE ALL ON FUNCTION public.relique_creer(UUID, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- Équipe une relique sur un héros (p_heros NULL = la retirer). Celle qui
-- occupait l'emplacement retourne au sac.
CREATE OR REPLACE FUNCTION public.relique_equiper(p_relique UUID, p_heros TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_row  public.reliques;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_heros IS NOT NULL AND public.heros_affinite(p_heros) IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'heros');
  END IF;
  SELECT * INTO v_row FROM public.reliques
   WHERE id = p_relique AND user_id = v_user FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'relique'); END IF;

  IF p_heros IS NOT NULL THEN
    UPDATE public.reliques SET heros = NULL
     WHERE user_id = v_user AND heros = p_heros AND emplacement = v_row.emplacement AND id <> p_relique;
  END IF;
  UPDATE public.reliques SET heros = p_heros WHERE id = p_relique;
  RETURN jsonb_build_object('ok', true, 'relique', p_relique, 'heros', p_heros);
END;
$$;
REVOKE ALL ON FUNCTION public.relique_equiper(UUID, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.relique_equiper(UUID, TEXT) TO authenticated;

-- Renforce une relique d'un niveau (poussière). Tous les 4 niveaux, une
-- sous-statistique tirée au sort grandit. {ok, niveau, sous, cout}.
CREATE OR REPLACE FUNCTION public.relique_renforcer(p_relique UUID)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_bareme JSONB := public.relique_bareme();
  v_par    INTEGER := (v_bareme ->> 'niveaux_par_etoile')::int;
  v_row    public.reliques;
  v_cout   INTEGER;
  v_sous   JSONB;
  v_i      INTEGER;
  v_stat   TEXT;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  SELECT * INTO v_row FROM public.reliques
   WHERE id = p_relique AND user_id = v_user FOR UPDATE;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'relique'); END IF;
  IF v_row.niveau >= (v_row.rarete - 2) * v_par THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'max');
  END IF;

  v_cout := (v_bareme ->> 'renfort_base')::int * (v_row.niveau + 1) * (v_row.rarete - 2);
  IF NOT public.sac_retirer(v_user, 'poussiere', v_cout) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque', 'cout', v_cout);
  END IF;

  v_sous := v_row.sous;
  IF (v_row.niveau + 1) % v_par = 0 AND jsonb_array_length(v_sous) > 0 THEN
    v_i := floor(random() * jsonb_array_length(v_sous))::int;
    v_stat := v_sous -> v_i ->> 'stat';
    v_sous := jsonb_set(v_sous, ARRAY[v_i::text, 'valeur'],
                        to_jsonb((v_sous -> v_i ->> 'valeur')::int + public.relique_tirage_sous(v_stat)));
  END IF;
  UPDATE public.reliques SET niveau = niveau + 1, sous = v_sous WHERE id = p_relique;
  RETURN jsonb_build_object('ok', true, 'relique', p_relique, 'niveau', v_row.niveau + 1,
                            'sous', v_sous, 'cout', v_cout);
END;
$$;
REVOKE ALL ON FUNCTION public.relique_renforcer(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.relique_renforcer(UUID) TO authenticated;

-- Recycle des reliques NON équipées en poussière. {ok, poussiere, recyclees}.
CREATE OR REPLACE FUNCTION public.relique_recycler(p_reliques UUID[])
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_bareme JSONB := public.relique_bareme();
  v_pous   INTEGER;
  v_nb     INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  WITH parties AS (
    DELETE FROM public.reliques
     WHERE user_id = v_user AND heros IS NULL AND id = ANY (COALESCE(p_reliques, ARRAY[]::UUID[]))
    RETURNING rarete, niveau)
  SELECT count(*),
         COALESCE(sum((v_bareme ->> 'recyclage_base')::int * (rarete - 2) * (rarete - 2)
                      + (v_bareme ->> 'recyclage_rendu_pour_cent')::int
                        * ((v_bareme ->> 'renfort_base')::int * niveau * (niveau + 1) / 2 * (rarete - 2)) / 100), 0)
    INTO v_nb, v_pous FROM parties;
  PERFORM public.sac_ajouter(v_user, 'poussiere', v_pous);
  RETURN jsonb_build_object('ok', true, 'poussiere', v_pous, 'recyclees', v_nb);
END;
$$;
REVOKE ALL ON FUNCTION public.relique_recycler(UUID[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.relique_recycler(UUID[]) TO authenticated;

-- Forge une relique de la série choisie : 3 essences de qualité 3 de la
-- famille + 2 edelweiss → 4 étoiles (5 étoiles une fois sur dix).
CREATE OR REPLACE FUNCTION public.relique_forger(p_serie TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_bareme JSONB := public.relique_bareme();
  v_cout   JSONB;
  v_rarete INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_serie IS NULL OR NOT (p_serie = ANY (public.profondeur_familles())) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'serie');
  END IF;
  v_cout := jsonb_build_object('ess_' || p_serie || '_3', (v_bareme ->> 'forge_essences')::int,
                               'fleur_edelweiss', (v_bareme ->> 'forge_fleurs')::int);
  IF NOT public.sac_payer(v_user, v_cout) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque');
  END IF;
  v_rarete := CASE WHEN random() * 100 < (v_bareme ->> 'forge_5_etoiles_pour_cent')::int THEN 5 ELSE 4 END;
  RETURN jsonb_build_object('ok', true, 'relique', public.relique_creer(v_user, p_serie, v_rarete));
END;
$$;
REVOKE ALL ON FUNCTION public.relique_forger(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.relique_forger(TEXT) TO authenticated;

-- ─────────────────────────────────────── 3. le bonus de récolte, le vrai

-- En pour-mille : la somme des « récolte » (principale et sous-statistiques,
-- en dixièmes de %) des reliques du héros ACTIF (profiles.avatar.portrait),
-- plus 250 si quatre pièces de la série « nature » (l'Herbier) sont portées.
CREATE OR REPLACE FUNCTION public.recolte_bonus(p_user UUID)
RETURNS INTEGER
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH actif AS (
    SELECT r.* FROM public.reliques r
      JOIN public.profiles p ON p.id = r.user_id
     WHERE r.user_id = p_user AND r.heros IS NOT NULL
       AND r.heros = (p.avatar ->> 'portrait'))
  SELECT (COALESCE((SELECT sum(public.relique_valeur_principale('recolte', rarete, niveau))
                      FROM actif WHERE principale = 'recolte'), 0)
        + COALESCE((SELECT sum((s ->> 'valeur')::int)
                      FROM actif, jsonb_array_elements(sous) s WHERE s ->> 'stat' = 'recolte'), 0)
        + CASE WHEN (SELECT count(*) FROM actif WHERE serie = 'nature') >= 4 THEN 250 ELSE 0 END)::int
$$;
REVOKE ALL ON FUNCTION public.recolte_bonus(UUID) FROM PUBLIC, anon, authenticated;

-- ───────────────────────────────────────────────────── 4. l'état de l'Atelier

-- {sac: {objet: quantité}, heros: [{heros, xp, elevation, talent}], reliques:
-- [...], jardin: jardin_etat(), actif} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.atelier_etat()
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
  RETURN jsonb_build_object(
    'sac', COALESCE((SELECT jsonb_object_agg(objet, quantite) FROM public.sac
                      WHERE user_id = v_user AND quantite > 0), '{}'::jsonb),
    'heros', COALESCE((SELECT jsonb_agg(jsonb_build_object(
                         'heros', heros, 'xp', xp, 'elevation', elevation, 'talent', talent))
                         FROM public.heros_progres WHERE user_id = v_user), '[]'::jsonb),
    'reliques', COALESCE((SELECT jsonb_agg(jsonb_build_object(
                            'id', id, 'serie', serie, 'emplacement', emplacement, 'rarete', rarete,
                            'niveau', niveau, 'principale', principale, 'sous', sous, 'heros', heros)
                            ORDER BY rarete DESC, niveau DESC, cree_le DESC)
                            FROM public.reliques WHERE user_id = v_user), '[]'::jsonb),
    'jardin', public.jardin_etat(),
    'actif', (SELECT avatar ->> 'portrait' FROM public.profiles WHERE id = v_user));
END;
$$;
REVOKE ALL ON FUNCTION public.atelier_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.atelier_etat() TO authenticated;

DO $$
BEGIN
  IF public.heros_xp_cumule(2) <> 52 OR public.heros_niveau(52) <> 2
     OR public.relique_valeur_principale('atq', 5, 12) <> 280 THEN
    RAISE EXCEPTION 'Migration 627 : barème du héros ou des reliques inattendu';
  END IF;
  RAISE NOTICE 'Migration 627 OK : le niveau du héros (1 → 60, 5 élévations, talent 1 → 6), les reliques (4 emplacements, 6 séries, 3 à 5 étoiles), atelier_etat.';
END $$;
