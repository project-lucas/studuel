-- =============================================================================
-- Studuel — Migration 626 : LE SAC, LA RÉCOLTE ET LE JARDIN
--
-- Lucas, 25/11/2026 : « fais le maximum pour la profondeur et la durée de vie
-- du jeu (Genshin en a une grosse : artefacts, farm, récolte de fleurs,
-- élévation…), Studuel doit en avoir une également ». Cadrage :
-- docs/CADRAGE-PROFONDEUR.md. Cette migration pose le SOCLE des matériaux ;
-- la 627 les dépense (héros, reliques), la 628 en fait tomber des gardiens et
-- de la Tour, la 629 en verse par les quêtes de la semaine et la saison.
--
-- LA RÈGLE.
--   · LE SAC : des objets comptés par élève. Rien ne s'achète : tout se gagne.
--   · LA RÉCOLTE : réviser une matière fait tomber les ESSENCES de sa famille
--     (lettres, nombres, nature, monde, langues, arts) — 1 essence tous les
--     10 points de travail, 120 points au plus par jour et par famille, et une
--     essence rare (qualité 2) à 60 puis à 120 points. Les points sont ceux de
--     la Traque (carte 4, bonne réponse 2, leçon 15, quiz 25).
--   · LA FUSION : 3 essences d'une qualité en font 1 de la qualité au-dessus ;
--     LA TRANSMUTATION : 2 essences d'une famille en font 1 d'une autre.
--   · LE JARDIN : 2 parcelles (3 au niveau 8, 4 au niveau 15). On plante le
--     jour où l'on a travaillé ; 4 heures plus tard on cueille 2 fleurs
--     (lys 45 %, campanule 30 %, edelweiss 20 %, rose de givre 5 %). Deux
--     plantations par parcelle et par jour.
--
-- CE QU'ELLE INSTALLE.
--   1. `sac` (lecture par soi seul) + `sac_ajouter` / `sac_retirer` (internes) ;
--   2. `profondeur_journal` : le registre des gestes de profondeur (cueillette,
--      gardien vaincu, étoile de Tour…), d'où les quêtes de la semaine, la
--      saison et le Proviseur du mois DÉRIVENT leurs compteurs ;
--   3. `recolte_jour` + `recolte_bareme()` + `recolte_crediter(famille, points)` ;
--   4. `sac_fusionner`, `sac_transmuter` ;
--   5. `jardin_parcelles` + `jardin_bareme()` + `jardin_etat()` /
--      `jardin_planter(parcelle)` / `jardin_cueillir(parcelle)`.
--
-- PRÉREQUIS : 192 (profiles, user_wallet, xp_events). Idempotente. À exécuter
-- à la main : Supabase Dashboard → SQL Editor → Run. Sans elle, rien ne
-- casse : l'Atelier dit « bientôt », la révision ne récolte rien.
-- =============================================================================

-- ───────────────────────────────────────────────────────────── 1. le sac

CREATE TABLE IF NOT EXISTS public.sac (
  user_id  UUID    NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  objet    TEXT    NOT NULL,
  quantite INTEGER NOT NULL DEFAULT 0 CHECK (quantite >= 0),
  PRIMARY KEY (user_id, objet)
);

ALTER TABLE public.sac ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "sac_select_own" ON public.sac;
CREATE POLICY "sac_select_own" ON public.sac
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.sac FROM anon, authenticated;
GRANT SELECT ON public.sac TO authenticated;

-- Les familles de matières. MIROIR : lib/profondeur/objets.ts (FAMILLES).
CREATE OR REPLACE FUNCTION public.profondeur_familles()
RETURNS TEXT[]
LANGUAGE sql
IMMUTABLE
AS $$ SELECT ARRAY['lettres', 'nombres', 'nature', 'monde', 'langues', 'arts'] $$;
REVOKE ALL ON FUNCTION public.profondeur_familles() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profondeur_familles() TO authenticated;

