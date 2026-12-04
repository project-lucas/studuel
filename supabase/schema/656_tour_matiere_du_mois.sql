-- =============================================================================
-- Studuel — Migration 656 : LA TOUR DE LA MATIÈRE DU MOIS (03/12/2026)
--
-- Lucas : « on ne sait pas sur quoi on va être interrogé » ; « ok pour un
-- choix par mois de la Tour, et les paliers se débloquent chaque semaine »
-- (« le but : pousser à la reconnexion ») ; « la Tour, il faut faire du
-- perfect ».
--
-- 1. LA MATIÈRE DU MOIS (`tour_matieres`) : l'élève la choisit à la première
--    ouverture du mois ; toute la Tour l'interroge sur elle, un chapitre (ou
--    une tranche de chapitres) par étage, le Proviseur du 12e sur tout. Il
--    peut en CHANGER UNE FOIS dans le mois : la Tour repart alors de l'étage 1.
--
-- 2. TROIS PALIERS DE QUATRE ÉTAGES, ouverts les 1er, 8 et 15 du mois (UTC).
--    `tour_valider` refuse un étage dont le palier n'est pas encore ouvert.
--
-- 3. LE COFFRE DU PALIER s'ouvre au PERFECT : ses quatre étages à trois
--    étoiles (`tour_coffre_ouvrir`, `tour_coffres`). Il contient ce que
--    payaient les trois étoiles des étages 3, 6, 9, 12 et 4, 8, 12 : une
--    relique (4★, 4★, 5★) et 5 gemmes. Une étoile d'étage ne paie plus que
--    ses essences et sa poussière.
--
-- 4. LE BUTIN NE SE PAIE QU'UNE FOIS PAR MOIS : changer de matière remet les
--    étoiles à zéro, pas la colonne `paye` (le plus d'étoiles déjà payées sur
--    cet étage ce mois-ci). Regagner une étoile déjà payée ne rapporte rien.
--
-- PRÉREQUIS : 626, 627, 628. Idempotente. À exécuter à la main : Supabase
-- Dashboard → SQL Editor → Run. Sans elle, la Tour reste celle de la 628
-- (tout le programme, aucun palier par semaine).
-- MIROIR : lib/profondeur/tour.ts (palierOuvertLe, coffreDuPalier), relu par
-- lib/profondeur/tour-paliers.test.ts.
-- =============================================================================

-- ─────────────────────────────────────────────── 1. la matière du mois

CREATE TABLE IF NOT EXISTS public.tour_matieres (
  user_id     UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  mois        TEXT        NOT NULL CHECK (mois ~ '^\d{4}-\d{2}$'),
  matiere     TEXT        NOT NULL CHECK (char_length(matiere) BETWEEN 1 AND 64),
  changements SMALLINT    NOT NULL DEFAULT 0 CHECK (changements BETWEEN 0 AND 1),
  le          TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, mois)
);

ALTER TABLE public.tour_matieres ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "tour_matieres_select_own" ON public.tour_matieres;
CREATE POLICY "tour_matieres_select_own" ON public.tour_matieres
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.tour_matieres FROM anon, authenticated;
GRANT SELECT ON public.tour_matieres TO authenticated;

-- ─────────────────────────────────────────────── 2. les coffres de palier

CREATE TABLE IF NOT EXISTS public.tour_coffres (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  mois    TEXT        NOT NULL CHECK (mois ~ '^\d{4}-\d{2}$'),
  palier  SMALLINT    NOT NULL CHECK (palier BETWEEN 1 AND 3),
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, mois, palier)
);

ALTER TABLE public.tour_coffres ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "tour_coffres_select_own" ON public.tour_coffres;
CREATE POLICY "tour_coffres_select_own" ON public.tour_coffres
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.tour_coffres FROM anon, authenticated;
GRANT SELECT ON public.tour_coffres TO authenticated;

-- ───────────────────────────── 3. les étoiles déjà payées (anti-doublon)

ALTER TABLE public.tour_etages ADD COLUMN IF NOT EXISTS paye SMALLINT NOT NULL DEFAULT 0;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'tour_etages_paye_check'
                    AND conrelid = 'public.tour_etages'::regclass) THEN
    ALTER TABLE public.tour_etages ADD CONSTRAINT tour_etages_paye_check CHECK (paye BETWEEN 0 AND 3);
  END IF;
END $$;
UPDATE public.tour_etages SET paye = etoiles WHERE paye < etoiles;

