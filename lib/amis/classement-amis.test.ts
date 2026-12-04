import { describe, expect, it } from 'vitest'
import { classerAmis, type JoueurAmi } from '@/lib/ligue'
import { ecrireInstantane, lireInstantane, motDuRival, mouvementsDepuis } from '@/lib/amis/classement-amis'

const j = (id: string, xp: number, moi = false): JoueurAmi => ({
  id,
  nom: moi ? 'Toi' : id,
  portrait: '',
  xp,
  echelon: 0,
  moi,
})

describe('motDuRival', () => {
  it('dit ce qui manque pour doubler l’ami juste devant', () => {
    const lignes = classerAmis([j('moi', 380, true), j('Léa', 412), j('Rayan', 900)])
    expect(motDuRival(lignes)).toBe('32 XP pour doubler Léa')
  })

  it('à égalité, l’ami est devant : il faut passer', () => {
    expect(motDuRival(classerAmis([j('moi', 50, true), j('Léa', 50)]))).toBe('À égalité avec Léa : passe devant')
  })

  it('en tête, dit mon avance sur le deuxième', () => {
    expect(motDuRival(classerAmis([j('moi', 90, true), j('Léa', 60)]))).toBe('En tête, +30 XP sur Léa')
  })

  it('se tait sans ami, ou tant que je n’ai pas d’XP en tête', () => {
    expect(motDuRival(classerAmis([j('moi', 90, true)]))).toBeNull()
    expect(motDuRival([])).toBeNull()
  })
})

describe('mouvementsDepuis', () => {
  const lignes = classerAmis([j('moi', 100, true), j('Léa', 140), j('Rayan', 50), j('Inès', 10)])

  it('marque qui est monté et qui est descendu', () => {
    expect(mouvementsDepuis({ moi: 1, Léa: 2, Rayan: 3, Inès: 4 }, lignes)).toEqual({
      Léa: 'monte',
      moi: 'descend',
    })
  })

  it('ne dit rien sans instantané, ni pour un nouvel ami', () => {
    expect(mouvementsDepuis(null, lignes)).toEqual({})
    expect(mouvementsDepuis({ moi: 2, Léa: 1 }, lignes)).toEqual({})
  })
})

describe('instantané des rangs', () => {
  const lignes = classerAmis([j('moi', 100, true), j('Léa', 140)])

  it('se relit pour la même semaine', () => {
    const brut = ecrireInstantane('2026-11-30', lignes)
    expect(lireInstantane(brut, '2026-11-30')).toEqual({ Léa: 1, moi: 2 })
  })

  it('est ignoré une autre semaine, vide ou abîmé', () => {
    expect(lireInstantane(ecrireInstantane('2026-11-23', lignes), '2026-11-30')).toBeNull()
    expect(lireInstantane(null, '2026-11-30')).toBeNull()
    expect(lireInstantane('{oups', '2026-11-30')).toBeNull()
  })
})
