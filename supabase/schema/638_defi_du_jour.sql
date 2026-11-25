-- =============================================================================
-- Studuel — Migration 638 : LE DÉFI DU JOUR
--
-- Lucas, 25/11/2026 (docs/CADRAGE-PROFONDEUR.md) : « fais le maximum pour la
-- durée de vie du jeu ». Un rendez-vous de plus par jour, court et juste :
--
-- LE DÉFI DU JOUR. Un prof par jour, et LA MÊME GRILLE de questions pour toute
-- la classe (la graine vient du jour et de la classe : c'est l'écran qui tire,
-- lib/profondeur/defi-jour.ts). Le combat se joue à FORCE ÉGALE : ni niveau du
-- héros, ni relique, ni mutateur. Trois étoiles comme à la Tour (vaincre, une
-- erreur au plus, sans erreur). Chaque étoile NOUVELLE du jour paie 3 essences
-- grises de la famille du jour et 5 poussières ; les trois étoiles ajoutent
-- une essence d'argent. Sept jours d'affilée : 3 gemmes (une fois par jour de
-- palier). On peut rejouer pour gagner une étoile de plus, jamais deux fois
-- le même butin.
--
-- Le jour est la clé UTC, comme partout. La table ne garde qu'une ligne par
-- élève et par jour ; elle suit la suppression du compte (ON DELETE CASCADE).
--
-- PRÉREQUIS : 626 (sac), 628 (profondeur_gemmes). Idempotente. À exécuter à la
-- main : Supabase Dashboard → SQL Editor → Run. Sans elle, l'écran dit
-- « bientôt » et rien d'autre ne change.
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.defi_jour (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  jour    DATE        NOT NULL,
  etoiles SMALLINT    NOT NULL DEFAULT 0 CHECK (etoiles BETWEEN 0 AND 3),
  erreurs SMALLINT    NOT NULL DEFAULT 0 CHECK (erreurs >= 0),
  classe  TEXT,
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, jour)
);
CREATE INDEX IF NOT EXISTS defi_jour_jour_classe_idx ON public.defi_jour (jour, classe);

ALTER TABLE public.defi_jour ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "defi_jour_select_own" ON public.defi_jour;
CREATE POLICY "defi_jour_select_own" ON public.defi_jour
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE INSERT, UPDATE, DELETE ON public.defi_jour FROM anon, authenticated;
GRANT SELECT ON public.defi_jour TO authenticated;

-- Interne : les jours d'affilée d'un élève, en remontant depuis p_depuis.
CREATE OR REPLACE FUNCTION public.defi_jour_serie(p_user UUID, p_depuis DATE)
RETURNS INTEGER
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COUNT(*)::INTEGER
    FROM (
      SELECT jour, ROW_NUMBER() OVER (ORDER BY jour DESC) AS rang
        FROM public.defi_jour
       WHERE user_id = p_user AND jour <= p_depuis AND etoiles >= 1
    ) s
   WHERE s.jour = p_depuis - (s.rang - 1)::INTEGER;
$$;
REVOKE ALL ON FUNCTION public.defi_jour_serie(UUID, DATE) FROM PUBLIC, anon, authenticated;

-- {jour, etoiles, serie, joueurs, parfaits} ; NULL sans session.
CREATE OR REPLACE FUNCTION public.defi_jour_etat()
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_jour    DATE := (now() AT TIME ZONE 'utc')::DATE;
  v_etoiles INTEGER;
  v_classe  TEXT;
  v_joueurs INTEGER;
  v_parfaits INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN NULL; END IF;
  SELECT etoiles INTO v_etoiles FROM public.defi_jour WHERE user_id = v_user AND jour = v_jour;
  v_etoiles := COALESCE(v_etoiles, 0);
  SELECT grade_level INTO v_classe FROM public.profiles WHERE id = v_user;
  SELECT COUNT(*), COUNT(*) FILTER (WHERE etoiles = 3) INTO v_joueurs, v_parfaits
    FROM public.defi_jour
   WHERE jour = v_jour AND classe IS NOT DISTINCT FROM v_classe AND etoiles >= 1;
  RETURN jsonb_build_object(
    'jour', to_char(v_jour, 'YYYY-MM-DD'),
    'etoiles', v_etoiles,
    'serie', public.defi_jour_serie(v_user, CASE WHEN v_etoiles >= 1 THEN v_jour ELSE v_jour - 1 END),
    'joueurs', v_joueurs,
    'parfaits', v_parfaits
  );
