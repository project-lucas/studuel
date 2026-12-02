import { describe, expect, it } from 'vitest'
import {
  demandeSurQuestion,
  estRaisonQuestion,
  messageSignalementQuestion,
  suggestionsMarcel,
} from '@/lib/quiz-aide'

describe('signaler une question', () => {
  it('ne connaît que ses trois raisons', () => {
    expect(estRaisonQuestion('faux')).toBe(true)
    expect(estRaisonQuestion('mal_posee')).toBe(true)
    expect(estRaisonQuestion('choquant')).toBe(false)
  })
  it('a toujours un message, même sur un code inconnu', () => {
    expect(messageSignalementQuestion('ok')).toMatch(/Merci/)
    expect(messageSignalementQuestion('??')).toMatch(/Réessaie/)
  })
})

describe('demander à Marcel sur la question', () => {
  const q = {
    matiere: 'Espagnol',
    enonce: '¿Qué significa «fuente fidedigna»?',
    options: ['Dato anónimo', 'Origen dudoso', 'Información oficial', 'Origen digno de confianza'],
    bonne: 3,
    choisie: 0,
    explication: 'Fidedigna = digne de foi.',
  }
  it('donne à Marcel la question, les choix, la bonne réponse et la mienne', () => {
    const d = demandeSurQuestion(q, 'Pourquoi ma réponse est fausse ?')
    expect(d).toContain('quiz de Espagnol')
    expect(d).toContain('D. Origen digno de confianza')
    expect(d).toContain('La bonne réponse : D.')
    expect(d).toContain('J’ai répondu A, c’était faux.')
    expect(d).toContain('Le corrigé dit')
    expect(d.endsWith('Ma demande : Pourquoi ma réponse est fausse ?')).toBe(true)
  })
  it('dit « je n’ai pas su » sans réponse, et « juste » quand c’est juste', () => {
    expect(demandeSurQuestion({ ...q, choisie: null }, 'x')).toContain('Je n’ai pas su répondre.')
    expect(demandeSurQuestion({ ...q, choisie: 3 }, 'x')).toContain('c’était juste')
  })
  it('tronque un énoncé trop long', () => {
    const d = demandeSurQuestion({ ...q, enonce: 'a'.repeat(2000) }, 'x')
    expect(d.length).toBeLessThan(2000)
  })
  it('propose des demandes selon le verdict', () => {
    expect(suggestionsMarcel(false)[0]).toMatch(/fausse/)
    expect(suggestionsMarcel(true)[0]).toMatch(/juste/)
  })
  it('avant la réponse, ne souffle ni la solution ni le corrigé', () => {
    const d = demandeSurQuestion({ ...q, choisie: null, explication: 'Le secret' }, 'Un indice ?', false)
    expect(d).not.toContain('La bonne réponse')
    expect(d).not.toContain('Le secret')
    expect(d).toContain('sans me donner la réponse')
    expect(d.endsWith('Ma demande : Un indice ?')).toBe(true)
    expect(suggestionsMarcel(null)[0]).toMatch(/indice/)
  })
})
