// LA BANQUE ÉCRITE POUR LE DUEL (08/12/2026) : les matières où la base ne suffit
// pas (arts plastiques, musique, français…). Un fichier par matière, rangé par
// niveau : [énoncé, [bonne, fausse, fausse, fausse], explication]. Serveur
// seulement : elle pèse trop pour partir au téléphone.

import type { ModeQuestion } from '@/lib/defi-modes'
import { empreinte } from '@/lib/duel/vues'
import { permuteQuizOptions } from '@/lib/quiz-shuffle'
import { niveauxDuDuel } from '@/lib/duel/pool'
import anglais from './anglais.json'
import artsPlastiques from './arts-plastiques.json'
import emc from './emc.json'
import francais from './francais.json'
import musique from './musique.json'

export type LigneBanque = readonly [enonce: string, options: readonly string[], explication: string]
export type BanqueMatiere = Readonly<Record<string, readonly LigneBanque[]>>

export const BANQUES: Readonly<Record<string, BanqueMatiere>> = {
  francais: francais as unknown as BanqueMatiere,
  'arts-plastiques': artsPlastiques as unknown as BanqueMatiere,
  musique: musique as unknown as BanqueMatiere,
  emc: emc as unknown as BanqueMatiere,
  anglais: anglais as unknown as BanqueMatiere,
}

/** Les questions de la banque pour une matière et une classe (sa classe et celle d'en dessous). */
export function questionsDeLaBanque(slug: string, classe: string | null | undefined): ModeQuestion[] {
  const banque = BANQUES[slug]
  if (!banque) return []
  return niveauxDuDuel(classe)
    .slice(0, 2)
    .flatMap((niveau) => banque[niveau] ?? [])
    .map(([prompt, options, explanation]) => {
      const id = `banque-${slug}-${empreinte(prompt)}`
      const m = permuteQuizOptions('mcq', [...options], 0, id)
      return { id, prompt, options: m.options, correctIndex: m.correctIndex, explanation, subject: null }
    })
}
