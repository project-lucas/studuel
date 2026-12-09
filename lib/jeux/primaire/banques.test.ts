import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { PANNEAUX_DESSINES } from '@/components/jeux/primaire/Dessins'
import { banquePrimaire, cranUltime, ultimePrimaire } from '@/lib/jeux/primaire/banques'
import { gouttesPour, melange, PEINTURES } from '@/lib/jeux/primaire/couleurs'
import { formatPrimaire, JEUX_PRIMAIRE, plancherDuJeu, plancherPrimaire, ultimePrimaireParams } from '@/lib/jeux/primaire/formats'
import { imageJeu } from '@/lib/jeux/primaire/images'
import { jugerRythme } from '@/lib/jeux/primaire/musique'
import { jugerDoigt, PLANCHES_PRIMAIRE } from '@/lib/jeux/primaire/planches'
import type { Carte, Manche } from '@/lib/jeux/primaire/types'
import { poolSizeFor } from '@/lib/jeux/formats'
import type { PalierLevel } from '@/lib/jeux/paliers'

const CRANS = [1, 2, 3, 4, 5, 6, 8] as const
const GRAINES = Array.from({ length: 12 }, (_, i) => `g${i}`)
const cle = (c: Carte) => JSON.stringify([c.texte, c.image, c.couleur, c.panneau])
const public_ = (src: string) => path.join(process.cwd(), 'public', src)

function verifierCarte(c: Carte, ou: string) {
  expect(c.texte || c.image || c.couleur || c.panneau, `${ou} : carte vide`).toBeTruthy()
  if (c.image) {
    const src = imageJeu(c.image)
    expect(src, `${ou} : image ${c.image}`).not.toBeNull()
    expect(existsSync(public_(src!)), `${ou} : ${src}`).toBe(true)
  }
  if (c.panneau) expect(PANNEAUX_DESSINES, ou).toContain(c.panneau)
  if (c.couleur) expect(PEINTURES[c.couleur], `${ou} : ${c.couleur}`).toBeDefined()
}

/** Une somme se fait-elle avec ces pièces, sans en poser plus de vingt-quatre ? */
function payable(cible: number, tiroir: readonly number[]): boolean {
  let reste = cible
  let pieces = 0
  for (const v of [...tiroir].sort((a, b) => b - a)) {
    pieces += Math.floor(reste / v)
    reste %= v
  }
  return reste === 0 && pieces <= 24
}

