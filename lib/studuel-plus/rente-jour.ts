// -----------------------------------------------------------------------------
// LA RENTE DU JOUR DE STUDUEL+ (11/11/2026, migration 616).
//
// Lucas : « une animation qui s'affiche chaque jour pour tous les users qui ont
// pris Studuel+ […] après l'écran de chargement […] pour récupérer ses gemmes
// comme convenu dans l'abonnement. Genshin Impact donne un petit peu mais
// chaque jour (pas bête). » Maquette retenue : LA BOURSE DU RENTIER (B), puis
// l'écran « Obtenu » (assets-sources/rente-du-jour/maquettes-flow/).
//
// La rente ne pousse plus en continu (580) : elle se REÇOIT, une fois par jour
// (jour UTC, comme toute l'app). Un jour sans ouvrir l'app est perdu.
//
// Logique PURE. Le montant a son miroir dans `rente_jour_montant()` (616) :
// `rente-jour.test.ts` relit le SQL. Ce module ne verse jamais rien.
// -----------------------------------------------------------------------------

import { GEM_COST_CHAPTER } from '@/lib/gems'

/**
 * Gemmes de la rente du jour. Lucas, 11/11/2026 : « le montant journalier sera
 * sûrement changé dans le futur » — le changer ICI et dans `rente_jour_montant()`.
 */
export const RENTE_JOUR_GEMMES = 9

/** Ce que la rente rapporte sur une semaine d'ouvertures. */
export const RENTE_JOUR_SEMAINE = RENTE_JOUR_GEMMES * 7

/** « 63 gemmes = 2 fiches » : le palier qui parle (une fiche coûte 30 gemmes). */
export const FICHES_PAR_SEMAINE_JOUR = Math.floor(RENTE_JOUR_SEMAINE / GEM_COST_CHAPTER)

/** « 9 gemmes chaque jour, soit 2 fiches de révision par semaine ». */
export function promesseRenteJour(): string {
  return `${RENTE_JOUR_GEMMES} gemmes chaque jour, soit ${FICHES_PAR_SEMAINE_JOUR} fiches de révision par semaine`
}

export type EtatRenteJour = {
  abonne: boolean
  /** Clé du jour UTC, `AAAA-MM-JJ`. */
  jour: string
  /** La rente de ce jour est déjà versée. */
  recue: boolean
  /** Ce que la base versera (le client n'annonce jamais de montant). */
  montant: number
  /** Jours d'abonnement restants ; `null` = sans échéance connue. */
  restants: number | null
  /** Tout ce que la rente a versé depuis le début. */
  total: number
}

/** Lit la réponse de `rente_jour_etat()` ; `null` si elle est illisible. */
export function lireEtatRenteJour(data: unknown): EtatRenteJour | null {
  if (!data || typeof data !== 'object') return null
  const d = data as Record<string, unknown>
  const jour = typeof d.jour === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.jour) ? d.jour : null
  if (!jour) return null
  const montant = Math.max(0, Math.floor(Number(d.montant) || 0))
  const restants = d.restants === null || d.restants === undefined ? null : Math.floor(Number(d.restants))
  return {
    abonne: d.abonne === true,
    jour,
    recue: d.recue === true,
    montant,
    restants: restants !== null && Number.isFinite(restants) && restants > 0 ? restants : null,
    total: Math.max(0, Math.floor(Number(d.total) || 0)),
  }
}

/** La bourse s'ouvre-t-elle ? Un abonné, une rente pas encore reçue, un montant. */
export function bourseAOuvrir(etat: EtatRenteJour | null): boolean {
  return !!etat && etat.abonne && !etat.recue && etat.montant > 0
}

// ─────────────────────────────────────────────── la fontaine de gemmes
//
// Au tap, la bourse s'ouvre et des gemmes JAILLISSENT en gerbe. Le nombre de
// gemmes dessinées suit le montant (on voit qu'il y en a « plein ») sans
// dépasser ce qu'un téléphone anime sans peine. Les trajectoires sont
// calculées ici, pures et reproductibles : le composant ne fait que les jouer
// (Web Animations, transform et opacité seulement).

export const GEMMES_FONTAINE_MIN = 6
export const GEMMES_FONTAINE_MAX = 14

