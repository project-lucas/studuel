import { AwsClient } from 'aws4fetch'
import { configR2, urlObjetR2 } from '@/lib/fiches/r2'
import { estNomDeScene, objetScene } from '@/lib/reviser/illustration-theme'

// LA SCÈNE D'UN THÈME — `/api/themes/<nom>.webp` (01/12/2026).
//
// Les scènes de la banque (lib/reviser/illustration-theme.ts) vivent sur
// Cloudflare R2, dans le bucket PRIVÉ des fiches : la route les lit avec les
// clés du serveur et les sert en même origine. Rien de secret ici (ce sont des
// bannières), mais seule la LISTE BLANCHE de la banque passe : la route ne lit
// jamais une fiche ni un autre objet du bucket.
//
// Un nom est versionné et ne change jamais de contenu : le CDN garde la
// réponse un an, la fonction ne tourne qu'au premier passage.
const UN_AN = 60 * 60 * 24 * 365

export async function GET(_request: Request, { params }: { params: Promise<{ nom: string }> }): Promise<Response> {
  const { nom: brut } = await params
  const nom = brut.replace(/\.webp$/, '')
  if (!estNomDeScene(nom)) return new Response(null, { status: 404 })

  const r2 = configR2(process.env)
  if (!r2) return new Response(null, { status: 404 })
  const client = new AwsClient({ accessKeyId: r2.cleId, secretAccessKey: r2.secret, service: 's3', region: 'auto' })
  const reponse = await client.fetch(urlObjetR2(r2, objetScene(nom)), { cache: 'no-store' }).catch(() => null)
  if (!reponse?.ok || !reponse.body) {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  return new Response(reponse.body, {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': `public, max-age=${UN_AN}, immutable`,
      'CDN-Cache-Control': `public, max-age=${UN_AN}, immutable`,
    },
  })
}
