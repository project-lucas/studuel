-- =============================================================================
-- 630 — LE TABLEAU DE RÉVISION (25/11/2026)
--
-- Lucas : « la liste des matières, verticales, avec leurs chapitres et une
-- notation par l'élève de son degré de maîtrise (par lui-même), avec la
-- possibilité de supprimer des chapitres, d'en ajouter, de changer le nom d'un
-- chapitre. C'est pour donner une vue visuelle de l'avancée sur ses examens :
-- 3e, Terminale et Première (Première = les textes de français). »
--
-- UNE table : une ligne = un chapitre (ou un texte) du tableau d'UN élève pour
-- UN examen ('brevet', 'bac-francais', 'bac'). La première ouverture pose les
-- lignes du programme (le serveur de l'app les compose depuis le catalogue :
-- `tableau_revision_initialiser`), puis le tableau APPARTIENT à l'élève : il
-- note (0 = pas noté, 1 à 4), renomme, supprime, ajoute — un chapitre ou une
-- matière entière. Une ligne supprimée ne revient pas : l'initialisation ne
-- se fait qu'une fois par examen (`tableau_revision_init`).
--
-- Rien n'est versé (ni XP ni gemme) : c'est un outil de lucidité, pas une
-- source de récompense — on ne paie pas quelqu'un pour se dire « maîtrisé ».
--
-- Idempotente. Tables liées à l'utilisateur : ON DELETE CASCADE. Écritures par
-- RPC SECURITY DEFINER seulement (bornes de longueur et de nombre côté base).
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.tableau_revision (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  examen           TEXT        NOT NULL CHECK (examen IN ('brevet', 'bac-francais', 'bac')),
  matiere          TEXT        NOT NULL CHECK (char_length(matiere) BETWEEN 1 AND 80),
  matiere_position INTEGER     NOT NULL DEFAULT 0,
  titre            TEXT        NOT NULL CHECK (char_length(titre) BETWEEN 1 AND 140),
  maitrise         SMALLINT    NOT NULL DEFAULT 0 CHECK (maitrise BETWEEN 0 AND 4),
  position         INTEGER     NOT NULL DEFAULT 0,
  -- Le chapitre du catalogue derrière la ligne (lien vers son cours), s'il y en a un.
  chapter_id       UUID        REFERENCES public.chapters (id) ON DELETE SET NULL,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS tableau_revision_user_idx ON public.tableau_revision (user_id, examen);

ALTER TABLE public.tableau_revision ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "tableau_revision_select_own" ON public.tableau_revision;
CREATE POLICY "tableau_revision_select_own" ON public.tableau_revision
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE ALL ON public.tableau_revision FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.tableau_revision TO authenticated;

-- L'initialisation faite : une fois par examen, jamais rejouée.
CREATE TABLE IF NOT EXISTS public.tableau_revision_init (
  user_id UUID        NOT NULL REFERENCES public.profiles (id) ON DELETE CASCADE,
  examen  TEXT        NOT NULL CHECK (examen IN ('brevet', 'bac-francais', 'bac')),
  le      TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, examen)
);
ALTER TABLE public.tableau_revision_init ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "tableau_revision_init_select_own" ON public.tableau_revision_init;
CREATE POLICY "tableau_revision_init_select_own" ON public.tableau_revision_init
  FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
REVOKE ALL ON public.tableau_revision_init FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.tableau_revision_init TO authenticated;

-- Le plafond d'un tableau : de quoi tenir tout un bac, pas de quoi remplir la base.
CREATE OR REPLACE FUNCTION public.tableau_revision_plafond()
RETURNS INTEGER LANGUAGE sql IMMUTABLE AS $$ SELECT 400 $$;
REVOKE ALL ON FUNCTION public.tableau_revision_plafond() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_plafond() TO authenticated;

-- Un texte saisi, nettoyé : espaces resserrés, longueur bornée. NULL s'il est vide.
CREATE OR REPLACE FUNCTION public.tableau_revision_texte(p_texte TEXT, p_max INTEGER)
RETURNS TEXT LANGUAGE sql IMMUTABLE AS $$
  SELECT NULLIF(LEFT(btrim(regexp_replace(COALESCE(p_texte, ''), '\s+', ' ', 'g')), p_max), '')
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_texte(TEXT, INTEGER) FROM PUBLIC, anon, authenticated;

