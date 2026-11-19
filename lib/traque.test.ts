import { describe, expect, it } from 'vitest'
import { ALL_BOSSES, BOSSES_SUP, bossById, bossForSubject } from '@/lib/bosses'
import {
  chaptersBySubject,
  apparitionAlive,
  apparitionMessage,
  apparitionOf,
  chasseOfDay,
  countdownLabel,
  crossedPalier,
  departLabel,
  emptyGauge,
  featuredCard,
  feedChapters,
  finDuJourCourant,
  finDuJourDeTraque,
  gestesPourTraquer,
  gardiensDuJour,
  estJourDeRattrapage,
  libelleReviser,
  gaugePercent,
  gaugeRatio,
  gaugeStatus,
  xpForVictory,
  gemsForVictory,
  isEnChasse,
  isRattrapage,
  nextChasseDay,
  normalizeGauge,
  noxUnlocked,
  palierOf,
  pointsFor,
  pointsMissing,
  poolChapters,
  readyCount,
  remainingMs,
  restantLabel,
  sortCards,
  teaseLabel,
  traqueCard,
  weekdayIndex,
  windowEndMs,
  NOX_XP,
  NOX_GEMMES,
  TRAQUE_GEMMES,
  TRAQUE_APRES_DEFAITE,
  TRAQUE_CHAPTERS_KEPT,
  TRAQUE_FENETRE_MS,
  TRAQUE_XP,
  TRAQUE_POINTS,
  TRAQUE_POOL_CHAPTERS,
  TRAQUE_SEUIL,
  type TraqueGauge,
} from '@/lib/traque'

// 2026-07-27 est un LUNDI (référence des tests de calendrier du projet).
const LUNDI = '2026-07-27'
const MARDI = '2026-07-28'
const MERCREDI = '2026-07-29'
const SAMEDI = '2026-08-01'
const DIMANCHE = '2026-08-02'

const DELTA = bossById('delta')!
const GRAMMATORK = bossById('grammatork')!

describe('barème', () => {
  it('additionne les points de chaque geste', () => {
    expect(pointsFor({ carte: 3 })).toBe(12)
    expect(pointsFor({ bonne_reponse: 5, lecon: 1 })).toBe(25)
    expect(pointsFor({ quiz_chapitre: 2, carte: 1 })).toBe(54)
  })

  it('ignore les valeurs absurdes plutôt que de créditer du vide', () => {
    expect(pointsFor({})).toBe(0)
    expect(pointsFor({ carte: -4 })).toBe(0)
    expect(pointsFor({ carte: Number.NaN })).toBe(0)
    expect(pointsFor({ carte: 1.9 })).toBe(TRAQUE_POINTS.carte)
  })

  it('atteint le seuil en ~20 min de travail réel (25 cartes)', () => {
    expect(pointsFor({ carte: 25 })).toBe(TRAQUE_SEUIL)
  })
})

describe('avancement de la jauge', () => {
  it('borne le ratio entre 0 et 1', () => {
    expect(gaugeRatio(-10)).toBe(0)
    expect(gaugeRatio(50)).toBe(0.5)
    expect(gaugeRatio(500)).toBe(1)
  })

  it('donne un pourcentage entier', () => {
    expect(gaugePercent(0)).toBe(0)
    expect(gaugePercent(82)).toBe(82)
    expect(gaugePercent(140)).toBe(100)
  })

  it('découpe la montée en dix paliers', () => {
    expect(palierOf(0)).toBe(0)
    expect(palierOf(19)).toBe(1)
    expect(palierOf(100)).toBe(10)
  })

  it('signale le franchissement de palier, pas la simple montée', () => {
    expect(crossedPalier(18, 19)).toBe(false)
    expect(crossedPalier(18, 22)).toBe(true)
  })

  it('compte ce qui manque en points', () => {
    expect(pointsMissing(80)).toBe(20)
    expect(pointsMissing(120)).toBe(0)
  })
})

describe('libellés — jamais un pourcentage nu', () => {
  it('traduit le reste à faire en gestes concrets', () => {
    expect(restantLabel(80)).toBe('5 cartes de plus')
    expect(restantLabel(97)).toBe('1 carte de plus')
    expect(restantLabel(100)).toBe('Prêt à sortir !')
  })

  it('nomme le boss dans la phrase de taquinerie', () => {
    expect(teaseLabel('Delta', 80)).toBe(
      'Delta est à 5 cartes de sortir de sa tanière.',
    )
    expect(teaseLabel('Delta', 100)).toBe('Delta est prêt à sortir !')
    // Un gardien au féminin (Mme Guerre) s'accorde.
    expect(teaseLabel('Mme Guerre', 100, true)).toBe('Mme Guerre est prête à sortir !')
  })

  it('annonce l’apparition façon message éclair', () => {
    expect(apparitionMessage(DELTA)).toBe('Mme Guerre a surgi de sa tanière !')
  })

  it('met en forme le compte à rebours', () => {
    expect(countdownLabel(0)).toBe("moins d'une minute")
    expect(countdownLabel(42 * 60_000)).toBe('42 min')
    expect(countdownLabel(60 * 60_000)).toBe('1 h')
    expect(countdownLabel(62 * 60_000)).toBe('1 h 02')
  })
})

