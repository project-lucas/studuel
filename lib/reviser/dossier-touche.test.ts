import { describe, expect, it } from 'vitest'
import { dossierTouchePour, noterDossierTouche } from './dossier-touche'

describe('dossierTouchePour', () => {
  it('rien tant que rien n’est touché', () => {
    expect(dossierTouchePour('/reviser/maths')).toBeNull()
  })
  it('la matière touchée, seulement sur son adresse', () => {
    noterDossierTouche({ slug: 'maths', name: 'Maths', color: '#000' })
    expect(dossierTouchePour('/reviser/maths')?.name).toBe('Maths')
    expect(dossierTouchePour('/reviser/maths/')?.name).toBe('Maths')
    expect(dossierTouchePour('/reviser/svt')).toBeNull()
    expect(dossierTouchePour('/reviser/maths/chap-1')).toBeNull()
    expect(dossierTouchePour(null)).toBeNull()
  })
})
