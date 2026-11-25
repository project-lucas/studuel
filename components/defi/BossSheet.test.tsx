import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import BossSheet, { Taniere } from './BossSheet'
import { bossById, FALLBACK_BOSS } from '@/lib/bosses'
import type { TraqueCard } from '@/lib/traque'

// LA TRAQUE EN TANIÈRES (13/10/2026, maquette « B » choisie par Lucas), puis
// L'AFFICHE du gardien (25/10/2026, « Le jeu vivant » § C).
//
// Ce que ces tests gardent :
//   1. chaque gardien est posé sur SA SCÈNE, et son nom se lit toujours (plus
//      de « ??? » : l'étiquette le disait déjà) ;
//   2. la tanière du jour est un AVIS DE RECHERCHE : bandeau « Recherché »,
//      « Il part dans … », trois gestes cochés par la jauge avec un « Aller »
//      vers Réviser filtré sur la matière, la récompense en or ;
//   3. le gardien débusqué se cercle d'or, compte ses minutes et propose
//      « Défier » — sans gestes, c'est fait ; les autres renvoient RÉVISER ;
//   4. celui du jour reste en lumière ; depuis la 576, un gardien INDISPONIBLE
//      (pas son jour) est une ombre barrée d'un ruban, sans jauge ni affiche,
//      et dit quand il revient ;
//   5. le premier bloc est le gardien le plus proche d'être défié (le débusqué,
//      sinon le pourcentage le plus haut) — « pour éviter le scrolling » ;
//   6. sans gardien, l'invitation à réviser.

vi.mock('@/lib/sounds', () => ({
  sfx: { tap: vi.fn() },
}))
vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode
    href: string
  } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))
vi.mock('next/image', () => ({
  default: ({
    src,
    alt,
    fill,
    ...reste
  }: { src: string; alt: string; fill?: boolean } & React.ImgHTMLAttributes<HTMLImageElement>) => {
    void fill
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...reste} />
  },
}))

function carte(
  bossId: string,
  subject: string,
  subjectSlug: string,
  points: number,
  extra: Partial<TraqueCard> = {},
): TraqueCard {
  const boss = bossById(bossId) ?? FALLBACK_BOSS
  const percent = Math.min(100, points)
  return {
    boss,
    subject,
    subjectSlug,
    status: 'traque',
    points,
    ratio: percent / 100,
    percent,
    rank: 1,
    attempts: 0,
    enChasse: false,
    backOn: 'mercredi',
    remainingMs: 0,
    endsAt: null,
    hint: '',
    xp: 30,
    gemmes: 5,
    ...extra,
  }
}

const nox = () =>
  carte('nox', "l'Ombre du Bulletin", '', 0, {
    status: 'indisponible',
    enChasse: false,
    backOn: 'dimanche',
    hint: 'Revient dimanche',
    xp: 90,
    gemmes: 20,
  })
const atlas = () => carte('chronos', 'HGGSP', 'hggsp', 50, { enChasse: true, backOn: null })
const plasma = () => carte('plasma', 'Physique-Chimie', 'physique-chimie', 20, { enChasse: true, backOn: null })
const grammatork = () =>
  carte('grammatork', 'Français', 'francais', 100, {
    status: 'debusque',
    rank: 2,
    remainingMs: 42 * 60_000,
    endsAt: Date.now() + 42 * 60_000,
    backOn: null,
    xp: 60,
  })

// La scène est la première image de la carte (l'éclair d'XP en est une autre).
const scene = (article: HTMLElement) =>
  within(article).getAllByRole('presentation', { hidden: true })[0]
const gestes = (article: HTMLElement) => within(article).getByRole('list', { name: /Trois gestes/ })