-- ─────────────────────────────────────────────────────────── 4. l'état

-- {version: 2, mois, jour, matiere, changements, coffres: [palier…],
--  etages: [{etage, etoiles}]} ; NULL sans session.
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
  v_m    public.tour_matieres%ROWTYPE;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  SELECT * INTO v_m FROM public.tour_matieres WHERE user_id = v_user AND mois = v_mois;
  RETURN jsonb_build_object(
    'version', 2,
    'mois', v_mois,
    'jour', to_char(now() AT TIME ZONE 'utc', 'YYYY-MM-DD'),
    'matiere', v_m.matiere,
    'changements', COALESCE(v_m.changements, 0),
    'coffres', COALESCE((SELECT jsonb_agg(palier ORDER BY palier)
                           FROM public.tour_coffres WHERE user_id = v_user AND mois = v_mois), '[]'::jsonb),
    'etages', COALESCE((SELECT jsonb_agg(jsonb_build_object('etage', etage, 'etoiles', etoiles) ORDER BY etage)
                          FROM public.tour_etages WHERE user_id = v_user AND mois = v_mois), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.tour_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tour_etat() TO authenticated;

-- ─────────────────────────────────────────── 5. choisir la matière du mois

-- {ok, matiere, changements} ou {ok:false, raison: anonyme | matiere | change}.
-- Le premier choix est libre ; un SEUL changement ensuite, qui remet les
-- étoiles du mois à zéro (pas `paye` : le butin ne se repaie pas).
CREATE OR REPLACE FUNCTION public.tour_matiere_choisir(p_matiere TEXT)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_mois TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
  v_m    public.tour_matieres%ROWTYPE;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_matiere IS NULL OR NOT EXISTS (SELECT 1 FROM public.subjects WHERE slug = p_matiere) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'matiere');
  END IF;

  SELECT * INTO v_m FROM public.tour_matieres WHERE user_id = v_user AND mois = v_mois FOR UPDATE;
  IF NOT FOUND THEN
    INSERT INTO public.tour_matieres (user_id, mois, matiere) VALUES (v_user, v_mois, p_matiere)
    ON CONFLICT (user_id, mois) DO NOTHING;
    RETURN jsonb_build_object('ok', true, 'matiere', p_matiere, 'changements', 0);
  END IF;
  IF v_m.matiere = p_matiere THEN
    RETURN jsonb_build_object('ok', true, 'matiere', p_matiere, 'changements', v_m.changements);
  END IF;
  IF v_m.changements >= 1 THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'change');
  END IF;

  UPDATE public.tour_matieres SET matiere = p_matiere, changements = changements + 1, le = now()
   WHERE user_id = v_user AND mois = v_mois;
  UPDATE public.tour_etages SET etoiles = 0, le = now() WHERE user_id = v_user AND mois = v_mois;
  RETURN jsonb_build_object('ok', true, 'matiere', p_matiere, 'changements', v_m.changements + 1);
