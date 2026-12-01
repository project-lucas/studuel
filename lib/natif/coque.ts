// LA COQUE IPHONE, VUE DU SITE — vibrations, partage et rappels natifs.
//
// L'app iPhone (natif/ios, Capacitor 8) n'embarque pas le site : elle ouvre
// `https://studuel.app`. Capacitor injecte quand même son pont dans la page,
// au tout début du document, quelle que soit l'origine : `window.Capacitor`,
// et un objet par extension installée dans `window.Capacitor.Plugins`
// (JSExport.swift de @capacitor/ios). Le site parle donc aux extensions SANS
// installer `@capacitor/*` dans Next.js : il lit ce que la coque a posé.
//
// Règle de ce module : rien ne lève, rien ne casse. Sur le web, dans l'app
// Android (TWA) ou dans une ancienne coque sans l'extension, chaque fonction
// répond « non » (false, 'absent') et l'appelant garde son comportement web.
//
// Extensions attendues côté coque (natif/ios/package.json) : Haptics, Share,
// LocalNotifications.

type MethodeNative = (options?: Record<string, unknown>) => Promise<unknown>
type ExtensionNative = Record<string, MethodeNative | undefined>

type PontCapacitor = {
  isNativePlatform?: () => boolean
  getPlatform?: () => string
  Plugins?: Record<string, ExtensionNative | undefined>
}

function pont(): PontCapacitor | null {
  if (typeof window === 'undefined') return null
  const cap = (window as unknown as { Capacitor?: PontCapacitor }).Capacitor
  return cap && typeof cap === 'object' ? cap : null
}

/** Le site tourne-t-il dans la coque iPhone de Studuel ? */
export function estAppliIos(): boolean {
  const cap = pont()
  if (!cap) return false
  try {
    return cap.isNativePlatform?.() === true && cap.getPlatform?.() === 'ios'
  } catch {
    return false
  }
}

function extension(nom: string): ExtensionNative | null {
  if (!estAppliIos()) return null
  const ext = pont()?.Plugins?.[nom]
  return ext && typeof ext === 'object' ? ext : null
}

/**
 * Une extension de la coque iPhone, telle quelle (`null` hors coque ou sans
 * elle). Pour un module qui doit lire l'ERREUR du natif (l'achat :
 * `lib/natif/achats.ts`) ; les autres passent par `appeler`, qui l'avale.
 */
export function extensionNative(nom: string): ExtensionNative | null {
  return extension(nom)
}

/**
 * Appelle une méthode d'extension. `null` = extension ou méthode absente, ou
 * appel refusé par le natif : l'appelant traite les deux comme « pas fait ».
 */
async function appeler(
  nom: string,
  methode: string,
  options?: Record<string, unknown>,
): Promise<Record<string, unknown> | null> {
  const fn = extension(nom)?.[methode]
  if (typeof fn !== 'function') return null
  try {
    const retour = await fn(options)
    return retour && typeof retour === 'object' ? (retour as Record<string, unknown>) : {}
  } catch {
    return null
  }
}

// ------------------------------------------------------------- vibrations

export type RetourHaptique =
  | { genre: 'impact'; style: 'LIGHT' | 'MEDIUM' | 'HEAVY' }
  | { genre: 'notification'; type: 'SUCCESS' | 'WARNING' }

const IMPULSION_LEGERE_MS = 10
const IMPULSION_MOYENNE_MS = 20

/**
 * Traduit un motif `navigator.vibrate` (ms, ou [vibre, pause, vibre…]) en
 * retour haptique iPhone, qui ne connaît pas les durées :
 *   · une impulsion → un impact, d'autant plus fort qu'elle est longue ;
 *   · deux impulsions égales ou qui retombent (mauvaise réponse, rival qui
 *     double) → l'avertissement ;
 *   · un motif qui monte, ou trois impulsions et plus (victoire, coffre) →
 *     le succès.
 */
export function retourHaptique(motif: number | readonly number[]): RetourHaptique | null {
  const impulsions = (typeof motif === 'number' ? [motif] : motif.filter((_, i) => i % 2 === 0)).filter(
    (ms) => Number.isFinite(ms) && ms > 0,
  )
  if (impulsions.length === 0) return null
  if (impulsions.length === 1) {
    const ms = impulsions[0]
    if (ms <= IMPULSION_LEGERE_MS) return { genre: 'impact', style: 'LIGHT' }
    return { genre: 'impact', style: ms <= IMPULSION_MOYENNE_MS ? 'MEDIUM' : 'HEAVY' }
  }
  const monte = impulsions[impulsions.length - 1] > impulsions[0]
  if (impulsions.length === 2 && !monte) return { genre: 'notification', type: 'WARNING' }
  return { genre: 'notification', type: 'SUCCESS' }
}

async function jouerHaptique(retour: RetourHaptique | null): Promise<boolean> {
  if (!retour) return false
  const fait =
    retour.genre === 'impact'
      ? await appeler('Haptics', 'impact', { style: retour.style })
      : await appeler('Haptics', 'notification', { type: retour.type })
  return fait !== null
}

/**
 * Joue un motif de vibration web sur le moteur haptique de l'iPhone. Sans
 * attente : `true` dit seulement que la coque a été sollicitée.
 */
