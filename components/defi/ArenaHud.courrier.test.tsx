import { describe, it, expect, vi, afterEach } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import ArenaHud, { type OrbItem } from './ArenaHud'
import { poserNonLusCourrier } from '@/components/courrier/store'

// LE COURRIER DANS LE BURGER DE L'ARÈNE (19/11/2026, Lucas : « nous avions un
// icône lettre qui devrait être ici, dans le burger, avec une pastille rouge
// si une invitation a été reçue par un ami »). L'enveloppe flottante ne se
// montre plus sur l'arène ; l'entrée « Courrier » du menu porte le compte des
// non-lus (défis d'amis compris), et ce dû remonte sur le burger fermé.

vi.mock('@/lib/sounds', () => ({ sfx: { tap: vi.fn() } }))
vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: { children: React.ReactNode; href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))
vi.mock('next/image', () => ({
  default: ({ src, alt, ...reste }: { src: string; alt: string } & React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} {...reste} />
  ),
}))

const MENU: OrbItem[] = [
  { id: 'ligue', label: 'Ligue', href: '/amis' },
  { id: 'courrier', label: 'Courrier', image: '/images/courrier/enveloppe.webp', pastilleCourrier: true, href: '/courrier' },
]

afterEach(() => {
  act(() => poserNonLusCourrier(null))
})

describe('le courrier dans le menu de l’arène', () => {
  it('sans lettre non lue, ni pastille sur l’entrée ni dû sur le burger', () => {
    render(<ArenaHud menuItems={MENU} />)
    const burger = screen.getByRole('button', { name: /Menu de l’arène/ })
    expect(burger.getAttribute('aria-label')).not.toMatch(/à voir/)
    fireEvent.click(burger)
    const entree = screen.getByRole('link', { name: /Courrier/ })
    expect(within(entree).queryByText(/^\d+$/)).toBeNull()
  })

  it('une invitation d’ami reçue : pastille corail sur l’entrée, dû sur le burger fermé', () => {
    render(<ArenaHud menuItems={MENU} />)
    act(() => poserNonLusCourrier(3))
    const burger = screen.getByRole('button', { name: /Menu de l’arène/ })
    expect(burger.getAttribute('aria-label')).toMatch(/1 à voir/)
    fireEvent.click(burger)
    const entree = screen.getByRole('link', { name: /Courrier/ })
    expect(entree.getAttribute('href')).toBe('/courrier')
    expect(within(entree).getByText('3')).toBeTruthy()
  })
})
