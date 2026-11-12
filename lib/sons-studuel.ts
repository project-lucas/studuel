// LES BRUITAGES ENREGISTRÉS DE STUDUEL (05/11/2026, docs/CADRAGE-DOPAMINE.md).
//
// Dix sons courts d'un seul univers (académie de fantasy, bois et cristal, do
// majeur), faits par `scripts/sons-studuel.mjs` et servis depuis
// `public/sounds/v2/`. Ce module ne fait que les JOUER : il ne lit aucun
// réglage — c'est `sfx` (lib/sounds) qui décide si l'élève veut des effets.
//
// Joués en WebAudio (AudioBuffer) plutôt qu'en <audio> : un même tic peut
// partir dix fois en une seconde (la vague d'éclairs), à une hauteur
// différente chaque fois (`playbackRate`), et iOS ignore le volume d'un
// élément <audio>.

import { aDejaInteragi, audioContexte, sortieEffets } from '@/lib/audio-contexte'
import { attenuerMusique } from '@/lib/musique'

export const NOMS_SONS = [
  'rencontre',
  'vitesse',
  'flash',
  'impact',
  'critique',
  'scintillement',
  'tic',
  'coffre-tremble',
  'coffre-ouvre',
  'piece',
  // Banque Ocular Sounds, tirés par scripts/sons-ocular.mjs (11/11/2026).
  'gemme-note',
  'gemme-tombe',
  // L'arène du duel (11/11/2026) : des sons de LIEU — l'arc, le sifflet, la foule.
  'arc-tir',
  'sifflet',
  'foule-acclame',
  'foule-ovation',
  'foule-ambiance',
] as const

export type NomSon = (typeof NOMS_SONS)[number]

export function adresseSon(nom: NomSon): string {
  return `/sounds/v2/${nom}.mp3`
}

/** Fondamentale du tic, mesurée sur le master retenu (spectrogramme). */
export const TIC_HZ = 2387
/** La première perle de la vague sonne en sol (G6) : do majeur, comme le motif. */
const SOL6_HZ = 1567.98
/** Pentatonique de do posée sur sol : G A C D E, sur deux octaves. */
const GAMME_DEPUIS_SOL = [0, 2, 5, 7, 9, 12, 14, 17, 19, 21] as const

/**
 * Le décalage (en demi-tons, par rapport au tic enregistré) de la perle n°
 * `rang` d'une vague. Plafonné en haut de la gamme : une vague de trente
 * éclairs ne finit pas en sifflet.
 */
export function demiTonsPerle(rang: number): number {
  const r = Math.max(0, Math.min(GAMME_DEPUIS_SOL.length - 1, Math.floor(Number.isFinite(rang) ? rang : 0)))
  const base = 12 * Math.log2(SOL6_HZ / TIC_HZ)
  return base + GAMME_DEPUIS_SOL[r]
}

/** Pentatonique de do, en demi-tons au-dessus du do 5 de `gemme-note`. */
const GAMME_COMPTE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24] as const

/**
 * La note de la gemme n° `rang` (1 → `total`) du compteur « +N » : la gamme
 * MONTE et finit toujours sur sa plus haute note, quel que soit le montant.
 */
export function demiTonsCompte(rang: number, total: number): number {
  const t = Math.max(1, Math.floor(Number.isFinite(total) ? total : 1))
  const r = Math.max(1, Math.min(t, Math.floor(Number.isFinite(rang) ? rang : 1)))
  const haut = Math.min(GAMME_COMPTE.length, t) - 1
  const i = t === 1 ? haut : Math.round(((r - 1) / (t - 1)) * haut)
  return GAMME_COMPTE[i]
}

/** Le tap de verre d'une gemme qui retombe : cinq hauteurs proches, jamais la même deux fois de suite. */
const VARIATIONS_TOMBE = [0, 3, -2, 5, 2] as const

export function demiTonsTombe(rang: number): number {
  const r = Math.abs(Math.floor(Number.isFinite(rang) ? rang : 0))
  return VARIATIONS_TOMBE[r % VARIATIONS_TOMBE.length]
}

/** Demi-tons → vitesse de lecture d'un AudioBuffer. */
export function tauxDeLecture(demiTons: number): number {
  return Math.pow(2, demiTons / 12)
}

// Gardés par ADRESSE : les bruitages de l'app (`NomSon`) comme ceux d'un boss
// (public/sounds/boss/<id>/<moment>.mp3, lib/combat/boss-scene).
const tampons = new Map<string, Promise<AudioBuffer | null>>()

function charger(nom: NomSon): Promise<AudioBuffer | null> {
  return chargerAdresse(adresseSon(nom))
}

