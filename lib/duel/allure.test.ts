import { describe, expect, it } from 'vitest'
import { allureDeLaGraine, graineALAllure } from '@/lib/duel/allure'
import { botOpponent, opponentTimeline } from '@/lib/duel/opponent'

describe('l’allure du rival', () => {
  it('voyage dans la graine', () => {
    expect(allureDeLaGraine(graineALAllure('eleve#maths#jour#0', 'CP'))).toBe(1.9)
    expect(allureDeLaGraine(graineALAllure('x', 'CM2'))).toBe(1.25)
    expect(graineALAllure('x', '6e')).toBe('x')
    expect(allureDeLaGraine('x#allure-900')).toBe(1)
  })
  it('un robot de CP répond moins souvent qu’un robot de 6e', () => {
    const bot = botOpponent('nina', 0)!
    const cp = opponentTimeline(bot, graineALAllure('x', 'CP'))!
    const sixieme = opponentTimeline(bot, graineALAllure('x', '6e'))!
    expect(cp.events.length).toBeLessThan(sixieme.events.length)
  })
})