END;
$$;
REVOKE ALL ON FUNCTION public.tour_matiere_choisir(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tour_matiere_choisir(TEXT) TO authenticated;

-- ─────────────────────────────────────────────── 6. valider un étage

-- Remplace celle de la 628. {ok, etage, etoiles, nouvelles, butin, gemmes} ou
-- {ok:false, raison: anonyme | etage | matiere | palier | ferme}.
-- MIROIR du butin d'une étoile : butinDeLEtoile (lib/profondeur/tour.ts).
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
  v_jour     INTEGER := EXTRACT(DAY FROM now() AT TIME ZONE 'utc')::INTEGER;
  v_etoiles  INTEGER := GREATEST(1, LEAST(COALESCE(p_etoiles, 1), 3));
  v_palier   INTEGER;
  v_avant    INTEGER;
  v_paye     INTEGER;
  v_payables INTEGER;
  v_famille  TEXT;
  v_objet    TEXT;
  v_qte      INTEGER;
  v_butin    JSONB := '[]'::jsonb;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_etage IS NULL OR p_etage < 1 OR p_etage > 12 THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'etage');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.tour_matieres WHERE user_id = v_user AND mois = v_mois) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'matiere');
  END IF;
  -- Les paliers s'ouvrent les 1er, 8 et 15 du mois.
  v_palier := (p_etage - 1) / 4 + 1;
  IF v_jour < 1 + 7 * (v_palier - 1) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'palier');
  END IF;
  IF p_etage > 1 AND NOT EXISTS (SELECT 1 FROM public.tour_etages
                                  WHERE user_id = v_user AND mois = v_mois
                                    AND etage = p_etage - 1 AND etoiles >= 1) THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'ferme');
  END IF;

  INSERT INTO public.tour_etages (user_id, mois, etage) VALUES (v_user, v_mois, p_etage)
  ON CONFLICT (user_id, mois, etage) DO NOTHING;
  SELECT etoiles, paye INTO v_avant, v_paye FROM public.tour_etages
   WHERE user_id = v_user AND mois = v_mois AND etage = p_etage FOR UPDATE;

  IF v_etoiles > v_avant THEN
    UPDATE public.tour_etages SET etoiles = v_etoiles, paye = GREATEST(paye, v_etoiles), le = now()
     WHERE user_id = v_user AND mois = v_mois AND etage = p_etage;

    -- Seules les étoiles jamais payées ce mois-ci rapportent : des essences
    -- de la famille de l'étage (qualité 1 aux étages 1-4, 2 aux 5-8, 3 aux
    -- 9-12) et de la poussière.
    v_payables := GREATEST(0, v_etoiles - v_paye);
    IF v_payables > 0 THEN
      v_famille := (public.profondeur_familles())[1 + (p_etage - 1) % 6];
      v_objet := 'ess_' || v_famille || '_' || (1 + (p_etage - 1) / 4);
      v_qte := v_payables * CASE WHEN p_etage <= 4 THEN 4 WHEN p_etage <= 8 THEN 2 ELSE 1 END;
      PERFORM public.sac_ajouter(v_user, v_objet, v_qte);
      PERFORM public.sac_ajouter(v_user, 'poussiere', 10 * v_payables);
      v_butin := v_butin || jsonb_build_object('objet', v_objet, 'quantite', v_qte)
                         || jsonb_build_object('objet', 'poussiere', 'quantite', 10 * v_payables);
      PERFORM public.profondeur_noter(v_user, 'tour_etoile', v_mois || ':' || p_etage, v_payables);
    END IF;
  END IF;

  RETURN jsonb_build_object('ok', true, 'etage', p_etage, 'etoiles', GREATEST(v_avant, v_etoiles),
                            'nouvelles', GREATEST(0, v_etoiles - v_avant),
                            'butin', v_butin, 'gemmes', 0);
END;
$$;
REVOKE ALL ON FUNCTION public.tour_valider(INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tour_valider(INTEGER, INTEGER) TO authenticated;

-- ─────────────────────────────────────── 7. ouvrir le coffre d'un palier

-- {ok, palier, butin: [{relique}], gemmes} ou
-- {ok:false, raison: anonyme | palier | parfait | deja}.
-- MIROIR : coffreDuPalier (lib/profondeur/tour.ts).
CREATE OR REPLACE FUNCTION public.tour_coffre_ouvrir(p_palier INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_mois   TEXT := to_char(now() AT TIME ZONE 'utc', 'YYYY-MM');
  v_rarete INTEGER;
  v_gemmes INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_palier IS NULL OR p_palier < 1 OR p_palier > 3 THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'palier');
  END IF;
  IF (SELECT count(*) FROM public.tour_etages
       WHERE user_id = v_user AND mois = v_mois
         AND etage BETWEEN 4 * p_palier - 3 AND 4 * p_palier AND etoiles = 3) < 4 THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'parfait');
  END IF;

  INSERT INTO public.tour_coffres (user_id, mois, palier) VALUES (v_user, v_mois, p_palier)
  ON CONFLICT (user_id, mois, palier) DO NOTHING;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'deja'); END IF;

  v_rarete := CASE WHEN p_palier >= 3 THEN 5 ELSE 4 END;
  -- Même clé que les gemmes des trois étoiles des étages 4, 8, 12 (628) :
  -- le mois de la bascule ne paie pas deux fois.
  v_gemmes := public.profondeur_gemmes(v_user, 'tour', v_mois || ':' || (4 * p_palier), 5);
  RETURN jsonb_build_object('ok', true, 'palier', p_palier,
                            'butin', jsonb_build_array(jsonb_build_object('relique', public.relique_creer(v_user, NULL, v_rarete))),
                            'gemmes', v_gemmes);
END;
$$;
REVOKE ALL ON FUNCTION public.tour_coffre_ouvrir(INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tour_coffre_ouvrir(INTEGER) TO authenticated;
