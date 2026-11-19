// LE COFFRE DE LA SEMAINE ET LA CONSTELLATION (19/11/2026, migration 617).
//
// Lucas : « compléter les quêtes journalières au moins 5 fois pour gagner la
// grosse récompense de la fin de semaine, et ainsi de suite » — la règle de
// Genshin Impact (les journalières 5 jours sur 7), et ses constellations
// gagnées après des mois de régularité. Cadrage : docs/CADRAGE-COFFRE-SEMAINE.md.
//
// Logique PURE : ce qu'affichent l'entrée du menu de l'arène et la feuille
// « Quêtes de la semaine ». Le serveur seul compte et verse
// (`quete_semaine_etat`, `quete_semaine_reclamer`) ; ce module n'en tient que
// le miroir d'affichage — le barème est relu dans le SQL par son test.

/** MIROIR de `quete_semaine_bareme()` (supabase/schema/617_coffre_semaine.sql). */
export const BAREME_SEMAINE = {
  /** Jours bouclés (coffre du jour ouvert) qu'il faut sur sept. */
  joursRequis: 5,
  /** Gemmes du coffre de la semaine. */
  gemmes: 20,
  /** Étoiles (coffres de semaine) qui complètent une constellation. */
  etoiles: 8,
  /** Gemmes versées quand la constellation est complète. */
  gemmesConstellation: 200,
} as const

const JOURS_COURTS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'] as const
const JOURS_NOMS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'] as const

/** Ce que rend `quete_semaine_etat()`, revalidé. */
export type EtatSemaine = {
  /** Le lundi de la semaine en cours (AAAA-MM-JJ, UTC). */
  lundi: string
  /** Aujourd'hui (AAAA-MM-JJ, UTC). */
  aujourdhui: string
  /** Les jours de la semaine dont le coffre du jour a été ouvert. */
  jours: string[]
  /** Le coffre de cette semaine a déjà été ouvert. */
  ouvert: boolean
  /** Coffres de semaine ouverts depuis toujours = étoiles allumées. */
  etoiles: number
}

const CLE = /^\d{4}-\d{2}-\d{2}$/

/** Revalide la réponse de la base. `null` : migration absente, pas de session. */
export function normaliserEtatSemaine(raw: unknown): EtatSemaine | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const lundi = typeof o.lundi === 'string' && CLE.test(o.lundi) ? o.lundi : null
  const aujourdhui = typeof o.aujourdhui === 'string' && CLE.test(o.aujourdhui) ? o.aujourdhui : null
  if (!lundi || !aujourdhui) return null
  const jours = Array.isArray(o.jours)
    ? [...new Set(o.jours.filter((j): j is string => typeof j === 'string' && CLE.test(j)))]
    : []
  const etoiles = Number(o.etoiles)
  return {
    lundi,
    aujourdhui,
    jours,
    ouvert: o.ouvert === true,
    etoiles: Number.isFinite(etoiles) ? Math.max(0, Math.floor(etoiles)) : 0,
  }
}

/** La clé du jour `i` (0 = lundi) d'une semaine. */
function jourDeLaSemaine(lundi: string, i: number): string {
  const d = new Date(`${lundi}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + i)
  return d.toISOString().slice(0, 10)
}

export type Medaillon = {
  index: number
  /** « L », « M »… */
  court: string
  /** « Lundi »… (pour les lecteurs d'écran). */
  nom: string
  cle: string
  /** Coffre du jour ouvert ce jour-là. */
  fait: boolean
  aujourdhui: boolean
  /** Jour passé sans coffre : raté, éteint. */
  rate: boolean
}

export type VueSemaine = {
  medaillons: Medaillon[]
  /** Jours bouclés cette semaine. */
  faits: number
  requis: number
  /** Ce qui manque encore (0 dès le seuil atteint). */
  manque: number
  /** Le coffre peut s'ouvrir maintenant. */
  ouvrable: boolean
  ouvert: boolean
  /** Le seuil est-il encore atteignable cette semaine ? */
  atteignable: boolean
  constellation: VueConstellation
}

export type VueConstellation = {
  /** Étoiles allumées dans la constellation en cours (0 → 7). */
  allumees: number
  total: number
  /** Constellations déjà complétées. */
  completes: number
}

/** La constellation en cours, d'après le nombre total d'étoiles gagnées. */
export function vueConstellation(etoiles: number): VueConstellation {
  const n = Number.isFinite(etoiles) ? Math.max(0, Math.floor(etoiles)) : 0
  return {
    allumees: n % BAREME_SEMAINE.etoiles,
    total: BAREME_SEMAINE.etoiles,
    completes: Math.floor(n / BAREME_SEMAINE.etoiles),
  }
}

/** Les sept médaillons, le compte, et ce que le coffre peut faire. */
export function vueSemaine(etat: EtatSemaine): VueSemaine {
  const faitsSet = new Set(etat.jours)
  const medaillons: Medaillon[] = JOURS_COURTS.map((court, index) => {
    const cle = jourDeLaSemaine(etat.lundi, index)
    const fait = faitsSet.has(cle)
    return {
      index,
      court,
      nom: JOURS_NOMS[index],
      cle,
      fait,
      aujourdhui: cle === etat.aujourdhui,
      rate: !fait && cle < etat.aujourdhui,
    }
  })
  const faits = medaillons.filter((m) => m.fait).length
  const requis = BAREME_SEMAINE.joursRequis
  // Ce qui peut encore s'allumer : aujourd'hui (s'il n'est pas fait) et la suite.
  const encorePossibles = medaillons.filter((m) => !m.fait && m.cle >= etat.aujourdhui).length
  return {
    medaillons,
    faits,
    requis,
    manque: Math.max(0, requis - faits),
    ouvrable: faits >= requis && !etat.ouvert,
    ouvert: etat.ouvert,
    atteignable: etat.ouvert || faits + encorePossibles >= requis,
    constellation: vueConstellation(etat.etoiles),
  }
}

/**
 * L'entrée « Quêtes de la semaine » du menu de l'arène : une pastille corail
 * quand le coffre est à ouvrir (un dû), sinon l'avancement « 3/5 » en jeton.
 */
export function entreeMenuSemaine(vue: VueSemaine | null): { badge?: string; sub?: string } {
  if (!vue) return {}
  if (vue.ouvrable) return { badge: '1' }
  if (vue.ouvert) return { sub: 'Ouvert' }
  return { sub: `${Math.min(vue.faits, vue.requis)}/${vue.requis}` }
}

/** La réponse de `quete_semaine_reclamer()`, revalidée. */
export type ReponseCoffreSemaine =
  | { ok: true; gemmes: number; constellation: number; etoiles: number }
  | { ok: false; raison: 'anonyme' | 'jours' | 'deja' | 'indisponible' }

export function normaliserReponseCoffre(raw: unknown): ReponseCoffreSemaine {
  if (!raw || typeof raw !== 'object') return { ok: false, raison: 'indisponible' }
  const o = raw as Record<string, unknown>
  if (o.ok === true) {
    const n = (v: unknown) => (Number.isFinite(Number(v)) ? Math.max(0, Math.floor(Number(v))) : 0)
    return { ok: true, gemmes: n(o.gemmes), constellation: n(o.constellation), etoiles: n(o.etoiles) }
  }
  const raison = o.raison === 'anonyme' || o.raison === 'jours' || o.raison === 'deja' ? o.raison : 'indisponible'
  return { ok: false, raison }
}
