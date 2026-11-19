// L'ÉVOLUTION DU HÉROS — LA TENUE (13/11/2026, docs/CADRAGE-EVOLUTION-HEROS.md § 6).
// Le héros change de tenue avec le NIVEAU du compte : Recrue · Apprenti ·
// Champion · Légende (« la tenue », pas « rang » : le mot est pris par la
// division de ligue). On ne recule jamais : le niveau ne baisse pas, et le
// stade se calcule d'après lui seul (rattrapage immédiat d'un ancien compte).
// Seuils PROPOSÉS, à caler sur le rythme réel d'XP avant la série.

export type CleTenue = 'recrue' | 'apprenti' | 'champion' | 'legende'

export type Tenue = {
  cle: CleTenue
  nom: string
  /** Premier niveau où la tenue est portée. */
  niveau: number
}

export const TENUES: readonly Tenue[] = [
  { cle: 'recrue', nom: 'Recrue', niveau: 1 },
  { cle: 'apprenti', nom: 'Apprenti', niveau: 5 },
  { cle: 'champion', nom: 'Champion', niveau: 12 },
  { cle: 'legende', nom: 'Légende', niveau: 25 },
]

/** La tenue portée à ce niveau (un niveau invalide ou < 1 = Recrue). */
export function tenueDuNiveau(niveau: number): Tenue {
  const n = Number.isFinite(niveau) ? Math.floor(niveau) : 1
  let porte = TENUES[0]
  for (const t of TENUES) if (n >= t.niveau) porte = t
  return porte
}

/** La prochaine tenue et les niveaux qui manquent, ou null à la Légende. */
export function prochaineTenue(niveau: number): { tenue: Tenue; niveauxRestants: number } | null {
  const n = Number.isFinite(niveau) ? Math.floor(niveau) : 1
  const suivante = TENUES.find((t) => t.niveau > n)
  return suivante ? { tenue: suivante, niveauxRestants: suivante.niveau - Math.max(n, 1) } : null
}

/** « de Champion », « d'Apprenti » : l'élision devant une voyelle. */
export function deTenue(nom: string): string {
  return /^[aeiouyàâéèêëîïôöùûü]/i.test(nom) ? `d'${nom}` : `de ${nom}`
}

/** La phrase du prochain palier, toujours visible (règle 2 du cadrage). */
export function phraseProchaineTenue(niveau: number): string {
  const p = prochaineTenue(niveau)
  if (!p) return 'Tenue de Légende : la plus haute.'
  const dans = p.niveauxRestants === 1 ? 'au prochain niveau' : `dans ${p.niveauxRestants} niveaux`
  return `Ta tenue ${deTenue(p.tenue.nom)} ${dans}`
}

/** La tenue vient-elle de changer en passant de `avant` à `apres` ? (la fête « Ton héros évolue ») */
export function tenueGagnee(avant: number, apres: number): Tenue | null {
  const a = tenueDuNiveau(avant)
  const b = tenueDuNiveau(apres)
  return b.niveau > a.niveau ? b : null
}
