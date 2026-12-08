import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'
import { EXEMPLES_DE_FIGURES } from './exemples'
import { CARTES, NOMS_DE_FIGURES, NOMS_DE_PLANCHES, ecrireNombre, ligneDeFigure, lireNombre, rendreFigure } from './figures'
import { aUneFigure, separerFigure } from './question'

type Chapitre = { titre: string; lecon: { cours: string }; questions: [string, ...unknown[]][] }
type Module = { slug: string; blocs: { niveaux: string[]; chapitres: Chapitre[] }[] }

const CONTENU = path.join(import.meta.dirname, '..', '..', 'scripts', 'contenu')
const FICHIERS = readdirSync(CONTENU).filter((f) => /-(cp|ce1|ce2|cm1|cm2|primaire)(-[a-z])?\.mjs$/.test(f))

describe('les figures du primaire', () => {
  it('chaque exemple se dessine, et chaque figure a son exemple', () => {
    for (const e of EXEMPLES_DE_FIGURES) expect(rendreFigure(e), e).toBeTruthy()
    const vues = new Set(EXEMPLES_DE_FIGURES.map((e) => e.split(' ')[0]))
    expect(NOMS_DE_FIGURES.filter((n) => !vues.has(n))).toEqual([])
    expect(NOMS_DE_PLANCHES.filter((n) => !EXEMPLES_DE_FIGURES.includes(`planche ${n}`))).toEqual([])
  })

  it('chaque carte a son image', () => {
    const dossier = path.join(import.meta.dirname, '..', '..', 'public', 'images', 'primaire', 'cartes')
    expect(CARTES.filter((c) => !existsSync(path.join(dossier, `${c}.webp`)))).toEqual([])
  })

  it('une figure mal écrite rend null, jamais une erreur', () => {
    for (const e of ['', 'licorne 3', 'fraction disque 3/0', 'droite 5 2 1', 'horloge midi', 'blocs 0', null, undefined])
      expect(rendreFigure(e)).toBeNull()
  })

  it('écrit les nombres de l’école', () => {
    expect(lireNombre('3/4')).toBe(0.75)
    expect(lireNombre('2,5')).toBe(2.5)
    expect(ecrireNombre(0.5)).toBe('0,5')
    expect(ecrireNombre(1000000).replace(/\s/g, ' ')).toBe('1 000 000')
    expect(rendreFigure('droite 0 1000000 100000 : 700000')?.replace(/\s/g, ' ')).toContain('>700 000<')
  })

  it('le texte d’une figure est échappé', () => {
    expect(rendreFigure('phrase [<b>Tom</b>|sujet] dort.')).not.toContain('<b>Tom')
  })

  it.each(FICHIERS)('%s : toutes les figures se dessinent', async (f) => {
    const mod = (await import(/* @vite-ignore */ pathToFileURL(path.join(CONTENU, f)).href)).default as Module
    const ratees: string[] = []
    for (const ch of mod.blocs.flatMap((b) => b.chapitres)) {
      for (const l of ch.lecon.cours.split('\n')) {
        const fig = ligneDeFigure(l)
        if (fig && !rendreFigure(fig)) ratees.push(`${ch.titre} : ${fig}`)
      }
      for (const [q] of ch.questions) if (aUneFigure(q) && !rendreFigure(separerFigure(q).figure)) ratees.push(`${ch.titre} : ${q}`)
    }
    expect(ratees).toEqual([])
  })
})