describe('fenêtre de combat — une heure', () => {
  const debusque = (iso: string): TraqueGauge => ({
    ...emptyGauge('delta'),
    points: TRAQUE_SEUIL,
    debusqueAt: iso,
  })
  const T0 = Date.parse('2026-07-27T18:00:00.000Z')

  it('rôde tant que la jauge n’est pas pleine', () => {
    expect(gaugeStatus(emptyGauge('delta'), T0)).toBe('traque')
    expect(windowEndMs(emptyGauge('delta'))).toBeNull()
  })

  it('reste défiable pendant une heure exactement', () => {
    const g = debusque('2026-07-27T18:00:00.000Z')
    expect(gaugeStatus(g, T0 + 59 * 60_000)).toBe('debusque')
    expect(gaugeStatus(g, T0 + TRAQUE_FENETRE_MS)).toBe('expire')
    expect(remainingMs(g, T0 + 15 * 60_000)).toBe(45 * 60_000)
    expect(remainingMs(g, T0 + 2 * TRAQUE_FENETRE_MS)).toBe(0)
  })

  it('ignore une date de débusquage illisible plutôt que de planter', () => {
    const g = debusque('pas-une-date')
    expect(windowEndMs(g)).toBeNull()
    expect(gaugeStatus(g, T0)).toBe('traque')
  })
})

describe('chapitres nourris — le pool du combat', () => {
  it('garde les plus récents en tête et déduplique', () => {
    expect(poolChapters(['a', 'b', 'a', 'c'], 3)).toEqual(['a', 'b', 'c'])
  })

  it('borne le pool du combat', () => {
    const many = Array.from({ length: 20 }, (_, i) => `c${i}`)
    expect(poolChapters(many)).toHaveLength(TRAQUE_POOL_CHAPTERS)
  })

  it('fait passer le chapitre fraîchement travaillé devant', () => {
    expect(feedChapters(['a', 'b'], ['c'])).toEqual(['c', 'a', 'b'])
    // Retravailler un chapitre le remonte au lieu de le dupliquer.
    expect(feedChapters(['a', 'b'], ['b'])).toEqual(['b', 'a'])
  })

  it('ne laisse jamais la liste enfler sans fin', () => {
    const many = Array.from({ length: 30 }, (_, i) => `c${i}`)
    expect(feedChapters(many, ['neuf'])).toHaveLength(TRAQUE_CHAPTERS_KEPT)
  })
})

describe('calendrier de la chasse', () => {
  it('place lundi en index 0 (convention du projet)', () => {
    expect(weekdayIndex(LUNDI)).toBe(0)
    expect(weekdayIndex(DIMANCHE)).toBe(6)
  })

  it('donne le bonus aux deux boss du jour, pas aux autres', () => {
    expect(isEnChasse('delta', LUNDI)).toBe(true)
    expect(isEnChasse('imperator', LUNDI)).toBe(true)
    expect(isEnChasse('grammatork', LUNDI)).toBe(false)
    expect(isEnChasse('grammatork', MARDI)).toBe(true)
  })

  it('ouvre la chasse à TOUS le week-end (rattrapage)', () => {
    expect(isRattrapage(SAMEDI)).toBe(true)
    expect(isEnChasse('grammatork', SAMEDI)).toBe(true)
    expect(isEnChasse('bigben', DIMANCHE)).toBe(true)
  })

  it('mêle chaque jour une scientifique et une littéraire ou une langue', () => {
    const mercredi = chasseOfDay(MERCREDI).map((b) => b.id)
    // Dame Psyché (psychologie, supérieur) partage le mercredi (607).
    expect(mercredi).toEqual(['chronos', 'bigben', 'sphinx', 'psyche'])
    // Le week-end, la liste est vide : c'est « tout le monde », pas « personne ».
    expect(chasseOfDay(SAMEDI)).toEqual([])
  })

  it('dit quand le boss revient en chasse', () => {
    expect(nextChasseDay('delta', LUNDI)).toBeNull()
    expect(nextChasseDay('bigben', LUNDI)).toBe('mercredi')
    expect(nextChasseDay('delta', MARDI)).toBe('samedi')
  })

  it('n’adresse jamais un id inconnu au calendrier', () => {
    expect(isEnChasse('inconnu', LUNDI)).toBe(false)
    expect(nextChasseDay('inconnu', LUNDI)).toBe('samedi')
  })
})

