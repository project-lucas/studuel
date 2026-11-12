import Link from 'next/link'
import { LogOut, MessageCircle, Settings } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { signOut } from '@/app/login/actions'

/**
 * L'en-tête de l'espace parents — SON chrome, puisque celui de l'élève n'y
 * est plus (cf. `estEspaceParents` dans lib/quiz-chrome).
 *
 * SOBRE DEPUIS LE 10/11/2026 (Lucas : « on veut du simple, un bel
 * emballage ») : plus de bandeau violet quadrillé ni de Baloo — une barre
 * blanche (le mot « studuel », « Espace parents », le compte), puis le
 * bonjour et la phrase de résumé sur le fond de l'app.
 */
export default function EnteteParents({
  prenom,
  sousTitre,
}: {
  prenom: string | null
  /** La phrase de résumé, déjà composée par la page. */
  sousTitre: string
}) {
  return (
    <header>
      <div className="bg-card border-border border-b">
        <nav
          aria-label="Compte parent"
          className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-4 pt-[env(safe-area-inset-top)] md:px-8"
        >
          <span className="flex min-h-14 items-center gap-2">
            <span className="text-lg font-black tracking-tight">studuel</span>
            <span className="text-muted-foreground border-border border-l pl-2 text-xs font-bold">
              Espace parents
            </span>
          </span>
          <span className="flex items-center">
            <LienMessages />
            <Link
              href="/compte"
              aria-label="Mon compte"
              className="text-muted-foreground hover:text-foreground flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold"
            >
              <Settings className="size-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Mon compte</span>
            </Link>
            <form action={signOut}>
              <button
                type="submit"
                aria-label="Se déconnecter"
                className="text-muted-foreground hover:text-foreground flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold"
              >
                <LogOut className="size-4" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Se déconnecter</span>
              </button>
            </form>
          </span>
        </nav>
      </div>

      <div className="mx-auto w-full max-w-2xl px-4 pt-6 md:px-8">
        <h1 className="text-[1.65rem] leading-tight font-black tracking-tight text-balance">
          {prenom ? `Bonjour ${prenom}` : 'Suivi de vos enfants'}
        </h1>
        <p className="text-muted-foreground mt-1 max-w-prose text-sm font-semibold">{sousTitre}</p>
      </div>
    </header>
  )
}

/**
 * « Messages » : n'apparaît que si un coach a ouvert un fil avec ce parent
 * (migration 587/591), avec le nombre de messages non lus.
 */
async function LienMessages() {
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('mon_suivi_coach')
  if (error || !data || typeof data !== 'object') return null
  const d = data as { fils?: number; non_lus?: number }
  if (!d.fils) return null
  const n = Number(d.non_lus ?? 0) || 0
  return (
    <Link
      href="/messages"
      className="text-muted-foreground hover:text-foreground relative flex min-h-11 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold"
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">Messages</span>
      {n > 0 ? (
        <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary text-primary-foreground px-1 text-[11px] font-extrabold tabular-nums">{n}</span>
      ) : null}
    </Link>
  )
}
