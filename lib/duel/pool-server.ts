import { unstable_cache } from 'next/cache'
import { cookies } from 'next/headers'
import { createClient as clientAnonyme, type SupabaseClient } from '@supabase/supabase-js'
import { toModeQuestions, type QuickQuestionRow } from '@/lib/defi/quick-pool'
import { seededRng, type ModeQuestion } from '@/lib/defi-modes'
import { calculsDuDuel } from '@/lib/duel/calculs'
import { questionsDeLaBanque } from '@/lib/duel/banque'
import { composerDuel, estQuestionDeDuel, melangerMatieres, niveauxDuDuel, sansEtoiles, slugsDuDuel } from '@/lib/duel/pool'
import { salonDuDuel } from '@/lib/duel/salon'
import { COOKIE_VUES, lireVues } from '@/lib/duel/vues'
import { cycleOf } from '@/lib/grades'
import { toutLire } from '@/lib/postgrest-pages'
import { QUESTION_KIND } from '@/lib/questions/server'
import { estClasseSup, matieresDeClasse } from '@/lib/superieur/cursus'

// LES QUESTIONS D'UN DUEL, LUES EN BASE (08/12/2026). Les règles sont dans
// pool.ts ; ici, seulement les lectures. Le stock d'une matière à un niveau est le
// même pour tous les élèves : il sort du cache serveur, une heure durant.

/** Ce qu'on garde au plus d'une matière à un niveau (le cache pèse ~150 Ko). */
const STOCK_MAX = 600
const PAR_LOT = 150
/** En dessous, on va chercher la classe voisine. */
const ASSEZ = 90

