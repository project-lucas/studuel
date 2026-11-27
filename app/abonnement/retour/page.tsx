import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Crown } from 'lucide-react'
import { getCurrentUser } from '@/lib/supabase/user'
import { idDe } from '@/lib/stripe/abonnement'
import { appelStripe, stripeConfigure } from '@/lib/stripe/stripe-server'
import { appliquerAbonnementStripe } from '@/lib/stripe/paiement-server'

export const metadata = { title: 'Studuel+ — Studuel' }
export const dynamic = 'force-dynamic'

// LE RETOUR DU PAIEMENT STRIPE (27/11/2026). Le webhook fait foi ; cette page
// est le FILET : elle relit la session, vérifie qu'elle appartient bien à
// l'élève connecté, et applique l'abonnement tout de suite (rejouable) pour
// qu'il ne voie pas « gratuit » en attendant le webhook.

type Session = {
  id: string
  status?: string
  mode?: string
  client_reference_id?: string | null
  subscription?: unknown
}

type Etat = 'ouvert' | 'attente' | 'inconnu'

async function lireRetour(sessionId: string, userId: string): Promise<Etat> {
  if (!stripeConfigure() || !/^cs_[A-Za-z0-9_]{8,200}$/.test(sessionId)) return 'inconnu'
  try {
    const s = await appelStripe<Session>('GET', `/checkout/sessions/${encodeURIComponent(sessionId)}`)
    if (s.client_reference_id !== userId || s.mode !== 'subscription') return 'inconnu'
    if (s.status !== 'complete') return 'attente'
    const sub = idDe(s.subscription)
    if (!sub) return 'attente'
    const r = await appliquerAbonnementStripe(sub, userId)
    return r.ok && r.tier !== 'free' ? 'ouvert' : 'attente'
  } catch {
    return 'attente'
  }
}

export default async function RetourPaiement({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const { session_id } = await searchParams
  const etat = session_id ? await lireRetour(session_id, user.id) : 'inconnu'

  const texte: Record<Etat, { titre: string; phrase: string }> = {
    ouvert: {
      titre: 'Bienvenue dans Studuel+ !',
      phrase:
        'Ton abonnement est actif sur ton compte. Tu le retrouves partout où tu te connectes, dans l’app comme sur le site. Un reçu part par e-mail.',
    },
    attente: {
      titre: 'Paiement reçu, on ouvre ton accès',
      phrase:
        'La confirmation arrive dans quelques instants. Si Studuel+ n’apparaît pas d’ici quelques minutes, écris-nous à contact@studuel.app.',
    },
    inconnu: {
      titre: 'Aucun paiement à confirmer',
      phrase: 'Rien n’a été débité. Tu peux reprendre ton abonnement depuis la page Studuel+.',
    },
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-10">
      <div className="carte p-6 text-center">
        <Crown className="mx-auto size-10 text-highlight" aria-hidden="true" />
        <h1 className="mt-3 font-heading text-2xl font-extrabold">{texte[etat].titre}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{texte[etat].phrase}</p>
        <div className="mt-5 flex flex-col gap-2">
          <Link
            href={etat === 'inconnu' ? '/plus' : '/defi'}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-4 font-extrabold text-primary-foreground"
          >
            {etat === 'inconnu' ? 'Voir Studuel+' : 'C’est parti'}
          </Link>
          <Link href="/compte" className="py-2 text-sm font-medium text-primary underline underline-offset-4">
            Mon compte
          </Link>
        </div>
      </div>
    </main>
  )
}
