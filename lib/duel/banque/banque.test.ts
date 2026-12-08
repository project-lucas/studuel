import { describe, expect, it } from 'vitest'
import { GRADE_LEVELS } from '@/lib/types'
import { BANQUES, questionsDeLaBanque } from '@/lib/duel/banque'
import { estQuestionDeDuel } from '@/lib/duel/pool'

describe('la banque écrite pour le duel', () => {
  const lignes = Object.entries(BANQUES).flatMap(([slug, niveaux]) =>
    Object.entries(niveaux).flatMap(([niveau, qs]) => qs.map((q) => ({ slug, niveau, q }))),
  )

  it('chaque question est courte, à quatre réponses différentes, expliquée', () => {
    const fautes: string[] = []
    for (const { slug, niveau, q } of lignes) {
      const [prompt, options, explication] = q
      const ici = `${slug} ${niveau} : ${prompt}`
      if (!(GRADE_LEVELS as readonly string[]).includes(niveau)) fautes.push(`${ici} (niveau inconnu)`)
      if (options.length !== 4 || new Set(options.map((o) => o.toLowerCase())).size !== 4) fautes.push(`${ici} (options)`)
      if (!explication) fautes.push(`${ici} (explication)`)
      if (prompt.length > 90 || options.some((o) => o.length > 36)) fautes.push(`${ici} (trop long)`)
      if (/'/.test(prompt + options.join(''))) fautes.push(`${ici} (apostrophe droite)`)
      const question = { id: 'x', prompt, options: [...options], correctIndex: 0, explanation: explication, subject: null }
      if (!estQuestionDeDuel(question, slug)) fautes.push(`${ici} (écartée du duel)`)
    }
    expect(fautes).toEqual([])
  })

  it('aucun énoncé en double dans une matière', () => {
    for (const [slug, niveaux] of Object.entries(BANQUES)) {
      const tous = Object.values(niveaux).flat().map((q) => q[0])
      expect(tous.filter((p, i) => tous.indexOf(p) !== i), slug).toEqual([])
    }
  })

  it('sert sa classe et celle d’en dessous, réponses mélangées', () => {
    const qs = questionsDeLaBanque('musique', '5e')
    expect(qs.length).toBe(BANQUES.musique['5e'].length + BANQUES.musique['6e'].length)
    expect(new Set(qs.map((q) => q.correctIndex)).size).toBe(4)
    expect(questionsDeLaBanque('sport', '5e')).toEqual([])
  })
})
