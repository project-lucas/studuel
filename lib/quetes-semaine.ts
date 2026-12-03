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

/**
 * LA CÉRÉMONIE DU COFFRE DE LA SEMAINE (03/12/2026, Lucas : « l'ouverture est
 * basique, du déjà-vu ; il faut que ce soit satisfaisant »). Le coffre tremble
 * le temps que le serveur réponde (au moins `tremble`), éclate, une CLÉ en sort,
 * plane, puis vole se loger dans la serrure suivante du méga coffre. La huitième
 * clé ouvre le méga coffre. Temps en millisecondes, depuis l'éclat.
 */
export const CEREMONIE_SEMAINE = {
  /** Durée minimale du tremblement (il couvre l'attente du serveur). */
  tremble: 900,
  /** La clé sort du coffre après l'éclat… */
  cle: 220,
  /** …et son vol complet (sortie, plané, trajet) dure : */
  vol: 2100,
  /** Après la pose, le temps de voir la serrure s'allumer. */
  pose: 750,
  /** La huitième clé : le méga coffre s'ouvre, puis on laisse le voir. */
  mega: 1500,
} as const

export type Point = { x: number; y: number }

/** Une image du vol : position, taille (1 = celle de la serrure), tour et opacité. */
export type PasEnvol = Point & { offset: number; echelle: number; angle: number; opacite: number }

/** Part du vol passée à sortir du coffre et à planer au-dessus. */
const SORTIE = 0.32

/**
 * Le vol de la clé : elle jaillit du coffre en grandissant, plane au-dessus en
 * se balançant, puis plonge en courbe (Bézier, point de contrôle au-dessus de
 * l'arrivée) jusqu'à sa serrure, où elle finit à sa taille après un tour.
 */
export function trajetCle(depart: Point, arrivee: Point, { hauteur = 46, grand = 2.4, pas = 24 } = {}): PasEnvol[] {
  const haut = { x: depart.x, y: depart.y - hauteur }
  const sortie: PasEnvol[] = [
    { offset: 0, ...depart, echelle: 0.2, angle: 0, opacite: 0 },
    { offset: 0.1, ...haut, echelle: grand * 1.08, angle: -14, opacite: 1 },
    { offset: 0.2, x: haut.x, y: haut.y - 4, echelle: grand, angle: 12, opacite: 1 },
    { offset: SORTIE, ...haut, echelle: grand, angle: 0, opacite: 1 },
  ]
  const controle = { x: arrivee.x, y: haut.y + (arrivee.y - haut.y) * 0.15 }
  const vol = Array.from({ length: pas }, (_, k) => {
    const p = (k + 1) / pas
    const t = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2
    const u = 1 - t
    return {
      offset: SORTIE + p * (1 - SORTIE),
      x: u * u * haut.x + 2 * u * t * controle.x + t * t * arrivee.x,
      y: u * u * haut.y + 2 * u * t * controle.y + t * t * arrivee.y,
      echelle: grand + (1 - grand) * t,
      angle: 360 * t,
      opacite: 1,
    }
  })
  return [...sortie, ...vol]
}

/** Un éclat qui jaillit du coffre : direction, distance, tour, taille, retard. */
export type Eclat = { dx: number; dy: number; tour: number; taille: number; retard: number }

/**
 * Les éclats de l'ouverture, répartis à l'angle d'or (sans hasard : l'écran
 * est le même à chaque fois, et testable). Ils partent plutôt vers le haut.
 */
export function eclats(n: number, rayon: number): Eclat[] {
  const or = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * or) % (2 * Math.PI) - Math.PI
    const loin = rayon * (0.65 + ((i * 7) % 5) * 0.09)
    return {
      dx: Math.round(Math.cos(a) * loin),
      dy: Math.round(Math.sin(a) * loin * 0.85 - rayon * 0.25),
      tour: ((i * 97) % 180) + 90,
      taille: 0.6 + ((i * 3) % 4) * 0.15,
      retard: (i % 4) * 30,
    }
  })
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
