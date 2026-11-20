'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useTransition,
  type ReactNode,
} from 'react'
import { demanderAMarcel, type DemandeResult } from '@/app/marcel/actions'
import { chargerConversation } from '@/app/marcel/conversations-actions'
import {
  SANS_ACCORD_IA,
  accordIaAcquis,
  prechargerAccordIa,
  useConsentementIa,
} from '@/components/ia/ConsentementIa'
import type { Message } from '@/lib/coach/conversations'
import type { CarteIa } from '@/lib/coach/cartes-ia'
import type { PieceJointe } from '@/lib/coach/piece-jointe'
import { MODE_PAR_DEFAUT, type ModeCle } from '@/lib/coach/outils'

// LE FIL EN COURS — l'état partagé de l'écran du coach.
//
// Trois endroits de la page ont besoin du même état, et ils sont loin les uns
// des autres : la pastille d'historique (en haut), les outils et les raccourcis
// (qui arment le mode) et le champ (tout en bas, qui envoie). Passer l'état
// de l'un à l'autre aurait obligé à remonter la moitié de la page en composant
// client ; un contexte le fait sans rien déplacer, et la page reste un
// composant serveur.
//
// L'ENVOI EST OPTIMISTE : la demande de l'élève s'affiche AVANT la réponse du
// modèle. C'est ce qui distingue une conversation d'un formulaire — sans ça, on
// tape, tout disparaît, et il ne se passe rien pendant trois secondes. Si
// l'appel échoue, la demande est retirée du fil et l'appelant reçoit le
// résultat pour le dire.

type Etat = {
  /** `null` = fil neuf, pas encore ouvert en base. */
  id: string | null
  titre: string | null
  messages: Message[]
  /** Les cartes du dernier « flashcards » — en attente de relecture. */
  cartes: CarteIa[] | null
  /** Un écran qui répond mieux que le modèle (la fiche du catalogue). */
  lien: { href: string; label: string } | null
  /** La demande à renvoyer au modèle si l'élève insiste. */
  relance: { texte: string; matiere: string | null } | null
}

type FilContexte = Etat & {
  /** Un envoi (ou un chargement) est en cours. */
  occupe: boolean
  /** Ce que Marcel va faire de la prochaine demande. */
  mode: ModeCle
  choisirMode: (mode: ModeCle) => void
  /**
   * Ce qu’un outil ou un raccourci propose d’écrire (« Interroge-moi sur
   * Fractions »), et la matière qu’il règle s’il en connaît une. Le champ le
   * recopie et prend le focus ; c’est l’élève qui envoie. `n` change à chaque
   * proposition, pour qu’une même phrase se repropose.
   */
  proposition: Proposition | null
  proposer: (mode: ModeCle, texte?: string, matiere?: string | null) => void
  envoyer: (
    texte: string,
    matiere: string | null,
    piece?: PieceJointe | null,
    forcer?: boolean,
  ) => Promise<DemandeResult>
  ouvrir: (id: string) => void
  nouveau: () => void
  oublierCartes: () => void
  /** Le fil a-t-il au moins un échange complet ? (bouton « dans mon carnet ») */
  rangeable: boolean
}

type Proposition = { texte: string; matiere: string | null; n: number }

const VIDE: Etat = { id: null, titre: null, messages: [], cartes: null, lien: null, relance: null }

const Contexte = createContext<FilContexte | null>(null)

let compteur = 0
/** Identifiant local d'un message affiché avant d'exister en base. */
const idLocal = () => `local-${++compteur}`

/**
 * Un message né dans CET écran (une réponse qui vient d'arriver), et non relu
 * depuis la base : c'est lui que Marcel « dit » mot à mot (RepliqueMarcel).
 */
export const estMessageLocal = (id: string) => id.startsWith('local-')