function verifier(m: Manche, ou: string) {
  expect(m.consigne.length, ou).toBeGreaterThan(0)
  expect(`${m.consigne}${m.explication ?? ''}`, ou).not.toMatch(/undefined|NaN|null/)
  switch (m.type) {
    case 'choix':
      if (m.modele) verifierCarte(m.modele, ou)
      m.cartes.forEach((c) => verifierCarte(c, ou))
      expect(m.cartes.length, ou).toBeGreaterThanOrEqual(2)
      expect(m.cartes[m.bonne], ou).toBeDefined()
      if (m.affichage !== 'phrase') expect(new Set(m.cartes.map(cle)).size, `${ou} : ${m.cartes.map(cle)}`).toBe(m.cartes.length)
      break
    case 'tri':
      verifierCarte(m.carte, ou)
      expect(m.paniers[m.bonne], ou).toBeDefined()
      expect(new Set(m.paniers).size, ou).toBe(m.paniers.length)
      expect(m.paniers.length, ou).toBeLessThanOrEqual(4)
      break
    case 'monnaie':
      m.articles.forEach((a) => verifierCarte({ image: a.image }, ou))
      expect(m.cible, ou).toBeGreaterThan(0)
      expect(payable(m.cible, m.tiroir), `${ou} : ${m.cible} avec ${m.tiroir}`).toBe(true)
      break
    case 'lettres': {
      if (m.image) verifierCarte({ image: m.image }, ou)
      expect(m.solution.join(''), ou).toBe(m.mot)
      const reste = [...m.tuiles]
      for (const x of m.solution) {
        expect(reste, `${ou} : ${m.mot}`).toContain(x)
        reste.splice(reste.indexOf(x), 1)
      }
      if (m.phrase) expect(m.phrase.split('___').length, `${ou} : ${m.phrase}`).toBe(2)
      break
    }
    case 'ordre':
      m.cartes.forEach((c) => verifierCarte(c, ou))
      expect([...m.melange].sort((a, b) => a - b), ou).toEqual(m.cartes.map((_, i) => i))
      expect(m.cartes.length, ou).toBeGreaterThanOrEqual(2)
      break
    case 'zone': {
      const c = PLANCHES_PRIMAIRE[m.planche].cibles[m.cible]
      expect(c, `${ou} : ${m.planche}/${m.cible}`).toBeDefined()
      // Une capitale se donne dans la consigne ; le pays, lui, se dit à la correction.
      expect(m.consigne.startsWith('Capitale') ? m.explication : m.consigne, ou).toContain(c.nom.replace(/^(le|les|un|une|la) /, ''))
      break
    }
    case 'couleurs': {
      const n = gouttesPour(m.cible, m.pots)
      const faisable = m.pots.some((a) => m.pots.some((b) => a !== b && (n === 2 ? melange([a, b]) === m.cible : m.pots.some((c) => c !== a && c !== b && melange([a, b, c]) === m.cible))))
      expect(faisable, `${ou} : ${m.cible} avec ${m.pots}`).toBe(true)
      break
    }
    case 'rythme':
      expect(m.son.notes.length, ou).toBeGreaterThan(1)
      break
    case 'memory': {
      const faces = m.paires.flatMap((p) => [p.a, p.b])
      faces.forEach((c) => verifierCarte(c, ou))
      expect([...m.melange].sort((a, b) => a - b), ou).toEqual(faces.map((_, i) => i))
      // Deux cartes identiques rendraient une paire juste… jugée fausse.
      expect(new Set(m.paires.map((p) => cle(p.a))).size, ou).toBe(m.paires.length)
      expect(new Set(m.paires.map((p) => cle(p.b))).size, ou).toBe(m.paires.length)
    }
  }
}

describe('les banques du primaire', () => {
  it.each(JEUX_PRIMAIRE)('%s : des manches jouables à tous les crans', (id) => {
    const banque = banquePrimaire(id)!
    for (const cran of CRANS) {
      for (const g of GRAINES) {
        const manches = banque(g, 12, cran)
        expect(manches.length, `${id} cran ${cran}`).toBeGreaterThanOrEqual(1)
        manches.forEach((m, i) => verifier(m, `${id} cran ${cran} ${g} n°${i}`))
      }
      // Une même graine, une même partie.
      expect(banque('x', 8, cran)).toEqual(banque('x', 8, cran))
    }
  })

  it.each(JEUX_PRIMAIRE)('%s : une partie ne se répète pas', (id) => {
    for (const palier of [1, 2, 3, 4, 5] as PalierLevel[]) {
      const f = formatPrimaire(id, palier)!
      if (f.params.mechanic !== 'expedition') throw new Error('expédition attendue')
      const stops = f.params.expedition.stops
      const manches = banquePrimaire(id)!('partie', poolSizeFor(f), palier).slice(0, stops)
      expect(manches.length, `${id} palier ${palier}`).toBe(stops)
      const vues = new Set(manches.map((m) => JSON.stringify(m.type === 'choix' ? [m.consigne, m.modele, m.ecoute, m.son, m.cartes[m.bonne]] : m)))
      // Une ou deux répétitions au plus, quand le programme du cran tient en peu de choses.
      expect(vues.size, `${id} palier ${palier}`).toBeGreaterThanOrEqual(Math.ceil(stops * 0.5))
    }
  })

  it('l’épreuve ultime s’échauffe en CM2, puis reste au collège', () => {
    expect([0, 1, 2, 3].map(cranUltime)).toEqual([5, 6, 6, 7])
    const [, un, deux] = ultimePrimaire('frise-primaire', 'u', 2)
    expect(un.map((m) => m.consigne)).not.toEqual(deux.map((m) => m.consigne))
  })

  it('au collège, la carte rejoint les capitales et l’écoute rejoint la traduction', () => {
    const lieux = ultimePrimaire('pointe-carte', 'u', 3).slice(1).flat()
    expect(lieux.some((m) => /^Capitale : .+ Touche le pays !$/.test(m.consigne))).toBe(true)
    expect(lieux.some((m) => /^Touche /.test(m.consigne))).toBe(true)
    const mots = ultimePrimaire('ecoute-touche', 'u', 2).slice(1).flat()
    expect(mots.some((m) => m.consigne === 'Écoute et traduis')).toBe(true)
    expect(mots.some((m) => m.consigne === 'Écoute et touche')).toBe(true)
  })

  it('finit au collège : l’épreuve ultime a des manches à chaque niveau', () => {
    for (const id of JEUX_PRIMAIRE) {
      const niveaux = ultimePrimaire(id, 'u', ultimePrimaireParams(id).perLevel)
      expect(niveaux.length, id).toBeGreaterThanOrEqual(12)
      for (const n of niveaux) expect(n.length, id).toBeGreaterThanOrEqual(ultimePrimaireParams(id).perLevel)
    }
  })
})