describe('Nox — le boss du dimanche', () => {
  it('n’ouvre que le dimanche, et seulement après trois victoires', () => {
    expect(noxUnlocked(3, DIMANCHE)).toBe(true)
    expect(noxUnlocked(2, DIMANCHE)).toBe(false)
    expect(noxUnlocked(5, SAMEDI)).toBe(false)
  })
})

describe('récompenses', () => {
  it('paie plus cher les rangs élevés, en XP et en gemmes', () => {
    expect(xpForVictory(1)).toBe(TRAQUE_XP[1])
    expect(xpForVictory(3)).toBe(TRAQUE_XP[3])
    expect(gemsForVictory(1)).toBe(TRAQUE_GEMMES[1])
    expect(gemsForVictory(3)).toBe(TRAQUE_GEMMES[3])
  })

  it('ne double plus rien : on ne combat un gardien que ses jours (576)', () => {
    expect(xpForVictory(2)).toBe(TRAQUE_XP[2])
  })

  it('verse le gros lot pour Nox', () => {
    expect(xpForVictory(1, true)).toBe(NOX_XP)
    expect(gemsForVictory(1, true)).toBe(NOX_GEMMES)
  })
})

describe('cartes de la feuille Boss', () => {
  const T0 = Date.parse('2026-07-27T18:00:00.000Z')
  const card = (g: Partial<TraqueGauge>, boss = DELTA, day = LUNDI) =>
    traqueCard({ ...emptyGauge(boss.id), ...g }, boss, 'Maths', day, T0)

  it('affiche l’avancement et ce qu’il reste à faire', () => {
    const c = card({ points: 80 })
    expect(c.status).toBe('traque')
    expect(c.percent).toBe(80)
    expect(c.hint).toBe('Mme Guerre est à 5 cartes de sortir de sa tanière.')
  })

  it('bascule sur le compte à rebours dès que le boss est sorti', () => {
    const c = card({
      points: TRAQUE_SEUIL,
      debusqueAt: '2026-07-27T17:45:00.000Z',
    })
    expect(c.status).toBe('debusque')
    // Mme Guerre (Delta) est au féminin.
    expect(c.hint).toBe('Elle disparaît dans 45 min')
  })

  it('redescend la jauge à la moitié quand la fenêtre est passée', () => {
    const c = card({
      points: TRAQUE_SEUIL,
      debusqueAt: '2026-07-27T10:00:00.000Z',
    })
    expect(c.status).toBe('expire')
    expect(c.points).toBe(TRAQUE_APRES_DEFAITE)
  })

  it('monte le boss en rang à chaque victoire, jusqu’au rang III', () => {
    expect(card({ victories: 0 }).rank).toBe(1)
    expect(card({ victories: 2 }).rank).toBe(3)
    expect(card({ victories: 9 }).rank).toBe(3)
  })

  it('annonce l’XP et les gemmes en jeu, sans bonus du jour', () => {
    expect(card({}).xp).toBe(TRAQUE_XP[1])
    expect(card({}).gemmes).toBe(TRAQUE_GEMMES[1])
    expect(card({}, GRAMMATORK).xp).toBe(TRAQUE_XP[1])
    expect(card({}, GRAMMATORK).backOn).toBe('mardi')
  })

  it('un gardien ne se traque que SON jour : les autres, il est indisponible, sans jauge (576)', () => {
    // Delta : le lundi. Grammatork : le mardi — un lundi, il se repose.
    expect(card({ points: 50 }).status).toBe('traque')
    const grammatork = card({ points: 50 }, GRAMMATORK)
    expect(grammatork.status).toBe('indisponible')
    expect(grammatork.hint).toBe('Revient mardi')
    expect(grammatork.points).toBe(0)
    expect(grammatork.percent).toBe(0)
    // Le week-end, tout le monde se traque.
    expect(card({ points: 50 }, GRAMMATORK, SAMEDI).status).toBe('traque')
    // Sans jour connu, pas d'indisponibilité : le statut ne dit que la fenêtre.
    expect(gaugeStatus({ ...emptyGauge('grammatork'), points: TRAQUE_SEUIL }, T0)).toBe('traque')
  })

  it('la jauge repart de zéro chaque nuit : seuls les points DU JOUR comptent (576)', () => {
    const HIER = '2026-07-26'
    // Crédité aujourd'hui : les points sont bons. Crédité hier : la nuit les a effacés.
    expect(card({ points: 80, dayKey: LUNDI }).points).toBe(80)
    expect(card({ points: 80, dayKey: HIER }).points).toBe(0)
    expect(card({ points: 80, dayKey: HIER }).status).toBe('traque')
    // Jour inconnu (ligne jamais créditée) : on fait confiance aux points lus.
    expect(card({ points: 80 }).points).toBe(80)
    // Sorti hier soir, fenêtre encore ouverte : le combat ne connaît pas la nuit.
    const tard = card({ points: TRAQUE_SEUIL, dayKey: HIER, debusqueAt: '2026-07-27T17:30:00.000Z' })
    expect(tard.status).toBe('debusque')
    expect(tard.percent).toBe(100)
    // Fenêtre passée HIER : pas « recouché à la moitié », la nuit a tout remis à zéro.
    const passe = card({ points: TRAQUE_SEUIL, dayKey: HIER, debusqueAt: '2026-07-26T10:00:00.000Z' })
    expect(passe.status).toBe('traque')
    expect(passe.points).toBe(0)
    // Fenêtre passée AUJOURD'HUI : recouché, la jauge repart de la moitié.
    const recouche = card({ points: TRAQUE_SEUIL, dayKey: LUNDI, debusqueAt: '2026-07-27T10:00:00.000Z' })
    expect(recouche.status).toBe('expire')
    expect(recouche.points).toBe(TRAQUE_APRES_DEFAITE)
  })
})

