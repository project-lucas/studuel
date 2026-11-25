-- =============================================================================
-- Studuel ET Scolaria — Migration 631 : LE CURSUS « BIOLOGIE, INFORMATIQUE, HISTOIRE, LEA, AES, SOCIOLOGIE »
--
-- Un cursus du supérieur de plus (lib/superieur/cursus.ts, id « bio, info, histoire, lea, aes, socio »),
-- sur le modèle de la 606 : une classe par année (« L1 bio », « L2 bio », « L3 bio », « L1 info », « L2 info », « L3 info », « L1 histoire », « L2 histoire », « L3 histoire », « L1 lea », « L2 lea », « L3 lea », « L1 aes », « L2 aes », « L3 aes », « L1 socio », « L2 socio », « L3 socio »),
-- 54 matières, chacune pour les seules classes qui la suivent (`subjects.levels`).
-- Un collégien, un lycéen ou un étudiant d'un autre cursus ne les voit jamais.
--
-- Fichier GÉNÉRÉ par scripts/superieur-cursus-sql.mjs depuis
-- lib/superieur/cursus.ts — ne pas l'éditer à la main.
--
-- LE MÊME FICHIER pour les deux bases : Studuel (vbrwpnwvsnvvvozyzqrb) et
-- Scolaria (qbjviwqnrrtwxadlzial). Tant que le contenu (chapitres, cours,
-- quiz) n'est pas en base, l'app affiche le programme de chaque matière
-- (chapitresSupPour) ; les matières sans rien s'affichent « Bientôt ».
--
-- Idempotent (ON CONFLICT (slug) DO UPDATE). Supabase Dashboard → SQL Editor →
-- New query → Run.
-- =============================================================================