export function CoachFilProvider({ children }: { children: ReactNode }) {
  const [etat, setEtat] = useState<Etat>(VIDE)
  const [mode, setMode] = useState<ModeCle>(MODE_PAR_DEFAUT)
  const [proposition, setProposition] = useState<Proposition | null>(null)

  const proposer = useCallback((m: ModeCle, texte = '', matiere: string | null = null) => {
    setMode(m)
    setProposition((p) => ({ texte, matiere, n: (p?.n ?? 0) + 1 }))
  }, [])
  const [occupe, start] = useTransition()

  // L'accord avant l'IA (620) : relu en avance, demandé au premier envoi.
  const { assurer, feuille } = useConsentementIa()
  useEffect(() => prechargerAccordIa(), [])

  const partir = useCallback(
    (
      texte: string,
      matiere: string | null,
      piece: PieceJointe | null = null,
      forcer = false,
    ): Promise<DemandeResult> => {
      const question = texte.trim()
      if (question.length === 0 && !piece) return Promise.resolve({ ok: false })

      // Ce que l'élève voit de sa propre demande : son texte, et la mention de
      // ce qu'il a joint — la photo elle-même n'est pas gardée.
      const vu =
        question.length > 0
          ? piece
            ? `${question} · ${piece.type === 'image' ? '📎 photo' : `📎 ${piece.nom}`}`
            : question
          : piece?.type === 'image'
            ? '📎 photo'
            : `📎 ${piece?.nom ?? 'document'}`

      const provisoire: Message = { id: idLocal(), role: 'eleve', texte: vu }
      setEtat((e) => ({
        ...e,
        cartes: null,
        lien: null,
        relance: null,
        messages: [...e.messages, provisoire],
      }))

      return new Promise<DemandeResult>((resolve) => {
        start(async () => {
          const res = await demanderAMarcel(question, matiere, etat.id, {
            mode,
            piece,
            forcer,
          })

          setEtat((e) => {
            if (!res.ok || !res.reponse) {
              // Refus (quota, plafond, pièce illisible, panne) : on retire la
              // demande du fil plutôt que de la laisser sans réponse, ce qui se
              // lirait comme un message perdu.
              return {
                ...e,
                messages: e.messages.filter((m) => m.id !== provisoire.id),
              }
            }
            return {
              id: res.conversationId ?? e.id,
              titre: res.titre ?? e.titre,
              cartes: res.cartes ?? null,
              lien: res.lien ?? null,
              relance: res.insister ? { texte: question, matiere } : null,
              messages: [
                ...e.messages,
                { id: idLocal(), role: 'marcel', texte: res.reponse },
              ],
            }
          })

          resolve(res)
        })
      })
    },
    [etat.id, mode],
  )

  const envoyer = useCallback(
    (
      texte: string,
      matiere: string | null,
      piece: PieceJointe | null = null,
      forcer = false,
    ): Promise<DemandeResult> => {
      // Accord déjà donné : la question s'affiche tout de suite, comme avant.
      if (accordIaAcquis() || (texte.trim().length === 0 && !piece)) return partir(texte, matiere, piece, forcer)
      return assurer().then((oui) =>
        oui ? partir(texte, matiere, piece, forcer) : { ok: false, erreur: SANS_ACCORD_IA },
      )
    },
    [partir, assurer],
  )

  const ouvrir = useCallback((id: string) => {
    start(async () => {
      const res = await chargerConversation(id)
      if (!res.ok) return
      setEtat({
        id,
        titre: res.titre ?? null,
        messages: res.messages,
        // Les cartes ne sont pas gardées en base : rouvrir un vieux fil ne
        // ressuscite pas un écran de relecture dont les cartes sont peut-être
        // déjà rangées.
        cartes: null,
        lien: null,
        relance: null,
      })
    })
  }, [])

  const nouveau = useCallback(() => {
    setEtat(VIDE)
    setMode(MODE_PAR_DEFAUT)
  }, [])

  const oublierCartes = useCallback(
    () => setEtat((e) => ({ ...e, cartes: null })),
    [],
  )

  const valeur = useMemo<FilContexte>(
    () => ({
      ...etat,
      occupe,
      mode,
      choisirMode: setMode,
      proposition,
      proposer,
      envoyer,
      ouvrir,
      nouveau,
      oublierCartes,
      rangeable:
        etat.id !== null && etat.messages.some((m) => m.role === 'marcel'),
    }),
    [etat, occupe, mode, proposition, proposer, envoyer, ouvrir, nouveau, oublierCartes],
  )

  return (
    <Contexte.Provider value={valeur}>
      {children}
      {feuille}
    </Contexte.Provider>
  )
}

export function useCoachFil(): FilContexte {
  const valeur = useContext(Contexte)
  if (!valeur) {
    throw new Error('useCoachFil doit être appelé sous <CoachFilProvider>')
  }
  return valeur
}