export function vibrerMotif(motif: number | readonly number[]): boolean {
  if (!extension('Haptics')) return false
  void jouerHaptique(retourHaptique(motif))
  return true
}

/** Petit choc sec : un appui, une bonne réponse. */
export function vibrerLeger(): Promise<boolean> {
  return jouerHaptique({ genre: 'impact', style: 'LIGHT' })
}

/** Le « réussi » de l'iPhone : duel gagné, série validée. */
export function vibrerSucces(): Promise<boolean> {
  return jouerHaptique({ genre: 'notification', type: 'SUCCESS' })
}

/** L'avertissement de l'iPhone : mauvaise réponse. */
export function vibrerErreur(): Promise<boolean> {
  return jouerHaptique({ genre: 'notification', type: 'WARNING' })
}

// ---------------------------------------------------------------- partage

/** La feuille de partage de l'iPhone est-elle à portée ? */
export function partageNatifDisponible(): boolean {
  return typeof extension('Share')?.share === 'function'
}

/**
 * Ouvre la feuille de partage de l'iPhone. `false` : pas de coque, rien à
 * partager, ou l'élève a refermé la feuille.
 */
export async function partagerNatif(contenu: {
  titre?: string
  texte?: string
  url?: string
}): Promise<boolean> {
  if (!contenu.texte && !contenu.url) return false
  const options: Record<string, unknown> = {}
  if (contenu.titre) options.title = contenu.titre
  if (contenu.texte) options.text = contenu.texte
  if (contenu.url) options.url = contenu.url
  return (await appeler('Share', 'share', options)) !== null
}

// ---------------------------------------------------------------- rappels

/** Identifiant du rappel du soir : un seul, on le remplace à chaque réglage. */
export const ID_RAPPEL_QUOTIDIEN = 7301

export const TEXTE_RAPPEL = {
  titre: 'Studuel',
  corps: 'Tes cartes t’attendent : cinq minutes suffisent pour garder ta série.',
} as const

/** L'heure du rappel du soir (heure du téléphone) : la même au compte et à l'accueil. */
export const HEURE_RAPPEL_SOIR = { heure: 18, minute: 30 } as const

export type EtatRappels =
  /** Pas de coque iPhone, ou coque sans l'extension : le web décide. */
  | 'absent'
  /** Notifications coupées pour Studuel dans les Réglages de l'iPhone. */
  | 'refuse'
  | 'on'
  | 'off'

export type ResultatRappel = 'on' | 'absent' | 'refuse' | 'erreur'

/** Les rappels passent-ils par l'iPhone (et non par le push web) ? */
export function rappelsNatifsDisponibles(): boolean {
  return typeof extension('LocalNotifications')?.schedule === 'function'
}

function heureValide(heure: number, minute: number): boolean {
  return (
    Number.isInteger(heure) && heure >= 0 && heure <= 23 && Number.isInteger(minute) && minute >= 0 && minute <= 59
  )
}

async function rappelEnAttente(): Promise<boolean> {
  const retour = await appeler('LocalNotifications', 'getPending')
  const liste = Array.isArray(retour?.notifications) ? retour.notifications : []
  return liste.some(
    (n) => typeof n === 'object' && n !== null && (n as { id?: unknown }).id === ID_RAPPEL_QUOTIDIEN,
  )
}

/** Où en sont les rappels de l'iPhone. N'ouvre aucune invite. */
export async function etatRappels(): Promise<EtatRappels> {
  if (!rappelsNatifsDisponibles()) return 'absent'
  const permission = await appeler('LocalNotifications', 'checkPermissions')
  if (permission?.display === 'denied') return 'refuse'
  return (await rappelEnAttente()) ? 'on' : 'off'
}

/**
 * Programme le rappel de chaque jour à `heure` h `minute` (heure du
 * téléphone). À appeler depuis un GESTE de l'élève : la première fois, iOS
 * affiche sa demande d'autorisation. Remplace le rappel déjà programmé.
 */
export async function programmerRappelQuotidien(heure: number, minute = 0): Promise<ResultatRappel> {
  if (!rappelsNatifsDisponibles()) return 'absent'
  if (!heureValide(heure, minute)) return 'erreur'
  const permission = await appeler('LocalNotifications', 'requestPermissions')
  if (permission === null) return 'erreur'
  if (permission.display !== 'granted') return 'refuse'
  // Pas de doublon : l'ancien rappel part avant que le nouveau n'arrive.
  await appeler('LocalNotifications', 'cancel', { notifications: [{ id: ID_RAPPEL_QUOTIDIEN }] })
  const programme = await appeler('LocalNotifications', 'schedule', {
    notifications: [
      {
        id: ID_RAPPEL_QUOTIDIEN,
        title: TEXTE_RAPPEL.titre,
        body: TEXTE_RAPPEL.corps,
        schedule: { on: { hour: heure, minute } },
      },
    ],
  })
  return programme === null ? 'erreur' : 'on'
}

/** Retire le rappel du soir. `false` : pas de coque, ou le natif a refusé. */
export async function annulerRappels(): Promise<boolean> {
  if (!rappelsNatifsDisponibles()) return false
  const retour = await appeler('LocalNotifications', 'cancel', {
    notifications: [{ id: ID_RAPPEL_QUOTIDIEN }],
  })
  return retour !== null
}
