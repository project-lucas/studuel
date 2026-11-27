import { NextResponse } from 'next/server'
import { aRelire, lireEvenement, verifierSignature } from '@/lib/stripe/abonnement'
import { appliquerAbonnementStripe } from '@/lib/stripe/paiement-server'

// LE WEBHOOK STRIPE (27/11/2026) — `checkout.session.completed`,
// `customer.subscription.created/updated/deleted`, `invoice.payment_failed`,
// `invoice.paid`. Signature vérifiée à la main (STRIPE_WEBHOOK_SECRET), puis
// l'abonnement est RELU chez Stripe et appliqué par `abonnement_appliquer`
// (651) : un rejeu ou un désordre ne fait rien de faux.
//
// Réponses : 400 pour un appel non signé (Stripe ne rejoue pas), 500 quand une
// étape a raté et doit être rejouée (Stripe réessaie pendant trois jours),
// 200 sinon — y compris pour un événement ignoré.

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim()
  if (!secret) return NextResponse.json({ erreur: 'webhook non configuré' }, { status: 500 })

  const corps = await req.text()
  const ok = verifierSignature(corps, req.headers.get('stripe-signature'), secret, Math.floor(Date.now() / 1000))
  if (!ok) return NextResponse.json({ erreur: 'signature invalide' }, { status: 400 })

  const evt = lireEvenement(corps)
  if (!evt) return NextResponse.json({ erreur: 'événement illisible' }, { status: 400 })

  const cible = aRelire(evt)
  if (!cible) return NextResponse.json({ recu: true, traite: 'ignore' })

  try {
    const r = await appliquerAbonnementStripe(cible.abonnementId, cible.indiceUser)
    if (r.ok) return NextResponse.json({ recu: true, traite: 'applique', tier: r.tier })
    // Un abonnement sans utilisateur Studuel (créé à la main dans le tableau de
    // bord) ou qui n'en est pas un : rien à rejouer.
    if (r.raison === 'forme' || r.raison === 'sans-utilisateur') {
      console.warn(`[stripe] ${evt.type} ${cible.abonnementId} ignoré : ${r.raison}`)
      return NextResponse.json({ recu: true, traite: r.raison })
    }
    console.error(`[stripe] ${evt.type} ${cible.abonnementId} : ${r.raison} ${r.detail ?? ''}`)
    return NextResponse.json({ erreur: r.raison }, { status: 500 })
  } catch (e) {
    console.error(`[stripe] ${evt.type} : ${e instanceof Error ? e.message : String(e)}`)
    return NextResponse.json({ erreur: 'stripe' }, { status: 500 })
  }
}