describe('tri et mise en avant', () => {
  const T0 = Date.parse('2026-07-27T18:00:00.000Z')
  const make = (
    boss = DELTA,
    points = 0,
    debusqueAt: string | null = null,
  ) =>
    traqueCard(
      { ...emptyGauge(boss.id), points, debusqueAt },
      boss,
      'Maths',
      LUNDI,
      T0,
    )

  it('met ce qui se joue MAINTENANT en tête, puis les jauges les plus pleines', () => {
    const sorted = sortCards([
      make(DELTA, 40),
      make(GRAMMATORK, TRAQUE_SEUIL, '2026-07-27T17:30:00.000Z'),
      make(DELTA, 90),
    ])
    expect(sorted[0].boss.id).toBe('grammatork')
    expect(sorted[1].points).toBe(90)
  })

  it('entre deux gardiens du jour, la jauge la plus pleine passe devant', () => {
    // Lucas, 13/10/2026 : « le plus proche de défier, en pourcentage ». Delta et
    // Imperator sortent tous deux le lundi ; Grammatork, lui, se repose — en
    // queue, quelle que soit sa jauge (la nuit l'a remise à zéro).
    const IMPERATOR = bossById('imperator')!
    const sorted = sortCards([make(DELTA, 20), make(GRAMMATORK, 52), make(IMPERATOR, 52)])
    expect(sorted.map((c) => c.boss.id)).toEqual(['imperator', 'delta', 'grammatork'])
    expect(sorted.map((c) => c.points)).toEqual([52, 20, 0])
  })

  it('entre deux boss sortis, le plus pressé d’abord ; recouché depuis, il redescend', () => {
    const presse = make(DELTA, TRAQUE_SEUIL, '2026-07-27T17:10:00.000Z') // 10 min
    const tranquille = make(GRAMMATORK, TRAQUE_SEUIL, '2026-07-27T17:50:00.000Z') // 50 min
    expect(sortCards([tranquille, presse]).map((c) => c.boss.id)).toEqual([
      'delta',
      'grammatork',
    ])
    // Vingt minutes plus tard, la fenêtre de Delta est passée : la carte
    // rendue par le serveur dit encore « sorti », l'heure du client dit non.
    const plusTard = T0 + 20 * 60_000
    expect(
      sortCards([presse, make(DELTA, 40), tranquille], plusTard).map((c) => c.boss.id),
    ).toEqual(['grammatork', 'delta', 'delta'])
    expect(sortCards([presse, make(DELTA, 40)], plusTard)[0].points).toBe(TRAQUE_SEUIL)
  })

  it('range les gardiens INDISPONIBLES en queue, derrière ceux du jour (576)', () => {
    const sorted = sortCards([
      make(GRAMMATORK, 0), // lundi : Grammatork se repose
      make(DELTA, 40),
      make(DELTA, TRAQUE_SEUIL, '2026-07-27T17:30:00.000Z'),
    ])
    expect(sorted.map((c) => c.status)).toEqual(['debusque', 'traque', 'indisponible'])
    expect(readyCount(sorted)).toBe(1)
    // Personne dehors : pas de mise en avant, même avec une jauge pleine.
    expect(featuredCard([make(DELTA, 90)])).toBeNull()
  })

  it('compte les boss sortis pour la pastille de la tuile', () => {
    expect(
      readyCount([
        make(DELTA, 40),
        make(GRAMMATORK, TRAQUE_SEUIL, '2026-07-27T17:30:00.000Z'),
      ]),
    ).toBe(1)
  })

  it('met en avant celui dont la fenêtre se referme le plus tôt', () => {
    const urgent = make(DELTA, TRAQUE_SEUIL, '2026-07-27T17:50:00.000Z')
    const tranquille = make(
      GRAMMATORK,
      TRAQUE_SEUIL,
      '2026-07-27T17:59:00.000Z',
    )
    expect(featuredCard([tranquille, urgent])?.boss.id).toBe('delta')
    expect(featuredCard([make(DELTA, 40)])).toBeNull()
  })
})

