import { existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  ACCUEIL_MARCEL,
  PAYSAGE,
  POSES_MARCEL,
  QUESTION_CLASSE,
  groupeAMontrer,
  rangSuivant,
  TEMPS_ENTREE,
  PAROLE_MAX_MS,
  MS_PAR_MOT,
  RANG_DERNIER_JALON,
  paroleDeMarcel,
  dureeDeParole,
  choixDesReponses,
  finEntree,
  porteDuPaysage,
  reponseDeMarcel,
  PARCOURS_PORTAIL,
  RANG_PREMIERE_QUESTION,
  TEMPS_PASSAGE,
  avancement,
  jalonPrecedent,
  repliqueAuRang,
  reponsesDuPortail,
} from './portail'
import { GRADE_LEVELS } from '@/lib/types'
import { FAST_PATH } from '../welcome'

const PUBLIC = path.join(__dirname, '..', '..', 'public')

describe('l’entrée de Studuel', () => {
  it('sert des peintures qui existent', () => {
    for (const src of [PAYSAGE.image, PAYSAGE.boucle, ...Object.values(POSES_MARCEL)]) {
      expect(existsSync(path.join(PUBLIC, src)), src).toBe(true)
    }
  })

  it('garde le paysage léger : il est le tout premier écran d’un nouvel élève', () => {
    expect(statSync(path.join(PUBLIC, PAYSAGE.image)).size).toBeLessThan(120 * 1024)
    expect(statSync(path.join(PUBLIC, PAYSAGE.boucle)).size).toBeLessThan(900 * 1024)
  })

  it('pose la porte du château dans la peinture, sous le ciel où s’écrit le titre', () => {
    const porte = porteDuPaysage()
    expect(porte.x).toBeGreaterThan(20)
    expect(porte.x).toBeLessThan(80)
    // Le titre occupe le ciel : la porte est dans la moitié basse.
    expect(porte.y).toBeGreaterThan(50)
    expect(porte.y).toBeLessThan(85)
    expect(PAYSAGE.ancre).toBeGreaterThanOrEqual(0)
    expect(PAYSAGE.ancre).toBeLessThanOrEqual(1)
  })

  it('remplit le blanc avant la fin du zoom, et reste vif', () => {
    expect(TEMPS_ENTREE.blancDebut).toBeLessThan(TEMPS_ENTREE.blancPlein)
    expect(TEMPS_ENTREE.blancPlein).toBeLessThan(TEMPS_ENTREE.zoom)
    expect(finEntree()).toBeGreaterThan(TEMPS_ENTREE.blancPlein)
    // Le geste doit rester vif : moins de deux secondes du tap à Marcel.
    expect(finEntree()).toBeLessThan(2000)
  })

  it('rend à Marcel les réponses déjà données, et ramène au rythme', () => {
    const choix = choixDesReponses({ grade: '4e', source: 'tiktok', age: null, dailyGoalMinutes: 10 })
    expect(choix).toEqual({ grade: '4e', source: 'tiktok', dailyGoalMinutes: '10' })
    const etape = PARCOURS_PORTAIL[RANG_DERNIER_JALON]
    expect(etape.genre === 'question' ? etape.question.cle : etape.genre).toBe('dailyGoalMinutes')
    // L'aller-retour ne perd rien.
    const reponses = reponsesDuPortail(
      { grade: '4e', source: 'tiktok', age: '14-15', frustration: 'oubli', goal: 'moyenne', dailyGoalMinutes: '10' },
      null,
    )
    expect(reponsesDuPortail(choixDesReponses(reponses), null)).toEqual(reponses)
  })

  it('fait parler Marcel assez pour qu’on l’aime, court, et sans mot banni du lore', () => {
    expect(ACCUEIL_MARCEL.length).toBeGreaterThanOrEqual(5)
    const repliques = [
      ...ACCUEIL_MARCEL.map((r) => r.texte),
      QUESTION_CLASSE.question,
      QUESTION_CLASSE.reponse.texte,
    ]
    for (const replique of repliques) {
      expect(replique.length).toBeGreaterThan(0)
      expect(replique.length).toBeLessThanOrEqual(64)
      expect(replique).not.toMatch(/oubli|brume|veilleur|pâlir|raviver|aurélande/i)
    }
    // Il se présente et il nomme l'école.
    expect(repliques.join(' ')).toMatch(/Marcel/)
    expect(repliques.join(' ')).toMatch(/Studuel : l’académie de duel/)
  })

  it('ne garde jamais la même pose deux répliques de suite', () => {
    for (let i = 1; i < ACCUEIL_MARCEL.length; i++) {
      expect(ACCUEIL_MARCEL[i].pose).not.toBe(ACCUEIL_MARCEL[i - 1].pose)
    }
  })

  it('glisse la classe choisie dans la réponse de Marcel', () => {
    expect(reponseDeMarcel(QUESTION_CLASSE, '3e').texte).toBe(
      '3e ? Parfait. J’ai exactement ce qu’il te faut.',
    )
    expect(new Set(QUESTION_CLASSE.choix.map((c) => c.valeur)).size).toBe(
      QUESTION_CLASSE.choix.length,
    )
  })

  it('donne à chaque pose sa boucle où il parle, posée dans la peinture', () => {
    for (const pose of Object.keys(POSES_MARCEL) as (keyof typeof POSES_MARCEL)[]) {
      const parole = paroleDeMarcel(pose)
      expect(existsSync(path.join(PUBLIC, parole.video)), parole.video).toBe(true)
      const boite = parole.boiteVideo
      expect(boite.gauche).toBeGreaterThanOrEqual(0)
      expect(boite.gauche + boite.largeur).toBeLessThan(100)
      expect(boite.haut + boite.hauteur).toBeLessThan(100)
      // Marcel est dans la moitié basse : la bulle a le ciel pour elle.
      expect(boite.haut).toBeGreaterThan(30)
    }
  })

  it('garde les boucles légères : elles se chargent pendant qu’on regarde le portail', () => {
    for (const pose of Object.keys(POSES_MARCEL) as (keyof typeof POSES_MARCEL)[]) {
      const octets = statSync(path.join(PUBLIC, paroleDeMarcel(pose).video)).size
      expect(octets, pose).toBeLessThan(400 * 1024)
    }
  })

  it('fait parler Marcel le temps de DIRE sa phrase, sans monologue', () => {
    expect(dureeDeParole('')).toBe(0)
    expect(dureeDeParole('Salut')).toBeLessThan(400)
    for (const replique of ACCUEIL_MARCEL) {
      const mots = replique.texte.split(' ').length
      // Jamais moins que le temps que la phrase met à s'écrire…
      expect(dureeDeParole(replique.texte)).toBeGreaterThan((mots - 1) * MS_PAR_MOT)
      // … ni que le temps de la dire, à quatre mots et quelques par seconde.
      expect(dureeDeParole(replique.texte)).toBeGreaterThanOrEqual(Math.min(PAROLE_MAX_MS, mots * 200))
      expect(dureeDeParole(replique.texte)).toBeLessThanOrEqual(PAROLE_MAX_MS)
    }
  })

  // ----------------------------------------------------- la suite du parcours

  const questions = PARCOURS_PORTAIL.flatMap((e) => (e.genre === 'question' ? [e.question] : []))

  it('pose toutes les questions du chemin de /bienvenue, dans son ordre, héros compris', () => {
    const jalons = PARCOURS_PORTAIL.flatMap((e) =>
      e.genre === 'question' ? [e.question.cle] : e.genre === 'heros' ? ['avatar'] : [],
    )
    expect(jalons).toEqual(['grade', 'source', 'age', 'frustration', 'goal', 'avatar', 'dailyGoalMinutes'])
    // Le même ordre que FAST_PATH, entre la classe et le compte.
    const chemin = FAST_PATH.slice(FAST_PATH.indexOf('grade'), FAST_PATH.indexOf('signup'))
    expect(jalons.map((j) => (j === 'dailyGoalMinutes' ? 'dailyGoal' : j))).toEqual([...chemin])
  })

  it('fait répondre Marcel à CHAQUE choix, court et sans mot banni', () => {
    for (const q of questions) {
      expect(new Set(q.choix.map((c) => c.valeur)).size).toBe(q.choix.length)
      for (const texte of [q.question, ...q.choix.map((c) => reponseDeMarcel(q, c.valeur).texte)]) {
        expect(texte.length, texte).toBeGreaterThan(0)
        expect(texte.length, texte).toBeLessThanOrEqual(72)
        expect(texte, texte).not.toMatch(/\{|brume|veilleur|pâlir|raviver|aurélande|hautecime/i)
      }
    }
    for (const etape of PARCOURS_PORTAIL) {
      if (etape.genre === 'replique') expect(etape.replique.texte.length).toBeLessThanOrEqual(72)
    }
  })

  it('donne une icône à chaque réponse des quatre questions de profil, et à elles seules', () => {
    for (const q of questions) {
      const attendue = ['source', 'age', 'frustration', 'goal'].includes(q.cle)
      for (const c of q.choix) expect(c.icone !== undefined, q.cle + ' ' + c.valeur).toBe(attendue)
    }
  })

  it('ne parle pas pendant le choix du héros, et le nomme au retour', () => {
    const heros = PARCOURS_PORTAIL.findIndex((e) => e.genre === 'heros')
    expect(repliqueAuRang(heros, {}, null)).toBeNull()
    expect(repliqueAuRang(heros + 1, {}, 'La Fusée')?.texte).toMatch(/^La Fusée !/)
    expect(repliqueAuRang(heros + 1, {}, null)?.texte).not.toMatch(/\{/)
    // Une question devient sa réponse dès que le choix est fait.
    expect(repliqueAuRang(RANG_PREMIERE_QUESTION, {}, null)?.texte).toMatch(/quelle classe/)
    expect(repliqueAuRang(RANG_PREMIERE_QUESTION, { grade: '3e' }, null)?.texte).toMatch(/^3e \?/)
    expect(repliqueAuRang(999, {}, null)).toBeNull()
  })

  it('fait avancer la barre de 0 à 1, jalon par jalon', () => {
    expect(avancement(RANG_PREMIERE_QUESTION)).toBe(0)
    expect(avancement(PARCOURS_PORTAIL.length)).toBe(1)
    let avant = -1
    PARCOURS_PORTAIL.forEach((etape, rang) => {
      if (etape.genre === 'replique') return
      expect(avancement(rang)).toBeGreaterThan(avant)
      avant = avancement(rang)
    })
  })

  it('ramène au jalon d’avant, jamais à une simple réplique', () => {
    expect(jalonPrecedent(RANG_PREMIERE_QUESTION)).toBeNull()
    expect(jalonPrecedent(RANG_PREMIERE_QUESTION + 1)).toBe(RANG_PREMIERE_QUESTION)
    const heros = PARCOURS_PORTAIL.findIndex((e) => e.genre === 'heros')
    expect(PARCOURS_PORTAIL[jalonPrecedent(heros) ?? -1]).toMatchObject({ genre: 'question' })
    expect(jalonPrecedent(heros + 2)).toBe(heros)
  })

  it('rend des réponses vérifiées, dans la forme de l’onboarding', () => {
    expect(
      reponsesDuPortail(
        { grade: '3e', source: 'ami', age: '14-15', frustration: 'stress', goal: 'examen', dailyGoalMinutes: '15' },
        'elfe-rodeur',
      ),
    ).toEqual({
      grade: '3e',
      source: 'ami',
      age: '14-15',
      frustration: 'stress',
      goal: 'examen',
      dailyGoalMinutes: 15,
      avatar: 'elfe-rodeur',
    })
    // Au primaire : ni âge, ni blocage, ni examen, même donnés avant de changer de classe.
    expect(reponsesDuPortail({ grade: 'CE2', age: '14-15', goal: 'examen' }, null)).toMatchObject({
      grade: 'CE2',
      age: null,
      goal: null,
    })
    // Une valeur inconnue ne passe pas ; le rythme retombe sur celui par défaut.
    expect(reponsesDuPortail({ grade: 'cp', source: 'minitel', dailyGoalMinutes: '7' }, 'personne')).toEqual({
      grade: null,
      source: null,
      age: null,
      frustration: null,
      goal: null,
      dailyGoalMinutes: 10,
      avatar: null,
    })
  })

  it('ne propose que des classes que l’app connaît, et les propose toutes', () => {
    expect(QUESTION_CLASSE.choix.map((c) => c.valeur)).toEqual([...GRADE_LEVELS])
    expect(groupeAMontrer(QUESTION_CLASSE, undefined)).toBe('college')
    expect(groupeAMontrer(QUESTION_CLASSE, 'CE1')).toBe('primaire')
    expect(groupeAMontrer(QUESTION_CLASSE, 'Tle')).toBe('lycee')
  })

  it('raccourcit le parcours d’un petit, et appelle un parent', () => {
    const suivre = (grade: string) => {
      const vus: string[] = []
      for (let i = RANG_PREMIERE_QUESTION; i < PARCOURS_PORTAIL.length; i = rangSuivant(i, { grade })) {
        const e = PARCOURS_PORTAIL[i]
        vus.push(e.genre === 'question' ? e.question.cle : e.genre === 'heros' ? 'heros' : e.replique.texte)
      }
      return vus
    }
    expect(suivre('CP').filter((v) => /^\w+$/.test(v))).toEqual(['grade', 'source', 'heros', 'dailyGoalMinutes'])
    expect(suivre('CP').join(' ')).toMatch(/parent/)
    expect(suivre('6e').join(' ')).not.toMatch(/parent/)
    expect(suivre('6e')).toContain('frustration')
    const heros = PARCOURS_PORTAIL.findIndex((e) => e.genre === 'heros')
    expect(jalonPrecedent(heros, { grade: 'CP' })).toBe(RANG_PREMIERE_QUESTION + 1)
  })

  it('garde le passage sous l’arche vif', () => {
    expect(TEMPS_PASSAGE.montee + TEMPS_PASSAGE.levee).toBeLessThan(1500)
  })
})
