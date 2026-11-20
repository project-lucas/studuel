import { existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  ACCUEIL_MARCEL,
  ARCHE_SOLEIL,
  GRILLE,
  OUVERTURE,
  POSES_MARCEL,
  QUESTION_CLASSE,
  REPERES,
  TEMPS_PORTAIL,
  PAROLE_MAX_MS,
  PEINTURE,
  MS_PAR_MOT,
  paroleDeMarcel,
  dureeDeParole,
  contourOuverture,
  decoupeOuverture,
  finOuverture,
  reponseDeMarcel,
  PARCOURS_PORTAIL,
  RANG_PREMIERE_QUESTION,
  TEMPS_PASSAGE,
  avancement,
  jalonPrecedent,
  repliqueAuRang,
  reponsesDuPortail,
} from './portail'
import { FAST_PATH } from '../welcome'

const PUBLIC = path.join(__dirname, '..', '..', 'public')

describe('le portail de Studuel', () => {
  it('sert des peintures qui existent', () => {
    for (const src of [ARCHE_SOLEIL, GRILLE.src, ...Object.values(POSES_MARCEL)]) {
      expect(existsSync(path.join(PUBLIC, src)), src).toBe(true)
    }
  })

  it('garde le contour de l’ouverture entre le sommet et le seuil, d’un montant à l’autre', () => {
    const contour = contourOuverture()
    for (const [x, y] of contour) {
      expect(x).toBeGreaterThanOrEqual(REPERES.gauche)
      expect(x).toBeLessThanOrEqual(REPERES.droite)
      expect(y).toBeGreaterThanOrEqual(REPERES.sommet)
      expect(y).toBeLessThanOrEqual(REPERES.seuil)
    }
    expect(contour[0]).toEqual([REPERES.gauche, REPERES.seuil])
    expect(contour[contour.length - 1]).toEqual([REPERES.droite, REPERES.seuil])
    // Le sommet du cintre est sur la jointure.
    const plusHaut = contour.reduce((a, b) => (b[1] < a[1] ? b : a))
    expect(plusHaut).toEqual([REPERES.jointure, REPERES.sommet])
  })

  it('pose la jointure des vantaux entre les deux montants', () => {
    expect(OUVERTURE.gauche).toBeLessThan(OUVERTURE.milieu)
    expect(OUVERTURE.milieu).toBeLessThan(OUVERTURE.droite)
    // Deux vantaux de même largeur, à peu de chose près : la grille est symétrique.
    const ecart = Math.abs(OUVERTURE.milieu - OUVERTURE.gauche - (OUVERTURE.droite - OUVERTURE.milieu))
    expect(ecart).toBeLessThanOrEqual(6)
  })

  it('écrit un polygone lisible par clip-path', () => {
    expect(decoupeOuverture()).toMatch(/^polygon\((\d+(\.\d+)?% \d+(\.\d+)?%(, )?)+\)$/)
  })

  it('remplit le blanc avant que les vantaux ne s’arrêtent', () => {
    expect(TEMPS_PORTAIL.blancDebut).toBeLessThan(TEMPS_PORTAIL.blancPlein)
    expect(TEMPS_PORTAIL.blancPlein).toBeLessThan(TEMPS_PORTAIL.vantaux)
    expect(finOuverture()).toBeGreaterThan(TEMPS_PORTAIL.vantaux)
    // Le geste doit rester vif : moins de deux secondes du tap à la suite.
    expect(finOuverture()).toBeLessThan(2000)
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

  it('donne à chaque pose sa boucle où il parle et sa bouche fermée, dans la peinture', () => {
    for (const pose of Object.keys(POSES_MARCEL) as (keyof typeof POSES_MARCEL)[]) {
      const parole = paroleDeMarcel(pose)
      expect(existsSync(path.join(PUBLIC, parole.video)), parole.video).toBe(true)
      expect(existsSync(path.join(PUBLIC, parole.fermee)), parole.fermee).toBe(true)
      for (const boite of [parole.boiteVideo, parole.boiteBouche]) {
        expect(boite.gauche).toBeGreaterThanOrEqual(0)
        expect(boite.gauche + boite.largeur).toBeLessThan(100)
        expect(boite.haut + boite.hauteur).toBeLessThan(100)
      }
      // La bouche du repos est DANS la zone que la vidéo recouvre.
      expect(parole.boiteBouche.gauche).toBeGreaterThan(parole.boiteVideo.gauche)
      expect(parole.boiteBouche.haut).toBeGreaterThan(parole.boiteVideo.haut)
      // La pastille garde ses proportions quand la peinture change de taille.
      const ratio =
        (parole.boiteBouche.largeur * PEINTURE.largeur) /
        (parole.boiteBouche.hauteur * PEINTURE.hauteur)
      expect(ratio).toBeCloseTo(150 / 116, 1)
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

  it('garde le passage sous l’arche vif', () => {
    expect(TEMPS_PASSAGE.montee + TEMPS_PASSAGE.levee).toBeLessThan(1500)
  })
})
