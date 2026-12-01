'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, BookOpen, Languages, Lightbulb, Mic, Phone, PhoneOff } from 'lucide-react'
import TeteParlante from '@/components/marcel/TeteParlante'
import { HorsStore } from '@/components/canal/CanalStore'
import { SANS_ACCORD_IA, useConsentementIa } from '@/components/ia/ConsentementIa'
import { useEnregistreur, type ParoleEnregistree } from '@/components/marcel/appel/useEnregistreur'
import {
  LANGUES_APPEL,
  MODES_APPEL,
  formatTempsAppel,
  lireEtatAppel,
  ligneTempsRestant,
  type EtatAppel,
  type LangueAppel,
  type ModeAppel,
  type TourAppel,
} from '@/lib/coach/appel'
import { cn } from '@/lib/utils'

type Phase = 'choix' | 'decroche' | 'marcel' | 'ecoute' | 'reflechit' | 'fin'

type Reponse = {
  reponse?: string
  eleve?: string
  audio?: string
  etat?: unknown
  rien?: boolean
  epuise?: boolean
  indisponible?: boolean
  accord?: boolean
  erreur?: string
}

const ICONES: Record<ModeAppel, typeof BookOpen> = { interroge: BookOpen, explique: Lightbulb, langue: Languages }

/**
 * APPELER MARCEL (30/11/2026, d'après Wilgo). Deux temps sur un écran plein :
 *  1. « On fait quoi ? » — trois façons d'appeler, le sujet, la langue, les
 *     minutes qui restent, le gros bouton vert ;
 *  2. l'appel — Marcel en grand (ses lèvres bougent quand il parle), ce qu'il
 *     dit en sous-titre, le micro qui écoute seul (il coupe au silence), le
 *     chrono, le bouton rouge pour raccrocher.
 * Un seul lecteur audio, débloqué par le tap « Appeler » (iPhone).
 * Rien n'est gardé : la conversation vit dans cet écran et disparaît avec lui.
 */
