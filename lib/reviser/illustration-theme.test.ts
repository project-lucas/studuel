import { describe, expect, it } from 'vitest'
import { cleTheme, estNomDeScene, illustrationDuTheme, nomsDesScenes, objetScene } from './illustration-theme'

describe('les scènes de thème', () => {
  it('ramène un titre à une clé stable', () => {
    expect(cleTheme('Nombres et calculs')).toBe('nombres-et-calculs')
    expect(cleTheme('Organisation et gestion de données – Fonctions')).toBe(
      'organisation-et-gestion-de-donnees-fonctions',
    )
  })
  it('trouve la scène d’un thème, quelle que soit la casse, servie par la route', () => {
    expect(illustrationDuTheme('maths', 'Nombres et Calculs')).toMatch(/^\/api\/themes\/[a-z0-9-]+\.webp$/)
  })
  it('rend null sans thème ou sans scène', () => {
    expect(illustrationDuTheme('maths', null)).toBeNull()
    expect(illustrationDuTheme('maths', 'Un thème inconnu')).toBeNull()
  })
  it('donne sa scène par défaut à une matière du supérieur', () => {
    expect(illustrationDuTheme('droit-civil', 'Un thème de licence')).toBe(illustrationDuTheme('aes-droit', 'Autre'))
    expect(illustrationDuTheme('droit-civil', 'Un thème de licence')).not.toBeNull()
    expect(illustrationDuTheme('droit-civil', null)).toBeNull()
  })
  it('sert la même scène à toutes les langues et toutes les classes', () => {
    const a = illustrationDuTheme('anglais', 'La phrase')
    expect(a).not.toBeNull()
    expect(illustrationDuTheme('allemand', 'La phrase')).toBe(a)
    expect(illustrationDuTheme('espagnol', 'Les temps')).toMatch(/temps/)
  })
  it('ne sert que les noms de la banque (liste blanche de la route)', () => {
    for (const nom of nomsDesScenes()) {
      expect(nom).toMatch(/^[a-z0-9-]+-\d+$/)
      expect(estNomDeScene(nom)).toBe(true)
      expect(objetScene(nom)).toBe(`theme-${nom}.webp`)
    }
    expect(estNomDeScene('../secret')).toBe(false)
    expect(estNomDeScene('fiche-123')).toBe(false)
  })
  it('n’a pas deux notions sur la même image', () => {
    const noms = nomsDesScenes()
    expect(new Set(noms).size).toBe(noms.length)
  })
})