export function nombreGemmesFontaine(montant: number): number {
  const m = Math.floor(Number.isFinite(montant) ? montant : 0)
  return Math.max(GEMMES_FONTAINE_MIN, Math.min(GEMMES_FONTAINE_MAX, m))
}

export type TrajetGemme = {
  /** Point le plus haut de l'arc, en px depuis la bouche de la bourse. */
  sommetX: number
  sommetY: number
  /** Où la gemme retombe (sous le sommet, parfois sous la bouche), en px. */
  finX: number
  finY: number
  /** Tours sur elle-même, en degrés. */
  rotation: number
  /** Taille relative (0,7 → 1,1). */
  echelle: number
  /** Départ décalé, en ms. */
  retard: number
}

/** Pseudo-aléatoire déterministe (mulberry32) : même graine, même gerbe. */
function aleatoire(graine: number): () => number {
  let a = graine >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Une gerbe en éventail : les gemmes partent de la bouche, montent en arc
 * (les plus centrales le plus haut), et retombent en couronne autour.
 * `largeur` = la place disponible (px) de part et d'autre du centre.
 */
export function trajetsFontaine(n: number, largeur: number, graine = 11): TrajetGemme[] {
  const r = aleatoire(graine)
  const total = Math.max(1, Math.floor(n))
  const out: TrajetGemme[] = []
  for (let i = 0; i < total; i++) {
    // De −1 (gauche) à +1 (droite), un peu secoué pour ne pas faire de grille.
    const t = total === 1 ? 0 : (i / (total - 1)) * 2 - 1
    const s = Math.max(-1, Math.min(1, t + (r() - 0.5) * 0.25))
    const hauteur = 0.62 + (1 - Math.abs(s)) * 0.38 // le centre monte le plus haut
    out.push({
      sommetX: Math.round(s * largeur * 0.5),
      sommetY: -Math.round(largeur * (1 + hauteur * 0.4)),
      // Elles retombent en NUAGE autour de la bourse : le centre reste haut,
      // les bords redescendent le long des flancs.
      finX: Math.round(s * largeur * 0.85),
      finY: Math.round(largeur * (0.25 - r() * 0.3 - (1 - Math.abs(s)) * 0.5)),
      rotation: Math.round((r() < 0.5 ? -1 : 1) * (200 + r() * 340)),
      echelle: Math.round((0.7 + r() * 0.4) * 100) / 100,
      retard: Math.round(i * (220 / total) + r() * 40),
    })
  }
  return out
}

// ─────────────────────────────────────────── vers le compteur du bandeau
//
// Lucas, 11/11/2026 : les gemmes sortaient du sac puis y retournaient — « pas
// très logique, elles devraient se diriger vers le haut à droite, vers le
// compteur du joueur ». Après la gerbe, chaque gemme file donc vers la
// pastille des gemmes du bandeau, et chaque arrivée y dépose sa part.

type Point = { x: number; y: number }

/** Ce que chaque gemme dessinée dépose au compteur : la somme fait le total. */
export function repartirGemmes(total: number, n: number): number[] {
  const t = Math.max(0, Math.floor(Number.isFinite(total) ? total : 0))
  const k = Math.max(1, Math.floor(Number.isFinite(n) ? n : 1))
  const base = Math.floor(t / k)
  const reste = t - base * k
  return Array.from({ length: k }, (_, i) => base + (i < reste ? 1 : 0))
}

/**
 * Le point de passage d'une gemme entre le sommet de sa gerbe et le compteur
 * (en px, dans le même repère que les deux) : un peu plus haut que la ligne
 * droite, pour que la trajectoire s'incurve au lieu de filer en diagonale.
 */
export function passageVersCompteur(sommet: Point, cible: Point): Point {
  return {
    x: Math.round(sommet.x + (cible.x - sommet.x) * 0.38),
    y: Math.round(sommet.y + (cible.y - sommet.y) * 0.55 - 28),
  }
}

/**
 * Le compteur « +N » qui monte, entier, jamais au-delà de N. À PAS RÉGULIERS
 * (11/11/2026) : chaque chiffre joue une note de la gamme qui monte
 * (`sfx.gemmeCompte`) ; un compteur qui accélère les entassait au début.
 */
export function compteAffiche(progression: number, montant: number): number {
  const p = Math.max(0, Math.min(1, Number.isFinite(progression) ? progression : 0))
  return Math.min(montant, Math.round(p * montant))
}