-- ---------------------------------------------------------------------------
-- L'état : {initialise, lignes: [{id, matiere, matiere_position, titre,
-- maitrise, position, chapter_id}]}, dans l'ordre d'affichage.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.tableau_revision_etat(p_examen TEXT)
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
    'examen', p_examen,
    'initialise', EXISTS (SELECT 1 FROM public.tableau_revision_init WHERE user_id = v_user AND examen = p_examen),
    'lignes', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
               'id', t.id, 'matiere', t.matiere, 'matiere_position', t.matiere_position,
               'titre', t.titre, 'maitrise', t.maitrise, 'position', t.position,
               'chapter_id', t.chapter_id)
             ORDER BY t.matiere_position, t.matiere, t.position, t.created_at, t.id)
        FROM public.tableau_revision t
       WHERE t.user_id = v_user AND t.examen = p_examen), '[]'::jsonb));
END;
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_etat(TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_etat(TEXT) TO authenticated;

-- ---------------------------------------------------------------------------
-- La première ouverture : pose les lignes du programme. `p_lignes` =
-- [{matiere, matiere_position, titre, position, chapter_id?}], composé par le
-- serveur de l'app depuis le catalogue. Sans effet si déjà initialisé.
-- {ok, posees} ou {ok:false, raison: anonyme | examen | deja}.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.tableau_revision_initialiser(p_examen TEXT, p_lignes JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   UUID := auth.uid();
  v_posees INTEGER := 0;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_examen NOT IN ('brevet', 'bac-francais', 'bac') THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'examen');
  END IF;

  INSERT INTO public.tableau_revision_init (user_id, examen) VALUES (v_user, p_examen)
  ON CONFLICT DO NOTHING;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'deja'); END IF;

  INSERT INTO public.tableau_revision (user_id, examen, matiere, matiere_position, titre, position, chapter_id)
  SELECT v_user, p_examen, l.matiere, l.matiere_position, l.titre, l.position,
         (SELECT c.id FROM public.chapters c WHERE c.id = l.chapter_id)
    FROM (
      SELECT public.tableau_revision_texte(e ->> 'matiere', 80)  AS matiere,
             COALESCE((e ->> 'matiere_position')::int, 0)        AS matiere_position,
             public.tableau_revision_texte(e ->> 'titre', 140)   AS titre,
             COALESCE((e ->> 'position')::int, 0)                AS position,
             CASE WHEN (e ->> 'chapter_id') ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
                  THEN (e ->> 'chapter_id')::uuid END            AS chapter_id
        FROM jsonb_array_elements(CASE WHEN jsonb_typeof(p_lignes) = 'array' THEN p_lignes ELSE '[]'::jsonb END) e
       LIMIT public.tableau_revision_plafond()
    ) l
   WHERE l.matiere IS NOT NULL AND l.titre IS NOT NULL;
  GET DIAGNOSTICS v_posees = ROW_COUNT;
  RETURN jsonb_build_object('ok', true, 'posees', v_posees);
END;
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_initialiser(TEXT, JSONB) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_initialiser(TEXT, JSONB) TO authenticated;

-- Note sa maîtrise : 0 (pas noté) à 4 (maîtrisé).
CREATE OR REPLACE FUNCTION public.tableau_revision_noter(p_id UUID, p_maitrise INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_maitrise IS NULL OR p_maitrise < 0 OR p_maitrise > 4 THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'note');
  END IF;
  UPDATE public.tableau_revision SET maitrise = p_maitrise, updated_at = now()
   WHERE id = p_id AND user_id = v_user;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'ligne'); END IF;
  RETURN jsonb_build_object('ok', true, 'id', p_id, 'maitrise', p_maitrise);
END;
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_noter(UUID, INTEGER) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_noter(UUID, INTEGER) TO authenticated;

