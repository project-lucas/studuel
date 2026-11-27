/**
 * Prépare le compte Stripe de Studuel pour Studuel+ sur le web — même recette
 * que Documents/monsieur-saucisse : un produit, ses trois prix (mensuel,
 * annuel, Bourse élève), la configuration du portail client et l'endpoint du
 * webhook (SITE_URL/api/stripe/webhook). Puis affiche les lignes à recopier
 * dans les variables de Vercel.
 *
 * Idempotent : relancé, il retrouve ce qu'il a déjà créé (produit
 * `studuel_plus`, prix par lookup_key, portail par métadonnée, webhook par
 * adresse) au lieu de le recréer.
 *
 *   STRIPE_SECRET_KEY=sk_test_… npm run stripe:setup            (mode test, en premier)
 *   STRIPE_SECRET_KEY=sk_live_… npm run stripe:setup -- --live  (mode réel : refusé sans --live)
 *
 * SITE_URL (par défaut https://studuel.app) donne l'adresse du site. La clé
 * n'est JAMAIS affichée ni écrite nulle part par ce script.
 *
 * Le catalogue (montants, essai, lookup_key) vient de lib/stripe/catalogue.ts,
 * lu tel quel par Node (types effacés) : un seul endroit pour les prix.
 */
import { OFFRES_WEB, PRODUIT_STRIPE, EVENEMENTS_WEBHOOK, CHEMIN_WEBHOOK, eurosDe } from '../lib/stripe/catalogue.ts'

const API = 'https://api.stripe.com/v1'
const STRIPE_API_VERSION = '2024-06-20'

const cle = process.env.STRIPE_SECRET_KEY?.trim()
if (!cle) {
  console.error('STRIPE_SECRET_KEY manque. Exemple (Git Bash) : STRIPE_SECRET_KEY=sk_test_… npm run stripe:setup')
  process.exit(1)
}
const reel = /^(sk|rk)_live_/.test(cle)
if (reel && !process.argv.includes('--live')) {
  console.error("C'est une clé du mode réel. Relance avec -- --live pour confirmer (et fais d'abord un essai en mode test).")
  process.exit(1)
}
const site = (process.env.SITE_URL?.trim() || 'https://studuel.app').replace(/\/+$/, '')

function ajouter(sortie, k, v) {
  if (v === undefined || v === null) return
  if (Array.isArray(v)) v.forEach((x, i) => ajouter(sortie, `${k}[${i}]`, x))
  else if (typeof v === 'object') for (const [c, x] of Object.entries(v)) ajouter(sortie, `${k}[${c}]`, x)
  else sortie.append(k, String(v))
}

async function stripe(methode, chemin, params = {}) {
  const corps = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) ajouter(corps, k, v)
  const q = corps.toString()
  const res = await fetch(methode === 'GET' && q ? `${API}${chemin}?${q}` : `${API}${chemin}`, {
    method: methode,
    headers: {
      Authorization: `Bearer ${cle}`,
      'Stripe-Version': STRIPE_API_VERSION,
      ...(methode === 'GET' ? {} : { 'Content-Type': 'application/x-www-form-urlencoded' }),
    },
    body: methode === 'GET' ? undefined : q,
  })
  const json = await res.json().catch(() => null)
  if (!res.ok) {
    const e = new Error(json?.error?.message ?? `Erreur Stripe ${res.status}`)
    e.statut = res.status
    throw e
  }
  return json
}

async function produit() {
  try {
    const p = await stripe('GET', `/products/${PRODUIT_STRIPE}`)
    if (!p.active) await stripe('POST', `/products/${PRODUIT_STRIPE}`, { active: true })
    console.log(`Produit : ${PRODUIT_STRIPE} (déjà là)`)
  } catch (e) {
    if (e.statut !== 404) throw e
    await stripe('POST', '/products', {
      id: PRODUIT_STRIPE,
      name: 'Studuel+',
      description: 'Marcel, le mode examen, les annales et la rente de gemmes de Studuel, sans engagement.',
      statement_descriptor: 'STUDUEL',
      metadata: { studuel_offre: 'plus' },
    })
    console.log(`Produit : ${PRODUIT_STRIPE} (créé)`)
  }
}

async function prix() {
  const existants = await stripe('GET', '/prices', {
    active: true,
    limit: 20,
    lookup_keys: OFFRES_WEB.map((o) => o.lookupKey),
  })
  const ids = {}
  for (const o of OFFRES_WEB) {
    const deja = existants.data.find((p) => p.lookup_key === o.lookupKey)
    const parMois = o.intervalle === 'month' ? 'par mois' : 'par an'
    if (deja && deja.unit_amount === o.montantCentimes && deja.currency === 'eur' && deja.recurring?.interval === o.intervalle) {
      ids[o.variablePrix] = deja.id
      console.log(`Prix ${o.nom} : ${eurosDe(o.montantCentimes)} ${parMois} (déjà là)`)
      continue
    }
    // Un prix Stripe ne change pas de montant : s'il diffère du code, un nouveau
    // prix prend la lookup_key. Les abonnés en cours gardent l'ancien prix.
    if (deja) console.warn(`Prix ${o.nom} : l'ancien montant ne correspond plus, un nouveau prix le remplace.`)
    const cree = await stripe('POST', '/prices', {
      product: PRODUIT_STRIPE,
      currency: 'eur',
      unit_amount: o.montantCentimes,
      tax_behavior: 'inclusive',
      recurring: { interval: o.intervalle },
      lookup_key: o.lookupKey,
      transfer_lookup_key: deja ? true : undefined,
      nickname: o.nom,
      metadata: { studuel_offre: o.id },
    })
    ids[o.variablePrix] = cree.id
    console.log(`Prix ${o.nom} : ${eurosDe(o.montantCentimes)} ${parMois} (créé)`)
  }
  return ids
}

