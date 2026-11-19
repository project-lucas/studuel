// L'ÉVOLUTION DU HÉROS — LA VITRINE DES EXPLOITS (13/11/2026,
// docs/CADRAGE-EVOLUTION-HEROS.md § 4). Tout ce qui y entre est GAGNÉ et se
// lit en base (rattrapage) : un trophée par gardien vaincu, un diplôme par
// annale finie, un livre doré par matière maîtrisée, le fanion de la meilleure
// division, la coupe du record de série. La vitrine a 2 × 4 cases ; au-delà,
// « +N » et la liste complète.

export type Exploit =
  | { type: 'trophee'; gardien: string; nom: string; le: string }
  | { type: 'diplome'; matiere: string; le: string }
  | { type: 'livre'; matiere: string; le: string }
  | { type: 'fanion'; division: string; le: string }
  | { type: 'coupe'; jours: number; le: string }

export const COLONNES_VITRINE = 4
export const RANGEES_VITRINE = 2
export const CASES_VITRINE = COLONNES_VITRINE * RANGEES_VITRINE

/** Ce qui se voit d'abord : les gardiens, puis les marques de constance, puis le travail. */
const PRIORITE: Record<Exploit['type'], number> = { trophee: 0, fanion: 1, coupe: 2, livre: 3, diplome: 4 }

export type CaseVitrine = { exploit: Exploit; rangee: number; colonne: number }

/**
 * Range les exploits dans la vitrine : un seul fanion et une seule coupe (les
 * meilleurs), par priorité de type puis du plus récent ; renvoie les cases
 * pleines et le nombre d'exploits qui n'y tiennent pas.
 */
export function rangerVitrine(exploits: readonly Exploit[]): { cases: CaseVitrine[]; enPlus: number } {
  const uniques = [...exploits]
  const garder = (type: 'fanion' | 'coupe') => {
    const tous = uniques.filter((e) => e.type === type)
    if (tous.length < 2) return
    // la coupe : la plus longue série ; le fanion : le plus récent (la meilleure division est la dernière atteinte, on ne recule pas)
    const meilleur = tous.reduce((a, b) =>
      type === 'coupe' ? ((b as { jours: number }).jours > (a as { jours: number }).jours ? b : a) : b.le > a.le ? b : a,
    )
    for (const e of tous) if (e !== meilleur) uniques.splice(uniques.indexOf(e), 1)
  }
  garder('fanion')
  garder('coupe')
  const tries = uniques.sort((a, b) => PRIORITE[a.type] - PRIORITE[b.type] || (a.le < b.le ? 1 : a.le > b.le ? -1 : 0))
  const cases = tries.slice(0, CASES_VITRINE).map((exploit, i) => ({
    exploit,
    rangee: Math.floor(i / COLONNES_VITRINE),
    colonne: i % COLONNES_VITRINE,
  }))
  return { cases, enPlus: Math.max(0, tries.length - CASES_VITRINE) }
}

/** L'image d'un exploit (le modèle : trois trophées dessinés, les autres objets génériques). */
export function imageExploit(e: Exploit): string {
  switch (e.type) {
    case 'trophee':
      return `/images/evolution/trophee-${e.gardien}.webp`
    case 'diplome':
      return '/images/evolution/diplome.webp'
    case 'livre':
      return '/images/evolution/livre-dore.webp'
    case 'fanion':
      return '/images/evolution/fanion.webp'
    case 'coupe':
      return '/images/evolution/coupe-oeuf.webp'
  }
}

/** Ce que dit l'objet quand on le touche. */
export function legendeExploit(e: Exploit): string {
  switch (e.type) {
    case 'trophee':
      return `${e.nom} vaincu`
    case 'diplome':
      return `Annale de ${e.matiere} finie`
    case 'livre':
      return `${e.matiere} maîtrisée`
    case 'fanion':
      return `Division ${e.division} atteinte`
    case 'coupe':
      return `Record de série : ${e.jours} jours`
  }
}