-- Change le nom d'un chapitre.
CREATE OR REPLACE FUNCTION public.tableau_revision_renommer(p_id UUID, p_titre TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  UUID := auth.uid();
  v_titre TEXT := public.tableau_revision_texte(p_titre, 140);
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF v_titre IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'titre'); END IF;
  UPDATE public.tableau_revision SET titre = v_titre, updated_at = now()
   WHERE id = p_id AND user_id = v_user;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'ligne'); END IF;
  RETURN jsonb_build_object('ok', true, 'id', p_id, 'titre', v_titre);
END;
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_renommer(UUID, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_renommer(UUID, TEXT) TO authenticated;

-- Supprime un chapitre.
CREATE OR REPLACE FUNCTION public.tableau_revision_supprimer(p_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  DELETE FROM public.tableau_revision WHERE id = p_id AND user_id = v_user;
  IF NOT FOUND THEN RETURN jsonb_build_object('ok', false, 'raison', 'ligne'); END IF;
  RETURN jsonb_build_object('ok', true, 'id', p_id);
END;
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_supprimer(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_supprimer(UUID) TO authenticated;

-- Ajoute un chapitre à une matière (nouvelle ou non) : il se pose en dernier.
-- {ok, ligne: {…}} ou {ok:false, raison: anonyme | examen | titre | matiere | plein}.
CREATE OR REPLACE FUNCTION public.tableau_revision_ajouter(p_examen TEXT, p_matiere TEXT, p_titre TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user    UUID := auth.uid();
  v_matiere TEXT := public.tableau_revision_texte(p_matiere, 80);
  v_titre   TEXT := public.tableau_revision_texte(p_titre, 140);
  v_mpos    INTEGER;
  v_pos     INTEGER;
  v_row     public.tableau_revision%ROWTYPE;
BEGIN
  IF v_user IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'anonyme'); END IF;
  IF p_examen NOT IN ('brevet', 'bac-francais', 'bac') THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'examen');
  END IF;
  IF v_matiere IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'matiere'); END IF;
  IF v_titre IS NULL THEN RETURN jsonb_build_object('ok', false, 'raison', 'titre'); END IF;
  IF (SELECT count(*) FROM public.tableau_revision WHERE user_id = v_user AND examen = p_examen)
     >= public.tableau_revision_plafond() THEN
    RETURN jsonb_build_object('ok', false, 'raison', 'plein');
  END IF;

  -- La matière garde sa place si elle existe ; une nouvelle se pose après les autres.
  SELECT min(matiere_position) INTO v_mpos
    FROM public.tableau_revision WHERE user_id = v_user AND examen = p_examen AND matiere = v_matiere;
  IF v_mpos IS NULL THEN
    SELECT COALESCE(max(matiere_position), -1) + 1 INTO v_mpos
      FROM public.tableau_revision WHERE user_id = v_user AND examen = p_examen;
  END IF;
  SELECT COALESCE(max(position), -1) + 1 INTO v_pos
    FROM public.tableau_revision WHERE user_id = v_user AND examen = p_examen AND matiere = v_matiere;

  -- Ajouter, c'est aussi « commencer » son tableau : plus d'initialisation après.
  INSERT INTO public.tableau_revision_init (user_id, examen) VALUES (v_user, p_examen) ON CONFLICT DO NOTHING;

  INSERT INTO public.tableau_revision (user_id, examen, matiere, matiere_position, titre, position)
  VALUES (v_user, p_examen, v_matiere, v_mpos, v_titre, v_pos)
  RETURNING * INTO v_row;
  RETURN jsonb_build_object('ok', true, 'ligne', jsonb_build_object(
    'id', v_row.id, 'matiere', v_row.matiere, 'matiere_position', v_row.matiere_position,
    'titre', v_row.titre, 'maitrise', v_row.maitrise, 'position', v_row.position, 'chapter_id', NULL));
END;
$$;
REVOKE ALL ON FUNCTION public.tableau_revision_ajouter(TEXT, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.tableau_revision_ajouter(TEXT, TEXT, TEXT) TO authenticated;

DO $$
BEGIN
  IF public.tableau_revision_plafond() <> 400 THEN
    RAISE EXCEPTION 'Migration 630 : plafond du tableau de révision inattendu';
  END IF;
  RAISE NOTICE 'Migration 630 OK : le tableau de révision (brevet, bac de français, bac) — noter, renommer, supprimer, ajouter.';
END $$;
