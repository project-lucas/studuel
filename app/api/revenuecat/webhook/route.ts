import { NextResponse } from 'next/server'
import { autorisationValide, lireEvenementRevenueCat } from '@/lib/revenuecat/abonne'
import { appliquerAbonneRevenueCat } from '@/lib/revenuecat/revenuecat-server'

// LE WEBHOOK REVENUECAT (27/11/2026) — achats, renouvellements, résiliations,
// remboursements et transferts de Studuel+ sur l'App Store. L'en-tête
// `Authorization` doit porter REVENUECAT_WEBHOOK_SECRET (saisi tel quel dans
// le tableau de bord de RevenueCat) ; puis chaque compte touché est RELU chez
// RevenueCat et appliqué par `abonnement_appliquer` (651) : un rejeu ou un
// désordre ne fait rien de faux.
//
// Réponses : 401 pour un appel non autorisé, 500 quand une étape a raté et
// doit être rejouée (RevenueCat réessaie plusieurs fois), 200 sinon — y
// compris pour un événement sans compte Studuel ou un compte supprimé.

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const secret = process.env.REVENUECAT_WEBHOOK_SECRET?.trim()
  if (!secret) return NextResponse.json({ erreur: 'webhook non configuré' }, { status: 500 })
  if (!autorisationValide(req.headers.get('authorization'), secret)) {
    return NextResponse.json({ erreur: 'non autorisé' }, { status: 401 })
  }

  const evt = lireEvenementRevenueCat(await req.text())
  if (!evt) return NextResponse.json({ erreur: 'événement illisible' }, { status: 400 })
  if (evt.type === 'TEST' || evt.userIds.length === 0) {
    return NextResponse.json({ recu: true, traite: 'ignore' })
  }

  let echec = false
  for (const userId of evt.userIds) {
    try {
      const r = await appliquerAbonneRevenueCat(userId)
      if (!r.ok && r.raison !== 'sans-profil') {
        echec = true
        console.error(`[revenuecat] ${evt.type} ${userId} : ${r.raison} ${r.detail ?? ''}`)
      }
    } catch (e) {
      echec = true
      console.error(`[revenuecat] ${evt.type} ${userId} : ${e instanceof Error ? e.message : String(e)}`)
    }
  }
  if (echec) return NextResponse.json({ erreur: 'à rejouer' }, { status: 500 })
  return NextResponse.json({ recu: true, traite: 'applique', comptes: evt.userIds.length })
}