INSERT INTO public.subjects (slug, name, icon, color, category, levels)
VALUES
  ('bio-cellulaire', 'Biologie de la cellule', '🧬', 'green', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('bio-biochimie', 'Biochimie structurale et métabolique', '🧬', 'orange', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('bio-genetique', 'Génétique et hérédité', '🧬', 'purple', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('bio-moleculaire', 'Biologie moléculaire', '🧬', 'indigo', 'tronc_commun', '{"L2 bio","L3 bio"}'),
  ('bio-physiologie-animale', 'Physiologie animale', '🧬', 'red', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('bio-physiologie-vegetale', 'Biologie et physiologie végétales', '🧬', 'teal', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('bio-ecologie-evolution', 'Écologie et évolution', '🧬', 'green', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('bio-microbiologie-immunologie', 'Microbiologie et immunologie', '🧬', 'pink', 'tronc_commun', '{"L2 bio","L3 bio"}'),
  ('bio-chimie-vivant', 'Chimie pour le vivant', '🧬', 'yellow', 'tronc_commun', '{"L1 bio","L2 bio"}'),
  ('bio-statistiques', 'Statistiques pour la biologie', '🧬', 'slate', 'tronc_commun', '{"L1 bio","L2 bio","L3 bio"}'),
  ('info-algorithmique', 'Algorithmique et structures de données', '💻', 'purple', 'tronc_commun', '{"L1 info","L2 info","L3 info"}'),
  ('info-programmation', 'Programmation', '💻', 'blue', 'tronc_commun', '{"L1 info","L2 info","L3 info"}'),
  ('info-architecture-systemes', 'Architecture et systèmes d’exploitation', '💻', 'slate', 'tronc_commun', '{"L1 info","L2 info","L3 info"}'),
  ('info-bases-de-donnees', 'Bases de données', '💻', 'teal', 'tronc_commun', '{"L1 info","L2 info","L3 info"}'),
  ('info-reseaux', 'Réseaux', '💻', 'orange', 'tronc_commun', '{"L2 info","L3 info"}'),
  ('info-maths-discretes', 'Mathématiques pour l’informatique', '💻', 'indigo', 'tronc_commun', '{"L1 info","L2 info","L3 info"}'),
  ('info-web', 'Développement web', '💻', 'pink', 'tronc_commun', '{"L1 info","L2 info"}'),
  ('info-genie-logiciel', 'Génie logiciel', '💻', 'green', 'tronc_commun', '{"L2 info","L3 info"}'),
  ('info-langages-compilation', 'Théorie des langages et compilation', '💻', 'red', 'tronc_commun', '{"L2 info","L3 info"}'),
  ('info-ia-donnees', 'Intelligence artificielle et science des données', '💻', 'yellow', 'tronc_commun', '{"L3 info"}'),
  ('hist-ancienne', 'Histoire ancienne', '🏛️', 'yellow', 'tronc_commun', '{"L1 histoire","L2 histoire","L3 histoire"}'),
  ('hist-medievale', 'Histoire médiévale', '🏛️', 'red', 'tronc_commun', '{"L1 histoire","L2 histoire","L3 histoire"}'),
  ('hist-moderne', 'Histoire moderne', '🏛️', 'indigo', 'tronc_commun', '{"L1 histoire","L2 histoire","L3 histoire"}'),
  ('hist-contemporaine', 'Histoire contemporaine', '🏛️', 'blue', 'tronc_commun', '{"L1 histoire","L2 histoire","L3 histoire"}'),
  ('hist-historiographie', 'Historiographie et méthodes', '🏛️', 'slate', 'tronc_commun', '{"L1 histoire","L2 histoire","L3 histoire"}'),
  ('hist-geographie', 'Géographie', '🏛️', 'green', 'tronc_commun', '{"L1 histoire","L2 histoire","L3 histoire"}'),
  ('hist-art-archeologie', 'Histoire de l’art et archéologie', '🏛️', 'pink', 'tronc_commun', '{"L1 histoire","L2 histoire"}'),
  ('hist-sciences-auxiliaires', 'Sources et sciences auxiliaires', '🏛️', 'orange', 'tronc_commun', '{"L2 histoire","L3 histoire"}'),
  ('lea-anglais-langue', 'Anglais : langue et traduction', '🌍', 'blue', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-anglais-civilisation', 'Anglais : civilisation et monde des affaires', '🌍', 'red', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-espagnol-langue', 'Espagnol : langue et traduction', '🌍', 'orange', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-espagnol-civilisation', 'Espagnol : civilisation et monde des affaires', '🌍', 'yellow', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-economie-entreprise', 'Économie et gestion de l’entreprise', '🌍', 'green', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-droit-affaires', 'Droit des affaires internationales', '🌍', 'slate', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-commerce-international', 'Marketing et commerce international', '🌍', 'pink', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('lea-communication-interculturelle', 'Communication et outils professionnels', '🌍', 'purple', 'tronc_commun', '{"L1 lea","L2 lea","L3 lea"}'),
  ('aes-droit', 'Droit public et privé', '🏢', 'slate', 'tronc_commun', '{"L1 aes","L2 aes","L3 aes"}'),
  ('aes-economie', 'Économie générale', '🏢', 'green', 'tronc_commun', '{"L1 aes","L2 aes","L3 aes"}'),
  ('aes-gestion-comptabilite', 'Gestion et comptabilité', '🏢', 'orange', 'tronc_commun', '{"L1 aes","L2 aes","L3 aes"}'),
  ('aes-science-politique', 'Sociologie et science politique', '🏢', 'purple', 'tronc_commun', '{"L1 aes","L2 aes","L3 aes"}'),
  ('aes-histoire-economique', 'Histoire économique et sociale', '🏢', 'red', 'tronc_commun', '{"L1 aes","L2 aes"}'),
  ('aes-statistiques', 'Mathématiques et statistiques', '🏢', 'indigo', 'tronc_commun', '{"L1 aes","L2 aes","L3 aes"}'),
  ('aes-rh-droit-social', 'Ressources humaines et droit social', '🏢', 'pink', 'tronc_commun', '{"L2 aes","L3 aes"}'),
  ('aes-administration-publique', 'Administration et action publique', '🏢', 'teal', 'tronc_commun', '{"L2 aes","L3 aes"}'),
  ('socio-theories', 'Théories sociologiques', '👥', 'purple', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-methodes-quantitatives', 'Méthodes quantitatives', '👥', 'indigo', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-methodes-qualitatives', 'Enquête de terrain', '👥', 'orange', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-stratification', 'Classes, inégalités et mobilité sociale', '👥', 'red', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-famille-genre', 'Famille et genre', '👥', 'pink', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-travail-organisations', 'Sociologie du travail et des organisations', '👥', 'slate', 'tronc_commun', '{"L2 socio","L3 socio"}'),
  ('socio-anthropologie', 'Anthropologie', '👥', 'teal', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-politique', 'Sociologie politique', '👥', 'blue', 'tronc_commun', '{"L1 socio","L2 socio","L3 socio"}'),
  ('socio-demographie', 'Démographie', '👥', 'green', 'tronc_commun', '{"L1 socio","L2 socio"}'),
  ('socio-education-culture', 'Sociologie de l’éducation et de la culture', '👥', 'yellow', 'tronc_commun', '{"L2 socio","L3 socio"}')
ON CONFLICT (slug) DO UPDATE
  SET name = EXCLUDED.name, icon = EXCLUDED.icon, color = EXCLUDED.color,
      category = EXCLUDED.category, levels = EXCLUDED.levels;

DO $sonde$
DECLARE
  n integer;
BEGIN
  SELECT count(*) INTO n FROM public.subjects
   WHERE slug IN ('bio-cellulaire', 'bio-biochimie', 'bio-genetique', 'bio-moleculaire', 'bio-physiologie-animale', 'bio-physiologie-vegetale', 'bio-ecologie-evolution', 'bio-microbiologie-immunologie', 'bio-chimie-vivant', 'bio-statistiques', 'info-algorithmique', 'info-programmation', 'info-architecture-systemes', 'info-bases-de-donnees', 'info-reseaux', 'info-maths-discretes', 'info-web', 'info-genie-logiciel', 'info-langages-compilation', 'info-ia-donnees', 'hist-ancienne', 'hist-medievale', 'hist-moderne', 'hist-contemporaine', 'hist-historiographie', 'hist-geographie', 'hist-art-archeologie', 'hist-sciences-auxiliaires', 'lea-anglais-langue', 'lea-anglais-civilisation', 'lea-espagnol-langue', 'lea-espagnol-civilisation', 'lea-economie-entreprise', 'lea-droit-affaires', 'lea-commerce-international', 'lea-communication-interculturelle', 'aes-droit', 'aes-economie', 'aes-gestion-comptabilite', 'aes-science-politique', 'aes-histoire-economique', 'aes-statistiques', 'aes-rh-droit-social', 'aes-administration-publique', 'socio-theories', 'socio-methodes-quantitatives', 'socio-methodes-qualitatives', 'socio-stratification', 'socio-famille-genre', 'socio-travail-organisations', 'socio-anthropologie', 'socio-politique', 'socio-demographie', 'socio-education-culture');
  IF n <> 54 THEN
    RAISE EXCEPTION 'Migration 631 : % matière(s) de la vague sur 54', n;
  END IF;
  RAISE NOTICE 'Migration 631 OK : 54 matières de la vague déclarées.';
END $sonde$;
