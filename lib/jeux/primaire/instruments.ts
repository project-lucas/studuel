// LES NEUF INSTRUMENTS DE L'OREILLE D'OR, fabriqués à la volée (Web Audio) :
// aucun fichier, aucun droit. Chaque instrument a son geste : la corde pincée
// (Karplus-Strong), le souffle, l'archet, la peau frappée, la lame, la cloche.
// Côté navigateur seulement ; sans audio, `jouer` ne fait rien.
import { audioContexte, sortieEffets } from '@/lib/audio-contexte'
import type { InstrumentId, Son } from '@/lib/jeux/primaire/types'

export const freqDe = (midi: number): number => 440 * 2 ** ((midi - 69) / 12)

/** La durée d'un son, en millisecondes. */
export function dureeSon(son: Son): number {
  const temps = son.notes.reduce((s, [, t]) => s + t, 0)
  return (temps * 60_000) / (son.tempo ?? 120)
}

/** Les départs des notes jouées, en millisecondes (les silences n'en sont pas). */
export function departs(son: Son): number[] {
  const battement = 60_000 / (son.tempo ?? 120)
  let t = 0
  const sortie: number[] = []
  for (const [midi, temps] of son.notes) {
    if (midi !== null) sortie.push(t)
    t += temps * battement
  }
  return sortie
}

type Poseur = (a: AudioContext, sortie: AudioNode, t: number, freq: number, duree: number, force: number) => AudioScheduledSourceNode[]

function enveloppe(a: AudioContext, sortie: AudioNode, t: number, pic: number, attaque: number, fin: number): GainNode {
  const g = a.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(Math.max(0.001, pic), t + attaque)
  g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(attaque + 0.03, fin))
  g.connect(sortie)
  return g
}

function oscillateur(a: AudioContext, vers: AudioNode, t: number, fin: number, freq: number, type: OscillatorType = 'sine'): OscillatorNode {
  const o = a.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  o.connect(vers)
  o.start(t)
  o.stop(t + fin + 0.05)
  return o
}

function bruit(a: AudioContext, vers: AudioNode, t: number, fin: number): AudioBufferSourceNode {
  const tampon = a.createBuffer(1, Math.ceil(a.sampleRate * (fin + 0.05)), a.sampleRate)
  const d = tampon.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const s = a.createBufferSource()
  s.buffer = tampon
  s.connect(vers)
  s.start(t)
  return s
}

/** Des partiels qui s'éteignent chacun à sa vitesse : la lame, la cloche, la corde frappée. */
const partiels =
  (liste: readonly (readonly [rapport: number, force: number, tenue: number])[], pic: number): Poseur =>
  (a, sortie, t, freq, _duree, force) =>
    liste.map(([rapport, f, tenue]) => oscillateur(a, enveloppe(a, sortie, t, pic * f * force, 0.004, tenue), t, tenue, freq * rapport))