async function portail() {
  const params = {
    business_profile: {
      headline: 'Studuel+ : ton abonnement',
      privacy_policy_url: `${site}/confidentialite`,
      terms_of_service_url: `${site}/cgu#achats`,
    },
    default_return_url: `${site}/compte`,
    features: {
      invoice_history: { enabled: true },
      payment_method_update: { enabled: true },
      customer_update: { enabled: true, allowed_updates: ['name', 'address'] },
      subscription_cancel: { enabled: true, mode: 'at_period_end', proration_behavior: 'none' },
      subscription_update: { enabled: false },
    },
    metadata: { studuel_portail: 'plus' },
  }
  const liste = await stripe('GET', '/billing_portal/configurations', { limit: 100 })
  const deja = liste.data.find((c) => c.metadata?.studuel_portail === 'plus')
  if (deja) {
    await stripe('POST', `/billing_portal/configurations/${deja.id}`, params)
    console.log('Portail client : configuration mise à jour')
    return deja.id
  }
  const cree = await stripe('POST', '/billing_portal/configurations', params)
  console.log('Portail client : configuration créée')
  return cree.id
}

async function webhook() {
  const url = `${site}${CHEMIN_WEBHOOK}`
  if (!url.startsWith('https://')) {
    console.log(
      "Webhook : SITE_URL n'est pas en https, aucun endpoint créé. En local, la CLI Stripe :\n" +
        `  stripe listen --forward-to localhost:3000${CHEMIN_WEBHOOK}  (elle affiche son propre secret whsec_…)`,
    )
    return null
  }
  const params = {
    enabled_events: [...EVENEMENTS_WEBHOOK],
    description: 'Studuel+ : paiement, renouvellement, impayé, résiliation',
    metadata: { studuel_webhook: 'plus' },
  }
  const liste = await stripe('GET', '/webhook_endpoints', { limit: 100 })
  for (const autre of liste.data.filter((w) => w.metadata?.studuel_webhook === 'plus' && w.url !== url)) {
    console.warn(`Webhook : un ancien endpoint (${autre.id}) vise ${autre.url} ; à supprimer dans le tableau de bord s'il ne sert plus.`)
  }
  const deja = liste.data.find((w) => w.url === url)
  if (deja) {
    await stripe('POST', `/webhook_endpoints/${deja.id}`, { ...params, disabled: false })
    console.log(`Webhook : endpoint déjà là (${deja.id}), événements mis à jour`)
    return { secret: null }
  }
  const cree = await stripe('POST', '/webhook_endpoints', { ...params, url, api_version: STRIPE_API_VERSION })
  console.log(`Webhook : endpoint créé (${cree.id})`)
  return { secret: cree.secret ?? null }
}

async function main() {
  console.log(`Stripe, mode ${reel ? 'RÉEL' : 'test'} · site ${site}\n`)
  await produit()
  const ids = await prix()
  const conf = await portail()
  const wh = await webhook()

  const lignes = [...Object.entries(ids).map(([k, v]) => `${k}=${v}`), `STRIPE_PORTAL_CONFIGURATION=${conf}`, `SITE_URL=${site}`]
  if (wh?.secret) lignes.push(`STRIPE_WEBHOOK_SECRET=${wh.secret}`)
  console.log(`\nÀ recopier dans Vercel (Settings > Environment Variables, ${reel ? 'Production' : 'Preview / Development'}) :\n`)
  for (const l of lignes) console.log(`  ${l}`)
  console.log('\n  + STRIPE_SECRET_KEY (la clé passée à ce script) et SUPABASE_SERVICE_ROLE_KEY (déjà là pour les notifications).')
  if (wh?.secret) {
    console.log(
      "\n  STRIPE_WEBHOOK_SECRET n'est affiché qu'à la création de l'endpoint : recopie-le maintenant.\n" +
        '  Perdu, il se relit dans le tableau de bord (Développeurs > Webhooks > l’endpoint > Révéler).',
    )
  } else if (wh) {
    console.log("\n  STRIPE_WEBHOOK_SECRET : l'endpoint existait déjà, son secret n'est pas réaffiché (tableau de bord > Webhooks > Révéler).")
  }
  console.log(`
À régler une fois dans le tableau de bord Stripe :
  - Paramètres > Détails publics : CGV ${site}/cgu#achats et confidentialité ${site}/confidentialite.
  - Paramètres > E-mails clients : « Paiements réussis » et « Remboursements » cochés ; Billing : envoi des factures.
  - Billing > Récupération : Smart Retries, puis « annuler l'abonnement » après le dernier essai.`)
}

main().catch((e) => {
  console.error(`\nÉchec : ${e instanceof Error ? e.message : String(e)}`)
  process.exit(1)
})
