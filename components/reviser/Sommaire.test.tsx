import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import Sommaire from '@/components/reviser/Sommaire'
import type { ChapterRow } from '@/lib/subject-template'

// Déplier une fiche demande ses supports au serveur : ici, personne ne répond.
// Les supports d'une fiche se lisent par la route /api/reviser/supports
// (12/10/2026) : une réponse vide suffit au sommaire.
const fetchMock = vi.fn<(url: string) => Promise<{ ok: boolean; json: () => Promise<never[]> }>>(
  async () => ({ ok: true, json: async () => [] }),
)
vi.stubGlobal('fetch', fetchMock)

const prefetch = vi.fn()
vi.mock('next/navigation', () => ({
  useRouter: () => ({ prefetch }),
}))

const fiche = (
  id: string,
  title: string,
  theme: string | null,
  over: Partial<ChapterRow> = {},
): ChapterRow => ({
  id,
  position: 1,
  title,
  status: 'non_commence',
  value: 0,
  crowns: 0,
  href: `/reviser/maths/${id}`,
  examHint: null,
  minutes: 6,
  theme,
  discipline: null,
  aQuiz: true,
  quizTeste: false,
  xpRestant: 135,
  suite: { genre: 'cours', label: 'Cours', href: `/reviser/maths/${id}/lecon/cours` },
  ...over,
})

const maths = [
  fiche('a', 'Les puissances', 'Nombres et calculs', {
    status: 'complete',
    value: 1,
    crowns: 3,
    xpRestant: 0,
    suite: { genre: 'revoir', label: 'Revoir', href: '/reviser/maths/a/lecon/cours' },
  }),
  fiche('b', 'Les fonctions affines', 'Fonctions', {
    status: 'en_cours',
    value: 0.5,
    crowns: 1,
    xpRestant: 100,
    suite: { genre: 'quiz', label: 'Quiz', href: '/test/quiz-b' },
  }),
  fiche('c', 'Les probabilités', 'Fonctions'),
  fiche('d', 'Utiliser le théorème de Thalès', 'Espace et géométrie'),
  fiche('e', 'Triangles semblables', 'Espace et géométrie'),
]

const rendre = (
  chapters: ChapterRow[] = maths,
  props: Partial<React.ComponentProps<typeof Sommaire>> = {},
) =>
  render(
    <Sommaire
      chapters={chapters}
      resume={null}
      subjectSlug="maths"
      subjectName="Maths"
      grade="3e"
      {...props}
    />,
  )

/** Les titres des thèmes, dans l'ordre de l'écran. */
const themes = () =>
  screen
    .getAllByRole('button', { expanded: undefined })
    .filter((b) => b.getAttribute('aria-controls')?.startsWith('theme-'))
    .map((b) => b.textContent)
const theme = (titre: string) =>
  screen
    .getAllByRole('button')
    .find((b) => b.getAttribute('aria-controls')?.startsWith('theme-') && b.textContent?.includes(titre))!

beforeEach(() => {
  window.localStorage.clear()
  prefetch.mockClear()
})

