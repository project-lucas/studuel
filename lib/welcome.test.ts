import { describe, it, expect } from 'vitest'
import type { Subject } from '@/lib/types'
import {
  EMPTY_ANSWERS,
  FAST_PATH,
  OFF_PATH,
  PARENT_PATH,
  STEPS_BEFORE_PLAY,
  WELCOME_STEPS,
  canAdvance,
  defaultSelectedForGrade,
  destinationApresPlan,
  gradeReassurance,
  isDailyGoalMinutes,
  heuresParMois,
  DAILY_GOALS,
  isWelcomeStep,
  makePlacement,
  minutesToSessions,
  nextStep,
  parseAnswers,
  pathTo,
  placementFeedback,
  placementLevel,
  premiereMission,
  resumeStep,
  screensBeforePlay,
  serializeAnswers,
  stepProgress,
  subjectsForGrade,
  sectionsMatieres,
  selectionPourClasse,
  toRevenueCatAttributes,
  type OnboardingAnswers,
  type WelcomeStep,
} from '@/lib/welcome'

function subject(slug: string, levels: string[]): Subject {
  return {
    id: slug,
    slug,
    name: slug,
    category: 'college',
    levels,
  } as Subject
}

const SUBJECTS: Subject[] = [
  subject('maths', ['6e', '5e', '4e', '3e']),
  subject('francais', ['6e', '5e', '4e', '3e']),
  subject('ses', ['1re', 'Tle']),
]

const FILLED: OnboardingAnswers = {
  profileType: 'eleve',
  source: 'tiktok',
  age: '14-15',
  frustration: 'procrastination',
  goal: 'moyenne',
  grade: '3e',
  subjects: ['maths'],
  dailyGoalMinutes: 15,
  placement: makePlacement(4, 5),
  friendsInvited: true,
  notificationsEnabled: true,
  schoolName: 'Collège Jean Moulin',
  schoolCity: 'Lyon',
  avatar: '7',
  coachCode: 'ABCDEFGH',
  coachGroupe: 'U15 · coach Lucas',
}

describe('subjectsForGrade', () => {
  it('ne renvoie que les matières du niveau demandé', () => {
    const found = subjectsForGrade(SUBJECTS, '4e').map((s) => s.slug)
    expect(found).toEqual(['maths', 'francais'])
  })

  it('renvoie une liste vide sans niveau', () => {
    expect(subjectsForGrade(SUBJECTS, null)).toEqual([])
  })
})

describe('defaultSelectedForGrade', () => {
  it('coche toutes les matières du niveau', () => {
    expect(defaultSelectedForGrade(SUBJECTS, '6e')).toEqual(['maths', 'francais'])
  })
})

describe('matières selon le programme officiel', () => {
  const LYCEE: Subject[] = [
    subject('francais', ['1re']),
    subject('anglais', ['1re', 'Tle']),
    subject('maths', ['1re', 'Tle']),
    subject('grand-oral', ['1re', 'Tle']),
    subject('arts-plastiques', ['Tle']),
    subject('philosophie', ['Tle']),
  ]

  it('ne propose pas une matière hors programme, même avec du contenu', () => {
    // Le Grand oral a du contenu en 1re, mais c'est une épreuve de Tle.
    expect(subjectsForGrade(LYCEE, '1re').map((s) => s.slug)).toEqual([
      'francais',
      'anglais',
      'maths',
    ])
  })

  it('coche les obligatoires, laisse les spécialités et options à choisir', () => {
    expect(defaultSelectedForGrade(LYCEE, 'Tle')).toEqual([
      'anglais',
      'grand-oral',
      'philosophie',
    ])
    const sections = sectionsMatieres(LYCEE, 'Tle')
    expect(sections.obligatoires.map((s) => s.slug)).toEqual([
      'anglais',
      'grand-oral',
      'philosophie',
    ])
    // Les arts plastiques s'arrêtent au collège : même rattachés à la Tle en
    // base, ils ne sont pas proposés.
    expect(sections.aChoisir.map((s) => s.slug)).toEqual(['maths'])
  })

  it('refait la sélection au changement de classe, en gardant les choix encore valables', () => {
    const avant = ['francais', 'anglais', 'maths', 'arts-plastiques', 'technologie']
    // En Tle : les obligatoires de la Tle, plus Maths (spécialité déjà
    // choisie) ; ni Français, ni Technologie, ni Arts plastiques.
    expect(selectionPourClasse(LYCEE, 'Tle', avant)).toEqual([
      'anglais',
      'grand-oral',
      'philosophie',
      'maths',
    ])
    expect(selectionPourClasse(LYCEE, 'Tle', [])).toEqual([
      'anglais',
      'grand-oral',
      'philosophie',
    ])
  })

  it('compte les obligatoires dans la réassurance', () => {
    expect(gradeReassurance(LYCEE, 'Tle')).toMatch(/^3 matières/)
  })
})

