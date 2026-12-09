import { describe, expect, it } from 'vitest'
import { buildRoster } from '@/lib/defi/roster'
import { matieresEnPlus } from '@/lib/defi/duel-matieres'

const m = (slug: string, name: string) => ({ id: `id-${slug}`, slug, name })
const CATALOGUE = [
  m('maths', 'Maths'),
  m('francais', 'Français'),
  m('histoire-geo', 'Histoire-Géo'),
  m('anglais', 'Anglais'),
  m('emc', 'EMC'),
  m('sciences-technologie', 'Sciences et technologie'),
  m('philosophie', 'Philosophie'),
  m('allemand', 'Allemand'),
  m('grand-oral', 'Grand oral'),
  m('maths-techno', 'Mathématiques'),
  m('histoire-geo-techno', 'Histoire-géographie'),
  m('management', 'Management (STMG)'),
]
const slugs = (classe: string | null, suivies?: string[]) => matieresEnPlus(classe, CATALOGUE, suivies).map((x) => x.slug)

describe('les matières du duel', () => {
  it('ouvre au primaire tout son programme, pas seulement maths et français', () => {
    // Toutes ont un salon depuis le 09/12/2026 : plus rien à ajouter.
    expect(slugs('CM2')).toEqual([])
    const matieres = buildRoster(new Map(), { classe: 'CM2' }).map((r) => r.subject)
    for (const m of ['Histoire-Géo', 'Anglais', 'Sciences', 'EMC']) expect(matieres).toContain(m)
    expect(matieres).not.toContain('Toutes les matières')
  })

  it('ajoute au lycée les matières sans salon, jamais une matière déjà là ni une épreuve', () => {
    expect(slugs('Tle')).toEqual(['emc', 'philosophie'])
  })

  it('une option ne vient que si l’élève la suit ; une obligatoire qu’il a retirée s’en va', () => {
    expect(slugs('3e')).toEqual(['emc'])
    expect(slugs('3e', ['allemand', 'maths'])).toEqual(['allemand'])
    expect(slugs('3e', ['id-allemand', 'emc'])).toEqual(['emc', 'allemand'])
  })

  it('en voie technologique, ses maths et son histoire passent par le salon', () => {
    const t = matieresEnPlus('1re techno', CATALOGUE, ['maths-techno', 'histoire-geo-techno', 'management'])
    expect(t).toEqual([{ subject: 'Management', slug: 'management' }])
  })

  it('rien sans classe', () => {
    expect(slugs(null)).toEqual([])
  })

  it('le plateau les joue par leur slug, avec leurs trophées', () => {
    const roster = buildRoster(new Map([['sciences-technologie:programme', 40]]), {
      classe: 'CM2',
      enPlus: [{ subject: 'Sciences et technologie', slug: 'sciences-technologie' }],
    })
    const sciences = roster.at(-1)!
    expect(sciences.total).toBe(40)
    expect(sciences.games.map((g) => g.href)).toEqual(['/defi/programme/sciences-technologie'])
  })
})
