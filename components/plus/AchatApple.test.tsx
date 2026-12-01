import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import AchatApple from './AchatApple'
import { PorteAchatsApple } from '@/components/canal/AchatsApple'

// STUDUEL+ PAR L'APP STORE (27/11/2026) : l'écran d'achat de l'app iPhone doit
// porter tout ce que la règle 3.1.2 d'Apple demande — montant et période, essai,
// renouvellement automatique, où résilier, conditions, confidentialité,
// « Restaurer mes achats » — et rien sans l'extension d'achat de la coque.

const remplacer = vi.fn()

vi.mock('next/link', () => ({
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))
vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: vi.fn(), push: vi.fn(), replace: remplacer }),
}))
vi.mock('@/app/plus/apple-actions', () => ({
  synchroniserAchatsApple: vi.fn().mockResolvedValue({ statut: 'ok', abonne: true }),
}))

const intro = { price: 0, priceString: '0,00 €', cycles: 1, periodUnit: 'WEEK', periodNumberOfUnits: 1 }
const paquet = (id: string, produit: string, prix: string, periode: string) => ({
  identifier: id,
  presentedOfferingContext: { offeringIdentifier: 'default' },
  product: { identifier: produit, priceString: prix, subscriptionPeriod: periode, introPrice: intro },
})

function poserCoque(avecAchat: boolean) {
  const purchases = {
    isConfigured: vi.fn().mockResolvedValue({ isConfigured: false }),
    configure: vi.fn().mockResolvedValue(undefined),
    getOfferings: vi.fn().mockResolvedValue({
      current: {
        availablePackages: [
          paquet('$rc_monthly', 'app.studuel.plus.mensuel', '9,99 €', 'P1M'),
          paquet('$rc_annual', 'app.studuel.plus.annuel', '47,99 €', 'P1Y'),
        ],
      },
    }),
    checkTrialOrIntroductoryPriceEligibility: vi.fn().mockResolvedValue({}),
    purchasePackage: vi.fn(),
    restorePurchases: vi.fn(),
  }
  ;(window as unknown as { Capacitor: unknown }).Capacitor = {
    isNativePlatform: () => true,
    getPlatform: () => 'ios',
    Plugins: avecAchat ? { Purchases: purchases } : {},
  }
}

afterEach(() => {
  delete (window as unknown as { Capacitor?: unknown }).Capacitor
  remplacer.mockClear()
})

describe('AchatApple — le choix et l’achat de Studuel+ sur iPhone', () => {
  it('montre les formules de l’App Store, l’annuel d’abord, avec les mentions d’Apple', async () => {
    poserCoque(true)
    render(<AchatApple cle="appl_test" userId="u1" />)
    expect(await screen.findByText('Choisis ta formule')).toBeTruthy()

    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(2)
    expect(radios[0].getAttribute('aria-checked')).toBe('true')
    expect(radios[0].textContent).toContain('47,99 €')
    expect(radios[1].textContent).toContain('9,99 €')

    expect(screen.getByRole('button', { name: /Commencer l’essai gratuit/ })).toBeTruthy()
    const mentions = screen.getByText(/renouvelle automatiquement/)
    expect(mentions.textContent).toContain('47,99 € par an')
    expect(mentions.textContent).toContain('24 heures')
    expect(document.querySelector('a[href="/cgu"]')).not.toBeNull()
    expect(document.querySelector('a[href="/confidentialite"]')).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Restaurer mes achats' })).toBeTruthy()
  })

  it('sans l’extension d’achat, ne montre aucune formule', async () => {
    poserCoque(false)
    render(<AchatApple cle="appl_test" userId="u1" />)
    expect(await screen.findByText(/L’App Store ne répond pas/)).toBeTruthy()
    expect(screen.queryAllByRole('radio')).toHaveLength(0)
  })
})

describe('PorteAchatsApple — la page de l’offre dans l’app iPhone', () => {
  it('s’ouvre quand la coque sait vendre', () => {
    poserCoque(true)
    render(
      <PorteAchatsApple>
        <p>Offre</p>
      </PorteAchatsApple>,
    )
    expect(screen.getByText('Offre')).toBeTruthy()
    expect(remplacer).not.toHaveBeenCalled()
  })

  it('renvoie à « Moi » dans une coque d’avant l’achat intégré', async () => {
    poserCoque(false)
    render(
      <PorteAchatsApple>
        <p>Offre</p>
      </PorteAchatsApple>,
    )
    expect(screen.queryByText('Offre')).toBeNull()
    await waitFor(() => expect(remplacer).toHaveBeenCalledWith('/moi'))
  })
})