export default function EcranAppel({ etatInitial, prenom }: { etatInitial: EtatAppel | null; prenom: string | null }) {
  const router = useRouter()
  const reduit = useReducedMotion()
  const { assurer, feuille } = useConsentementIa()
  const [etat, setEtat] = useState<EtatAppel | null>(etatInitial)
  const [mode, setMode] = useState<ModeAppel>('interroge')
  const [sujet, setSujet] = useState('')
  const [langue, setLangue] = useState<LangueAppel>('anglais')
  const [phase, setPhase] = useState<Phase>('choix')
  const [sousTitre, setSousTitre] = useState('')
  const [entendu, setEntendu] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [fin, setFin] = useState<'raccroche' | 'epuise' | 'panne' | null>(null)
  const [debut, setDebut] = useState<number | null>(null)
  const [maintenant, setMaintenant] = useState(0)
  const lecteur = useRef<HTMLAudioElement | null>(null)
  const tours = useRef<TourAppel[]>([])
  const actif = useRef(false)
  const reglages = useRef({ mode, sujet, langue })
  useEffect(() => {
    reglages.current = { mode, sujet, langue }
  }, [mode, sujet, langue])

  const surPhrase = useRef<(p: ParoleEnregistree | null) => void>(() => {})
  const micro = useEnregistreur((p) => surPhrase.current(p))

  // Le chrono de l'appel (une seconde à la fois, rien d'autre ne bouge).
  useEffect(() => {
    if (debut === null || phase === 'fin') return
    const t = setInterval(() => setMaintenant(Date.now()), 1000)
    return () => clearInterval(t)
  }, [debut, phase])

  const raccrocher = useCallback(
    (raison: 'raccroche' | 'epuise' | 'panne' = 'raccroche') => {
      actif.current = false
      micro.liberer()
      lecteur.current?.pause()
      setPhase('fin')
      setFin(raison)
    },
    [micro],
  )

  useEffect(
    () => () => {
      actif.current = false
      lecteur.current?.pause()
    },
    [],
  )

  /** Marcel dit `texte` (mp3 en base64), puis on rend la parole à l'élève. */
  const fairePasser = useCallback(
    async (texte: string, audio: string | undefined) => {
      if (!actif.current) return
      setSousTitre(texte)
      setEntendu('')
      tours.current.push({ role: 'marcel', texte })
      setPhase('marcel')
      const a = lecteur.current
      if (a && audio) {
        await new Promise<void>((resolve) => {
          a.onended = () => resolve()
          a.onerror = () => resolve()
          a.src = `data:audio/mpeg;base64,${audio}`
          a.play().catch(() => setTimeout(resolve, Math.min(6000, 600 + texte.length * 45)))
        })
      } else {
        // Sans voix (lecture refusée) : le temps de lire le sous-titre.
        await new Promise((r) => setTimeout(r, Math.min(6000, 600 + texte.length * 45)))
      }
      if (!actif.current) return
      setPhase('ecoute')
      void micro.demarrer()
    },
    [micro],
  )

  const traiter = useCallback(
    async (r: Reponse): Promise<boolean> => {
      const e = lireEtatAppel(r.etat)
      if (e) setEtat(e)
      if (r.epuise) {
        raccrocher('epuise')
        return false
      }
      if (r.indisponible) {
        setMessage('Marcel n’est pas joignable pour l’instant. Réessaie plus tard.')
        raccrocher('panne')
        return false
      }
      if (r.erreur) {
        setMessage(r.erreur)
        if (r.accord) raccrocher('panne')
        return false
      }
      return true
    },
    [raccrocher],
  )

  const envoyer = useCallback(
    async (corps: FormData): Promise<Reponse> => {
      corps.append('reglages', JSON.stringify(reglages.current))
      const res = await fetch('/api/marcel/appel', { method: 'POST', body: corps })
      return (await res.json()) as Reponse
    },
    [],
  )

  // Ce que l'élève vient de dire → Marcel répond.
  const repondre = async (p: ParoleEnregistree | null) => {
    if (!actif.current) return
    if (!p) {
      // Rien entendu : Marcel attend encore (sans rien coûter).
      setPhase('ecoute')
      void micro.demarrer()
      return
    }
    setPhase('reflechit')
    setMessage(null)
    try {
      const corps = new FormData()
      corps.append('kind', 'tour')
      corps.append('audio', p.audio, p.audio.type.includes('mp4') ? 'parole.mp4' : 'parole.webm')
      corps.append('duree', String(Math.round(p.secondes)))
      corps.append('historique', JSON.stringify(tours.current))
      const r = await envoyer(corps)
      if (!actif.current) return
      if (r.rien) {
        setMessage('Je n’ai pas bien entendu. Redis-le ?')
        setPhase('ecoute')
        void micro.demarrer()
        return
      }
      if (!(await traiter(r))) {
        if (actif.current) {
          setPhase('ecoute')
          void micro.demarrer()
        }
        return
      }
      if (r.eleve) {
        tours.current.push({ role: 'eleve', texte: r.eleve })
        setEntendu(r.eleve)
      }
      await fairePasser(r.reponse ?? '', r.audio)
    } catch {
      if (!actif.current) return
      setMessage('La ligne a coupé. Réessaie.')
      setPhase('ecoute')
      void micro.demarrer()
    }
  }

  useEffect(() => {
    surPhrase.current = repondre
  })

  async function appeler() {
    setMessage(null)
    // Le lecteur se débloque sur CE tap (iPhone refuse un son lancé plus tard).
    if (!lecteur.current) lecteur.current = new Audio()
    const a = lecteur.current
    a.src = 'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAACAAABhgC7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7//////////////////////////////////////////////////////////////////8AAAAATGF2YzU4LjEzAAAAAAAAAAAAAAAAJAAAAAAAAAAAAYYoRwmHAAAAAAAAAAAAAAAAAAAA'
    void a.play().catch(() => {})
    if (!(await micro.preparer())) {
      setMessage('Autorise le micro pour parler à Marcel (réglages du navigateur).')
      return
    }
    if (!(await assurer())) {
      micro.liberer()
      setMessage(SANS_ACCORD_IA)
      return
    }
    tours.current = []
    actif.current = true
    setFin(null)
    setSousTitre('')
    setEntendu('')
    setDebut(Date.now())
    setMaintenant(Date.now())
    setPhase('decroche')
    try {
      const corps = new FormData()
      corps.append('kind', 'bonjour')
      const r = await envoyer(corps)
      if (!actif.current || !(await traiter(r))) {
        if (actif.current) raccrocher('panne')
        return
      }
      await fairePasser(r.reponse ?? '', r.audio)
    } catch {
      setMessage('La ligne a coupé. Réessaie.')
      raccrocher('panne')
    }
  }

  const restant = etat?.restant ?? 0
  const epuise = etat !== null && restant <= 0
  const modeChoisi = MODES_APPEL.find((m) => m.id === mode)!
  const duree = debut ? Math.max(0, Math.floor((maintenant - debut) / 1000)) : 0
  const chrono = `${String(Math.floor(duree / 60)).padStart(2, '0')}:${String(duree % 60).padStart(2, '0')}`

  // ── 1. On fait quoi ?
  if (phase === 'choix' || phase === 'fin') {
    return (
      <div className="bg-background fixed inset-0 z-50 flex flex-col overflow-y-auto">
        {feuille}
        <header className="flex items-center gap-2 px-3 pt-[calc(0.5rem+env(safe-area-inset-top))]">
          <button
            type="button"
            onClick={() => router.push('/marcel')}
            className="text-foreground hover:bg-muted flex size-11 items-center justify-center rounded-full"
            aria-label="Revenir à Marcel"
          >
            <ArrowLeft className="size-6" aria-hidden />
          </button>
          <h1 className="font-heading text-[18px] font-extrabold">Appeler Marcel</h1>
        </header>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <div className="flex flex-col items-center pt-3 pb-4 text-center">
            <TeteParlante taille={112} vivant />
            <p className="font-heading mt-3 text-[22px] leading-tight font-extrabold">
              {phase === 'fin' ? finTitre(fin) : 'Que veux-tu réviser ?'}
            </p>
            {phase === 'fin' && debut ? (
              <p className="text-muted-foreground mt-1 text-[13px] font-semibold">Appel de {chrono}</p>
            ) : null}
          </div>

          <div role="radiogroup" aria-label="Pourquoi tu appelles" className="space-y-2">
            {MODES_APPEL.map((m) => {
              const Icone = ICONES[m.id]
              const choisi = m.id === mode
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={choisi}
                  onClick={() => setMode(m.id)}
                  className={cn(
                    'carte flex w-full items-center gap-3 p-3.5 text-left transition-colors',
                    choisi ? 'ring-primary bg-primary/5 ring-2' : '',
                  )}
                >
                  <span
                    className={cn(
                      'flex size-10 shrink-0 items-center justify-center rounded-full',
                      choisi ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
                    )}
                  >
                    <Icone className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-extrabold">{m.titre}</span>
                    <span className="text-muted-foreground block text-[12.5px] leading-snug font-semibold">
                      {m.description}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          {mode === 'langue' ? (
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="La langue">
              {LANGUES_APPEL.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="radio"
                  aria-checked={langue === l.id}
                  onClick={() => setLangue(l.id)}
                  className={cn(
                    'min-h-10 rounded-full border-2 px-4 text-[13.5px] font-extrabold',
                    langue === l.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-foreground',
                  )}
                >
                  {l.libelle}
                </button>
              ))}
            </div>
          ) : null}

          <label className="mt-3 block">
            <span className="sr-only">{modeChoisi.sujet}</span>
            <input
              value={sujet}
              onChange={(e) => setSujet(e.target.value.slice(0, 200))}
              placeholder={modeChoisi.sujet}
              className="border-border bg-card focus:border-primary min-h-12 w-full rounded-2xl border-2 px-4 text-[14.5px] font-semibold outline-none"
            />
          </label>

          <div className="mt-auto pt-5">
            {message ? (
              <p role="alert" className="text-destructive mb-2 text-center text-[13px] font-bold">
                {message}
              </p>
            ) : null}
            {etat ? (
              <p className="text-muted-foreground mb-2 text-center text-[13px] font-bold">{ligneTempsRestant(etat)}</p>
            ) : null}
            {epuise ? (
              etat?.abonne ? (
                <p className="text-muted-foreground text-center text-[13px] font-semibold">
                  Tes minutes reviennent lundi. En attendant, écris-moi : je réponds aussi par écrit.
                </p>
              ) : (
                <HorsStore
                  sinon={
                    <p className="text-muted-foreground text-center text-[13px] font-semibold">
                      Ton essai est terminé. Tu peux toujours m’écrire.
                    </p>
                  }
                >
                  <Link
                    href="/plus"
                    className="font-heading bg-highlight text-foreground flex min-h-14 w-full items-center justify-center rounded-2xl px-4 text-[16px] font-extrabold"
                  >
                    30 min d’appel par semaine avec Studuel+
                  </Link>
                </HorsStore>
              )
            ) : (
              <button
                type="button"
                onClick={appeler}
                disabled={etat === null}
                className="font-heading bg-success text-primary-foreground flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl px-4 text-[17px] font-extrabold shadow-[0_4px_0_color-mix(in_oklch,var(--success),black_28%)] active:translate-y-0.5 disabled:opacity-50"
              >
                <Phone className="size-5" aria-hidden />
                {phase === 'fin' ? 'Rappeler Marcel' : 'Appeler'}
              </button>
            )}
            {etat === null ? (
              <p className="text-muted-foreground mt-2 text-center text-[12.5px] font-semibold">
                L’appel n’est pas encore ouvert. Reviens bientôt !
              </p>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  // ── 2. L'appel.
  const parle = phase === 'marcel'
  const statut =
    phase === 'decroche'
      ? 'Ça sonne…'
      : phase === 'marcel'
        ? 'Marcel parle'
        : phase === 'reflechit'
          ? 'Marcel réfléchit…'
          : micro.ecoute
            ? 'Je t’écoute…'
            : '…'

  return (
    <div className="bg-primary text-primary-foreground fixed inset-0 z-50 flex flex-col">
      {feuille}
      <header className="flex flex-col items-center pt-[calc(1rem+env(safe-area-inset-top))] text-center">
        <p className="font-heading text-[20px] font-extrabold">Marcel</p>
        <p className="text-[13px] font-bold opacity-80">
          {chrono}
          {etat ? ` · reste ${formatTempsAppel(etat.restant)}` : ''}
        </p>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="relative flex items-center justify-center">
          {/* L'anneau suit la voix de l'élève (transform seul). */}
          <motion.span
            aria-hidden
            className="bg-primary-foreground absolute size-52 rounded-full"
            animate={{ scale: phase === 'ecoute' ? 1 + micro.niveau * 0.25 : 1, opacity: phase === 'ecoute' ? 0.18 : 0.08 }}
            transition={{ duration: reduit ? 0 : 0.12 }}
          />
          <TeteParlante taille={176} parle={parle} vivant />
        </div>
        <p className="mt-6 text-[14px] font-extrabold opacity-90" aria-live="polite">
          {statut}
        </p>
        <div className="mt-3 min-h-24 w-full max-w-sm text-center">
          <AnimatePresence mode="wait">
            {sousTitre ? (
              <motion.p
                key={sousTitre}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[16px] leading-snug font-bold"
              >
                {sousTitre}
              </motion.p>
            ) : null}
          </AnimatePresence>
          {entendu && phase !== 'marcel' ? (
            <p className="mt-2 text-[13px] font-semibold opacity-75">Toi : {entendu}</p>
          ) : null}
          {message ? <p className="mt-2 text-[13px] font-bold opacity-90">{message}</p> : null}
        </div>
      </div>

      <div className="flex items-center justify-center gap-10 pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => (micro.ecoute ? micro.terminer() : undefined)}
          disabled={!micro.ecoute}
          className={cn(
            'flex size-16 items-center justify-center rounded-full transition-opacity',
            micro.ecoute ? 'bg-primary-foreground text-primary' : 'bg-primary-foreground/20 opacity-60',
          )}
          aria-label="J’ai fini de parler"
        >
          <Mic className="size-7" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => raccrocher('raccroche')}
          className="bg-destructive text-primary-foreground flex size-16 items-center justify-center rounded-full"
          aria-label="Raccrocher"
        >
          <PhoneOff className="size-7" aria-hidden />
        </button>
      </div>
      <span className="sr-only">{prenom ? `Appel de ${prenom}` : ''}</span>
    </div>
  )
}

function finTitre(fin: 'raccroche' | 'epuise' | 'panne' | null): string {
  if (fin === 'epuise') return 'C’est tout pour cette fois !'
  if (fin === 'panne') return 'L’appel a coupé.'
  return 'À bientôt !'
}
