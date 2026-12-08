'use client'

import { Check, X } from 'lucide-react'
import TexteFractions from '@/components/ui/TexteFractions'
import { cn } from '@/lib/utils'
import type { GameLayout } from '@/lib/jeux/formats'

/**
 * Le plateau de réponses PARTAGÉ par les jeux de salon et les sessions de quiz,
 * dans la disposition que le format demande.
 *
 * Il est né dans les jeux ; le quiz avait le sien, qui virait à l'APLAT vert ou
 * rouge saturé là où celui-ci teinte et cerne. Deux grammaires du même verdict
 * dans la même app, selon la porte par laquelle on entrait. Depuis le 22/08 il
 * n'y en a plus qu'une — et ce qu'on corrige ici profite aux deux écrans.
 *
 * Trois dispositions, parce que trois façons de LIRE :
 *
 * - `grille` : 2×2 façon Pokémon (haut-gauche, haut-droite, bas-gauche, bas-droite) —
 *   le regard balaye les quatre cases d'un coup ;
 * - `liste`  : pleine largeur, réponses longues (une phrase, une définition) —
 *   on lit ligne par ligne, sans coupure ;
 * - `duo`    : deux grandes plaques côte à côte, choix binaire — on tranche, on
 *   ne compare pas quatre options.
 *
 * La ROBE vient du thème du jeu (`--jeu-accent`), mais le verdict garde les
 * couleurs de l'app : vert = juste, corail = faux, partout et pour toujours.
 * Un élève ne doit jamais avoir à réapprendre ce que veut dire une couleur.
 */
export default function AnswerBoard({
  options,
  correctIndex,
  selected,
  revealed,
  layout,
  onAnswer,
  verrouillerAuChoix = true,
  numerote = false,
}: {
  options: string[]
  correctIndex: number
  /** Réponse choisie, ou null. */
  selected: number | null
  /** La correction est-elle dévoilée ? (vrai aussi quand le chrono a expiré) */
  revealed: boolean
  layout: GameLayout
  onAnswer: (index: number) => void
  /**
   * Le premier tap FIGE-t-il la réponse ?
   *
   * Vrai pour les jeux de salon, où le geste EST la réponse : on joue vite, et
   * pouvoir se raviser retirerait au chrono tout son sel. Faux pour le quiz
   * depuis qu'il a un bouton « Valider » — la sélection y est un brouillon, et
   * un brouillon qu'on ne peut pas corriger n'est pas un brouillon.
   */
  verrouillerAuChoix?: boolean
  /**
   * Numéroter les réponses en liste (1 · 2 · 3 · 4), dans un petit carré
   * cerné à gauche — la carte de réponse de Duolingo (02/12/2026, quiz).
   */
  numerote?: boolean
}) {
  const grid = layout === 'grille'
  const duo = layout === 'duo'
  const texteLongEnGrille = grid && options.some((o) => o.length > 20)

  return (
    <div
      className={cn(
        'grid gap-2.5',
        grid && 'grid-cols-2',
        duo && 'grid-cols-2 gap-3',
        layout === 'liste' && 'grid-cols-1',
      )}
    >
      {options.map((option, i) => {
        const isCorrect = i === correctIndex
        const isSelected = i === selected
        const showGood = revealed && isCorrect
        const showBad = revealed && isSelected && !isCorrect
        const faded = revealed && !isCorrect && !isSelected

        return (
          <button
            key={i}
            type="button"
            disabled={revealed || (verrouillerAuChoix && selected !== null)}
            onClick={() => onAnswer(i)}
            className={cn(
              'relative flex items-center gap-2 rounded-2xl border-2 bg-card font-semibold transition-all',
              // Rythme propre à la disposition.
              grid &&
                cn(
                  'min-h-16 justify-center px-3 py-3 text-center leading-snug',
                  // 02/12/2026 : un mot seul dans une grande plaque se perdait
                  // en 14 px ; la grille ne garde plus que des réponses courtes.
                  texteLongEnGrille ? 'text-sm sm:text-base in-data-primaire:text-base' : 'font-heading text-lg font-extrabold in-data-primaire:text-2xl',
                  // Le primaire : de gros boutons pour de petits doigts.
                  'in-data-primaire:min-h-24',
                ),
              duo &&
                'min-h-24 justify-center px-4 py-5 text-center text-lg sm:min-h-28 sm:text-xl',
              layout === 'liste' &&
                'min-h-14 justify-between px-4 py-3 text-left text-base in-data-primaire:min-h-16 in-data-primaire:text-lg',
              // REPOS : la plaque a une ÉPAISSEUR.
              !revealed &&
                selected === null && [
                  'border-black/10 shadow-[0_4px_0_0_rgba(0,0,0,0.07)]',
                  'hover:border-[color:var(--jeu-accent)]/60',
                  'active:translate-y-[3px] active:shadow-[0_1px_0_0_rgba(0,0,0,0.07)]',
                ],
              // CHOISIE, pas encore corrigée : le brouillon de l'élève.
              !revealed &&
                isSelected &&
                'border-[color:var(--jeu-accent)] bg-[color:var(--jeu-accent)]/10 shadow-[0_4px_0_0_color-mix(in_oklab,var(--jeu-accent),black_18%)]',
              showGood && 'border-success bg-success/10 text-success',
              showBad && 'border-destructive bg-destructive/10 text-destructive',
              faded && 'opacity-45',
              'disabled:cursor-default',
            )}
          >
            {numerote && layout === 'liste' ? (
              <span
                aria-hidden="true"
                className={cn(
                  'font-heading flex size-7 shrink-0 items-center justify-center rounded-lg border-2 text-sm font-extrabold',
                  showGood
                    ? 'border-success text-success'
                    : showBad
                      ? 'border-destructive text-destructive'
                      : !revealed && isSelected
                        ? 'border-[color:var(--jeu-accent)] text-[color:var(--jeu-accent)]'
                        : 'border-black/10 text-foreground/45',
                )}
              >
                {i + 1}
              </span>
            ) : null}
            <span className={cn('min-w-0', numerote && layout === 'liste' ? 'flex-1 text-pretty' : 'text-balance')}><TexteFractions texte={option} /></span>
            {showGood ? (
              <Check className="size-5 shrink-0" strokeWidth={3} aria-hidden="true" />
            ) : null}
            {showBad ? (
              <X className="size-5 shrink-0" strokeWidth={3} aria-hidden="true" />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
