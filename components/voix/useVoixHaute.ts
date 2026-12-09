'use client'

import { EN_ANGLAIS } from '@/lib/primaire'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

/**
 * LA VOIX QUI LIT (08/12/2026, le primaire) — la synthèse vocale du navigateur,
 * une phrase par message (Chrome coupe un message trop long).
 *
 * `possible` n'est vrai que si une voix FRANÇAISE existe : un énoncé lu avec
 * l'accent anglais est pire que le silence. La liste des voix arrive en retard
 * sur Chrome, d'où l'abonnement.
 *
 * `parle` suit les événements de la synthèse, jamais une durée devinée : c'est
 * lui qui fait bouger les lèvres de Marcel.
 */

/** Un peu plus lent que la normale : on parle à un enfant de six ans. */
const DEBIT = 0.9

function voixFrancaise(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  return window.speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith('fr')) ?? null
}

/** La voix britannique d'abord ; à défaut, une autre voix anglaise. */
function voixAnglaise(): SpeechSynthesisVoice | null {
  const voix = window.speechSynthesis.getVoices()
  const de = (l: string) => voix.find((v) => v.lang?.toLowerCase().replace('_', '-').startsWith(l))
  return de('en-gb') ?? de('en') ?? null
}

function abonner(rappel: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return () => {}
  window.speechSynthesis.addEventListener?.('voiceschanged', rappel)
  return () => window.speechSynthesis.removeEventListener?.('voiceschanged', rappel)
}

const lirePossible = () => voixFrancaise() !== null
const possibleServeur = () => false
const lireAnglais = () => lirePossible() && voixAnglaise() !== null

export function useVoixHaute() {
  const possible = useSyncExternalStore(abonner, lirePossible, possibleServeur)
  const anglais = useSyncExternalStore(abonner, lireAnglais, possibleServeur)
  const [parle, setParle] = useState(false)
  // Les messages EN COURS. Un message coupé rend son `onerror` en retard, parfois
  // après le départ du suivant : seul un message encore dans cette liste a le
  // droit de toucher à `parle`. (Les tenir évite aussi que Chrome les ramasse
  // avant leur `onend`.)
  const enCours = useRef<SpeechSynthesisUtterance[]>([])

  const couper = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    enCours.current = []
    window.speechSynthesis.cancel()
    setParle(false)
  }, [])

  const dire = useCallback(
    (phrases: readonly string[]) => {
      const voix = voixFrancaise()
      if (!voix || phrases.length === 0) return
      couper()
      const messages = phrases.map((phrase, i) => {
        const anglais = phrase.startsWith(EN_ANGLAIS)
        const message = new SpeechSynthesisUtterance(anglais ? phrase.slice(EN_ANGLAIS.length) : phrase)
        message.lang = anglais ? 'en-GB' : 'fr-FR'
        message.voice = anglais ? voixAnglaise() : voix
        message.rate = DEBIT
        const actuel = () => enCours.current.includes(message)
        message.onstart = () => actuel() && setParle(true)
        message.onerror = () => actuel() && setParle(false)
        if (i === phrases.length - 1) message.onend = () => actuel() && setParle(false)
        return message
      })
      enCours.current = messages
      for (const message of messages) window.speechSynthesis.speak(message)
    },
    [couper],
  )

  // Quitter l'écran fait taire la voix.
  useEffect(() => couper, [couper])

  return { possible, anglais, parle, dire, couper }
}