function chargerAdresse(adresse: string): Promise<AudioBuffer | null> {
  const deja = tampons.get(adresse)
  if (deja) return deja
  const audio = audioContexte()
  if (!audio) return Promise.resolve(null)
  const promesse = Promise.resolve()
    .then(() => fetch(adresse))
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((octets) => audio.decodeAudioData(octets))
    .catch(() => {
      // Hors ligne ou fichier absent : on oublie l'échec pour retenter plus
      // tard, et l'appelant joue son repli synthétisé.
      tampons.delete(adresse)
      return null
    })
  tampons.set(adresse, promesse)
  return promesse
}

/** Décode d'avance les sons d'un écran (le premier tic ne doit pas attendre le réseau). */
export function prechargerSons(noms: readonly NomSon[]): void {
  for (const nom of noms) void charger(nom)
}

export type OptionsSon = {
  /** 0..1, multiplié au niveau du fichier (déjà normalisé à -16 LUFS). */
  volume?: number
  /** Transposition en demi-tons (la vague de perles). */
  demiTons?: number
  /** Baisse la musique le temps du son (le coffre, le flash). */
  attenuer?: boolean
}

/** Au-delà, un son arrivé en retard (réseau lent) n'a plus de sens : on le tait. */
const RETARD_MAX_MS = 350

/**
 * Joue un bruitage. `repli` est joué si le fichier n'a pas pu être lu (le
 * bip synthétisé d'avant), pour qu'un geste ne reste jamais muet.
 */
export function jouerSon(nom: NomSon, options: OptionsSon = {}, repli?: () => void): void {
  jouerFichier(adresseSon(nom), options, repli)
}

/** Décode d'avance des fichiers son hors catalogue (les cris d'un boss). */
export function prechargerFichiers(adresses: readonly string[]): void {
  for (const adresse of adresses) void chargerAdresse(adresse)
}

/** Joue un fichier son par son adresse (un bruitage de boss) ; même règles que `jouerSon`. */
export function jouerFichier(adresse: string, options: OptionsSon = {}, repli?: () => void): void {
  const audio = audioContexte()
  if (!audio) {
    repli?.()
    return
  }
  const demande = performance.now()
  void chargerAdresse(adresse).then((tampon) => {
    if (!tampon) {
      repli?.()
      return
    }
    if (performance.now() - demande > RETARD_MAX_MS) return
    const source = audio.createBufferSource()
    source.buffer = tampon
    source.playbackRate.value = tauxDeLecture(options.demiTons ?? 0)
    const gain = audio.createGain()
    gain.gain.value = Math.max(0, Math.min(1, options.volume ?? 0.8))
    source.connect(gain).connect(sortieEffets(audio))
    source.start()
    if (options.attenuer) attenuerMusique(tampon.duration / source.playbackRate.value)
  })
}

/** Ce qu'on rogne à chaque bout d'une boucle : le blanc que l'encodage MP3 y laisse. */
const ROGNE_BOUCLE_S = 0.06

/**
 * Joue un son EN BOUCLE (l'ambiance d'un lieu) jusqu'à l'appel de la fonction
 * rendue, qui le fond et l'arrête. Si l'élève n'a pas encore touché l'écran,
 * la boucle attend son premier geste (le navigateur n'autorise rien avant).
 */
export function boucleSon(nom: NomSon, volume = 0.3): () => void {
  let arrete = false
  let source: AudioBufferSourceNode | null = null
  let gain: GainNode | null = null
  const lancer = () => {
    const audio = audioContexte()
    if (!audio || arrete) return
    void charger(nom).then((tampon) => {
      if (!tampon || arrete) return
      source = audio.createBufferSource()
      source.buffer = tampon
      source.loop = true
      source.loopStart = ROGNE_BOUCLE_S
      source.loopEnd = Math.max(ROGNE_BOUCLE_S * 2, tampon.duration - ROGNE_BOUCLE_S)
      gain = audio.createGain()
      gain.gain.value = 0
      gain.gain.linearRampToValueAtTime(Math.max(0, Math.min(1, volume)), audio.currentTime + 0.8)
      source.connect(gain).connect(sortieEffets(audio))
      source.start(0, ROGNE_BOUCLE_S)
    })
  }
  if (typeof window === 'undefined') return () => {}
  if (aDejaInteragi()) lancer()
  else window.addEventListener('pointerdown', lancer, { once: true })
  return () => {
    arrete = true
    window.removeEventListener('pointerdown', lancer)
    const audio = audioContexte()
    if (source && gain && audio) {
      gain.gain.cancelScheduledValues(audio.currentTime)
      gain.gain.setValueAtTime(gain.gain.value, audio.currentTime)
      gain.gain.linearRampToValueAtTime(0, audio.currentTime + 0.5)
      source.stop(audio.currentTime + 0.55)
    }
  }
}
