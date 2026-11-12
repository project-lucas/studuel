import type { ModeQuestion } from '@/lib/defi-modes'
import { questionsPvpPour } from '@/lib/duel/questions-pvp'

// Banque de démo du duel des héros : issue de la banque PvP calibrée (questions
// courtes, options brèves, réflexion immédiate plutôt que réponse au hasard).
export const QUESTIONS_DEMO: ModeQuestion[] = questionsPvpPour({
  subject: 'Maths',
  grade: '3e',
  count: 20,
  seed: 'demo-heros',
})
