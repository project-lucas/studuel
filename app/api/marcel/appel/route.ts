import { createClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/supabase/user'
import { aiClient, aiModel } from '@/lib/ia-server'
import { iaConsentie } from '@/lib/ia/consentement-server'
import { REFUS_IA } from '@/lib/ia/consentement'
import { dire, transcrire, voixDisponible } from '@/lib/coach/voix-server'
import {
  APPEL_PAROLE_MAX_S,
  codeLangueParlee,
  consigneAppel,
  estLangueAppel,
  estModeAppel,
  historiquePourModele,
  lireEtatAppel,
  phraseDeDecroche,
  secondesDuTour,
  texteADire,
  type ReglagesAppel,
  type TourAppel,
} from '@/lib/coach/appel'

export const runtime = 'nodejs'
export const maxDuration = 60

/** Un enregistrement de 45 s en Opus pèse ~300 Ko ; au-delà, ce n'est pas une parole. */
const AUDIO_MAX_OCTETS = 2_000_000

/**
 * APPELER MARCEL — UN TOUR DE L'APPEL (30/11/2026).
 *
 * POST multipart :
 *   · `kind=bonjour` : Marcel décroche (phrase écrite d'avance, dite par la voix) ;
 *   · `kind=tour`    : `audio` (la parole de l'élève), `duree` (secondes
 *     mesurées par le navigateur, bornées), `historique` (les tours d'avant).
 * Toujours : `reglages` (mode, sujet, langue).
 *
 * L'ordre des portes : connecté → accord IA (620) → minutes restantes (655)
 * → voix configurée. Rien n'est envoyé à une IA tant qu'une porte est fermée.
 * Le compteur ne MONTE qu'après une réponse dite : une panne ne coûte rien.
 * Rien de l'appel n'est gardé en base (ni la voix, ni le texte).
 */
export async function POST(req: Request): Promise<Response> {
  const user = await getCurrentUser()
  if (!user) return Response.json({ erreur: 'Reconnecte-toi pour appeler Marcel.' }, { status: 401 })

  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return Response.json({ erreur: 'Demande illisible.' }, { status: 400 })
  }

  const reglages = lireReglages(form.get('reglages'))
  if (!reglages) return Response.json({ erreur: 'Demande illisible.' }, { status: 400 })

  const supabase = await createClient()
  if (!(await iaConsentie(supabase, user.id))) return Response.json({ erreur: REFUS_IA, accord: true })

  const { data: etatBrut, error } = await supabase.rpc('marcel_appel_etat')
  const etat = lireEtatAppel(etatBrut)
  if (error || !etat) return Response.json({ indisponible: true })
  if (etat.restant <= 0) return Response.json({ epuise: true, etat })
  if (!voixDisponible()) return Response.json({ indisponible: true })

  // La classe règle le niveau de Marcel (rien qui identifie l'élève ne part).
  const { data: profil } = await supabase
    .from('profiles')
    .select('grade_level')
    .eq('id', user.id)
    .maybeSingle<{ grade_level: string | null }>()
  const avecClasse: ReglagesAppel = { ...reglages, classe: profil?.grade_level ?? null }
  const langue = codeLangueParlee(avecClasse.mode, avecClasse.langue)

  try {
    // ── Marcel décroche.
    if (form.get('kind') === 'bonjour') {
      const reponse = phraseDeDecroche(avecClasse, null)
      const audio = await dire(reponse, langue)
      const apres = await decompter(supabase, secondesDuTour(0, reponse))
      return Response.json({ reponse, audio, etat: apres ?? etat })
    }

    // ── Un tour : écouter, répondre, dire.
    const fichier = form.get('audio')
    if (!(fichier instanceof Blob) || fichier.size === 0) return Response.json({ rien: true, etat })
    if (fichier.size > AUDIO_MAX_OCTETS) return Response.json({ erreur: 'C’était trop long : parle par petits bouts.' })

    const duree = Math.min(APPEL_PAROLE_MAX_S, Math.max(0, Number(form.get('duree')) || 0))
    const entendu = await transcrire(fichier, langue)
    if (entendu.texte.length === 0) return Response.json({ rien: true, etat })

    const historique = lireHistorique(form.get('historique'))
    const client = await aiClient()
    if (!client) return Response.json({ indisponible: true })
    const completion = await client.chat.completions.create({
      model: aiModel(),
      max_tokens: 220,
      temperature: 0.7,
      messages: [
        { role: 'system', content: consigneAppel(avecClasse) },
        ...historique.map((t) => ({
          role: t.role === 'eleve' ? ('user' as const) : ('assistant' as const),
          content: t.texte,
        })),
        { role: 'user', content: entendu.texte.slice(0, 1200) },
      ],
    })
    const reponse = texteADire(completion.choices[0]?.message?.content ?? '')
    if (reponse.length === 0) return Response.json({ erreur: 'Marcel n’a pas compris. Redis-le autrement ?' })

    const audio = await dire(reponse, langue)
    const apres = await decompter(supabase, secondesDuTour(Math.max(duree, entendu.secondes), reponse))
    return Response.json({ eleve: entendu.texte, reponse, audio, etat: apres ?? etat })
  } catch (e) {
    console.error('[appel] tour impossible :', e instanceof Error ? e.message : e)
    return Response.json({ erreur: 'La ligne a coupé. Réessaie.' })
  }
}

async function decompter(supabase: Awaited<ReturnType<typeof createClient>>, secondes: number) {
  const { data, error } = await supabase.rpc('marcel_appel_decompter', { p_secondes: secondes })
  if (error) console.error('[appel] décompte impossible :', error.message)
  return lireEtatAppel(data)
}

function lireReglages(brut: FormDataEntryValue | null): ReglagesAppel | null {
  if (typeof brut !== 'string') return null
  try {
    const r = JSON.parse(brut) as Record<string, unknown>
    if (!estModeAppel(r.mode)) return null
    return {
      mode: r.mode,
      sujet: typeof r.sujet === 'string' ? r.sujet.slice(0, 200) : '',
      langue: estLangueAppel(r.langue) ? r.langue : r.mode === 'langue' ? 'anglais' : null,
      classe: null,
    }
  } catch {
    return null
  }
}

function lireHistorique(brut: FormDataEntryValue | null): TourAppel[] {
  if (typeof brut !== 'string') return []
  try {
    const t = JSON.parse(brut)
    return Array.isArray(t) ? historiquePourModele(t as TourAppel[]) : []
  } catch {
    return []
  }
}
