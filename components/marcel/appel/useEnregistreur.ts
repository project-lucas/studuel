'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { APPEL_PAROLE_MAX_S } from '@/lib/coach/appel'

/** Au-dessus de ce niveau (RMS 0..1), on considère que l'élève parle. */
const SEUIL_PAROLE = 0.035
/** Silence qui clôt une phrase, une fois la parole entendue. */
const SILENCE_FIN_MS = 1300
/** Rien entendu du tout pendant ce temps : on rend la main (le tour est vide). */
const ATTENTE_MAX_MS = 12_000

export type ParoleEnregistree = { audio: Blob; secondes: number }

/**
 * LE MICRO DE L'APPEL (30/11/2026). Enregistre la parole de l'élève
 * (MediaRecorder : Opus en webm, ou mp4 sur Safari/iPhone) et la COUPE SEULE
 * quand il se tait : un petit analyseur mesure le niveau, et 1,3 s de silence
 * après avoir parlé clôt la phrase — comme au téléphone, sans bouton à tenir.
 * L'élève peut aussi la clore lui-même (`terminer`).
 *
 * `niveau` (0..1) anime l'anneau autour de Marcel ; il ne sert qu'à l'œil.
 * Le flux du micro est gardé ouvert pendant tout l'appel (une seule demande
 * d'autorisation) et libéré par `liberer` (ou au démontage).
 */
export function useEnregistreur(onPhrase: (p: ParoleEnregistree | null) => void) {
  const [ecoute, setEcoute] = useState(false)
  const [niveau, setNiveau] = useState(0)
  const [refuse, setRefuse] = useState(false)
  const flux = useRef<MediaStream | null>(null)
  const contexte = useRef<AudioContext | null>(null)
  const analyseur = useRef<AnalyserNode | null>(null)
  const enreg = useRef<MediaRecorder | null>(null)
  const morceaux = useRef<Blob[]>([])
  const boucle = useRef<number | null>(null)
  const debut = useRef(0)
  const entendu = useRef(false)
  const dernierSon = useRef(0)
  const rappel = useRef(onPhrase)
  useEffect(() => {
    rappel.current = onPhrase
  })

  const arreterBoucle = () => {
    if (boucle.current !== null) cancelAnimationFrame(boucle.current)
    boucle.current = null
  }

  /** Ouvre le micro (une fois) ; false si l'élève refuse ou si rien n'existe. */
  const preparer = useCallback(async (): Promise<boolean> => {
    if (flux.current) return true
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setRefuse(true)
      return false
    }
    try {
      flux.current = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      })
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      contexte.current = new Ctx()
      const source = contexte.current.createMediaStreamSource(flux.current)
      analyseur.current = contexte.current.createAnalyser()
      analyseur.current.fftSize = 1024
      source.connect(analyseur.current)
      return true
    } catch {
      setRefuse(true)
      return false
    }
  }, [])

  const terminer = useCallback(() => {
    const r = enreg.current
    if (r && r.state === 'recording') r.stop()
  }, [])

  const demarrer = useCallback(async () => {
    if (!(await preparer()) || !flux.current) return
    if (enreg.current?.state === 'recording') return
    await contexte.current?.resume().catch(() => {})
    const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm'].find(
      (t) => typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(t),
    )
    const r = new MediaRecorder(flux.current, type ? { mimeType: type } : undefined)
    morceaux.current = []
    entendu.current = false
    debut.current = performance.now()
    dernierSon.current = debut.current
    r.ondataavailable = (e) => {
      if (e.data.size > 0) morceaux.current.push(e.data)
    }
    r.onstop = () => {
      arreterBoucle()
      setEcoute(false)
      setNiveau(0)
      const secondes = (performance.now() - debut.current) / 1000
      const audio = new Blob(morceaux.current, { type: r.mimeType || type || 'audio/webm' })
      rappel.current(entendu.current && audio.size > 0 ? { audio, secondes } : null)
    }
    enreg.current = r
    r.start(250)
    setEcoute(true)

    const tampon = new Float32Array(analyseur.current?.fftSize ?? 1024)
    const mesurer = () => {
      const a = analyseur.current
      if (!a || r.state !== 'recording') return
      a.getFloatTimeDomainData(tampon)
      let somme = 0
      for (let i = 0; i < tampon.length; i++) somme += tampon[i] * tampon[i]
      const rms = Math.sqrt(somme / tampon.length)
      setNiveau(Math.min(1, rms * 8))
      const maintenant = performance.now()
      if (rms > SEUIL_PAROLE) {
        entendu.current = true
        dernierSon.current = maintenant
      }
      const duree = maintenant - debut.current
      if (
        (entendu.current && maintenant - dernierSon.current > SILENCE_FIN_MS) ||
        (!entendu.current && duree > ATTENTE_MAX_MS) ||
        duree > APPEL_PAROLE_MAX_S * 1000
      ) {
        r.stop()
        return
      }
      boucle.current = requestAnimationFrame(mesurer)
    }
    boucle.current = requestAnimationFrame(mesurer)
  }, [preparer])

  /** Coupe l'écoute SANS rien envoyer (Marcel reprend la parole, ou l'appel finit). */
  const annuler = useCallback(() => {
    const r = enreg.current
    if (r && r.state === 'recording') {
      r.onstop = () => {
        arreterBoucle()
        setEcoute(false)
        setNiveau(0)
      }
      r.stop()
    }
  }, [])

  const liberer = useCallback(() => {
    annuler()
    flux.current?.getTracks().forEach((t) => t.stop())
    flux.current = null
    void contexte.current?.close().catch(() => {})
    contexte.current = null
    analyseur.current = null
  }, [annuler])

  useEffect(() => liberer, [liberer])

  return { ecoute, niveau, refuse, preparer, demarrer, terminer, annuler, liberer }
}
