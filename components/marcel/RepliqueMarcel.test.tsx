import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import RepliqueMarcel, { MarcelLit } from './RepliqueMarcel'

// MARCEL QUI PARLE (19/11/2026) : une réponse qui vient d'arriver s'écrit mot
// à mot pendant que la tête parle ; une réponse relue s'affiche d'un coup. Le
// lecteur d'écran, lui, a toujours la réponse entière.

vi.mock('@/app/marcel/signalement-actions', () => ({ signalerReponseMarcel: vi.fn() }))
vi.mock('next/image', () => ({
  default: ({ src, alt, ...reste }: { src: string | { src: string }; alt: string } & React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === 'string' ? src : src.src} alt={alt} {...reste} />
  ),
}))

const TEXTE = 'Bonne question ! Le verbe avoir se conjugue ainsi au présent.'

function visible(container: HTMLElement): string {
  // ce que les yeux voient : la copie `aria-hidden` de la bulle (la tête est un <span>)
  return container.querySelector('div[aria-hidden="true"]')?.textContent ?? ''
}

afterEach(() => {
  vi.useRealTimers()
})

describe('RepliqueMarcel', () => {
  it('une réponse relue s’affiche d’un coup, Marcel se tait, « Signaler » est là', () => {
    const { container } = render(<RepliqueMarcel texte={TEXTE} question="Q" />)
    expect(visible(container)).toBe(TEXTE)
    expect(container.querySelector('[data-parle]')).toBeNull()
    expect(screen.getByRole('button', { name: /Signaler/ })).toBeTruthy()
  })

  it('une réponse qui arrive s’écrit mot à mot pendant qu’il parle, puis il se tait', () => {
    vi.useFakeTimers()
    const onAvance = vi.fn()
    const { container } = render(<RepliqueMarcel texte={TEXTE} question="Q" dire vivant onAvance={onAvance} />)

    expect(visible(container)).toBe('Bonne')
    expect(container.querySelector('[data-parle]')).not.toBeNull()
    expect(screen.queryByRole('button', { name: /Signaler/ })).toBeNull()

    act(() => {
      vi.advanceTimersByTime(300)
    })
    const enCours = visible(container)
    expect(enCours.length).toBeGreaterThan('Bonne'.length)
    expect(TEXTE.startsWith(enCours)).toBe(true)

    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(visible(container)).toBe(TEXTE)
    expect(container.querySelector('[data-parle]')).toBeNull()
    // il reste vivant (il cligne) une fois sa réponse dite
    expect(container.querySelector('[data-vivant]')).not.toBeNull()
    expect(screen.getByRole('button', { name: /Signaler/ })).toBeTruthy()
    expect(onAvance).toHaveBeenCalled()
  })

  it('le lecteur d’écran a la réponse entière dès son arrivée', () => {
    vi.useFakeTimers()
    const { container } = render(<RepliqueMarcel texte={TEXTE} question="Q" dire />)
    expect(container.querySelector('.sr-only')?.textContent).toBe(TEXTE)
  })
})

describe('MarcelLit', () => {
  it('annonce l’attente', () => {
    render(<MarcelLit />)
    expect(screen.getByRole('status').textContent).toMatch(/Marcel lit ta demande/)
  })
})
