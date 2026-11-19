import { describe, expect, it } from 'vitest'
import type { Mission, MissionPlan } from '../mission'
import {
  aidesDuJour,
  bulleDeMarcel,
  CONTROLE_PROCHE_JOURS,
  deMatiere,
  poseDuMoment,
  nomDuJour,
  planDuControle,
  preparation,
  quandEnMots,
  rythmeDeLHeure,
  seanceDuJour,
  type ControleBureau,
  type EtatBulle,
} from './bureau'

const mission = (chapterId: string, extra: Partial<Mission> = {}): Mission => ({
  kind: 'reprise',
  subjectSlug: 'maths',
  subjectName: 'Mathématiques',
  chapterId,
  chapterTitle: `Chapitre ${chapterId}`,
  minutes: 5,
  progress: 0.4,
  countdown: null,
  controleId: null,
  isNew: false,
  ...extra,
})

const plan = (missions: Mission[]): MissionPlan => ({
  mission: missions[0] ?? null,
  ensuite: missions.slice(1),
  autresControles: [],
})

// 16/10/2026 est un vendredi.
const VENDREDI = '2026-10-16'

describe('rythmeDeLHeure — la fatigue suit la journée', () => {
  it('15 min avant 17 h, 10 min jusqu’à 20 h, 5 min après', () => {
    expect(rythmeDeLHeure(9).minutes).toBe(15)
    expect(rythmeDeLHeure(16).minutes).toBe(15)
    expect(rythmeDeLHeure(17).minutes).toBe(10)
    expect(rythmeDeLHeure(19).minutes).toBe(10)
    expect(rythmeDeLHeure(20).minutes).toBe(5)
    expect(rythmeDeLHeure(23).minutes).toBe(5)
  })

  it('trois gestes, puis deux, puis un', () => {
    expect([16, 18, 21].map((h) => rythmeDeLHeure(h).nbGestes)).toEqual([3, 2, 1])
  })
})

describe('seanceDuJour', () => {
  const quatre = plan([mission('a'), mission('b'), mission('c'), mission('d')])

  it('garde autant de gestes que l’heure le permet et reporte le reste', () => {
    const tot = seanceDuJour(quatre, 16)
    expect(tot.gestes.map((g) => g.cle)).toEqual(['reprise:a', 'reprise:b', 'reprise:c'])
    expect(tot.reportes).toHaveLength(1)

    const tard = seanceDuJour(quatre, 21)
    expect(tard.gestes).toHaveLength(1)
    expect(tard.reportes).toHaveLength(3)
  })

  it('ne propose jamais deux fois le même chapitre', () => {
    const doublon = plan([mission('a', { kind: 'controle', countdown: 'J-3' }), mission('a'), mission('b')])
    expect(seanceDuJour(doublon, 10).gestes.map((g) => g.cle)).toEqual(['controle:a', 'reprise:b'])
  })

  it('dit pourquoi : le contrôle, la maîtrise ou la découverte', () => {
    const s = seanceDuJour(
      plan([
        mission('a', { kind: 'controle', countdown: 'J-3', progress: null }),
        mission('b', { progress: 0.42 }),
        mission('c', { kind: 'decouverte', isNew: true, progress: 0 }),
      ]),
      10,
    )
    expect(s.gestes[0].titre).toBe('Préparer « Chapitre a »')
    expect(s.gestes.map((g) => g.verbe)).toEqual(['Préparer', 'Reprendre', 'Découvrir'])
    expect(s.gestes[0].detail).toContain('contrôle J-3')
    expect(s.gestes[1].detail).toContain('à 42 %')
    expect(s.gestes[2].titre).toBe('Découvrir « Chapitre c »')
    expect(s.gestes[0].href).toBe('/reviser/maths/a')
  })

  it('garde le chapitre et la matière de chaque geste (la carte de Marcel, les aides)', () => {
    const s = seanceDuJour(plan([mission('a', { subjectSlug: 'francais', subjectName: 'Français', chapterTitle: 'Le pluriel des noms' })]), 10)
    expect(s.gestes[0]).toMatchObject({ chapitre: 'Le pluriel des noms', matiere: 'Français', slug: 'francais' })
  })

  it('sans mission, une séance vide plutôt qu’inventée', () => {
    expect(seanceDuJour(plan([]), 10).gestes).toEqual([])
  })
})