// La règle du jeu tient en une phrase : le gardien sort pour UNE HEURE, et
// cette heure appartient à l'élève. Perdre ne la lui reprend pas (migration
// 213) — c'est ce que ces tests verrouillent.
describe('la défaite ne referme pas la fenêtre', () => {
  const T0 = Date.parse('2026-07-27T18:00:00.000Z')
  const sorti = (attempts: number): TraqueGauge => ({
    ...emptyGauge(DELTA.id),
    points: TRAQUE_SEUIL,
    attempts,
    debusqueAt: '2026-07-27T17:30:00.000Z',
  })

  it('laisse le gardien défiable après deux combats perdus', () => {
    const card = traqueCard(sorti(2), DELTA, 'Maths', LUNDI, T0)
    expect(card.status).toBe('debusque')
    expect(card.percent).toBe(100)
    expect(card.attempts).toBe(2)
    expect(card.remainingMs).toBe(30 * 60_000)
  })

  it('ne solde la jauge qu’à l’expiration de l’heure', () => {
    const card = traqueCard(sorti(2), DELTA, 'Maths', LUNDI, T0 + TRAQUE_FENETRE_MS)
    expect(card.status).toBe('expire')
    expect(card.points).toBe(TRAQUE_APRES_DEFAITE)
    // Compteur d'essais remis à zéro avec la fenêtre : la prochaine sortie
    // repart d'un « 1er essai ».
    expect(card.attempts).toBe(0)
  })

  it('change le message éclair quand il est déjà retenté', () => {
    expect(apparitionMessage(DELTA)).toContain('a surgi')
    expect(apparitionMessage(DELTA, 1)).toContain('t’attend toujours')
  })
})

describe('normalisation des lignes de base', () => {
  it('lit une ligne complète', () => {
    expect(
      normalizeGauge({
        boss_id: 'delta',
        points: 42,
        chapters: ['a', 'b'],
        victories: 2,
        attempts: 1,
        debusque_at: '2026-07-27T18:00:00.000Z',
        day_key: '2026-07-27',
      }),
    ).toEqual({
      bossId: 'delta',
      points: 42,
      chapters: ['a', 'b'],
      victories: 2,
      attempts: 1,
      debusqueAt: '2026-07-27T18:00:00.000Z',
      dayKey: '2026-07-27',
    })
  })

  // La 213 ajoute `attempts` : une base restée en 212 ne la renvoie pas, et la
  // traque doit continuer de fonctionner (compteur à zéro).
  it('tolère une ligne sans compteur d’essais (base en 212)', () => {
    expect(
      normalizeGauge({ boss_id: 'delta', points: 10, victories: 0 })?.attempts,
    ).toBe(0)
  })

  it('refuse ce qui n’est pas une jauge', () => {
    expect(normalizeGauge(null)).toBeNull()
    expect(normalizeGauge({ points: 10 })).toBeNull()
  })

  it('assainit les champs douteux au lieu de les propager', () => {
    const g = normalizeGauge({
      boss_id: 'delta',
      points: -5,
      chapters: ['a', 42, null, 'a'],
      victories: 'trois',
      attempts: -2,
      debusque_at: 7,
    })
    expect(g).toEqual({
      bossId: 'delta',
      points: 0,
      chapters: ['a'],
      victories: 0,
      attempts: 0,
      debusqueAt: null,
      dayKey: null,
    })
  })
})