describe('les règles de l’âge', () => {
  it('ne pose aucun chrono au CP ni au CE1', () => {
    for (const id of JEUX_PRIMAIRE) {
      for (const p of [1, 2] as const) {
        const f = formatPrimaire(id, p)!
        expect(f.params.mechanic === 'expedition' && f.params.expedition.questionSeconds, id).toBeNull()
      }
    }
  })

  it('ouvre à chaque classe son palier', () => {
    expect(['CP', 'CE1', 'CE2', 'CM1', 'CM2'].map((c) => plancherPrimaire(c))).toEqual([1, 2, 3, 4, 5])
    expect(plancherDuJeu('memory', 'CE2')).toBe(3)
    expect(plancherDuJeu('capitales', 'CM2')).toBe(1)
  })
})

describe('les planches à toucher', () => {
  it('trouve chaque cible sous son épingle, et jamais hors de l’image', () => {
    for (const [nom, p] of Object.entries(PLANCHES_PRIMAIRE)) {
      expect(existsSync(public_(p.image)), p.image).toBe(true)
      const [x0, y0, w, h] = p.vue
      for (const [id, c] of Object.entries(p.cibles)) {
        const [x, y] = c.ancre
        expect(x >= x0 && x <= x0 + w && y >= y0 && y <= y0 + h, `${nom}/${id} hors cadre`).toBe(true)
      }
    }
    for (const id of ['tete', 'coude', 'genou']) {
      const [x, y] = PLANCHES_PRIMAIRE.enfant.cibles[id].ancre
      expect(jugerDoigt('enfant', id, x, y)).toBe('bon')
    }
    const [x, y] = PLANCHES_PRIMAIRE.enfant.cibles.pied.ancre
    expect(jugerDoigt('enfant', 'tete', x, y)).toBe('rate')
    expect(jugerDoigt('enfant', 'tete', -400, -400)).toBe('vide')
  })
})

describe('le rythme', () => {
  it('juge les écarts, pas la vitesse', () => {
    expect(jugerRythme([0, 500, 1000], [100, 590, 1110])).toBe(true)
    expect(jugerRythme([0, 500, 1000], [0, 400, 800])).toBe(true)
    expect(jugerRythme([0, 500, 750, 1000], [0, 250, 750, 1000])).toBe(false)
    expect(jugerRythme([0, 500, 1000], [0, 500])).toBe(false)
  })
})

describe('les mélanges', () => {
  it('connaît les couleurs de la peinture, dans les deux sens', () => {
    expect(melange(['bleu', 'jaune'])).toBe('vert')
    expect(melange(['jaune', 'bleu'])).toBe('vert')
    expect(melange(['rouge'])).toBe('rouge')
  })
})