END;
$$;
REVOKE ALL ON FUNCTION public.defi_jour_etat() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.defi_jour_etat() TO authenticated;

-- L'issue d'un défi gagné : compte les étoiles NOUVELLES du jour, verse leur butin.
CREATE OR REPLACE FUNCTION public.defi_jour_valider(p_etoiles INTEGER, p_erreurs INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_jour    DATE := (now() AT TIME ZONE 'utc')::DATE;
  v_etoiles INTEGER := GREATEST(1, LEAST(COALESCE(p_etoiles, 1), 3));
  v_avant   INTEGER;
  v_classe  TEXT;
  v_famille TEXT;
  v_objet   TEXT;
  v_neuves  INTEGER;
  v_butin   JSONB := '[]'::jsonb;
  v_gemmes  INTEGER := 0;
  v_serie   INTEGER;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  SELECT grade_level INTO v_classe FROM public.profiles WHERE id = v_user;

  INSERT INTO public.defi_jour (user_id, jour, classe) VALUES (v_user, v_jour, v_classe)
  ON CONFLICT (user_id, jour) DO NOTHING;
  SELECT etoiles INTO v_avant FROM public.defi_jour
   WHERE user_id = v_user AND jour = v_jour FOR UPDATE;

  v_neuves := GREATEST(0, v_etoiles - v_avant);
  IF v_neuves > 0 THEN
    UPDATE public.defi_jour
       SET etoiles = v_etoiles, erreurs = GREATEST(0, LEAST(COALESCE(p_erreurs, 0), 99)), le = now()
     WHERE user_id = v_user AND jour = v_jour;

    -- La famille du jour : la même pour tous (numéro du jour depuis 1970, modulo 6).
    v_famille := (public.profondeur_familles())[1 + (v_jour - DATE '1970-01-01') % 6];
    v_objet := 'ess_' || v_famille || '_1';
    PERFORM public.sac_ajouter(v_user, v_objet, 3 * v_neuves);
    PERFORM public.sac_ajouter(v_user, 'poussiere', 5 * v_neuves);
    v_butin := v_butin || jsonb_build_object('objet', v_objet, 'quantite', 3 * v_neuves)
                       || jsonb_build_object('objet', 'poussiere', 'quantite', 5 * v_neuves);
    IF v_etoiles = 3 THEN
      PERFORM public.sac_ajouter(v_user, 'ess_' || v_famille || '_2', 1);
      v_butin := v_butin || jsonb_build_object('objet', 'ess_' || v_famille || '_2', 'quantite', 1);
    END IF;

    -- Sept jours d'affilée (14, 21…) : trois gemmes, une fois par jour de palier.
    IF v_avant = 0 THEN
      v_serie := public.defi_jour_serie(v_user, v_jour);
      IF v_serie > 0 AND v_serie % 7 = 0 THEN
        v_gemmes := public.profondeur_gemmes(v_user, 'saison', 'defi_jour:' || to_char(v_jour, 'YYYY-MM-DD'), 3);
      END IF;
    END IF;
    PERFORM public.profondeur_noter(v_user, 'defi_jour', to_char(v_jour, 'YYYY-MM-DD'), v_neuves);
  END IF;

  RETURN jsonb_build_object('ok', true, 'etoiles', GREATEST(v_avant, v_etoiles), 'nouvelles', v_neuves,
                            'butin', v_butin, 'gemmes', v_gemmes,
                            'serie', public.defi_jour_serie(v_user, v_jour));
END;
$$;
REVOKE ALL ON FUNCTION public.defi_jour_valider(INTEGER, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.defi_jour_valider(INTEGER, INTEGER) TO authenticated;

DO $$
BEGIN
  RAISE NOTICE 'Migration 638 OK : le défi du jour (une grille par classe, trois étoiles, série de sept jours).';
END $$;