describe("rideau d'apparition", () => {
  const T = 1_800_000_000_000
  const credit = (
    bossId: string,
    justDebusque: boolean,
    debusqueAt: number | null = T,
  ) => ({ boss: { id: bossId }, subject: 'Maths', justDebusque, debusqueAt })

  it("n'ouvre rien quand aucune jauge n'a débordé", () => {
    expect(apparitionOf([], T)).toBeNull()
    expect(apparitionOf([credit('delta', false)], T)).toBeNull()
  })

  it('ouvre sur le gardien qui vient de sortir', () => {
    expect(apparitionOf([credit('delta', true)], T)).toEqual({
      bossId: 'delta',
      subject: 'Maths',
      endsAt: T + TRAQUE_FENETRE_MS,
    })
  })

  it("n'ouvre qu'UN rideau même si deux jauges débordent", () => {
    const a = apparitionOf(
      [credit('delta', true), credit('grammatork', true)],
      T,
    )
    expect(a?.bossId).toBe('delta')
  })

  it('ignore les jauges créditées qui ne débusquent pas', () => {
    const a = apparitionOf([credit('delta', false), credit('grammatork', true)], T)
    expect(a?.bossId).toBe('grammatork')
  })

  it("retombe sur maintenant quand la base ne rend pas l'heure de sortie", () => {
    const a = apparitionOf([credit('delta', true, null)], T)
    expect(a?.endsAt).toBe(T + TRAQUE_FENETRE_MS)
  })

  it('meurt avec sa fenêtre — un écran de fin laissé ouvert ne promet plus rien', () => {
    const a = apparitionOf([credit('delta', true)], T)!
    expect(apparitionAlive(a, T)).toBe(true)
    expect(apparitionAlive(a, T + TRAQUE_FENETRE_MS - 1)).toBe(true)
    expect(apparitionAlive(a, T + TRAQUE_FENETRE_MS)).toBe(false)
    expect(apparitionAlive(a, T + 2 * TRAQUE_FENETRE_MS)).toBe(false)
  })
})

describe('accord avec le catalogue des boss', () => {
  it('fait sortir des boss qui existent vraiment — chacun UN jour de semaine, Nox le dimanche (576)', () => {
    const semaine = [LUNDI, MARDI, MERCREDI, '2026-07-30', '2026-07-31'].map((day) =>
      chasseOfDay(day).map((b) => b.id),
    )
    // Trois gardiens le lundi, quatre les autres jours : les seize du
    // catalogue et les trois gardiens du supérieur (607), un jour chacun.
    expect(semaine.map((ids) => ids.length)).toEqual([3, 4, 4, 4, 4])
    const tous = semaine.flat()
    expect(new Set(tous).size).toBe(tous.length)
    for (const id of tous) expect(bossById(id)).toBeDefined()
    // Chaque gardien du catalogue a son jour — sauf Nox, qui n'a que le dimanche.
    const catalogue = [...ALL_BOSSES, ...BOSSES_SUP]
      .map((b) => b.id)
      .filter((id) => bossById(id) !== undefined && id !== 'nox')
    expect([...tous].sort()).toEqual([...catalogue].sort())
    expect(isEnChasse('nox', SAMEDI)).toBe(false)
    expect(isEnChasse('nox', DIMANCHE)).toBe(true)
    expect(isEnChasse('nox', LUNDI)).toBe(false)
    // Le week-end, tout le monde (sauf Nox le samedi) est disponible.
    for (const id of tous) expect(isEnChasse(id, SAMEDI)).toBe(true)
  })

  it('chasse bien le gardien de la matière annoncée', () => {
    expect(bossForSubject('Mathématiques').id).toBe('delta')
    expect(isEnChasse(bossForSubject('Mathématiques').id, LUNDI)).toBe(true)
    expect(isEnChasse(bossForSubject('Français').id, MARDI)).toBe(true)
    expect(isEnChasse(bossForSubject('Anglais').id, MERCREDI)).toBe(true)
  })
})

