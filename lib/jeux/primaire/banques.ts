// Le registre des jeux du primaire : un identifiant, une banque.
import { banqueEcoute, banquePhrase } from '@/lib/jeux/primaire/anglais'
import { banqueCouleurs } from '@/lib/jeux/primaire/couleurs'
import { banqueClasse, banqueFrise } from '@/lib/jeux/primaire/decouverte'
import { banquePanneaux, banqueReflexe } from '@/lib/jeux/primaire/emc'
import { banqueConjugaison, banqueDictee, banqueFaute, banqueTri } from '@/lib/jeux/primaire/francais'
import { banqueCalcul, banqueMarchande } from '@/lib/jeux/primaire/maths'
import { banqueMemory } from '@/lib/jeux/primaire/memory'
import { banqueOreille } from '@/lib/jeux/primaire/musique'
import { banqueCarte, banqueCorps } from '@/lib/jeux/primaire/planches'
import type { Banque, Manche } from '@/lib/jeux/primaire/types'
import type { JeuPrimaireId } from '@/lib/jeux/catalog'

export const BANQUES_PRIMAIRE: Record<JeuPrimaireId, Banque> = {
  'calcul-primaire': banqueCalcul,
  marchande: banqueMarchande,
  'dictee-marcel': banqueDictee,
  'tri-mots': banqueTri,
  'conjugaison-primaire': banqueConjugaison,
  'faute-primaire': banqueFaute,
  'ecoute-touche': banqueEcoute,
  'phrase-primaire': banquePhrase,
  'classe-primaire': banqueClasse,
  'corps-humain': banqueCorps,
  'frise-primaire': banqueFrise,
  'pointe-carte': banqueCarte,
  'bon-reflexe': banqueReflexe,
  panneaux: banquePanneaux,
  'melange-couleurs': banqueCouleurs,
  'oreille-dor': banqueOreille,
  memory: banqueMemory,
}

export function banquePrimaire(id: string): Banque | null {
  return (BANQUES_PRIMAIRE as Record<string, Banque>)[id] ?? null
}

/**
 * L'épreuve ultime : un niveau de CM2 pour s'échauffer, puis la 6e et la 5e sans
 * fin. On n'y entre qu'avec le dernier palier réussi : repartir du CP y ennuierait.
 */
export const ULTIME_NIVEAUX = 24
export function cranUltime(niveau: number): number {
  return niveau < 1 ? 5 : 6 + Math.floor((niveau - 1) / 2)
}
export function ultimePrimaire(id: string, graine: string, parNiveau: number): Manche[][] {
  const banque = banquePrimaire(id)
  if (!banque) return []
  // Les calculs montent à chaque cran : un tirage par niveau.
  if (id === 'calcul-primaire') {
    return Array.from({ length: ULTIME_NIVEAUX }, (_, n) => banque(`${graine}:${n}`, parNiveau, cranUltime(n)))
  }
  // Ailleurs le collège est écrit : UN tirage servi d'un niveau à l'autre, pour ne
  // pas reposer une question tant que la banque en a d'autres.
  const college = banque(`${graine}:college`, parNiveau * (ULTIME_NIVEAUX - 1), 6)
  return Array.from({ length: ULTIME_NIVEAUX }, (_, n) =>
    n === 0
      ? banque(`${graine}:0`, parNiveau, cranUltime(0))
      : Array.from({ length: parNiveau }, (_, k) => college[((n - 1) * parNiveau + k) % college.length]),
  )
}
