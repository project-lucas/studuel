import { describe, expect, it } from 'vitest'
import { composerPack, MAX_DOSSIERS_PACK } from './pack'
import { illustrationDuTheme } from './illustration-theme'
import { subjectVignette } from '@/lib/subject-style'

const maths = { id: 'm', slug: 'maths', category: 'tronc_commun', levels: ['3e'] }
const anglais = { id: 'a', slug: 'anglais', category: 'tronc_commun', levels: ['3e'] }
const philo = { id: 'p', slug: 'philosophie', category: 'tronc_commun', levels: ['Tle'] }

describe('composerPack', () => {
  it('les dossiers des matières de la classe, dans l’ordre', () => {
    const pack = composerPack({ matieres: [maths, anglais, philo], chapitres: [], grade: '3e', suivies: null })
    expect(pack.dossiers).toEqual(['/reviser/maths', '/reviser/anglais'])
  })

  it('seulement les matières suivies quand l’élève a choisi', () => {
    const pack = composerPack({ matieres: [maths, anglais], chapitres: [], grade: '3e', suivies: ['anglais'] })
    expect(pack.dossiers).toEqual(['/reviser/anglais'])
  })

  it('les vignettes puis les scènes de thème, sans doublon', () => {
    const scene = illustrationDuTheme('anglais', 'Voyages et migrations')
    const pack = composerPack({
      matieres: [anglais],
      chapitres: [
        { subject_id: 'a', theme: 'Voyages et migrations' },
        { subject_id: 'a', theme: 'Voyages et migrations' },
        { subject_id: 'a', theme: null },
        { subject_id: 'autre', theme: 'Voyages et migrations' },
      ],
      grade: '3e',
      suivies: null,
    })
    const attendu = [subjectVignette('anglais'), scene].filter(Boolean)
    expect(pack.images).toEqual(attendu)
  })

  it('borne le nombre de dossiers', () => {
    const beaucoup = Array.from({ length: 30 }, (_, i) => ({ ...maths, id: `m${i}`, slug: 'maths' }))
    const pack = composerPack({ matieres: beaucoup, chapitres: [], grade: '3e', suivies: null })
    expect(pack.dossiers.length).toBe(MAX_DOSSIERS_PACK)
  })
})