describe('matières de culture générale', () => {
  // Économie, fiscalité, entrepreneuriat… se débloquent plus tard dans
  // l'app : l'onboarding ne fait valider que les matières de la classe.
  const AVEC_CULTURE: Subject[] = [
    ...SUBJECTS,
    { ...subject('fiscalite', ['6e', '4e', '3e']), category: 'culture' },
  ]

  it('ne sont ni proposées ni cochées', () => {
    expect(subjectsForGrade(AVEC_CULTURE, '3e').map((s) => s.slug)).toEqual([
      'maths',
      'francais',
    ])
    expect(defaultSelectedForGrade(AVEC_CULTURE, '6e')).toEqual(['maths', 'francais'])
  })

  it('ne comptent pas dans la réassurance', () => {
    expect(gradeReassurance(AVEC_CULTURE, '4e')).toMatch(/^2 matières/)
  })
})

describe('canAdvance', () => {
  it('bloque tant que la question n’est pas répondue', () => {
    expect(canAdvance('profil', EMPTY_ANSWERS)).toBe(false)
    expect(canAdvance('source', EMPTY_ANSWERS)).toBe(false)
    expect(canAdvance('age', EMPTY_ANSWERS)).toBe(false)
    expect(canAdvance('frustration', EMPTY_ANSWERS)).toBe(false)
    expect(canAdvance('goal', EMPTY_ANSWERS)).toBe(false)
    expect(canAdvance('grade', EMPTY_ANSWERS)).toBe(false)
    expect(canAdvance('subjects', EMPTY_ANSWERS)).toBe(false)
  })

  it('laisse passer une fois répondu', () => {
    expect(canAdvance('profil', FILLED)).toBe(true)
    expect(canAdvance('source', FILLED)).toBe(true)
    expect(canAdvance('age', FILLED)).toBe(true)
    expect(canAdvance('frustration', FILLED)).toBe(true)
    expect(canAdvance('goal', FILLED)).toBe(true)
    expect(canAdvance('grade', FILLED)).toBe(true)
    expect(canAdvance('subjects', FILLED)).toBe(true)
    expect(canAdvance('dailyGoal', FILLED)).toBe(true)
  })

  it('l’objectif quotidien par défaut (10 min) est déjà valide', () => {
    expect(canAdvance('dailyGoal', EMPTY_ANSWERS)).toBe(true)
  })

  it('les écrans à boutons propres ne bloquent jamais', () => {
    expect(canAdvance('intro', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('motivation', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('placementIntro', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('placementQuiz', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('friends', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('notifications', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('signup', EMPTY_ANSWERS)).toBe(true)
    expect(canAdvance('plan', EMPTY_ANSWERS)).toBe(true)
  })
})

describe('stepProgress', () => {
  it('suit le chemin réellement parcouru', () => {
    expect(stepProgress('grade')).toBeCloseTo(0.14)
    expect(stepProgress('source')).toBeCloseTo(0.26)
    expect(stepProgress('age')).toBeCloseTo(0.38)
    expect(stepProgress('frustration')).toBeCloseTo(0.50)
    expect(stepProgress('goal')).toBeCloseTo(0.62)
    expect(stepProgress('avatar')).toBeCloseTo(0.74)
    expect(stepProgress('dailyGoal')).toBeCloseTo(0.86)
    expect(stepProgress('signup')).toBeCloseTo(0.95)
  })

  it('masque la barre sur accueil, tuto, profil, motivation et plan', () => {
    expect(stepProgress('intro')).toBeNull()
    expect(stepProgress('tuto')).toBeNull()
    expect(stepProgress('profil')).toBeNull()
    expect(stepProgress('motivation')).toBeNull()
    expect(stepProgress('plan')).toBeNull()
  })
})

describe('minutesToSessions', () => {
  it('mappe les minutes vers les sessions legacy', () => {
    expect(minutesToSessions(3)).toBe(1)
    expect(minutesToSessions(10)).toBe(1)
    expect(minutesToSessions(15)).toBe(2)
    expect(minutesToSessions(30)).toBe(3)
  })
})

describe('heuresParMois', () => {
  it("convertit l'objectif du jour en heures sur trente jours", () => {
    expect(heuresParMois(3)).toBe('1 h 30')
    expect(heuresParMois(10)).toBe('5 h')
    expect(heuresParMois(15)).toBe('7 h 30')
    expect(heuresParMois(30)).toBe('15 h')
  })
})

describe('DAILY_GOALS', () => {
  it('conseille UN seul rythme, le régulier', () => {
    expect(DAILY_GOALS.filter((g) => g.conseille).map((g) => g.minutes)).toEqual([10])
  })

  it('donne à chaque rythme sa flamme et sa phrase', () => {
    for (const g of DAILY_GOALS) {
      expect(g.flamme).toMatch(/^\/images\/mascotte\/flamme-.+\.webp$/)
      expect(g.pitch.length).toBeGreaterThan(10)
    }
  })
})

describe('isDailyGoalMinutes', () => {
  it('n’accepte que 3 / 10 / 15 / 30', () => {
    expect(isDailyGoalMinutes(10)).toBe(true)
    expect(isDailyGoalMinutes(30)).toBe(true)
    expect(isDailyGoalMinutes(7)).toBe(false)
    expect(isDailyGoalMinutes('10')).toBe(false)
    expect(isDailyGoalMinutes(null)).toBe(false)
  })
})

describe('placementLevel', () => {
  it('classe selon le ratio de bonnes réponses', () => {
    expect(placementLevel(5, 5)).toBe('avance')
    expect(placementLevel(4, 5)).toBe('avance')
    expect(placementLevel(3, 5)).toBe('intermediaire')
    expect(placementLevel(2, 5)).toBe('intermediaire')
    expect(placementLevel(1, 5)).toBe('debutant')
  })

  it('un test vide (sauté) donne débutant', () => {
    expect(placementLevel(0, 0)).toBe('debutant')
  })
})

describe('makePlacement', () => {
  it('borne le score et calcule le niveau', () => {
    expect(makePlacement(9, 5)).toEqual({ correct: 5, total: 5, level: 'avance' })
    expect(makePlacement(-2, 5)).toEqual({
      correct: 0,
      total: 5,
      level: 'debutant',
    })
  })
})

describe('parseAnswers / serializeAnswers', () => {
  it('fait un aller-retour fidèle', () => {
    expect(parseAnswers(serializeAnswers(FILLED))).toEqual(FILLED)
  })

  it('retombe sur le défaut pour une entrée nulle ou cassée', () => {
    expect(parseAnswers(null)).toEqual(EMPTY_ANSWERS)
    expect(parseAnswers('pas du json')).toEqual(EMPTY_ANSWERS)
    expect(parseAnswers('[]')).toEqual(EMPTY_ANSWERS)
  })

  it('rejette les valeurs hors référentiel', () => {
    const parsed = parseAnswers(
      JSON.stringify({
        profileType: 'robot',
        source: 'tiktok',
        goal: 'piratage',
        // « CP » a longtemps servi de classe bidon ici — elle existe désormais
        // pour de bon. Le référentiel s'arrête à la Terminale : la prépa n'y est pas.
        grade: 'MPSI',
        subjects: ['maths', 42, ''],
        dailyGoalMinutes: 7,
        placement: { correct: 'x', total: 5 },
        avatar: '99',
      }),
    )
    expect(parsed.avatar).toBeNull()
    expect(parsed.profileType).toBeNull()
    expect(parsed.source).toBe('tiktok')
    expect(parsed.goal).toBeNull()
    expect(parsed.grade).toBeNull()
    expect(parsed.subjects).toEqual(['maths'])
    expect(parsed.dailyGoalMinutes).toBe(10)
    expect(parsed.placement).toBeNull()
  })
})

// --- Ordre du parcours : « jouer d'abord, questionner ensuite » --------------

function answers(over: Partial<OnboardingAnswers> = {}): OnboardingAnswers {
  return { ...EMPTY_ANSWERS, ...over }
}

describe('chemin par défaut', () => {
  it('ne met que trois écrans avant le premier choix de l’élève', () => {
    // GARDE-FOU produit : chaque écran ajouté ici se paie en abandons. Ce test
    // doit échouer si quelqu'un en rajoute un sans décision explicite.
    expect(screensBeforePlay()).toBe(3)
    expect(STEPS_BEFORE_PLAY).toEqual(['intro', 'tuto', 'grade'])
  })

  it('qualifie la classe, le canal, l’âge, la frustration, l’objectif, l’avatar et le rythme avant le compte et le plan', () => {
    expect(FAST_PATH).toEqual([
      'intro',
      'tuto',
      'grade',
      'source',
      'age',
      'frustration',
      'goal',
      'avatar',
      'dailyGoal',
      'signup',
      'plan',
    ])
    for (const s of ['profil', 'placementIntro', 'placementQuiz', 'school', 'notifications', 'subjects'] as WelcomeStep[]) {
      expect(FAST_PATH).not.toContain(s)
    }
  })

  it('garde le choix de l’avatar et le rythme, et demande le compte après eux', () => {
    const signup = FAST_PATH.indexOf('signup')
    expect(FAST_PATH.indexOf('avatar')).toBeLessThan(signup)
    expect(FAST_PATH.indexOf('dailyGoal')).toBeLessThan(signup)
  })

  it('n’a ni doublon ni écran inconnu', () => {
    expect(new Set(FAST_PATH).size).toBe(FAST_PATH.length)
    for (const s of FAST_PATH) expect(WELCOME_STEPS).toContain(s)
    for (const s of OFF_PATH) expect(WELCOME_STEPS).toContain(s)
  })

  it('couvre chaque écran du design, sur le chemin ou hors chemin', () => {
    // Rien ne doit être perdu : un écran absent des deux listes serait du code
    // mort qu'on ne saurait plus remettre.
    const known = new Set([...FAST_PATH, ...PARENT_PATH, ...OFF_PATH])
    for (const s of WELCOME_STEPS) expect(known.has(s)).toBe(true)
  })

  it('termine par le plan', () => {
    expect(FAST_PATH[FAST_PATH.length - 1]).toBe('plan')
  })

  it('fait choisir le blason juste avant le rythme et le compte', () => {
    // Avant le compte, pas après : le choix doit partir dans le metadata
    // d'inscription — le chemin « confirme ton e-mail » n'a aucune session
    // pour l'écrire plus tard.
    const avatar = FAST_PATH.indexOf('avatar')
    expect(FAST_PATH[avatar + 1]).toBe('dailyGoal')
    expect(FAST_PATH[avatar + 2]).toBe('signup')
    expect(STEPS_BEFORE_PLAY).not.toContain('avatar')
  })
})

describe('écran « Ton avatar »', () => {
  it('bloque « C’est moi » tant qu’aucun blason n’est choisi', () => {
    expect(canAdvance('avatar', answers({ avatar: null }))).toBe(false)
    expect(canAdvance('avatar', answers({ avatar: '3' }))).toBe(true)
  })

  it('un parent ne le voit jamais', () => {
    const a = answers({ profileType: 'parent' })
    expect(nextStep('intro', a)).toBe('parentIntro')
    expect(PARENT_PATH).not.toContain('avatar')
  })
})

describe('nextStep', () => {
  it('suit le chemin pour un élève', () => {
    const a = answers({ profileType: 'eleve' })
    expect(nextStep('intro', a)).toBe('tuto')
    expect(nextStep('tuto', a)).toBe('grade')
    expect(nextStep('grade', a)).toBe('source')
    expect(nextStep('source', a)).toBe('age')
    expect(nextStep('age', a)).toBe('frustration')
    expect(nextStep('frustration', a)).toBe('goal')
    expect(nextStep('goal', a)).toBe('avatar')
    expect(nextStep('avatar', a)).toBe('dailyGoal')
    expect(nextStep('dailyGoal', a)).toBe('signup')
    expect(nextStep('signup', a)).toBe('plan')
  })

  it('court-circuite tout l’élève pour un parent', () => {
    const a = answers({ profileType: 'parent' })
    // Le parent passe par SA présentation (ce qu'il va trouver, comment lier
    // son enfant), puis va droit au compte — par le lien de l'accueil, sans
    // écran profil.
    expect(nextStep('intro', a)).toBe('parentIntro')
    expect(nextStep('parentIntro', a)).toBe('signup')
    // Un parent n'a pas de plan élève : son parcours s'arrête au compte.
    expect(nextStep('signup', a)).toBeNull()
  })

  it('ramène un parent égaré sur un écran élève à sa présentation', () => {
    const a = answers({ profileType: 'parent' })
    expect(nextStep('grade', a)).toBe('parentIntro')
    expect(nextStep('avatar', a)).toBe('parentIntro')
  })

  it('renvoie null à la fin du parcours', () => {
    expect(nextStep('plan', answers({ profileType: 'eleve' }))).toBeNull()
  })

  it('rattrape un écran hors chemin sans bloquer', () => {
    // Un brouillon repris d'une version antérieure peut pointer un écran
    // retiré du chemin : il doit rejoindre le parcours, pas rester coincé.
    for (const s of OFF_PATH) {
      expect(nextStep(s, answers({ profileType: 'eleve' }))).toBe('signup')
    }
  })
})

describe('stepProgress sur le nouvel ordre', () => {
  it('progresse dans l’ordre du chemin', () => {
    const values = FAST_PATH.map(stepProgress).filter(
      (v): v is number => v !== null,
    )
    for (let i = 1; i < values.length; i++) {
      expect(values[i]).toBeGreaterThan(values[i - 1])
    }
  })

  it('est presque pleine au compte : il ne reste que la bienvenue', () => {
    expect(stepProgress('signup')).toBeGreaterThanOrEqual(0.9)
  })
})

// --- Le résultat du placement, la première mission, la reprise -------------

describe('placementFeedback', () => {
  it('se tait quand le quiz a été sauté ou est vide', () => {
    expect(placementFeedback(null)).toBeNull()
    expect(placementFeedback(makePlacement(0, 0))).toBeNull()
  })

  it('fête un score avancé, et distingue le sans-faute', () => {
    const parfait = placementFeedback(makePlacement(5, 5))
    expect(parfait?.celebration).toBe(true)
    expect(parfait?.titre).toBe('Sans faute !')
    expect(parfait?.score).toBe('5 / 5')
    const presque = placementFeedback(makePlacement(4, 5))
    expect(presque?.celebration).toBe(true)
    expect(presque?.titre).not.toBe('Sans faute !')
    expect(presque?.levelLabel).toBe('Avancé')
  })

  it('ne dit jamais « mauvais » à un débutant', () => {
    const fb = placementFeedback(makePlacement(1, 5))
    expect(fb?.level).toBe('debutant')
    expect(fb?.celebration).toBe(false)
    expect(fb?.titre.toLowerCase()).not.toMatch(/mauvais|raté|faible/)
    expect(fb?.phrase.length).toBeGreaterThan(20)
  })
})

describe('premiereMission / destinationApresPlan', () => {
  it('envoie un parent à son espace', () => {
    expect(destinationApresPlan(answers({ profileType: 'parent' }))).toBe('/parents')
  })

  it('emmène là où se joue la première mission', () => {
    const controles = answers({ profileType: 'eleve', goal: 'controles' })
    expect(premiereMission(controles).destination).toBe('/reviser')
    expect(destinationApresPlan(controles)).toBe('/reviser')
    const defi = answers({ profileType: 'eleve', goal: 'defi' })
    expect(destinationApresPlan(defi)).toBe('/defi')
  })

  it('a une mission par défaut sans objectif choisi', () => {
    const m = premiereMission(answers({ profileType: 'eleve' }))
    expect(m.titre.length).toBeGreaterThan(5)
    expect(['/defi', '/reviser']).toContain(m.destination)
  })
})

describe('resumeStep — reprendre là où on s’était arrêté', () => {
  const eleve = answers({ profileType: 'eleve', grade: '4e' })

  it('ignore une étape inconnue ou un brouillon sans profil', () => {
    expect(resumeStep('nimporte', eleve)).toBeNull()
    expect(resumeStep(undefined, eleve)).toBeNull()
    expect(resumeStep('avatar', answers())).toBeNull()
    expect(isWelcomeStep('avatar')).toBe(true)
    expect(isWelcomeStep('robot')).toBe(false)
  })

  it('reprend sur les écrans d’avant le compte', () => {
    expect(resumeStep('grade', eleve)).toBe('grade')
    expect(resumeStep('age', eleve)).toBe('age')
    expect(resumeStep('frustration', eleve)).toBe('frustration')
    expect(resumeStep('goal', eleve)).toBe('goal')
    expect(resumeStep('avatar', eleve)).toBe('avatar')
    expect(resumeStep('signup', eleve)).toBe('signup')
  })

  it('reprend aussi sur le rythme, qui précède le compte depuis le 13/10/2026', () => {
    expect(resumeStep('dailyGoal', eleve)).toBe('dailyGoal')
  })

  it('ne reprend JAMAIS après le compte', () => {
    // Après le compte l'élève est connecté : la page le renvoie dans l'app.
    for (const s of ['school', 'notifications', 'plan'] as const) {
      expect(resumeStep(s, eleve)).toBeNull()
    }
  })

  it('ramène un vieux brouillon arrêté sur le quiz de placement à la classe', () => {
    // Le quiz a quitté le chemin le 13/10/2026 : on ne reprend pas sur un écran
    // qui n'y est plus.
    expect(resumeStep('placementIntro', eleve)).toBe('grade')
    expect(resumeStep('placementQuiz', eleve)).toBe('grade')
    expect(resumeStep('placementResult', { ...eleve, placement: makePlacement(3, 5) })).toBe('grade')
  })

  it('recule jusqu’à la classe si elle manque', () => {
    expect(resumeStep('avatar', answers({ profileType: 'eleve' }))).toBe('grade')
  })

  it('tient le parcours parent à part', () => {
    const parent = answers({ profileType: 'parent' })
    expect(resumeStep('signup', parent)).toBe('signup')
    expect(resumeStep('avatar', parent)).toBe('parentIntro')
    expect(resumeStep('parentIntro', eleve)).toBeNull()
  })

  it('reconstruit l’historique du bouton retour', () => {
    expect(pathTo('avatar', eleve)).toEqual([
      'intro',
      'tuto',
      'grade',
      'source',
      'age',
      'frustration',
      'goal',
    ])
    expect(pathTo('intro', eleve)).toEqual([])
    expect(pathTo('signup', answers({ profileType: 'parent' }))).toEqual(['intro', 'parentIntro'])
  })
})

describe('toRevenueCatAttributes', () => {
  it('produit les attributs de segmentation RevenueCat complets', () => {
    const attrs = toRevenueCatAttributes(FILLED)
    expect(attrs.tutor_persona).toBe('marcel_prof_particulier')
    expect(attrs.age_range).toBe('14-15')
    expect(attrs.is_adult_payer).toBe('false')
    expect(attrs.main_frustration).toBe('procrastination')
    expect(attrs.main_goal).toBe('moyenne')
    expect(attrs.grade).toBe('3e')
    expect(attrs.paywall_segment).toBe('coaching_anti_procrastination')
  })
})

describe('gradeReassurance', () => {
  it('compte les matières de la classe choisie', () => {
    // Le libellé court porte l'exposant du design (« 4ᵉ ») : on ne le
    // recopie pas ici, on vérifie le compte et l'accord.
    expect(gradeReassurance(SUBJECTS, '4e')).toMatch(/^2 matières · tout le programme de 4/)
    // En Tle, la SES est une spécialité : seule la philosophie compte.
    const tle = [...SUBJECTS, subject('philosophie', ['Tle'])]
    expect(gradeReassurance(tle, 'Tle')).toMatch(/^1 matière · tout le programme de T/)
  })

  it('se tait sans classe ou sans matière', () => {
    expect(gradeReassurance(SUBJECTS, null)).toBeNull()
    expect(gradeReassurance([], '4e')).toBeNull()
  })
})
