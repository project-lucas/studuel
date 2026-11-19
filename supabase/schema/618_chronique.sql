-- =============================================================================
-- 618 — La Chronique de Hautecime : les chapitres vus (19/11/2026)
--
-- Le lore de Studuel (`docs/CADRAGE-LORE.md`) se raconte en
-- CHAPITRES : une courte cinématique puis une lettre d'un personnage, ouverts
-- par le niveau, les gardiens vaincus et la date de la saison
-- (`lib/lore/chronique.ts`, logique pure). Ici, la seule chose à retenir en
-- base : quels chapitres l'élève a déjà vus, pour ne pas les lui reproposer et
-- pour que la pastille « Nouveau chapitre » suive d'un téléphone à l'autre.
--
--   · `chronique_vus` : une ligne par (élève, chapitre) ; lecture par l'élève
--     seul ; ÉCRITURE par `chronique_marquer` seulement.
--   · `chronique_marquer(p_chapitre)` : la SEULE porte d'écriture, élève
--     connecté, bornée aux ids de la Chronique (la liste est RECOPIÉE ici ;
--     `lib/lore/chronique.test.ts` relit ce fichier pour le garantir). Rend
--     'ok' · 'deja' · 'inconnu' · 'anonyme'. Aucune récompense : un chapitre
--     se lit, il ne se paie pas.
--   · `ma_chronique()` : les chapitres déjà vus de l'appelant.
--   · ON DELETE CASCADE : un compte supprimé (596) emporte sa Chronique.
--
-- Rien ne casse sans elle : l'app retient alors les chapitres vus dans le
-- navigateur (repli de `lib/lore/chronique-vus.ts`).
-- IDEMPOTENTE. PRÉREQUIS : schema.sql.
-- À exécuter à la main : Supabase Dashboard → SQL Editor → Run.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. chronique_vus
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.chronique_vus (
  user_id  UUID        NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  chapitre TEXT        NOT NULL CHECK (char_length(chapitre) BETWEEN 1 AND 40),
  vu_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, chapitre)
);

ALTER TABLE public.chronique_vus ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "chronique_vus_lecture_soi" ON public.chronique_vus;
CREATE POLICY "chronique_vus_lecture_soi" ON public.chronique_vus
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

REVOKE ALL ON TABLE public.chronique_vus FROM PUBLIC, anon;
GRANT SELECT ON TABLE public.chronique_vus TO authenticated;

-- -----------------------------------------------------------------------------
-- 2. chronique_marquer(p_chapitre) : 'ok' · 'deja' · 'inconnu' · 'anonyme'
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.chronique_marquer(p_chapitre TEXT)
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := (SELECT auth.uid());
BEGIN
  IF v_uid IS NULL THEN RETURN 'anonyme'; END IF;

  -- LES IDS DE LA CHRONIQUE (lib/lore/chronique.ts, CHAPITRE_IDS), dans le
  -- même ordre. Un chapitre ajouté là-bas s'ajoute ici (nouvelle migration).
  IF COALESCE(p_chapitre, '') NOT IN (
    'page-blanche',
    'ailes',
    'lanterne',
    'ruines',
    'nuit'
  ) THEN
    RETURN 'inconnu';
  END IF;

  INSERT INTO public.chronique_vus (user_id, chapitre)
  VALUES (v_uid, p_chapitre)
  ON CONFLICT (user_id, chapitre) DO NOTHING;

  IF FOUND THEN RETURN 'ok'; END IF;
  RETURN 'deja';
END;
$$;

REVOKE ALL ON FUNCTION public.chronique_marquer(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chronique_marquer(TEXT) TO authenticated;

-- -----------------------------------------------------------------------------
-- 3. ma_chronique() : les chapitres déjà vus de l'appelant
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.ma_chronique()
RETURNS TABLE (chapitre TEXT, vu_at TIMESTAMPTZ)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT c.chapitre, c.vu_at
    FROM public.chronique_vus c
   WHERE c.user_id = (SELECT auth.uid())
   ORDER BY c.vu_at ASC, c.chapitre ASC;
$$;

REVOKE ALL ON FUNCTION public.ma_chronique() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.ma_chronique() TO authenticated;
