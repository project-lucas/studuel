/**
 * Écrit LA MIGRATION D'UN CURSUS DU SUPÉRIEUR AJOUTÉ APRÈS LA 606, depuis
 * lib/superieur/cursus.ts (la seule source de vérité des cursus).
 *
 *   node scripts/superieur-cursus-sql.mjs 622 sportbiz 622_matieres_sport_business.sql
 *     → supabase/schema/622_matieres_sport_business.sql
 *
 * La 606 est exécutée en production : on ne la régénère plus. Un cursus de plus
 * = une nouvelle migration, écrite par ce script. Le même fichier s'exécute tel
 * quel sur la base de Studuel ET sur celle de Scolaria (même table `subjects`).
 */

import { writeFile } from 'node:fs/promises'
import { createJiti } from 'jiti'

const [numero, idCursus, fichier] = process.argv.slice(2)
if (!numero || !idCursus || !fichier) {
  console.error('Usage : node scripts/superieur-cursus-sql.mjs <numéro> <id du cursus> <fichier.sql>')
  process.exit(1)
}

const jiti = createJiti(import.meta.url, { alias: { '@': process.cwd() } })
const { CURSUS, classesDeMatiere } = await jiti.import('../lib/superieur/cursus.ts')

// Plusieurs cursus d'un coup (« bio,info,histoire ») : une seule migration,
// les matières à la suite (631, la vague 2).
const ids = idCursus.split(',')
const choisis = ids.map((id) => CURSUS.find((c) => c.id === id))
if (choisis.some((c) => !c)) {
  console.error(`Cursus inconnu dans : ${idCursus}`)
  process.exit(1)
}
const cursus =
  choisis.length === 1
    ? choisis[0]
    : {
        id: ids.join(', '),
        nom: choisis.map((c) => c.court).join(', '),
        court: 'de la vague',
        annees: [],
        matieres: choisis.flatMap((c) => c.matieres),
      }
const cursusDe = new Map(choisis.flatMap((c) => c.matieres.map((m) => [m.slug, c])))

/** L'émoji de secours (colonne `icon`) : celui du secteur. L'app sert la vignette. */
const EMOJI = { droit: '⚖️', eco: '📈', psycho: '🧠', staps: '🏃', sante: '🩺', sportbiz: '🏆', bio: '🧬', info: '💻', histoire: '🏛️', lea: '🌍', aes: '🏢', socio: '👥' }
if (choisis.some((c) => !EMOJI[c.id])) {
  console.error(`Ajoute l'émoji du cursus ${cursus.id} dans EMOJI.`)
  process.exit(1)
}

const q = (s) => `'${String(s).replaceAll("'", "''")}'`
const tableau = (xs) => `'{${xs.map((x) => `"${x}"`).join(',')}}'`

const lignes = cursus.matieres.map(
  (m) =>
    `  (${q(m.slug)}, ${q(m.nom)}, ${q(EMOJI[cursusDe.get(m.slug).id])}, ${q(m.couleur)}, 'tronc_commun', ${tableau(classesDeMatiere(m.slug))})`,
)
const slugs = cursus.matieres.map((m) => m.slug)
const n = slugs.length
const classes = choisis.flatMap((c) => c.annees.map((a) => `« ${a} ${c.id} »`)).join(', ')

const sql = `-- =============================================================================
-- Studuel ET Scolaria — Migration ${numero} : LE CURSUS « ${cursus.nom.toUpperCase()} »
--
-- Un cursus du supérieur de plus (lib/superieur/cursus.ts, id « ${cursus.id} »),
-- sur le modèle de la 606 : une classe par année (${classes}),
-- ${n} matières, chacune pour les seules classes qui la suivent (\`subjects.levels\`).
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
${lignes.join(',\n')}
ON CONFLICT (slug) DO UPDATE
  SET name = EXCLUDED.name, icon = EXCLUDED.icon, color = EXCLUDED.color,
      category = EXCLUDED.category, levels = EXCLUDED.levels;

DO $sonde$
DECLARE
  n integer;
BEGIN
  SELECT count(*) INTO n FROM public.subjects
   WHERE slug IN (${slugs.map(q).join(', ')});
  IF n <> ${n} THEN
    RAISE EXCEPTION 'Migration ${numero} : % matière(s) ${cursus.court} sur ${n}', n;
  END IF;
  RAISE NOTICE 'Migration ${numero} OK : ${n} matières ${cursus.court} déclarées.';
END $sonde$;
`

await writeFile(`supabase/schema/${fichier}`, sql)
console.log(`${fichier} : ${n} matières`)
