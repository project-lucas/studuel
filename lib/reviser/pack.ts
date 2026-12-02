// -----------------------------------------------------------------------------
// LE PAQUET DE LA CLASSE (02/12/2026) — ce que le moteur des temps morts
// prépare à l'avance pour un élève (lib/temps-morts.ts).
//
// Les dossiers de ses matières (pages à précharger) et les images qu'ils
// montrent : la vignette de chaque matière et la scène peinte de chaque thème.
// Ces images ne changent jamais d'adresse (versionnées, un an de cache) : une
// fois téléchargées dans un temps mort, le dossier les affiche sans attendre.
//
// Pur : la route `GET /api/reviser/pack` lit le profil et le catalogue (en
// cache serveur) et compose ici.
// -----------------------------------------------------------------------------

import { estDansLaClasse } from '@/lib/programme-classes'
import { illustrationDuTheme } from '@/lib/reviser/illustration-theme'
import { subjectVignette } from '@/lib/subject-style'

/** Au plus tant de dossiers préchargés : chacun coûte un rendu serveur. */
export const MAX_DOSSIERS_PACK = 14
/** Au plus tant d'images (~90 Ko chacune) : quelques mégaoctets, pas plus. */
export const MAX_IMAGES_PACK = 80

export type PackClasse = { dossiers: string[]; images: string[] }

type MatierePack = { id: string; slug: string; category: string; levels: readonly string[] }
type ChapitrePack = { subject_id: string; theme?: string | null }

export function composerPack({
  matieres,
  chapitres,
  grade,
  suivies,
}: {
  matieres: readonly MatierePack[]
  chapitres: readonly ChapitrePack[]
  grade: string
  /** Les matières choisies par l'élève ; vide ou null = toutes celles de la classe. */
  suivies: readonly string[] | null
}): PackClasse {
  const deLaClasse = matieres.filter(
    (m) => estDansLaClasse(m, grade) && (!suivies || suivies.length === 0 || suivies.includes(m.slug)),
  )
  const parId = new Map(deLaClasse.map((m) => [m.id, m]))

  const images: string[] = []
  const vues = new Set<string>()
  const ajouter = (url: string | null | undefined) => {
    if (!url || vues.has(url)) return
    vues.add(url)
    images.push(url)
  }
  // Les vignettes d'abord (l'accueil de Réviser et la bannière de chaque
  // dossier), puis les scènes, matière par matière dans l'ordre du programme.
  for (const m of deLaClasse) ajouter(subjectVignette(m.slug))
  for (const c of chapitres) {
    const m = parId.get(c.subject_id)
    if (m && c.theme) ajouter(illustrationDuTheme(m.slug, c.theme.trim()))
  }

  return {
    dossiers: deLaClasse.slice(0, MAX_DOSSIERS_PACK).map((m) => `/reviser/${m.slug}`),
    images: images.slice(0, MAX_IMAGES_PACK),
  }
}