-- Un objet connu du sac. MIROIR : lib/profondeur/objets.ts (estObjet).
CREATE OR REPLACE FUNCTION public.sac_objet_valide(p_objet TEXT)
RETURNS BOOLEAN
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT COALESCE(p_objet, '') ~ '^(ess_(lettres|nombres|nature|monde|langues|arts)_[123]|fleur_(lys|campanule|edelweiss|givre)|insigne_[123]|poussiere)$'
$$;
REVOKE ALL ON FUNCTION public.sac_objet_valide(TEXT) FROM PUBLIC, anon, authenticated;

-- Interne : ajoute des objets au sac (jamais appelée par le client).
CREATE OR REPLACE FUNCTION public.sac_ajouter(p_user UUID, p_objet TEXT, p_quantite INTEGER)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_user IS NULL OR COALESCE(p_quantite, 0) <= 0 OR NOT public.sac_objet_valide(p_objet) THEN
    RETURN;
  END IF;
  INSERT INTO public.sac (user_id, objet, quantite)
  VALUES (p_user, p_objet, p_quantite)
  ON CONFLICT (user_id, objet) DO UPDATE SET quantite = public.sac.quantite + EXCLUDED.quantite;
END;
$$;
REVOKE ALL ON FUNCTION public.sac_ajouter(UUID, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- Interne : retire des objets ; FALSE (et rien n'est retiré) s'il en manque.
CREATE OR REPLACE FUNCTION public.sac_retirer(p_user UUID, p_objet TEXT, p_quantite INTEGER)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF COALESCE(p_quantite, 0) <= 0 THEN RETURN TRUE; END IF;
  UPDATE public.sac SET quantite = quantite - p_quantite
   WHERE user_id = p_user AND objet = p_objet AND quantite >= p_quantite;
  RETURN FOUND;
END;
$$;
REVOKE ALL ON FUNCTION public.sac_retirer(UUID, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- Interne : le sac contient-il tout un coût ({"objet": quantité, …}) ?
CREATE OR REPLACE FUNCTION public.sac_contient(p_user UUID, p_cout JSONB)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (
    SELECT 1 FROM jsonb_each_text(COALESCE(p_cout, '{}'::jsonb)) c
     WHERE COALESCE((SELECT s.quantite FROM public.sac s
                      WHERE s.user_id = p_user AND s.objet = c.key), 0) < c.value::int)
$$;
REVOKE ALL ON FUNCTION public.sac_contient(UUID, JSONB) FROM PUBLIC, anon, authenticated;

-- Interne : paie tout un coût, ou rien (FALSE).
CREATE OR REPLACE FUNCTION public.sac_payer(p_user UUID, p_cout JSONB)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_ligne RECORD;
BEGIN
  -- Les lignes du coût sont verrouillées d'abord : deux onglets ne paient pas deux fois.
  PERFORM 1 FROM public.sac
    WHERE user_id = p_user AND objet IN (SELECT jsonb_object_keys(COALESCE(p_cout, '{}'::jsonb)))
    FOR UPDATE;
  IF NOT public.sac_contient(p_user, p_cout) THEN RETURN FALSE; END IF;
  FOR v_ligne IN SELECT key, value::int AS q FROM jsonb_each_text(COALESCE(p_cout, '{}'::jsonb)) LOOP
    UPDATE public.sac SET quantite = quantite - v_ligne.q
     WHERE user_id = p_user AND objet = v_ligne.key;
  END LOOP;
  RETURN TRUE;
END;
$$;
REVOKE ALL ON FUNCTION public.sac_payer(UUID, JSONB) FROM PUBLIC, anon, authenticated;

-- ─────────────────────────────────────────────── 2. le registre des gestes

CREATE TABLE IF NOT EXISTS public.profondeur_journal (
  id      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  type    TEXT        NOT NULL,
  cle     TEXT        NOT NULL DEFAULT '',
  valeur  INTEGER     NOT NULL DEFAULT 1,
  le      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS profondeur_journal_user_idx
  ON public.profondeur_journal (user_id, type, le);

ALTER TABLE public.profondeur_journal ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "profondeur_journal_select_own" ON public.profondeur_journal;
CREATE POLICY "profondeur_journal_select_own" ON public.profondeur_journal
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.profondeur_journal FROM anon, authenticated;
GRANT SELECT ON public.profondeur_journal TO authenticated;

CREATE OR REPLACE FUNCTION public.profondeur_noter(p_user UUID, p_type TEXT, p_cle TEXT, p_valeur INTEGER)
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  INSERT INTO public.profondeur_journal (user_id, type, cle, valeur)
  VALUES (p_user, p_type, LEFT(COALESCE(p_cle, ''), 80), COALESCE(p_valeur, 1));
$$;
REVOKE ALL ON FUNCTION public.profondeur_noter(UUID, TEXT, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- ─────────────────────────────────────────────────────────── 3. la récolte

CREATE TABLE IF NOT EXISTS public.recolte_jour (
  user_id  UUID    NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  jour     DATE    NOT NULL,
  famille  TEXT    NOT NULL,
  points   INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
  essences INTEGER NOT NULL DEFAULT 0 CHECK (essences >= 0),
  PRIMARY KEY (user_id, jour, famille)
);

ALTER TABLE public.recolte_jour ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "recolte_jour_select_own" ON public.recolte_jour;
CREATE POLICY "recolte_jour_select_own" ON public.recolte_jour
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.recolte_jour FROM anon, authenticated;
GRANT SELECT ON public.recolte_jour TO authenticated;

-- MIROIR : lib/profondeur/recolte.ts (BAREME_RECOLTE), relu par son test.
CREATE OR REPLACE FUNCTION public.recolte_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'points_par_essence', 10,
    'plafond_points', 120,
    'points_rare', 60,
    'fusion', 3,
    'transmutation', 2);
$$;
REVOKE ALL ON FUNCTION public.recolte_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.recolte_bareme() TO authenticated;

-- Le bonus de récolte du héros (en pour-mille). La 627 la remplace par la
-- vraie (reliques du héros actif) ; ici, posée seulement si elle manque, pour
-- que rejouer la 626 après la 627 ne l'écrase pas.
DO $$
BEGIN
  IF to_regprocedure('public.recolte_bonus(uuid)') IS NULL THEN
    EXECUTE $f$
      CREATE FUNCTION public.recolte_bonus(p_user UUID)
      RETURNS INTEGER LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
      AS 'SELECT 0'
    $f$;
    EXECUTE 'REVOKE ALL ON FUNCTION public.recolte_bonus(UUID) FROM PUBLIC, anon, authenticated';
  END IF;
END $$;

-- Crédite le travail d'une famille de matières et verse les essences dues.
-- Rend {ok, famille, essences, rares, points, plafond} ; ok:false si anonyme
-- ou famille inconnue. Le client n'annonce que des points de travail, bornés
-- ici par le plafond du jour.
CREATE OR REPLACE FUNCTION public.recolte_crediter(p_famille TEXT, p_points INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_today   DATE := (now() AT TIME ZONE 'utc')::date;
  v_bareme  JSONB := public.recolte_bareme();
  v_par     INTEGER := (v_bareme ->> 'points_par_essence')::int;
  v_plafond INTEGER := (v_bareme ->> 'plafond_points')::int;
  v_rare    INTEGER := (v_bareme ->> 'points_rare')::int;
  v_avant   INTEGER;
  v_deja    INTEGER;
  v_apres   INTEGER;
  v_dues    INTEGER;
  v_neuves  INTEGER;
  v_rares   INTEGER;
BEGIN
  IF v_user IS NULL OR NOT (p_famille = ANY (public.profondeur_familles())) THEN
    RETURN jsonb_build_object('ok', false);
  END IF;

  INSERT INTO public.recolte_jour (user_id, jour, famille)
  VALUES (v_user, v_today, p_famille)
  ON CONFLICT (user_id, jour, famille) DO NOTHING;
  SELECT points, essences INTO v_avant, v_deja FROM public.recolte_jour
   WHERE user_id = v_user AND jour = v_today AND famille = p_famille FOR UPDATE;

  v_apres := LEAST(v_plafond, v_avant + GREATEST(0, COALESCE(p_points, 0)));
  v_dues := floor(v_apres::numeric * (1000 + GREATEST(0, public.recolte_bonus(v_user))) / 1000 / v_par)::int;
  v_neuves := GREATEST(0, v_dues - v_deja);
  v_rares := (v_apres / v_rare) - (v_avant / v_rare);

  UPDATE public.recolte_jour SET points = v_apres, essences = essences + v_neuves
   WHERE user_id = v_user AND jour = v_today AND famille = p_famille;
  PERFORM public.sac_ajouter(v_user, 'ess_' || p_famille || '_1', v_neuves);
  PERFORM public.sac_ajouter(v_user, 'ess_' || p_famille || '_2', v_rares);
  IF v_neuves + v_rares > 0 THEN
    PERFORM public.profondeur_noter(v_user, 'recolte', p_famille, v_neuves + v_rares);
  END IF;

  RETURN jsonb_build_object('ok', true, 'famille', p_famille, 'essences', v_neuves,
                            'rares', v_rares, 'points', v_apres, 'plafond', v_plafond);
END;
$$;
REVOKE ALL ON FUNCTION public.recolte_crediter(TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.recolte_crediter(TEXT, INTEGER) TO authenticated;

-- ───────────────────────────────────────── 4. fusion et transmutation

-- 3 essences d'une qualité → 1 de la qualité au-dessus, `p_fois` fois.
-- Rend {ok, objet, obtenu, fois} ou {ok:false, raison: anonyme | objet | manque}.
CREATE OR REPLACE FUNCTION public.sac_fusionner(p_objet TEXT, p_fois INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_fois   INTEGER := GREATEST(1, LEAST(COALESCE(p_fois, 1), 99));
  v_par    INTEGER := (public.recolte_bareme() ->> 'fusion')::int;
  v_obtenu TEXT;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF COALESCE(p_objet, '') !~ '^ess_(lettres|nombres|nature|monde|langues|arts)_[12]$' THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'objet');
  END IF;
  v_obtenu := LEFT(p_objet, length(p_objet) - 1) || (RIGHT(p_objet, 1)::int + 1);
  IF NOT public.sac_retirer(v_user, p_objet, v_par * v_fois) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque');
  END IF;
  PERFORM public.sac_ajouter(v_user, v_obtenu, v_fois);
  RETURN jsonb_build_object('ok', true, 'objet', p_objet, 'obtenu', v_obtenu, 'fois', v_fois);
END;
$$;
REVOKE ALL ON FUNCTION public.sac_fusionner(TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.sac_fusionner(TEXT, INTEGER) TO authenticated;

-- 2 essences d'une famille → 1 d'une autre, même qualité, `p_fois` fois.
CREATE OR REPLACE FUNCTION public.sac_transmuter(p_de TEXT, p_vers TEXT, p_fois INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_fois INTEGER := GREATEST(1, LEAST(COALESCE(p_fois, 1), 99));
  v_par  INTEGER := (public.recolte_bareme() ->> 'transmutation')::int;
  v_motif CONSTANT TEXT := '^ess_(lettres|nombres|nature|monde|langues|arts)_[123]$';
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF COALESCE(p_de, '') !~ v_motif OR COALESCE(p_vers, '') !~ v_motif
     OR p_de = p_vers OR RIGHT(p_de, 1) <> RIGHT(p_vers, 1) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'objet');
  END IF;
  IF NOT public.sac_retirer(v_user, p_de, v_par * v_fois) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'manque');
  END IF;
  PERFORM public.sac_ajouter(v_user, p_vers, v_fois);
  RETURN jsonb_build_object('ok', true, 'objet', p_de, 'obtenu', p_vers, 'fois', v_fois);
END;
$$;
REVOKE ALL ON FUNCTION public.sac_transmuter(TEXT, TEXT, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.sac_transmuter(TEXT, TEXT, INTEGER) TO authenticated;

-- ──────────────────────────────────────────────────────────── 5. le jardin

CREATE TABLE IF NOT EXISTS public.jardin_parcelles (
  user_id     UUID     NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  parcelle    SMALLINT NOT NULL CHECK (parcelle BETWEEN 1 AND 4),
  plante_le   TIMESTAMPTZ,
  jour        DATE,
  plantations INTEGER  NOT NULL DEFAULT 0 CHECK (plantations >= 0),
  PRIMARY KEY (user_id, parcelle)
);

ALTER TABLE public.jardin_parcelles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "jardin_parcelles_select_own" ON public.jardin_parcelles;
CREATE POLICY "jardin_parcelles_select_own" ON public.jardin_parcelles
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.jardin_parcelles FROM anon, authenticated;
GRANT SELECT ON public.jardin_parcelles TO authenticated;

-- MIROIR : lib/profondeur/jardin.ts (BAREME_JARDIN), relu par son test.
CREATE OR REPLACE FUNCTION public.jardin_bareme()
RETURNS JSONB
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT jsonb_build_object(
    'pousse_minutes', 240,
    'fleurs', 2,
    'plantations_jour', 2,
    'niveau_parcelle_3', 8,
    'niveau_parcelle_4', 15);
$$;
REVOKE ALL ON FUNCTION public.jardin_bareme() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.jardin_bareme() TO authenticated;

-- Interne : le nombre de parcelles ouvertes à ce niveau de compte.
CREATE OR REPLACE FUNCTION public.jardin_ouvertes(p_user UUID)
RETURNS INTEGER
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 2 + (COALESCE(w.level, 1) >= (public.jardin_bareme() ->> 'niveau_parcelle_3')::int)::int
           + (COALESCE(w.level, 1) >= (public.jardin_bareme() ->> 'niveau_parcelle_4')::int)::int
    FROM (SELECT 1) un
    LEFT JOIN public.user_wallet w ON w.user_id = p_user
$$;
REVOKE ALL ON FUNCTION public.jardin_ouvertes(UUID) FROM PUBLIC, anon, authenticated;

-- Interne : l'élève a-t-il travaillé aujourd'hui (une ligne d'XP du jour) ?
CREATE OR REPLACE FUNCTION public.a_travaille_aujourdhui(p_user UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.xp_events
                  WHERE user_id = p_user
                    AND created_at >= ((now() AT TIME ZONE 'utc')::date::timestamp AT TIME ZONE 'utc'))
$$;
REVOKE ALL ON FUNCTION public.a_travaille_aujourdhui(UUID) FROM PUBLIC, anon, authenticated;

-- Rend {maintenant, a_travaille, ouvertes, parcelles: [{parcelle, plante_le,
-- prete_le, plantations}]} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.jardin_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_today  DATE := (now() AT TIME ZONE 'utc')::date;
  v_pousse INTERVAL := make_interval(mins => (public.jardin_bareme() ->> 'pousse_minutes')::int);
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  RETURN jsonb_build_object(
    'maintenant', to_char(now() AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
    'a_travaille', public.a_travaille_aujourdhui(v_user),
    'ouvertes', public.jardin_ouvertes(v_user),
    'parcelles', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'parcelle', p.parcelle,
               'plante_le', to_char(p.plante_le AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
               'prete_le', to_char((p.plante_le + v_pousse) AT TIME ZONE 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"'),
               'plantations', CASE WHEN p.jour = v_today THEN p.plantations ELSE 0 END)
             ORDER BY p.parcelle)
        FROM public.jardin_parcelles p WHERE p.user_id = v_user), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.jardin_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.jardin_etat() TO authenticated;

-- Plante une parcelle. {ok} ou {ok:false, raison: anonyme | parcelle |
-- travail | occupee | plafond}.
CREATE OR REPLACE FUNCTION public.jardin_planter(p_parcelle INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  UUID := auth.uid();
  v_today DATE := (now() AT TIME ZONE 'utc')::date;
  v_max   INTEGER := (public.jardin_bareme() ->> 'plantations_jour')::int;
  v_row   public.jardin_parcelles;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_parcelle IS NULL OR p_parcelle < 1 OR p_parcelle > public.jardin_ouvertes(v_user) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'parcelle');
  END IF;
  IF NOT public.a_travaille_aujourdhui(v_user) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'travail');
  END IF;

  INSERT INTO public.jardin_parcelles (user_id, parcelle) VALUES (v_user, p_parcelle)
  ON CONFLICT (user_id, parcelle) DO NOTHING;
  SELECT * INTO v_row FROM public.jardin_parcelles
   WHERE user_id = v_user AND parcelle = p_parcelle FOR UPDATE;
  IF v_row.plante_le IS NOT NULL THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'occupee');
  END IF;
  IF v_row.jour = v_today AND v_row.plantations >= v_max THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'plafond');
  END IF;

  UPDATE public.jardin_parcelles
     SET plante_le = now(), jour = v_today,
         plantations = CASE WHEN jour = v_today THEN plantations + 1 ELSE 1 END
   WHERE user_id = v_user AND parcelle = p_parcelle;
  RETURN jsonb_build_object('ok', true);
END;
$$;
REVOKE ALL ON FUNCTION public.jardin_planter(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.jardin_planter(INTEGER) TO authenticated;

-- Cueille une parcelle mûre. {ok, fleurs: ['fleur_lys', …]} ou {ok:false,
-- raison: anonyme | vide | pousse}.
CREATE OR REPLACE FUNCTION public.jardin_cueillir(p_parcelle INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_bareme JSONB := public.jardin_bareme();
  v_pousse INTERVAL := make_interval(mins => (v_bareme ->> 'pousse_minutes')::int);
  v_nb     INTEGER := (v_bareme ->> 'fleurs')::int;
  v_row    public.jardin_parcelles;
  v_fleurs TEXT[] := ARRAY[]::TEXT[];
  v_tir    DOUBLE PRECISION;
  v_fleur  TEXT;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  SELECT * INTO v_row FROM public.jardin_parcelles
   WHERE user_id = v_user AND parcelle = p_parcelle FOR UPDATE;
  IF NOT FOUND OR v_row.plante_le IS NULL THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'vide');
  END IF;
  IF now() < v_row.plante_le + v_pousse THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'pousse');
  END IF;

  FOR i IN 1 .. v_nb LOOP
    v_tir := random();
    v_fleur := CASE WHEN v_tir < 0.45 THEN 'fleur_lys'
                    WHEN v_tir < 0.75 THEN 'fleur_campanule'
                    WHEN v_tir < 0.95 THEN 'fleur_edelweiss'
                    ELSE 'fleur_givre' END;
    v_fleurs := array_append(v_fleurs, v_fleur);
    PERFORM public.sac_ajouter(v_user, v_fleur, 1);
  END LOOP;
  UPDATE public.jardin_parcelles SET plante_le = NULL
   WHERE user_id = v_user AND parcelle = p_parcelle;
  PERFORM public.profondeur_noter(v_user, 'cueillette', p_parcelle::text, v_nb);

  RETURN jsonb_build_object('ok', true, 'fleurs', to_jsonb(v_fleurs));
END;
$$;
REVOKE ALL ON FUNCTION public.jardin_cueillir(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.jardin_cueillir(INTEGER) TO authenticated;

-- Vérification (à la main) :
--   select public.recolte_bareme(), public.jardin_bareme();
DO $$
BEGIN
  IF (public.recolte_bareme() ->> 'plafond_points')::int <> 120
     OR (public.jardin_bareme() ->> 'pousse_minutes')::int <> 240 THEN
    RAISE EXCEPTION 'Migration 626 : barème de la récolte ou du jardin inattendu';
  END IF;
  RAISE NOTICE 'Migration 626 OK : le sac, la récolte (1 essence / 10 points, 120 par jour et par famille), le jardin (4 h, 2 fleurs).';
END $$;