describe('BossSheet — les tanières', () => {
  it('pose chaque gardien sur sa scène, nom lisible, en avis de recherche', () => {
    render(<BossSheet cards={[atlas()]} />)
    const article = screen.getByRole('article')
    expect(within(article).getByText('Atlas')).toBeTruthy()
    expect(scene(article).getAttribute('src')).toBe('/images/boss/atlas-prof-v4-scene.webp')
    // Le bandeau parchemin, le rang tamponné, le compte à rebours du jour.
    expect(within(article).getByText('Recherché')).toBeTruthy()
    expect(within(article).getByText('aujourd’hui seulement')).toBeTruthy()
    expect(within(article).getByText('Rang I')).toBeTruthy()
    expect(within(article).getByText(/Il part dans/)).toBeTruthy()
    expect(within(article).getByRole('progressbar').getAttribute('aria-valuenow')).toBe('50')
    // Il rôde, et c'est son jour : en pleine lumière, pas encore défiable.
    expect(article.hasAttribute('data-ombre')).toBe(false)
    expect(article.hasAttribute('data-libre')).toBe(false)
    expect(within(article).getByRole('link', { name: 'Réviser l’HGGSP' }).getAttribute('href')).toBe(
      '/reviser/hggsp',
    )
    expect(within(article).queryByText(/Indisponible/)).toBeNull()
    // La bannière ne porte que le nom : ni épithète ni matière sur la scène.
    expect(within(article).queryByText(/Cartographe Fantôme/)).toBeNull()
  })

  it('les trois gestes : cochés par la jauge, un « Aller » vers Réviser filtré pour ce qui reste', () => {
    render(<Taniere card={atlas()} now={Date.now()} />)
    const article = screen.getByRole('article')
    const liste = gestes(article)
    const lignes = within(liste).getAllByRole('listitem')
    expect(lignes.map((l) => l.textContent)).toEqual([
      'Lire 1 cours — fait+15 %',
      'Finir 1 quiz — fait+25 %',
      'Réviser 13 cartes+52 %Aller',
    ])
    // À 50 %, cours et quiz sont tenus pour faits : plus de bouton ; il reste les cartes.
    expect(within(liste).queryByRole('link', { name: 'Lire 1 cours : aller' })).toBeNull()
    expect(within(liste).getByRole('link', { name: 'Réviser 13 cartes : aller' }).getAttribute('href')).toBe(
      '/reviser/revoir?matiere=hggsp',
    )
  })

  it('à 20 %, le cours est coché, le quiz et les cartes attendent avec leur bouton', () => {
    render(<Taniere card={plasma()} now={Date.now()} />)
    const liste = gestes(screen.getByRole('article'))
    expect(within(liste).getByRole('link', { name: 'Finir 1 quiz : aller' }).getAttribute('href')).toBe(
      '/reviser/physique-chimie',
    )
    expect(within(liste).getByRole('link', { name: 'Réviser 15 cartes : aller' }).getAttribute('href')).toBe(
      '/reviser/revoir?matiere=physique-chimie',
    )
    expect(within(liste).getAllByRole('link')).toHaveLength(2)
  })

  it('un gardien débusqué : cerclé d’or, « Débusqué », ses minutes, « Défier » — plus de gestes', () => {
    render(<BossSheet cards={[grammatork()]} />)
    const article = screen.getByRole('article')
    expect(article.hasAttribute('data-libre')).toBe(true)
    expect(article.hasAttribute('data-ombre')).toBe(false)
    expect(within(article).getByText('Débusqué')).toBeTruthy()
    expect(within(article).getByText('à battre maintenant')).toBeTruthy()
    expect(within(article).getByText('Rang II')).toBeTruthy()
    expect(within(article).getByText(/Il disparaît dans 42 min/)).toBeTruthy()
    expect(within(article).queryByRole('list', { name: /Trois gestes/ })).toBeNull()
    expect(
      within(article).getByRole('link', { name: 'Défier Grammatork' }).getAttribute('href'),
    ).toBe('/defi/traque/grammatork')
    expect(within(article).getByLabelText('60 XP et 5 gemmes en cas de victoire')).toBeTruthy()
  })

  it('un gardien INDISPONIBLE (pas son jour) : ruban sur la scène, ombre, ni jauge ni affiche, revient tel jour', () => {
    render(
      <BossSheet
        cards={[
          carte('grammatork', 'Français', 'francais', 0, {
            status: 'indisponible',
            enChasse: false,
            backOn: 'mardi',
            hint: 'Revient mardi',
          }),
        ]}
      />,
    )
    const article = screen.getByRole('article')
    expect(article.hasAttribute('data-libre')).toBe(false)
    expect(article.hasAttribute('data-ombre')).toBe(true)
    expect(article.hasAttribute('data-repos')).toBe(true)
    expect(within(article).getByText('Indisponible aujourd’hui')).toBeTruthy()
    expect(within(article).getByText(/Revient mardi/)).toBeTruthy()
    expect(within(article).queryByText('Recherché')).toBeNull()
    expect(within(article).queryByText(/Il part dans/)).toBeNull()
    expect(within(article).queryByRole('progressbar')).toBeNull()
    expect(within(article).queryByRole('list', { name: /Trois gestes/ })).toBeNull()
    expect(within(article).queryByRole('link', { name: /Défier/ })).toBeNull()
    expect(within(article).getByRole('link', { name: 'Réviser le français' })).toBeTruthy()
    // Le gain s'éteint avec lui.
    expect(within(article).getByLabelText('30 XP et 5 gemmes en cas de victoire').hasAttribute('data-or')).toBe(false)
  })

  it('le gardien du jour reste en pleine lumière, son gain en or et en grand', () => {
    render(<BossSheet cards={[plasma()]} />)
    const article = screen.getByRole('article')
    expect(article.hasAttribute('data-ombre')).toBe(false)
    expect(article.hasAttribute('data-repos')).toBe(false)
    expect(within(article).queryByText(/Indisponible/)).toBeNull()
    // Le gain est doré ce jour-là ; les icônes disent les unités.
    const gains = within(article).getByLabelText('30 XP et 5 gemmes en cas de victoire')
    expect(gains.hasAttribute('data-or')).toBe(true)
    expect(gains.textContent).toBe('305')
  })

  it('un gardien recouché sous les yeux de l’élève : la feuille épurée renvoie réviser, l’affiche le dit', () => {
    render(
      <BossSheet
        cards={[
          carte('bigben', 'Anglais', 'anglais', 100, {
            status: 'debusque',
            remainingMs: 0,
            endsAt: Date.now() - 60_000,
          }),
        ]}
      />,
    )
    const article = screen.getByRole('article')
    expect(article.hasAttribute('data-libre')).toBe(false)
    // Feuille de l'accueil épurée (19/11/2026) : la barre et les récompenses.
    expect(within(article).queryByText(/s’est recouché/)).toBeNull()
    expect(within(article).queryByRole('list', { name: /Trois gestes/ })).toBeNull()
    expect(within(article).getByRole('link', { name: 'Réviser l’anglais' })).toBeTruthy()
  })

  it('l’affiche complète d’un gardien recouché le dit', () => {
    render(
      <Taniere
        card={carte('bigben', 'Anglais', 'anglais', 100, {
          status: 'debusque',
          remainingMs: 0,
          endsAt: Date.now() - 60_000,
        })}
        now={Date.now()}
      />,
    )
    expect(screen.getByText(/s’est recouché — sa jauge repart de la moitié/)).toBeTruthy()
  })

  it('recouché plus tôt dans la journée : encore recherché, la jauge à la moitié, les gestes qui restent', () => {
    render(
      <Taniere
        card={carte('bigben', 'Anglais', 'anglais', 50, { status: 'expire', enChasse: true, backOn: null })}
        now={Date.now()}
      />,
    )
    const article = screen.getByRole('article')
    expect(within(article).getByText('Recherché')).toBeTruthy()
    expect(within(article).getByText(/s’est recouché — sa jauge repart de la moitié/)).toBeTruthy()
    expect(within(article).getByRole('progressbar').getAttribute('aria-valuenow')).toBe('50')
    expect(within(gestes(article)).getByRole('link', { name: 'Réviser 13 cartes : aller' })).toBeTruthy()
    expect(within(article).getByLabelText('30 XP et 5 gemmes en cas de victoire').hasAttribute('data-or')).toBe(true)
  })

  it('range le gardien le plus proche d’être défié en premier', () => {
    render(<BossSheet cards={[atlas(), plasma(), nox(), grammatork()]} />)
    const noms = screen
      .getAllByRole('article')
      .map((a) => within(a).getByRole('heading', { level: 3 }).textContent)
    // Le sorti, puis les gardiens du jour par jauge, puis l'indisponible en queue.
    expect(noms).toEqual(['Grammatork', 'Atlas', 'Dr Plasma', 'Le Proviseur'])
  })

  it('la feuille de l’accueil est épurée : la jauge et les récompenses, ni gestes ni rang suivant (19/11/2026)', () => {
    render(<BossSheet cards={[atlas()]} />)
    const article = screen.getByRole('article')
    expect(within(article).getByRole('progressbar')).toBeTruthy()
    expect(within(article).getByLabelText('30 XP et 5 gemmes en cas de victoire')).toBeTruthy()
    expect(within(article).queryByRole('list', { name: /Trois gestes/ })).toBeNull()
    expect(within(article).queryByText(/passe au Rang II/)).toBeNull()
  })

  it('chaque jour de la barre porte le visage de son gardien, le sceau le week-end', () => {
    render(<BossSheet cards={[atlas(), plasma(), grammatork()]} />)
    const nav = screen.getByRole('navigation', { name: /Jours de chasse de la semaine/i })
    expect(within(nav).getByRole('button', { name: /^Mardi.*: Dr Plasma, Grammatork$|^Mardi.*: Grammatork, Dr Plasma$/ })).toBeTruthy()
    expect(within(nav).getByRole('button', { name: /^Samedi.*tous les gardiens/ })).toBeTruthy()
    expect(within(nav).getByRole('button', { name: /^Lundi/ }).hasAttribute('data-vide')).toBe(true)
  })

  it('sans gardien, invite à réviser', () => {
    render(<BossSheet cards={[]} />)
    expect(screen.getByText('Aucun gardien en vue')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Aller réviser' }).getAttribute('href')).toBe('/reviser')
  })

  it('affiche les 7 jours de la semaine (Lundi à Dimanche) avec le jour actuel actif par défaut et filtre au clic', () => {
    // Un LUNDI figé : le jour d'aujourd'hui montre aussi les gardiens en chasse,
    // le test échouait donc chaque mardi et chaque mercredi.
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-23T10:00:00Z'))
    render(<BossSheet cards={[atlas(), plasma(), nox(), grammatork()]} />)
    const nav = screen.getByRole('navigation', { name: /Jours de chasse de la semaine/i })
    const boutonsJours = within(nav).getAllByRole('button')
    expect(boutonsJours).toHaveLength(7)

    // Un seul bouton est pressé par défaut (celui d'aujourd'hui).
    const actifs = boutonsJours.filter((b) => b.getAttribute('aria-pressed') === 'true')
    expect(actifs).toHaveLength(1)
    expect(actifs[0].getAttribute('aria-label')).toContain('aujourd’hui')

    // En cliquant sur Mardi (index 1 : Grammatork + Dr Plasma), seuls ces gardiens sont affichés.
    const boutonMardi = within(nav).getByRole('button', { name: /^Mardi/ })
    fireEvent.click(boutonMardi)
    expect(boutonMardi.getAttribute('aria-pressed')).toBe('true')
    const nomsMardi = screen
      .getAllByRole('article')
      .map((a) => within(a).getByRole('heading', { level: 3 }).textContent)
    expect(nomsMardi).toEqual(['Grammatork', 'Dr Plasma'])

    // En cliquant sur Mercredi (index 2 : Atlas), seul Atlas est affiché.
    const boutonMercredi = within(nav).getByRole('button', { name: /^Mercredi/ })
    fireEvent.click(boutonMercredi)
    const nomsMercredi = screen
      .getAllByRole('article')
      .map((a) => within(a).getByRole('heading', { level: 3 }).textContent)
    expect(nomsMercredi).toEqual(['Atlas'])
    vi.useRealTimers()
  })
})

describe('L’affiche dans la porte Boss du dossier de matière (01/11/2026)', () => {
  it('les gestes du dossier et « Réviser » ouvrent la porte Programme, sur place', () => {
    const versProgramme = vi.fn()
    render(<Taniere card={plasma()} now={Date.now()} versProgramme={versProgramme} />)
    const article = screen.getByRole('article')
    // « Finir 1 quiz » est un bouton (le cours, à 20 points, est coché) ; les cartes gardent leur lien.
    fireEvent.click(within(article).getByRole('button', { name: 'Finir 1 quiz : aller' }))
    fireEvent.click(within(article).getByRole('button', { name: 'Réviser la physique-chimie' }))
    expect(versProgramme).toHaveBeenCalledTimes(2)
    expect(within(article).getByRole('link', { name: /cartes : aller/ }).getAttribute('href')).toBe(
      '/reviser/revoir?matiere=physique-chimie',
    )
  })

  it('dit le rang qu’il prend vaincu, sans titre au-dessus du gain', () => {
    render(<Taniere card={plasma()} now={Date.now()} versProgramme={() => {}} />)
    expect(screen.queryByText(/Pourquoi l’affronter/)).toBeNull()
    expect(screen.getByText(/passe au Rang II : plus coriace, mieux payé/)).toBeTruthy()
  })
})
