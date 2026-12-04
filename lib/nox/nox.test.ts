import { describe, expect, it } from 'vitest'
import { NOX, NOX_MAX_ERREURS, erreursDuCombat, grouperParMatiere, phraseDeNox, reglesDeNox } from './nox'
import { bossById } from '@/lib/bosses'

const e = (subject: string | null, id = Math.random().toString()) => ({ id, subject })

describe('Nox, ton ombre', () => {
  it('ne prend pas l’id du Proviseur', () => {
    expect(NOX.id).not.toBe('nox')
    expect(bossById(NOX.id)).toBeUndefined()
  })

  it('une erreur corrigée = un coup, vingt au plus', () => {
    expect(reglesDeNox(7)).toMatchObject({ pv: 700, attaque: 100, coeurs: 3, critique: 0, premiereErreurOfferte: false })
    expect(reglesDeNox(50).pv).toBe(NOX_MAX_ERREURS * 100)
    expect(reglesDeNox(0).pv).toBe(100)
  })

  it('compte les erreurs par matière, la plus chargée d’abord', () => {
    expect(grouperParMatiere([e('Maths'), e('Anglais'), e('Maths'), e(null)])).toEqual([
      { matiere: 'Maths', n: 2 },
      { matiere: 'Anglais', n: 1 },
      { matiere: 'Autres', n: 1 },
    ])
  })

  it('le combat d’une matière ne prend que ses erreurs', () => {
    const toutes = [e('Maths', 'a'), e('Anglais', 'b'), e('Maths', 'c')]
    expect(erreursDuCombat(toutes, 'Maths').map((x) => x.id)).toEqual(['a', 'c'])
    expect(erreursDuCombat(toutes, null)).toHaveLength(3)
    expect(erreursDuCombat(Array.from({ length: 30 }, () => e('Maths')), null)).toHaveLength(NOX_MAX_ERREURS)
  })

  it('parle juste', () => {
    expect(phraseDeNox(1)).toBe('Ton ombre a retenu 1 erreur')
    expect(phraseDeNox(14)).toBe('Ton ombre a retenu 14 erreurs')
  })
})