function anonyme() {
  return clientAnonyme(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

/** Les questions de duel d'une matière à un niveau. */
const stockDuDuel = unstable_cache(
  async (slug: string, niveau: string): Promise<ModeQuestion[]> => {
    const db = anonyme()
    const { data: portee, error } = await toutLire((de, a) =>
      db
        .from('question_scope')
        .select('question_id')
        .eq('subject_slug', slug)
        .eq('level', niveau)
        .order('question_id')
        .range(de, a)
        .returns<{ question_id: string }[]>(),
    )
    if (error) throw new Error(`stock du duel ${slug} ${niveau} illisible`)
    const ids = [...new Set(portee.map((r) => r.question_id))]
    const lots = Array.from({ length: Math.ceil(ids.length / PAR_LOT) }, (_, i) => ids.slice(i * PAR_LOT, (i + 1) * PAR_LOT))
    const lignes = await Promise.all(
      lots.map(async (lot) => {
        const { data } = await db
          .from('quiz_questions')
          .select('id, quiz_id, question, kind, options, correct_index, explanation')
          .in('id', lot)
          .order('id')
          .returns<QuickQuestionRow[]>()
        return data ?? []
      }),
    )
    return toModeQuestions(lignes.flat(), () => null)
      .map(sansEtoiles)
      .filter((q) => estQuestionDeDuel(q, slug))
      .slice(0, STOCK_MAX)
  },
  ['duel-stock-1'],
  { revalidate: 3600, tags: ['catalog'] },
)

async function stock(slug: string, niveau: string): Promise<ModeQuestion[]> {
  try {
    return await stockDuDuel(slug, niveau)
  } catch {
    return []
  }
}

/** Ce que l'élève a déjà vu dans cette matière, du plus récent au plus ancien. */
async function vuesDe(supabase: SupabaseClient, userId: string | null, slugs: readonly string[]): Promise<string[]> {
  const [jar, base] = await Promise.all([
    cookies().then((c) => lireVues(c.get(COOKIE_VUES)?.value)),
    userId
      ? supabase
          .from('review_items')
          .select('item_id')
          .eq('user_id', userId)
          .eq('item_kind', QUESTION_KIND)
          .in('subject', [...slugs])
          .not('last_seen_at', 'is', null)
          .order('last_seen_at', { ascending: false })
          .limit(500)
          .returns<{ item_id: string }[]>()
          .then(({ data }) => (data ?? []).map((r) => r.item_id))
      : Promise.resolve([]),
  ])
  // Les deux mémoires s'entrelacent : leurs rangs se valent.
  const out: string[] = []
  for (let i = 0; i < Math.max(jar.length, base.length); i++) {
    if (i < jar.length) out.push(jar[i])
    if (i < base.length) out.push(base[i])
  }
  return out
}

export type DemandeDuel = {
  supabase: SupabaseClient
  userId: string | null
  /** Le slug de la matière (« arts-plastiques »). */
  slug: string
  /** Le nom affiché sur la question. */
  matiere: string
  classe: string | null
  count: number
  seed: string
}

/** Le paquet de questions d'un duel dans une matière. */
export async function questionsDuDuel({ supabase, userId, slug, matiere, classe, count, seed }: DemandeDuel): Promise<ModeQuestion[]> {
  if (slug === 'maths') return calculsDuDuel(seed, classe, count).map((q) => ({ ...q, subject: matiere }))

  const slugs = slugsDuDuel(slug, classe)
  const [sien, ...autres] = niveauxDuDuel(classe)
  const vuesP = vuesDe(supabase, userId, slugs)
  const banque = questionsDeLaBanque(slug, classe)
  const salon = cycleOf(classe) === 'primaire' ? [] : salonDuDuel(slug, classe, seed)
  const saClasse = (await Promise.all(slugs.map((s) => stock(s, sien)))).flat()
  const vues = await vuesP
  const deja = new Set(vues)
  let reste = banque.length + saClasse.filter((q) => !deja.has(q.id)).length

  const niveaux: ModeQuestion[][] = [saClasse]
  for (const niveau of autres) {
    if (reste >= ASSEZ) break
    const voisins = await stock(slug, niveau)
    niveaux.push(voisins)
    reste += voisins.length
  }

  return composerDuel({ niveaux, banque, salon, vues, count, rng: seededRng(`duel:${seed}`) }).map((q) => ({ ...q, subject: matiere }))
}

/** Les matières du duel toutes matières, selon le cycle. */
function matieresDuMelange(classe: string | null): { slug: string; nom: string }[] {
  if (classe && estClasseSup(classe)) return matieresDeClasse(classe).slice(0, 6).map((slug) => ({ slug, nom: '' }))
  const communes = [
    { slug: 'francais', nom: 'Français' },
    { slug: 'maths', nom: 'Maths' },
  ]
  if (cycleOf(classe) === 'primaire') {
    return [
      ...communes,
      { slug: 'sciences-technologie', nom: 'Sciences' },
      { slug: 'histoire-geo', nom: 'Histoire-Géo' },
      { slug: 'anglais', nom: 'Anglais' },
    ]
  }
  return [
    ...communes,
    { slug: 'histoire-geo', nom: 'Histoire-Géo' },
    { slug: 'anglais', nom: 'Anglais' },
    { slug: 'svt', nom: 'SVT' },
    { slug: 'physique-chimie', nom: 'Physique-Chimie' },
    { slug: 'sport', nom: 'Sport' },
  ]
}

/**
 * Un paquet de toutes les matières de la classe, UNIQUEMENT des questions de la
 * base : le duel en direct envoie leurs identifiants au rival (`question_ids`
 * est un UUID[], et le rival les relit dans `quiz_questions`).
 */
export async function questionsToutesMatieres(
  classe: string | null,
  count: number,
  seed: string,
): Promise<ModeQuestion[]> {
  const rng = seededRng(`melange:${seed}`)
  const [niveau] = niveauxDuDuel(classe)
  const paquets = await Promise.all(
    matieresDuMelange(classe).map(async ({ slug, nom }) => {
      const qs = await stock(slug, niveau)
      return composerDuel({ niveaux: [qs], count, rng }).map((q) => ({ ...q, subject: nom || q.subject }))
    }),
  )
  return melangerMatieres(paquets, count, rng)
}