const POSEURS: Record<InstrumentId, Poseur> = {
  guitare: (a, sortie, t, freq, _d, force) => {
    // Karplus-Strong : un souffle de bruit qui tourne en rond et s'adoucit.
    const n = Math.ceil(a.sampleRate * 1.4)
    const tampon = a.createBuffer(1, n, a.sampleRate)
    const d = tampon.getChannelData(0)
    const p = Math.max(2, Math.round(a.sampleRate / freq))
    for (let i = 0; i < n; i++) d[i] = i < p ? Math.random() * 2 - 1 : 0.498 * (d[i - p] + d[i - p + 1 < i ? i - p + 1 : i - p])
    const s = a.createBufferSource()
    s.buffer = tampon
    s.connect(enveloppe(a, sortie, t, 0.5 * force, 0.003, 1.3))
    s.start(t)
    return [s]
  },
  piano: partiels([[1, 1, 1.2], [2, 0.45, 0.8], [3, 0.22, 0.5], [4, 0.1, 0.35], [6, 0.05, 0.2]], 0.3),
  trompette: (a, sortie, t, freq, duree, force) => {
    const fin = duree * 0.92
    const filtre = a.createBiquadFilter()
    filtre.type = 'lowpass'
    filtre.frequency.setValueAtTime(freq * 1.5, t)
    filtre.frequency.linearRampToValueAtTime(freq * 7, t + 0.07)
    filtre.frequency.linearRampToValueAtTime(freq * 4, t + fin)
    const g = a.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.17 * force, t + 0.05)
    g.gain.setValueAtTime(0.15 * force, t + fin * 0.8)
    g.gain.linearRampToValueAtTime(0.0001, t + fin)
    filtre.connect(g).connect(sortie)
    return [oscillateur(a, filtre, t, fin, freq, 'sawtooth'), oscillateur(a, filtre, t, fin, freq * 1.003, 'sawtooth')]
  },
  violon: (a, sortie, t, freq, duree, force) => {
    const fin = duree * 1.05
    const filtre = a.createBiquadFilter()
    filtre.type = 'bandpass'
    filtre.frequency.value = Math.min(3200, freq * 3)
    filtre.Q.value = 0.5
    const g = a.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.26 * force, t + 0.14)
    g.gain.setValueAtTime(0.24 * force, t + fin * 0.75)
    g.gain.linearRampToValueAtTime(0.0001, t + fin)
    filtre.connect(g).connect(sortie)
    const o = oscillateur(a, filtre, t, fin, freq, 'sawtooth')
    // Le vibrato du doigt sur la corde.
    const ampleur = a.createGain()
    ampleur.gain.value = freq * 0.009
    ampleur.connect(o.frequency)
    return [o, oscillateur(a, ampleur, t + 0.12, fin, 5.6)]
  },
  flute: (a, sortie, t, freq, duree, force) => {
    const fin = duree * 0.95
    const g = a.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.3 * force, t + 0.06)
    g.gain.setValueAtTime(0.28 * force, t + fin * 0.8)
    g.gain.linearRampToValueAtTime(0.0001, t + fin)
    g.connect(sortie)
    const souffle = a.createBiquadFilter()
    souffle.type = 'bandpass'
    souffle.frequency.value = freq * 2
    souffle.Q.value = 3
    const gs = a.createGain()
    gs.gain.value = 0.12
    souffle.connect(gs).connect(g)
    const g2 = a.createGain()
    g2.gain.value = 0.12
    g2.connect(g)
    return [oscillateur(a, g, t, fin, freq), oscillateur(a, g2, t, fin, freq * 2), bruit(a, souffle, t, fin)]
  },
  tambour: (a, sortie, t, _f, _d, force) => {
    const o = oscillateur(a, enveloppe(a, sortie, t, 0.8 * force, 0.002, 0.28), t, 0.28, 180)
    o.frequency.exponentialRampToValueAtTime(70, t + 0.16)
    const filtre = a.createBiquadFilter()
    filtre.type = 'lowpass'
    filtre.frequency.value = 1400
    filtre.connect(enveloppe(a, sortie, t, 0.25 * force, 0.001, 0.07))
    return [o, bruit(a, filtre, t, 0.07)]
  },
  maracas: (a, sortie, t, _f, _d, force) => {
    const filtre = a.createBiquadFilter()
    filtre.type = 'highpass'
    filtre.frequency.value = 5200
    filtre.connect(enveloppe(a, sortie, t, 0.35 * force, 0.018, 0.12))
    return [bruit(a, filtre, t, 0.13)]
  },
  xylophone: partiels([[1, 1, 0.4], [3.93, 0.5, 0.12], [9.2, 0.15, 0.05]], 0.42),
  cloche: partiels([[0.5, 0.4, 2.6], [1, 1, 2.2], [1.19, 0.5, 1.6], [2, 0.5, 1.2], [2.74, 0.35, 0.8], [3.76, 0.2, 0.5]], 0.2),
}

let enCours: AudioScheduledSourceNode[] = []

/** Fait taire le son en cours. */
export function taire(): void {
  for (const s of enCours) {
    try {
      s.stop()
    } catch {
      // Déjà terminé.
    }
  }
  enCours = []
}

/** Joue un son et dit combien de temps il dure (0 sans audio). */
export function jouer(son: Son): number {
  const a = audioContexte()
  if (!a) return 0
  taire()
  const sortie = sortieEffets(a)
  const battement = 60 / (son.tempo ?? 120)
  let t = a.currentTime + 0.06
  for (const [midi, temps, force = 1] of son.notes) {
    const d = temps * battement
    if (midi !== null) enCours.push(...POSEURS[son.instrument](a, sortie, t, freqDe(midi), d, force))
    t += d
  }
  return dureeSon(son)
}

/** Un coup d'instrument, sans couper ce qui joue (le tambour de l'enfant). */
export function frapper(instrument: InstrumentId): void {
  const a = audioContexte()
  if (a) POSEURS[instrument](a, sortieEffets(a), a.currentTime, freqDe(60), 0.3, 1)
}