describe('Sommaire — les fiches se lisent tout de suite', () => {
  it('le thème de la fiche à reprendre est déjà ouvert, les autres fermés', () => {
    rendre()
    expect(theme('Fonctions')).toHaveAttribute('aria-expanded', 'true')
    expect(theme('Nombres et calculs')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Les fonctions affines')).toBeInTheDocument()
    expect(screen.queryByText('Les puissances')).not.toBeInTheDocument()
  })

  it('chaque fiche porte un « + » qui la déplie, et le dit (12/10/2026)', () => {
    rendre()
    const plus = screen.getByRole('button', { name: 'Déplier — Les probabilités' })
    expect(plus).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(plus)
    expect(screen.getByRole('button', { name: 'Replier — Les probabilités' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    // Plus de pilule « Cours » ni de lien direct sur la ligne.
    expect(screen.queryByRole('link', { name: /^Cours — / })).not.toBeInTheDocument()
  })

  it('la fiche à reprendre porte le seul rond plein, et dit ce qu’elle rapporte', () => {
    rendre()
    expect(screen.getByRole('button', { name: 'Déplier — Les fonctions affines' })).toHaveAttribute(
      'data-suite',
    )
    expect(screen.getByRole('button', { name: 'Déplier — Les probabilités' })).not.toHaveAttribute(
      'data-suite',
    )
    expect(screen.getByText('+100 XP')).toBeInTheDocument()
  })

  it('une fiche sans leçon garde son « + » : elle se déplie et dit qu’elle est vide', () => {
    rendre([fiche('a', 'Vide', 'T1', { suite: null }), fiche('b', 'Pleine', 'T2')])
    expect(screen.getByRole('button', { name: 'Déplier — Vide' })).toBeInTheDocument()
  })

  it('les supports se préparent à l’intention : la fiche à reprendre d’abord, puis celle qu’on touche, une seule fois', () => {
    fetchMock.mockClear()
    rendre()
    // La fiche à reprendre (b) part dès l'affichage.
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(String(fetchMock.mock.calls[0][0])).toContain('fiche=b')
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Déplier — Les probabilités' }))
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(String(fetchMock.mock.calls[1][0])).toContain('matiere=maths&fiche=c')
    // Le tap qui suit ne redemande rien.
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Déplier — Les probabilités' }))
    fireEvent.click(screen.getByRole('button', { name: 'Déplier — Les probabilités' }))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})

describe('Sommaire — les thèmes', () => {
  it('un thème s’ouvre SUR PLACE, sans refermer les autres', () => {
    const onTheme = vi.fn()
    rendre(maths, { onTheme })
    fireEvent.click(theme('Espace et géométrie'))
    expect(theme('Espace et géométrie')).toHaveAttribute('aria-expanded', 'true')
    expect(theme('Fonctions')).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Triangles semblables')).toBeInTheDocument()
    expect(onTheme).toHaveBeenLastCalledWith('Espace et géométrie')
  })

  it('le replier le dit à la page', () => {
    const onTheme = vi.fn()
    rendre(maths, { onTheme })
    fireEvent.click(theme('Fonctions'))
    expect(theme('Fonctions')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Les fonctions affines')).not.toBeInTheDocument()
    expect(onTheme).toHaveBeenLastCalledWith(null)
  })

  it('le thème demandé par l’adresse est ouvert à l’arrivée', () => {
    rendre(maths, { themeOuvert: 'Espace et géométrie' })
    expect(theme('Espace et géométrie')).toHaveAttribute('aria-expanded', 'true')
    expect(theme('Fonctions')).toHaveAttribute('aria-expanded', 'false')
  })

  it('un contrôle annoncé fait passer son thème en tête, ouvert et cerclé', () => {
    rendre(
      maths.map((c) =>
        c.id === 'd'
          ? { ...c, examHint: { label: 'Contrôle dans 3 jours', proximity: 'soon' as const } }
          : c,
      ),
    )
    expect(themes()[0]).toContain('Espace et géométrie')
    expect(theme('Espace et géométrie')).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: 'Espace et géométrie' })).toHaveAttribute('data-presse')
    expect(screen.getAllByText(/Contrôle dans 3 jours/).length).toBeGreaterThan(0)
  })

  it('l’étoile épingle un thème en tête, et s’en souvient', () => {
    const { unmount } = rendre()
    fireEvent.click(screen.getByRole('button', { name: 'Mettre « Espace et géométrie » en favori' }))
    expect(themes()[0]).toContain('Espace et géométrie')
    unmount()
    rendre()
    expect(themes()[0]).toContain('Espace et géométrie')
  })

  it('le titre d’un thème n’est jamais coupé, si long soit-il', () => {
    const long = 'Vivre en société, participer à la société — Dénoncer les travers de la société'
    rendre([fiche('a', 'Fiche', long), fiche('b', 'Autre', 'Second thème')])
    // Le titre est écrit deux fois quand le thème a sa scène peinte (01/12/2026) :
    // sur la scène, et en `sr-only` dans le bouton. Les deux, entiers.
    const titres = screen.getAllByText(long)
    expect(titres.length).toBeGreaterThan(0)
    for (const t of titres) expect(t).toHaveTextContent(long)
  })

  it('le quiz du chapitre dit ce qu’il reste à tester tant qu’il est fermé', () => {
    rendre()
    expect(screen.getByText(/Encore 2 fiches à tester/)).toBeInTheDocument()
  })

  it('il s’ouvre quand chaque fiche a été testée', () => {
    rendre(maths.map((c) => ({ ...c, quizTeste: true })))
    expect(screen.getByRole('link', { name: 'Quiz du chapitre' })).toHaveAttribute(
      'href',
      expect.stringContaining('/reviser/examen-blanc'),
    )
  })
})

describe('Sommaire — une fiche se déplie', () => {
  it('toucher la ligne montre ses supports, sans quitter la liste', async () => {
    rendre()
    // La ligne d'abord, puis son « + » : les deux déplient la même fiche.
    const ligne = screen.getAllByRole('button', { name: /Les probabilités/ })[0]
    expect(ligne).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(ligne)
    expect(ligne).toHaveAttribute('aria-expanded', 'true')
    expect(await screen.findByText('Cette fiche n’a pas encore de contenu.')).toBeInTheDocument()
  })
})

describe('Sommaire — la recherche amarrée', () => {
  const beaucoup = Array.from({ length: 9 }, (_, i) =>
    fiche(`f${i}`, i === 7 ? 'Le théorème de Pythagore' : `Fiche numéro ${i}`, i < 5 ? 'Thème un' : 'Thème deux', {
      position: i + 1,
    }),
  )

  it('sous huit fiches, il n’y a rien à chercher', () => {
    rendre()
    expect(screen.queryByRole('button', { name: /Chercher/ })).not.toBeInTheDocument()
  })

  it('sans rayons, la rangée entière est le champ', () => {
    rendre(beaucoup)
    fireEvent.click(screen.getByRole('button', { name: 'Chercher une fiche…' }))
    expect(screen.getByRole('textbox', { name: 'Chercher dans Maths' })).toHaveFocus()
  })

  it('avec des rayons, la loupe est à côté d’eux', () => {
    rendre(beaucoup, { rayons: <nav aria-label="Les rayons du cours">rayons</nav> })
    expect(screen.getByRole('navigation', { name: 'Les rayons du cours' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Chercher dans Maths' })).toBeInTheDocument()
  })

  it('elle trouve une fiche fermée dans son thème, la nomme et garde son bouton', () => {
    rendre(beaucoup)
    fireEvent.click(screen.getByRole('button', { name: 'Chercher une fiche…' }))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'pythagore' } })
    expect(screen.getByRole('status')).toHaveTextContent('1 fiche trouvée')
    const resultats = screen.getByRole('region', { name: 'Résultats de la recherche' })
    expect(within(resultats).getByText('Le théorème de Pythagore')).toBeInTheDocument()
    expect(within(resultats).getByText('Thème deux')).toBeInTheDocument()
    expect(
      within(resultats).getByRole('button', { name: 'Déplier — Le théorème de Pythagore' }),
    ).toBeInTheDocument()
  })

  it('rien trouvé : elle le dit ; fermée : le sommaire revient', () => {
    rendre(beaucoup)
    fireEvent.click(screen.getByRole('button', { name: 'Chercher une fiche…' }))
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'zzz' } })
    expect(screen.getByRole('status')).toHaveTextContent('Rien pour « zzz »')
    fireEvent.click(screen.getByRole('button', { name: 'Fermer la recherche' }))
    expect(theme('Thème un')).toBeInTheDocument()
  })
})

describe('Sommaire — un programme qui n’est pas rangé', () => {
  const notions = ['La conscience', 'Le bonheur', 'La liberté'].map((titre, i) =>
    fiche(`n${i}`, titre, null, { position: i + 1 }),
  )

  it('une liste à plat : la même ligne, le même bouton, pas de thème à ouvrir', () => {
    rendre(notions)
    expect(screen.getByText('Le bonheur')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Déplier — Le bonheur' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /favori/ })).not.toBeInTheDocument()
  })

  it('les fiches sont numérotées… sauf en philosophie, dont les notions n’ont pas d’ordre', () => {
    const { unmount } = rendre(notions)
    expect(screen.getAllByRole('button', { name: /La liberté/ })[0]).toHaveTextContent('3')
    unmount()
    rendre(notions, { subjectSlug: 'philosophie' })
    expect(screen.getAllByRole('button', { name: /La liberté/ })[0]).not.toHaveTextContent('3')
  })

  it('un programme vide le dit', () => {
    rendre([])
    expect(screen.getByText('Le programme de Maths en 3e arrive bientôt.')).toBeInTheDocument()
  })
})