describe('chaptersBySubject — le combat porte sur ce qui vient d’être révisé', () => {
  const CHAPITRES = new Map([
    ['q1', 'ch-maths-1'],
    ['q2', 'ch-maths-2'],
    ['q3', 'ch-hist-1'],
  ])

  it('range chaque chapitre sous SA matière, sans mélanger les gardiens', () => {
    const out = chaptersBySubject(
      [
        { kind: 'question', id: 'q1', subject: 'Maths' },
        { kind: 'question', id: 'q3', subject: 'Histoire' },
        { kind: 'question', id: 'q2', subject: 'Maths' },
      ],
      CHAPITRES,
    )
    expect(out.get('Maths')).toEqual(['ch-maths-1', 'ch-maths-2'])
    expect(out.get('Histoire')).toEqual(['ch-hist-1'])
  })

  it('garde l’ordre des réponses — le plus récemment travaillé passe en tête', () => {
    const out = chaptersBySubject(
      [
        { kind: 'question', id: 'q2', subject: 'Maths' },
        { kind: 'question', id: 'q1', subject: 'Maths' },
      ],
      CHAPITRES,
    )
    expect(out.get('Maths')).toEqual(['ch-maths-2', 'ch-maths-1'])
  })

  it('déduplique : dix questions d’un même chapitre ne le comptent qu’une fois', () => {
    const out = chaptersBySubject(
      Array.from({ length: 10 }, () => ({
        kind: 'question' as const,
        id: 'q1',
        subject: 'Maths',
      })),
      CHAPITRES,
    )
    expect(out.get('Maths')).toEqual(['ch-maths-1'])
  })

  it('ignore les cartes (aucun chapitre) et les items sans matière', () => {
    const out = chaptersBySubject(
      [
        { kind: 'card', id: 'q1', subject: 'Maths' },
        { kind: 'question', id: 'q1', subject: null },
        { kind: 'question', id: 'inconnue', subject: 'Maths' },
      ],
      CHAPITRES,
    )
    expect(out.size).toBe(0)
  })
})

// L'AFFICHE DU GARDIEN (25/10/2026, cadrage « Le jeu vivant » § C) : le compte
// à rebours vise la FIN DU JOUR DE TRAQUE (minuit UTC, la clé du jour de la
// 576), et trois gestes nominaux, cochés par seuil de points, mènent à la jauge
// pleine.
describe("l'affiche — il part à la fin du jour de traque", () => {
  it('vise le prochain minuit UTC du jour de traque, pas minuit à Paris', () => {
    expect(finDuJourDeTraque(LUNDI)).toBe(Date.parse('2026-07-28T00:00:00.000Z'))
    expect(Number.isNaN(finDuJourDeTraque('pas-une-date'))).toBe(true)
  })

  it('retrouve la même borne depuis un instant du jour', () => {
    const soir = Date.parse('2026-07-27T21:48:00.000Z')
    expect(finDuJourCourant(soir)).toBe(finDuJourDeTraque(LUNDI))
    // À 0 h 30 heure de Paris l'été (22 h 30 UTC), le gardien est encore là 1 h 30.
    expect(finDuJourCourant(Date.parse('2026-07-27T22:30:00.000Z')) - Date.parse('2026-07-27T22:30:00.000Z')).toBe(
      90 * 60_000,
    )
  })

  it('égrène « Il part dans … » en heures, minutes, puis moins d’une minute', () => {
    expect(departLabel(6 * 3_600_000 + 12 * 60_000)).toBe('Il part dans 6 h 12')
    expect(departLabel(42 * 60_000)).toBe('Il part dans 42 min')
    expect(departLabel(30_000)).toBe("Il part dans moins d'une minute")
    expect(departLabel(0)).toBe('Il est parti')
    expect(departLabel(-5)).toBe('Il est parti')
    expect(departLabel(42 * 60_000, true)).toBe('Elle part dans 42 min')
    expect(departLabel(0, true)).toBe('Elle est partie')
  })
})

