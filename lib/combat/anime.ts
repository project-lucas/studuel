// -----------------------------------------------------------------------------
// LE COMBATTANT ANIMÉ (pilote du 11/11/2026) — le duel fabriqué dans Blender.
//
// Lucas : « je veux la v1 de la version jouable du duel avec l'arène vivante
// et l'elfe rôdeur animé via Blender ». Le personnage est modélisé, animé et
// rendu par Blender (assets-sources/heros/3d/), puis rangé en PLANCHES
// (scripts/combat-3d.mjs) : une grille d'images par clip, et pour chaque clip
// son cadre par rapport à l'ANCRE — le point entre les pieds — en hauteurs de
// personnage. L'écran pose l'ancre, tout le reste suit.
//
// Ce module est PUR : il dit quel clip joue et quelle image montrer à un
// instant donné. La peau ne décide toujours d'aucun point.
// -----------------------------------------------------------------------------

export type NomClip = 'attente' | 'tir' | 'touche' | 'ko'

export const NOMS_CLIPS: readonly NomClip[] = ['attente', 'tir', 'touche', 'ko']

export type ClipAnime = {
  src: string
  /** Nombre d'images, rangées en `cols` × `rows`, ligne par ligne. */
  n: number
  cols: number
  rows: number
  /** Images par seconde. */
  ips: number
  boucle: boolean
  /** Le cadre du clip depuis l'ancre, en hauteurs de personnage (y vers le bas). */
  x: number
  y: number
  l: number
  h: number
}

export type PlanchesAnime = Record<NomClip, ClipAnime>

/** Les deux vues d'un personnage : de dos quand c'est moi, de face en adversaire. */
export type AnimeCombattant = { moi: PlanchesAnime; rival: PlanchesAnime }

/** La durée d'un passage du clip, en millisecondes. */
export function dureeClipMs(clip: ClipAnime): number {
  return (clip.n / clip.ips) * 1000
}

/**
 * L'image à montrer `ms` après le début du clip. Un clip qui boucle revient au
 * début ; les autres restent sur leur dernière image.
 */
export function imageAuTemps(clip: ClipAnime, ms: number): number {
  const t = Number.isFinite(ms) && ms > 0 ? ms : 0
  const rang = Math.floor((t / 1000) * clip.ips)
  if (clip.boucle) return rang % clip.n
  return Math.min(clip.n - 1, rang)
}

/** La case de la grille (colonne, ligne) d'une image. */
export function caseDeLImage(clip: ClipAnime, image: number): { col: number; ligne: number } {
  const i = Math.max(0, Math.min(clip.n - 1, Math.floor(image)))
  return { col: i % clip.cols, ligne: Math.floor(i / clip.cols) }
}

/** Ce que fait le combattant dans le coup en cours. */
export type RoleDansLeCoup = 'attaque' | 'touche' | null

export type MomentAnime = {
  /** K.O. depuis combien de temps (ms) ; `null` : debout. Négatif : le coup
   *  qui l'achève est encore en vol, il tombera à l'impact. */
  koDepuisMs: number | null
  role: RoleDansLeCoup
  /** Le temps écoulé depuis le début du coup (ms). */
  coupDepuisMs: number
  /** L'instant de l'impact dans le coup (ms) : le coup reçu commence là. */
  impactMs: number
  /** L'horloge de l'attente (ms), pour que la garde respire sans à-coup. */
  horlogeMs: number
}

/**
 * Le clip à jouer et où on en est dedans :
 *   - K.O. : il tombe (à l'impact du dernier coup), puis reste à terre ;
 *   - j'attaque : le tir, dès le début du coup, puis la garde ;
 *   - je suis touché : la garde jusqu'à l'impact, le coup reçu, puis la garde ;
 *   - sinon : la garde, en boucle.
 */
export function clipDuMoment(planches: PlanchesAnime, m: MomentAnime): { clip: NomClip; ms: number } {
  if (m.koDepuisMs !== null && m.koDepuisMs >= 0) return { clip: 'ko', ms: m.koDepuisMs }
  if (m.role === 'attaque' && m.coupDepuisMs >= 0 && m.coupDepuisMs < dureeClipMs(planches.tir)) {
    return { clip: 'tir', ms: m.coupDepuisMs }
  }
  if (m.role === 'touche') {
    const depuisImpact = m.coupDepuisMs - m.impactMs
    if (depuisImpact >= 0 && depuisImpact < dureeClipMs(planches.touche)) return { clip: 'touche', ms: depuisImpact }
  }
  return { clip: 'attente', ms: m.horlogeMs }
}

/** Toutes les planches d'un personnage animé, pour les précharger avant le combat. */
export function imagesAnime(anime: AnimeCombattant): string[] {
  return [...NOMS_CLIPS.map((c) => anime.moi[c].src), ...NOMS_CLIPS.map((c) => anime.rival[c].src)]
}
