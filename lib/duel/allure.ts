// L'ALLURE D'UN DUEL (08/12/2026) — au primaire, le robot prend le temps de lire.
//
// Un robot répond en six secondes : un élève de CP n'a pas fini de déchiffrer. Son
// rival est donc ralenti. L'allure voyage DANS LA GRAINE de la course : le serveur
// refait le rival à partir d'elle seule (lib/duel/fin-course-server), il doit y lire
// la même chose que l'écran. Un élève rejoué n'est jamais ralenti : il est de la
// même classe.

const ALLURES: Record<string, number> = { CP: 190, CE1: 190, CE2: 150, CM1: 125, CM2: 125 }
const MARQUE_RE = /#allure-(125|150|190)$/

/** La graine de la course, avec l'allure de la classe s'il en faut une. */
export function graineALAllure(graine: string, classe: string | null | undefined): string {
  const pct = ALLURES[(classe ?? '').trim()]
  return pct ? `${graine}#allure-${pct}` : graine
}

/** Par combien le robot de cette course est ralenti (1 = pas du tout). */
export function allureDeLaGraine(graine: string): number {
  const m = MARQUE_RE.exec(graine)
  return m ? Number(m[1]) / 100 : 1
}