describe("l'affiche — trois gestes pour débusquer", () => {
  const gestes = (points: number, subjectSlug = 'maths') => gestesPourTraquer({ points, subjectSlug })

  it('propose cours, quiz, puis les cartes qui manquent, et la somme fait la jauge', () => {
    const g = gestes(0)
    expect(g.map((x) => x.libelle)).toEqual(['Lire 1 cours', 'Finir 1 quiz', 'Réviser 15 cartes'])
    expect(g.map((x) => x.points)).toEqual([15, 25, 60])
    expect(g.map((x) => x.seuil)).toEqual([15, 40, TRAQUE_SEUIL])
    expect(g.every((x) => !x.fait)).toBe(true)
    expect(g.reduce((t, x) => t + x.points, 0)).toBeGreaterThanOrEqual(TRAQUE_SEUIL)
  })

  it('mène à Réviser filtré sur la matière — le dossier, puis la file « À revoir »', () => {
    const [lecon, quiz, cartes] = gestes(0, 'physique-chimie')
    expect(lecon.href).toBe('/reviser/physique-chimie')
    expect(quiz.href).toBe('/reviser/physique-chimie')
    expect(cartes.href).toBe('/reviser/revoir?matiere=physique-chimie')
    // Sans slug (gardien hors sélection), Réviser tout court.
    expect(gestes(0, '').map((x) => x.href)).toEqual(['/reviser', '/reviser', '/reviser/revoir'])
  })

  it('coche par seuil de points : l’approximation assumée', () => {
    expect(gestes(14).map((x) => x.fait)).toEqual([false, false, false])
    expect(gestes(15).map((x) => x.fait)).toEqual([true, false, false])
    expect(gestes(40).map((x) => x.fait)).toEqual([true, true, false])
    expect(gestes(99).map((x) => x.fait)).toEqual([true, true, false])
    expect(gestes(TRAQUE_SEUIL).map((x) => x.fait)).toEqual([true, true, true])
  })

  it('le dernier geste compte ce qui manque VRAIMENT, et descend avec les points du jour', () => {
    expect(gestes(20)[2].libelle).toBe('Réviser 15 cartes') // les deux premiers gestes d'abord
    expect(gestes(50)[2].libelle).toBe('Réviser 13 cartes') // la moitié (après une fenêtre manquée)
    expect(gestes(64)[2]).toMatchObject({ libelle: 'Réviser 9 cartes', points: 36 })
    expect(gestes(97)[2]).toMatchObject({ libelle: 'Réviser 1 carte', points: 4 })
    // Jauge pleine : le compte nominal, coché — jamais « 0 carte ».
    expect(gestes(120)[2]).toMatchObject({ libelle: 'Réviser 15 cartes', fait: true })
  })

  it('tient le même compte que « N cartes de plus » une fois cours et quiz faits', () => {
    for (const points of [40, 52, 76, 96]) {
      const attendu = Number(restantLabel(points).match(/\d+/)?.[0])
      expect(gestes(points)[2].points / TRAQUE_POINTS.carte).toBe(attendu)
      expect(gestes(points)[2].libelle).toBe(`Réviser ${attendu} carte${attendu > 1 ? 's' : ''}`)
    }
  })

  it('ne lit jamais des points absurdes', () => {
    expect(gestes(-10).map((x) => x.fait)).toEqual([false, false, false])
    expect(gestes(Number.NaN)[2].libelle).toBe('Réviser 15 cartes')
  })
})

describe('le bouton de l’affiche — « Réviser l’espagnol » (19/11/2026)', () => {
  const eltoro = bossById('eltoro')!
  it('dit la matière de l’élève, avec son article', () => {
    expect(libelleReviser({ boss: eltoro, subject: 'Espagnol', subjectSlug: 'espagnol' })).toBe('Réviser l’espagnol')
    expect(libelleReviser({ boss: bossById('delta')!, subject: 'Mathématiques', subjectSlug: 'maths' })).toBe(
      'Réviser les maths',
    )
  })

  it('sans matière de l’élève (jauge hors sélection, l’épithète), dit celle que garde le gardien', () => {
    expect(
      libelleReviser({ boss: eltoro, subject: 'le Taureau des Terres du Soleil', subjectSlug: '' }),
    ).toBe('Réviser l’espagnol')
  })

  it('un gardien sans matière connue renvoie simplement réviser', () => {
    expect(libelleReviser({ boss: bossById('nox')!, subject: 'le Dragon de l’Académie', subjectSlug: '' })).toBe(
      'Aller réviser',
    )
  })

  it('chaque gardien du catalogue a sa matière', () => {
    for (const boss of [...ALL_BOSSES, ...BOSSES_SUP]) {
      if (boss.id === 'nox') continue
      expect(libelleReviser({ boss, subject: boss.epithet, subjectSlug: '' }), boss.id).not.toBe('Aller réviser')
    }
  })
})

describe('les gardiens d’un jour — la barre des jours de la feuille Boss', () => {
  const carte = (id: string) => traqueCard(emptyGauge(id), bossById(id)!, 'x', '2026-11-16', Date.parse('2026-11-16T10:00:00Z'))
  const cartes = [carte('delta'), carte('grammatork'), carte('eltoro'), carte('nox')]

  it('rend les gardiens qui chassent ce jour-là, dans l’ordre reçu', () => {
    expect(gardiensDuJour(cartes, 0).map((c) => c.boss.id)).toEqual(['delta'])
    expect(gardiensDuJour(cartes, 3).map((c) => c.boss.id)).toEqual(['eltoro'])
    expect(gardiensDuJour(cartes, 2)).toEqual([])
  })

  it('le week-end, tous chassent ; le Proviseur le dimanche seulement', () => {
    expect(gardiensDuJour(cartes, 5).map((c) => c.boss.id)).toEqual(['delta', 'grammatork', 'eltoro'])
    expect(gardiensDuJour(cartes, 6).map((c) => c.boss.id)).toEqual(['delta', 'grammatork', 'eltoro', 'nox'])
    expect(estJourDeRattrapage(5)).toBe(true)
    expect(estJourDeRattrapage(6)).toBe(true)
    expect(estJourDeRattrapage(4)).toBe(false)
  })
})