describe('les jours en mots', () => {
  it('nomme le jour de la semaine depuis la clé du jour', () => {
    expect(nomDuJour(VENDREDI, 0)).toBe('Vendredi')
    expect(nomDuJour(VENDREDI, 3)).toBe('Lundi')
  })

  it('aujourd’hui, demain, un jour de la semaine, puis « dans N jours »', () => {
    expect(quandEnMots(VENDREDI, 0)).toBe('aujourd’hui')
    expect(quandEnMots(VENDREDI, 1)).toBe('demain')
    expect(quandEnMots(VENDREDI, 3)).toBe('lundi')
    expect(quandEnMots(VENDREDI, 9)).toBe('dans 9 jours')
  })
})

describe('planDuControle', () => {
  it('trois temps quand il reste au moins deux jours', () => {
    const p = planDuControle({ dans: 3, chapitres: ['Fractions', 'Puissances'] }, VENDREDI)
    expect(p.map((e) => e.quand)).toEqual(['Ce soir', 'Dimanche', 'Lundi matin'])
    expect(p.map((e) => e.quoi)).toEqual(['Fractions', 'Puissances', '5 questions éclair'])
    expect(p[0].maintenant).toBe(true)
  })

  it('deux temps la veille, un seul le jour J', () => {
    expect(planDuControle({ dans: 1, chapitres: ['A', 'B'] }, VENDREDI)).toHaveLength(2)
    expect(planDuControle({ dans: 0, chapitres: ['A'] }, VENDREDI)).toEqual([
      { quand: 'Aujourd’hui', quoi: '5 questions éclair', maintenant: true },
    ])
  })

  it('un seul chapitre : la veille, on revoit tout', () => {
    expect(planDuControle({ dans: 4, chapitres: ['A'] }, VENDREDI)[1].quoi).toBe('Tout revoir')
  })
})

describe('preparation', () => {
  it('moyenne les maîtrises, bornées, en pourcent', () => {
    expect(preparation([0.5, 0.74])).toBe(62)
    expect(preparation([1.4, -1])).toBe(50)
    expect(preparation([])).toBe(0)
  })

})

