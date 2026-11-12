'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PartyPopper, Share2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import RubanOr from '@/components/recompenses/RubanOr'
import { sfx } from '@/lib/sounds'
import { shareStory } from '@/components/story-share'
import type { Palier } from '@/lib/palier'
import ConfettiRain from '@/components/ConfettiRain'
import DialogCloseButton from '@/components/DialogCloseButton'
import { useDialogFocus } from '@/lib/use-dialog'

// Chaque palier n'est fêté qu'UNE fois (mémoire locale, comme la fête de
// matière) : pas de re-tir au re-rendu, ni si l'élève redescend puis refranchit.
const storageKey = (id: string) => `studuel-palier-fete:${id}`

/**
 * Bulle de célébration plein écran au passage d'un palier (nouvelle arène,
 * promotion de ligue — demain, échelle géographique). Confettis, ruban d'or,
 * blason/médaillon lumineux, nom du palier, et bouton « Partager ».
 */
export default function PalierCelebration({
  palier,
  once = true,
  onClose,
}: {
  palier: Palier
  once?: boolean
  onClose?: () => void
}) {
  const [visible, setVisible] = useState(false)
  const [shareState, setShareState] = useState<
    'idle' | 'sharing' | 'copied' | 'failed'
  >('idle')
  const dismissRef = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  useDialogFocus(panel, visible)

  useEffect(() => {
    if (once && window.localStorage.getItem(storageKey(palier.id))) return
    const timer = setTimeout(() => {
      setVisible(true)
      sfx.levelUp()
    }, 600)
    return () => clearTimeout(timer)
  }, [palier.id, once])

  useEffect(() => {
    if (visible) dismissRef.current?.focus()
  }, [visible])

  if (!visible) return null

  const dismiss = () => {
    window.localStorage.setItem(storageKey(palier.id), '1')
    sfx.complete()
    setVisible(false)
    onClose?.()
  }

  const share = async () => {
    if (shareState === 'sharing') return
    setShareState('sharing')
    const outcome = await shareStory(
      { title: palier.title, emoji: palier.emoji, headline: palier.name },
      palier.shareText,
    )
    setShareState(
      outcome === 'copied' ? 'copied' : outcome === 'failed' ? 'failed' : 'idle',
    )
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${palier.title} ${palier.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm"
      onClick={dismiss}
    >
      <ConfettiRain />
      <div
        ref={panel}
        className="pop-in relative w-full max-w-sm rounded-3xl border-2 border-highlight/60 bg-gradient-to-b from-[#2b1459] via-[#1c0b3d] to-[#120629] px-6 pt-9 pb-6 text-center text-white shadow-[0_24px_48px_rgba(0,0,0,0.65)] outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <RubanOr ondule taille="moyen">
            {palier.title}
          </RubanOr>
        </div>

        <DialogCloseButton onClose={dismiss} />

        <div className="relative mx-auto mt-2 grid size-28 place-items-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(245,183,34,0.55)_0%,transparent_68%)]"
          />
          <span
            className="float-slow relative grid size-24 place-items-center rounded-full border-2 border-highlight/70 bg-white/10 text-6xl shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_20px_rgba(0,0,0,0.35)]"
            aria-hidden="true"
          >
            {palier.emoji}
          </span>
        </div>

        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-highlight/40 bg-white/10 px-3 py-0.5 text-[11px] font-extrabold tracking-widest text-highlight uppercase">
          <Sparkles className="size-3" aria-hidden="true" />
          Palier débloqué
        </p>

        <p className="font-heading mt-2 text-2xl font-extrabold text-highlight drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]">
          {palier.name}
        </p>
        <p className="mt-1.5 text-sm font-semibold text-white/80">{palier.subtitle}</p>

        <div className="mt-5 flex flex-col gap-2.5">
          <Button
            ref={dismissRef}
            onClick={dismiss}
            size="lg"
            className="olympe-gold olympe-press w-full rounded-full border-0 text-base font-extrabold"
          >
            <PartyPopper className="size-4" aria-hidden="true" /> Continuer
          </Button>
          <Button
            onClick={share}
            disabled={shareState === 'sharing'}
            variant="secondary"
            className="w-full rounded-full border border-white/20 bg-white/12 font-bold text-white hover:bg-white/20"
          >
            <Share2 className="size-4" aria-hidden="true" />
            {shareState === 'sharing' ? 'Partage…' : 'Partager en story'}
          </Button>
        </div>
        {shareState === 'copied' ? (
          <p role="status" className="mt-2 text-xs font-medium text-white/75">
            Message copié — colle-le où tu veux !
          </p>
        ) : null}
        {shareState === 'failed' ? (
          <p role="status" className="mt-2 text-xs font-medium text-destructive">
            Partage indisponible sur cet appareil.
          </p>
        ) : null}
      </div>
    </div>,
    document.body,
  )
}
