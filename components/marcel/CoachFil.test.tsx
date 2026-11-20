import { describe, it, expect, vi, beforeEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import type { DemandeResult } from '@/app/marcel/actions'

// LE FIL — ce qui se passe entre le moment où l'élève appuie sur la flèche et
// celui où Marcel répond.
//
// Deux défauts possibles, et ils se voient tous les deux à l'écran :
//   · la question qui n'apparaît PAS tout de suite (on tape, tout disparaît, et
//     il ne se passe rien pendant trois secondes : on croit avoir raté le
//     bouton, et on renvoie) ;
//   · la question qui RESTE alors que le serveur a refusé (quota épuisé, panne)
//     — elle se lit alors comme un message perdu, sans réponse, pour toujours.

const demanderAMarcel = vi.fn<(...args: unknown[]) => Promise<DemandeResult>>()
const chargerConversation = vi.fn()

vi.mock('@/app/marcel/actions', () => ({
  demanderAMarcel: (...args: unknown[]) => demanderAMarcel(...args),
}))
vi.mock('@/app/marcel/conversations-actions', () => ({
  chargerConversation: (...args: unknown[]) => chargerConversation(...args),
}))
// L'accord avant l'IA (620) : donné, sauf dans le test qui dit le contraire.
const lireConsentementIa = vi.fn<() => Promise<boolean>>()
const repondreConsentementIa = vi.fn<(accepte: boolean) => Promise<{ ok: boolean }>>()
vi.mock('@/app/compte/ia-actions', () => ({
  lireConsentementIa: () => lireConsentementIa(),
  repondreConsentementIa: (accepte: boolean) => repondreConsentementIa(accepte),
}))

import { CoachFilProvider, useCoachFil } from '@/components/marcel/CoachFil'
import { oublierAccordIa } from '@/components/ia/ConsentementIa'

function Sonde() {
  const { id, messages, envoyer, rangeable } = useCoachFil()
  return (
    <div>
      <button type="button" onClick={() => void envoyer('Les fractions ?', 'maths')}>
        envoyer
      </button>
      <ul data-testid="fil">
        {messages.map((m) => (
          <li key={m.id}>{`${m.role} · ${m.texte}`}</li>
        ))}
      </ul>
      <p data-testid="id">{id ?? 'aucun'}</p>
      <p data-testid="rangeable">{rangeable ? 'oui' : 'non'}</p>
    </div>
  )
}

const lignes = () =>
  [...screen.getByTestId('fil').querySelectorAll('li')].map((li) => li.textContent)

beforeEach(() => {
  vi.clearAllMocks()
  oublierAccordIa()
  lireConsentementIa.mockResolvedValue(true)
  repondreConsentementIa.mockResolvedValue({ ok: true })
})

describe('le fil du coach', () => {
  it('affiche la question AVANT la réponse, puis la réponse', async () => {
    let repondre: (res: DemandeResult) => void = () => {}
    demanderAMarcel.mockReturnValue(
      new Promise<DemandeResult>((resolve) => {
        repondre = resolve
      }),
    )

    render(
      <CoachFilProvider>
        <Sonde />
      </CoachFilProvider>,
    )

    await act(async () => {
      screen.getByText('envoyer').click()
    })

    // Le serveur n'a pas encore répondu : la question est déjà là.
    expect(lignes()).toEqual(['eleve · Les fractions ?'])

    await act(async () => {
      repondre({
        ok: true,
        reponse: 'Commence par le dénominateur.',
        conversationId: 'fil-1',
        titre: 'Les fractions ?',
      })
    })

    expect(lignes()).toEqual([
      'eleve · Les fractions ?',
      'marcel · Commence par le dénominateur.',
    ])
    expect(screen.getByTestId('id').textContent).toBe('fil-1')
    // Le fil a un échange complet : il y a quelque chose à ranger dans le carnet.
    expect(screen.getByTestId('rangeable').textContent).toBe('oui')
  })

  it('retire la question quand le serveur refuse', async () => {
    demanderAMarcel.mockResolvedValue({ ok: false, quota: true })

    render(
      <CoachFilProvider>
        <Sonde />
      </CoachFilProvider>,
    )

    await act(async () => {
      screen.getByText('envoyer').click()
    })

    expect(lignes()).toEqual([])
    expect(screen.getByTestId('id').textContent).toBe('aucun')
  })

  it('rattache la deuxième question au fil ouvert par la première', async () => {
    demanderAMarcel.mockResolvedValue({
      ok: true,
      reponse: 'Commence par le dénominateur.',
      conversationId: 'fil-1',
    })

    render(
      <CoachFilProvider>
        <Sonde />
      </CoachFilProvider>,
    )

    await act(async () => {
      screen.getByText('envoyer').click()
    })
    await act(async () => {
      screen.getByText('envoyer').click()
    })

    // Sans ce rattachement, chaque question ouvrirait un fil neuf : l'historique
    // se remplirait de lignes d'un seul message, et « explique autrement »
    // n'aurait toujours aucun « quoi ».
    expect(demanderAMarcel).toHaveBeenNthCalledWith(1, 'Les fractions ?', 'maths', null, {
      mode: 'question',
      piece: null,
      forcer: false,
    })
    expect(demanderAMarcel).toHaveBeenNthCalledWith(
      2,
      'Les fractions ?',
      'maths',
      'fil-1',
      { mode: 'question', piece: null, forcer: false },
    )
  })

  it('ne garde pas une réponse vide (fil sans rien à ranger)', async () => {
    demanderAMarcel.mockResolvedValue({ ok: true, conversationId: 'fil-1' })

    render(
      <CoachFilProvider>
        <Sonde />
      </CoachFilProvider>,
    )

    await act(async () => {
      screen.getByText('envoyer').click()
    })

    expect(lignes()).toEqual([])
    expect(screen.getByTestId('rangeable').textContent).toBe('non')
  })
})

describe('l’accord avant l’IA (620)', () => {
  const monter = () =>
    render(
      <CoachFilProvider>
        <Sonde />
      </CoachFilProvider>,
    )

  it('sans accord : la feuille nomme les prestataires et leur pays, et rien ne part', async () => {
    lireConsentementIa.mockResolvedValue(false)
    monter()

    await act(async () => {
      screen.getByText('envoyer').click()
    })

    expect(screen.getByRole('dialog').textContent).toMatch(/DeepSeek — Chine/)
    expect(screen.getByRole('dialog').textContent).toMatch(/OpenAI — États-Unis/)
    expect(screen.getByRole('dialog').textContent).toMatch(/moins de 15 ans/)
    expect(demanderAMarcel).not.toHaveBeenCalled()
    expect(lignes()).toEqual([])
  })

  it('« Non merci » : rien n’est envoyé, rien n’est enregistré', async () => {
    lireConsentementIa.mockResolvedValue(false)
    monter()

    await act(async () => {
      screen.getByText('envoyer').click()
    })
    await act(async () => {
      screen.getByText('Non merci').click()
    })

    expect(repondreConsentementIa).not.toHaveBeenCalled()
    expect(demanderAMarcel).not.toHaveBeenCalled()
    expect(lignes()).toEqual([])
  })

  it('« J’accepte » : l’accord est enregistré, puis la question part', async () => {
    lireConsentementIa.mockResolvedValue(false)
    demanderAMarcel.mockResolvedValue({ ok: true, reponse: 'Une fraction, c’est un partage.', conversationId: 'c1' })
    monter()

    await act(async () => {
      screen.getByText('envoyer').click()
    })
    await act(async () => {
      screen.getByText('J’accepte').click()
    })

    expect(repondreConsentementIa).toHaveBeenCalledWith(true)
    expect(demanderAMarcel).toHaveBeenCalledTimes(1)
    expect(lignes()).toEqual(['eleve · Les fractions ?', 'marcel · Une fraction, c’est un partage.'])
  })
})
