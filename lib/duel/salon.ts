// Les jeux de salon qui prêtent leurs questions au duel de leur matière : du texte
// seul, une réponse en deux secondes. Pur.

import type { ModeQuestion } from '@/lib/defi-modes'
import { contentLevelFor } from '@/lib/grades'
import { buildSalonPool } from '@/lib/jeux/pools'
import { estQuestionDeDuel } from '@/lib/duel/pool'

const JEUX: Record<string, readonly string[]> = {
  'histoire-geo': ['capitales'],
  francais: ['conjugaison-eclair', 'chasse-faute', 'regles-francais'],
  'physique-chimie': ['chasse-elements', 'bonne-unite'],
  svt: ['classe-moi-ca'],
  espagnol: ['falsos-amigos'],
  musique: ['qui-a-compose', 'classe-instrument'],
}

/** Le palier du jeu pour cette classe (1 = le plus simple). */
const PALIER: Record<string, number> = { '6e': 1, '5e': 2, '4e': 2, '3e': 3, '2de': 3, '1re': 4, Tle: 4 }

export function salonDuDuel(slug: string, classe: string | null | undefined, seed: string): ModeQuestion[] {
  const palier = PALIER[contentLevelFor(classe)] ?? 3
  return (JEUX[slug] ?? []).flatMap((jeu) =>
    (buildSalonPool(jeu, `duel:${seed}:${jeu}`, 24, palier) ?? []).filter((q) => estQuestionDeDuel(q, slug)),
  )
}
