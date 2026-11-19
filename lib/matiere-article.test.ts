import { describe, expect, it } from 'vitest'
import { matiereAvecArticle } from '@/lib/matiere-article'

describe('matiereAvecArticle — le nom d’une matière avec son article', () => {
  it('élide devant une voyelle ou un h muet', () => {
    expect(matiereAvecArticle('Espagnol')).toBe('l’espagnol')
    expect(matiereAvecArticle('Anglais')).toBe('l’anglais')
    expect(matiereAvecArticle('Allemand')).toBe('l’allemand')
    expect(matiereAvecArticle('Histoire-Géographie')).toBe('l’histoire-géo')
    expect(matiereAvecArticle('Économie')).toBe('l’économie')
  })

  it('écrit à la main ce que la règle ne devine pas', () => {
    expect(matiereAvecArticle('Mathématiques')).toBe('les maths')
    expect(matiereAvecArticle('Français')).toBe('le français')
    expect(matiereAvecArticle('SVT')).toBe('les SVT')
    expect(matiereAvecArticle('NSI')).toBe('la NSI')
    expect(matiereAvecArticle('Physique-Chimie')).toBe('la physique-chimie')
  })

  it('devine le genre et le nombre au premier mot', () => {
    expect(matiereAvecArticle('Philosophie')).toBe('la philosophie')
    expect(matiereAvecArticle('Technologie')).toBe('la technologie')
    expect(matiereAvecArticle('Musique')).toBe('la musique')
    expect(matiereAvecArticle('Culture générale')).toBe('la culture générale')
    expect(matiereAvecArticle('Latin')).toBe('le latin')
    expect(matiereAvecArticle('Droit civil')).toBe('le droit civil')
    expect(matiereAvecArticle('Sciences numériques et technologie')).toBe('les sciences numériques et technologie')
    expect(matiereAvecArticle('Statistiques')).toBe('les statistiques')
  })

  it('ne prend pas « Chinois » ni « Portugais » pour des pluriels', () => {
    expect(matiereAvecArticle('Chinois')).toBe('le chinois')
    expect(matiereAvecArticle('Portugais')).toBe('le portugais')
  })

  it('laisse un sigle inconnu tel quel, sans inventer son genre', () => {
    expect(matiereAvecArticle('PASS')).toBe('PASS')
  })

  it('rend une chaîne vide pour un nom vide', () => {
    expect(matiereAvecArticle('   ')).toBe('')
  })
})
