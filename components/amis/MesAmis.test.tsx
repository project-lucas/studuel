import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import MesAmis from '@/components/amis/MesAmis'
import type { CoffreSemaine, JoueurAmi } from '@/lib/ligue'

// Le bloc est testé pour ce qu'il MONTRE : les actions serveur, le duel et
// l'ouverture du coffre ont leurs propres chemins, ici personne ne répond.
vi.mock('@/app/amis/actions', () => ({
  renameSquad: vi.fn(async () => ({ ok: false })),
  addFriendByCode: vi.fn(async () => ({ ok: true, message: 'Demande envoyée' })),
}))
vi.mock('@/components/amis/useDuelLaunch', () => ({
  useDuelLaunch: () => ({ launch: vi.fn(), launching: false }),
}))
vi.mock('@/components/amis/ligue/OuvrirCoffre', () => ({ default: () => null }))
// Le défi d'un ami et la fiche d'un joueur ont leurs propres chemins.
vi.mock('@/components/amis/DefiAmis', () => ({
  PanneauDefi: () => null,
}))
vi.mock('@/components/amis/FicheJoueur', () => ({ default: () => null }))
vi.mock('@/app/amis/defi-actions', () => ({ inviterAmiAuDefi: vi.fn(async () => ({ ok: false, raison: 'absent' })) }))
vi.mock('@/components/FriendQrButton', () => ({ default: () => null }))
vi.mock('@/components/ParrainageCard', () => ({
  default: () => <p>Carte de parrainage</p>,
}))

const joueur = (id: string, nom: string, xp: number, moi = false): JoueurAmi => ({
  id,
  nom,
  portrait: '',
  xp,
  echelon: 1,
  moi,
})

const MOI = joueur('moi', 'Sacha', 120, true)
const TROIS = [MOI, joueur('a', 'Léa', 140), joueur('b', 'Rayan', 50), joueur('c', 'Inès', 0)]

const coffre = (over: Partial<CoffreSemaine> = {}): CoffreSemaine => ({
  xpMoi: 120,
  nbAmis: 3,
  partAmis: 190,
  points: 310,
  ...over,
})

const rendre = (joueurs: JoueurAmi[], c: CoffreSemaine) =>
  render(
    <MesAmis
      joueurs={joueurs}
      coffre={c}
      coffresPrets={[]}
      coffreOuvrable
      finIso={null}
      maintenantIso="2026-10-01T12:00:00.000Z"
      onlineFriendIds={[]}
      myFriendCode="ABC123"
      squadName={null}
      canRenameSquad={false}
      referral={{ pending: 0, activated: 0, gemsEarned: 0, gemsRemaining: 600, capped: false }}
    />,
  )

afterEach(cleanup)

describe('MesAmis — le classement d’abord', () => {
  it('trois amis : ×1,3 en pastille, le classement, une ligne d’invitation', () => {
    rendre(TROIS, coffre())
    expect(screen.getByText('×1,3')).toBeTruthy()
    const classement = screen.getByRole('list', { name: /classés à l’XP/ })
    expect(classement.querySelectorAll('li')).toHaveLength(4)
    expect(screen.getByRole('button', { name: /Inviter un ami/ })).toBeTruthy()
    expect(screen.getByText(/3 sur 10/)).toBeTruthy()
  })

  it('sous ma ligne, ce qui manque pour doubler l’ami juste devant', () => {
    rendre(TROIS, coffre())
    expect(screen.getByText('20 XP pour doubler Léa')).toBeTruthy()
  })

  it('sans ami : ×1,0, pas de classement, et le bouton dit « mon premier ami »', () => {
    rendre([MOI], coffre({ nbAmis: 0, partAmis: 0, points: 120 }))
    expect(screen.getByText('×1,0')).toBeTruthy()
    expect(screen.getByRole('button', { name: /Ajouter mon premier ami/ })).toBeTruthy()
    // Pas de classement d'un seul joueur.
    expect(screen.queryByRole('list', { name: /classés à l’XP/ })).toBeNull()
  })

  it('la ligne d’invitation ouvre la fenêtre « Ajouter un ami »', () => {
    rendre(TROIS, coffre())
    expect(screen.queryByRole('dialog')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /Inviter un ami/ }))
    expect(screen.getByRole('dialog', { name: 'Ajouter un ami' })).toBeTruthy()
    expect(screen.getByText('Carte de parrainage')).toBeTruthy()
  })

  it('dix amis ou plus : le sommet, plus d’invitation', () => {
    const douze = [MOI, ...Array.from({ length: 12 }, (_, i) => joueur(`ami-${i}`, `Ami ${i}`, 10 * i))]
    rendre(douze, coffre({ nbAmis: 12 }))
    expect(screen.getByText('×2,0')).toBeTruthy()
    expect(screen.queryByRole('button', { name: /Inviter un ami/ })).toBeNull()
    expect(screen.getByText(/ton multiplicateur est au sommet/)).toBeTruthy()
  })

  it('le coffre dit ma part et celle de mes amis', () => {
    rendre(TROIS, coffre())
    expect(screen.getByText('Niveau 2')).toBeTruthy()
    expect(screen.getByText('310 / 450 XP')).toBeTruthy()
    expect(screen.getByText('Toi 120')).toBeTruthy()
    expect(screen.getByText('Tes amis 190')).toBeTruthy()
  })
})
