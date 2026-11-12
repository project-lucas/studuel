'use client'

import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { apresRideau } from '@/lib/rideau'
import { bourseAOuvrir, type EtatRenteJour } from '@/lib/studuel-plus/rente-jour'
import { lireRenteDuJour, quandRenteRecue, recevoirRenteDuJour } from '@/lib/studuel-plus/rente-jour-client'
import BourseRente from './BourseRente'

/**
 * LA RENTE DU JOUR, PARTOUT (11/11/2026, migration 616) — monté une fois dans
 * le layout, DANS le fournisseur des récompenses (la volée finale vers le
 * bandeau passe par lui).
 *
 * Quand la bourse s'ouvre-t-elle ?
 *   - après l'écran de chargement (`apresRideau`), jamais dessous ;
 *   - sur un des cinq onglets (l'app s'ouvre là) — pas en plein duel, en quiz
 *     ou à l'onboarding : si l'app est ouverte ailleurs, la bourse attend le
 *     premier retour sur un onglet ;
 *   - si l'élève est abonné et n'a pas encore reçu la rente du jour (la BASE
 *     le dit : `GET /api/rente-du-jour`) ;
 *   - et de nouveau au RETOUR dans l'app un autre jour (l'app restée ouverte
 *     la nuit) : le jour UTC a changé, on relit.
 *
 * Une lecture au lancement, une au changement de jour : jamais en boucle.
 */

const ONGLETS = new Set(['/', '/defi', '/reviser', '/amis', '/moi', '/tresor'])

/** Le jour UTC du téléphone, pour savoir s'il faut relire au retour. */
const jourUtc = () => new Date().toISOString().slice(0, 10)

export default function RenteDuJour() {
  const pathname = usePathname()
  const [etat, setEtat] = useState<EtatRenteJour | null>(null)
  const [rideau, setRideau] = useState(false)
  const [ouverte, setOuverte] = useState(false)
  const jourLu = useRef<string | null>(null)

  const relire = useCallback(async () => {
    const jour = jourUtc()
    if (jourLu.current === jour) return
    jourLu.current = jour
    const e = await lireRenteDuJour()
    if (e) setEtat(e)
    else jourLu.current = null // lecture ratée : on retentera au prochain retour
  }, [])

  // Après le rideau : première lecture. Au retour dans l'app : seulement si
  // le jour a changé.
  useEffect(() => {
    const desabonner = apresRideau(() => {
      setRideau(true)
      void relire()
    })
    const auRetour = () => {
      if (document.visibilityState === 'visible') void relire()
    }
    document.addEventListener('visibilitychange', auRetour)
    return () => {
      desabonner()
      document.removeEventListener('visibilitychange', auRetour)
    }
  }, [relire])

  // La bourse entre quand tout est réuni — une seule fois par état lu.
  useEffect(() => {
    if (ouverte || !rideau || !ONGLETS.has(pathname) || !bourseAOuvrir(etat)) return
    // Un souffle : l'onglet s'affiche, puis la bourse entre par-dessus.
    const t = setTimeout(() => setOuverte(true), 350)
    return () => clearTimeout(t)
  }, [ouverte, rideau, pathname, etat])

  // Reçue depuis la carte de la page Studuel+ : rien à rouvrir aujourd'hui.
  useEffect(() => quandRenteRecue(() => setEtat((e) => (e ? { ...e, recue: true } : e))), [])

  const fin = useCallback(() => {
    setOuverte(false)
    // Reçue (ou refusée) : rien ne se rouvrira avant le prochain jour.
    setEtat((e) => (e ? { ...e, recue: true } : e))
  }, [])

  if (!ouverte || !etat) return null
  return <BourseRente montant={etat.montant} recevoir={recevoirRenteDuJour} onFin={fin} />
}