describe('bulleDeMarcel — la phrase dépend de l’élève', () => {
  const ctrl = (dans: number): Pick<ControleBureau, 'matiere' | 'dans'> => ({ matiere: 'Mathématiques', dans })
  const seance = (heure: number, gestes = 2) => seanceDuJour(plan(Array.from({ length: gestes }, (_, i) => mission(String(i)))), heure)
  const etat = (e: Partial<EtatBulle> = {}): EtatBulle => ({
    heure: 15,
    aujourdhui: VENDREDI,
    controle: ctrl(12),
    seance: seance(15),
    actifAujourdhui: false,
    reveil: null,
    ...e,
  })

  it('1. un contrôle proche passe avant tout le reste', () => {
    const b = bulleDeMarcel(etat({ controle: ctrl(3), actifAujourdhui: true }))
    expect(b.motif).toBe('controle-proche')
    expect(b.texte).toContain('Ton contrôle de Mathématiques, c’est lundi.')
    expect(bulleDeMarcel(etat({ controle: ctrl(0) })).texte).toContain('c’est aujourd’hui')
  })

  it(`« proche » = dans ${CONTROLE_PROCHE_JOURS} jours au plus`, () => {
    expect(bulleDeMarcel(etat({ controle: ctrl(CONTROLE_PROCHE_JOURS) })).motif).toBe('controle-proche')
    expect(bulleDeMarcel(etat({ controle: ctrl(CONTROLE_PROCHE_JOURS + 1) })).motif).toBe('seance-a-faire')
  })

  it('aucun contrôle annoncé : la phrase parle de la séance, pas du contrôle (la ligne du contrôle le demande)', () => {
    expect(bulleDeMarcel(etat({ controle: null })).motif).toBe('seance-a-faire')
    expect(bulleDeMarcel(etat({ controle: null, actifAujourdhui: true })).motif).toBe('seance-faite')
    for (const actifAujourdhui of [false, true]) {
      expect(bulleDeMarcel(etat({ controle: null, actifAujourdhui })).texte).not.toContain('contrôle')
    }
  })

  it('élide la matière : « d’Anglais », « de Mathématiques »', () => {
    expect(bulleDeMarcel(etat({ controle: { matiere: 'Anglais', dans: 2 } })).texte).toContain('Ton contrôle d’Anglais')
    expect(deMatiere('Histoire-Géographie')).toBe('d’Histoire-Géographie')
    expect(deMatiere('SVT')).toBe('de SVT')
  })

  it('2. la séance à faire, à la durée de l’heure', () => {
    expect(bulleDeMarcel(etat({ heure: 15, seance: seance(15) })).texte).toContain('15 minutes')
    expect(bulleDeMarcel(etat({ heure: 18, seance: seance(18) })).texte).toContain('10 minutes')
    const soir = bulleDeMarcel(etat({ heure: 21, seance: seance(21) }))
    expect(soir.motif).toBe('seance-a-faire')
    expect(soir.texte).toContain('Il est 21 h')
    expect(soir.texte).toContain('5 minutes')
  })

  it('3. la séance terminée : l’élève a déjà travaillé aujourd’hui', () => {
    const b = bulleDeMarcel(etat({ actifAujourdhui: true }))
    expect(b.motif).toBe('seance-faite')
    expect(b.texte).toContain('bravo')
  })

  it('rien à rattraper compte comme une séance faite', () => {
    const b = bulleDeMarcel(etat({ seance: seance(15, 0) }))
    expect(b.motif).toBe('seance-faite')
    expect(b.texte).toContain('Rien à rattraper')
  })

  it('réveillé par un café de recharge, il le dit d’abord', () => {
    const b = bulleDeMarcel(etat({ controle: ctrl(1), reveil: 'Marcel est réveillé ! Merci pour le café.' }))
    expect(b.motif).toBe('reveil')
    expect(b.texte).toBe('Marcel est réveillé ! Merci pour le café.')
  })
})

describe('aidesDuJour — « Je peux t’aider à… »', () => {
  const seance = seanceDuJour(
    plan([mission('plur', { subjectSlug: 'francais', subjectName: 'Français', chapterTitle: 'Le pluriel des noms' })]),
    15,
  )

  it('quatre tuiles, toujours dans le même ordre', () => {
    expect(aidesDuJour(seance).map((a) => a.outil)).toEqual(['explique', 'interroge', 'fiche', 'exercice'])
    expect(aidesDuJour(seanceDuJour(plan([]), 15)).map((a) => a.outil)).toEqual(['explique', 'interroge', 'fiche', 'exercice'])
  })

  it('« Interroge-moi » et « Fais-moi une fiche » visent le chapitre de la séance, avec sa matière', () => {
    const [, interroge, fiche] = aidesDuJour(seance)
    expect(interroge).toMatchObject({ mode: 'interroge', matiere: 'francais', sur: 'Le pluriel des noms' })
    expect(interroge.texte).toBe('Interroge-moi sur « Le pluriel des noms ».')
    expect(fiche.texte).toBe('Fais-moi une fiche sur « Le pluriel des noms ».')
  })

  it('« Explique-moi » et « Je bloque » arment l’outil sans rien écrire', () => {
    const [explique, , , bloque] = aidesDuJour(seance)
    expect(explique).toMatchObject({ mode: 'explique', texte: '', matiere: null, sur: null })
    expect(bloque).toMatchObject({ mode: 'exercice', texte: '', matiere: null, sur: null })
  })

  it('sans séance, aucune demande inventée', () => {
    for (const a of aidesDuJour(seanceDuJour(plan([]), 15))) {
      expect(a.texte).toBe('')
      expect(a.sur).toBeNull()
    }
  })
})

describe('la pose suit l’heure', () => {
  it('Marcel bâille quand la séance passe en express', () => {
    expect(poseDuMoment(16)).toBe('salut')
    expect(poseDuMoment(19)).toBe('salut')
    expect(poseDuMoment(21)).toBe('soir')
  })
})
