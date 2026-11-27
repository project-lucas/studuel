// Le client minimal de l'API REST de Stripe, par fetch (pas de SDK) — même
// recette que Documents/monsieur-saucisse. SERVEUR SEULEMENT (suffixe -server).
//
// La version de l'API est FIGÉE : la forme des objets ne change pas sans nous
// (`current_period_end` sur l'abonnement, `subscription` sur la facture).
// La changer, c'est relire `lib/stripe/abonnement.ts`.

import type { OffreWebId } from './catalogue'
import { OFFRES_WEB } from './catalogue'

export const STRIPE_API_VERSION = '2024-06-20'
const API = 'https://api.stripe.com/v1'

export class StripeErreur extends Error {
  constructor(
    message: string,
    readonly statut: number,
    readonly code?: string,
  ) {
    super(message)
    this.name = 'StripeErreur'
  }
}

type Valeur = string | number | boolean | null | undefined | Valeur[] | { [cle: string]: Valeur }
export type Params = Record<string, Valeur>

function ajouter(sortie: URLSearchParams, cle: string, v: Valeur) {
  if (v === undefined || v === null) return
  if (Array.isArray(v)) v.forEach((x, i) => ajouter(sortie, `${cle}[${i}]`, x))
  else if (typeof v === 'object') for (const [k, x] of Object.entries(v)) ajouter(sortie, `${cle}[${k}]`, x)
  else sortie.append(cle, String(v))
}

/** Encode des paramètres imbriqués à la façon de Stripe : line_items[0][price]=price_… */
export function encoderParams(params: Params = {}): URLSearchParams {
  const sortie = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) ajouter(sortie, k, v)
  return sortie
}

/** Stripe est-il configuré sur ce serveur ? */
export function stripeConfigure(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim())
}

/** Les ids de prix déclarés dans l'environnement (STRIPE_PRICE_…). */
export function prixConfigures(): Partial<Record<OffreWebId, string>> {
  const sortie: Partial<Record<OffreWebId, string>> = {}
  for (const o of OFFRES_WEB) {
    const v = process.env[o.variablePrix]?.trim()
    if (v) sortie[o.id] = v
  }
  return sortie
}

export async function appelStripe<T>(
  methode: 'GET' | 'POST' | 'DELETE',
  chemin: string,
  params?: Params,
  options: { idempotence?: string; cle?: string } = {},
): Promise<T> {
  const cle = options.cle ?? process.env.STRIPE_SECRET_KEY?.trim()
  if (!cle) throw new StripeErreur('STRIPE_SECRET_KEY manque', 0, 'configuration')
  const corps = encoderParams(params).toString()
  const url = methode === 'GET' && corps ? `${API}${chemin}?${corps}` : `${API}${chemin}`
  const headers: Record<string, string> = {
    Authorization: `Bearer ${cle}`,
    'Stripe-Version': STRIPE_API_VERSION,
  }
  if (methode !== 'GET') headers['Content-Type'] = 'application/x-www-form-urlencoded'
  if (options.idempotence) headers['Idempotency-Key'] = options.idempotence

  let res: Response
  try {
    res = await fetch(url, {
      method: methode,
      headers,
      body: methode === 'GET' ? undefined : corps,
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    })
  } catch (e) {
    throw new StripeErreur(`Stripe injoignable : ${e instanceof Error ? e.message : String(e)}`, 0, 'reseau')
  }
  const donnees = (await res.json().catch(() => null)) as {
    error?: { message?: string; code?: string; type?: string }
  } | null
  if (!res.ok) {
    const err = donnees?.error
    throw new StripeErreur(err?.message ?? `Erreur Stripe ${res.status}`, res.status, err?.code ?? err?.type)
  }
  return donnees as T
}

export type Liste<T> = { data: T[]; has_more: boolean }
