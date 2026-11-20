import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { idAvatarIa, srcAvatarIa } from '@/lib/avatar-ia'
import { RAISONS_JOUEUR } from '@/lib/moderation/joueur'
import { marquerTraiteAction, modererJoueurAction, supprimerSignalementAction } from './actions'

export const dynamic = 'force-dynamic'

// LES JOUEURS SIGNALÉS (20/11/2026, migration 619, règle 1.2 de l'App Store) :
// le pseudo, le prénom et le portrait tels que l'élève les a vus, la raison,
// son détail. Les non traités en tête. L'auteur du signalement n'est pas
// affiché : le contenu suffit à juger. « Retirer » remet le pseudo au prénom
// ou l'avatar au portrait par défaut (`joueur_moderer`).
const formatDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Paris' })

type Signalement = {
  id: number
  cree_le: string
  cible_id: string
  raison: string
  detail: string
  pseudo: string
  nom: string
  portrait: string
  traite_le: string | null
}

const LIBELLE_RAISON = Object.fromEntries(RAISONS_JOUEUR.map((r) => [r.id, r.libelle]))

export default async function AdminSignalementsJoueursPage() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('joueur_signalements')
    .select('id, cree_le, cible_id, raison, detail, pseudo, nom, portrait, traite_le')
    .order('traite_le', { ascending: false, nullsFirst: true })
    .order('cree_le', { ascending: false })
    .limit(200)
    .returns<Signalement[]>()

  if (error) {
    return (
      <div className="space-y-4">
        <h1 className="font-heading text-3xl font-extrabold">Joueurs signalés</h1>
        <p className="text-muted-foreground rounded-2xl border border-dashed p-6 text-sm">
          La table ne répond pas ({error.code ?? 'erreur'}) : la migration <strong>619</strong>{' '}
          (<code>schema/619_signaler_bloquer_joueur.sql</code>) n’est sans doute pas exécutée.
        </p>
      </div>
    )
  }

  const lignes = data ?? []
  const aTraiter = lignes.filter((l) => l.traite_le === null).length
  // Combien de fois chaque joueur a été signalé : un joueur signalé par
  // plusieurs élèves se voit d'un coup d'œil.
  const parJoueur = new Map<string, number>()
  for (const l of lignes) parJoueur.set(l.cible_id, (parJoueur.get(l.cible_id) ?? 0) + 1)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-heading text-3xl font-extrabold">Joueurs signalés</h1>
        <p className="text-muted-foreground text-sm">
          {aTraiter === 0 ? 'Rien à traiter.' : `${aTraiter} à traiter`} · {lignes.length} au total · à relire sous 24 h
        </p>
      </div>

      {lignes.length === 0 ? (
        <p className="text-muted-foreground rounded-2xl border border-dashed p-6 text-sm">Aucun joueur n’a été signalé.</p>
      ) : (
        <ul className="space-y-3">
          {lignes.map((l) => {
            const ia = idAvatarIa(l.portrait)
            const fois = parJoueur.get(l.cible_id) ?? 1
            return (
              <li key={l.id} className={`carte space-y-2 p-4 ${l.traite_le ? 'opacity-60' : ''}`}>
                <p className="text-xs font-bold">
                  <span className={l.raison === 'autre' ? '' : 'text-destructive'}>{LIBELLE_RAISON[l.raison] ?? l.raison}</span>
                  <span className="text-muted-foreground"> · {formatDate.format(new Date(l.cree_le))}</span>
                  {fois > 1 ? <span className="text-muted-foreground"> · signalé {fois} fois</span> : null}
                  {l.traite_le ? <span className="text-muted-foreground"> · traité</span> : null}
                </p>
                <div className="flex items-center gap-3">
                  {ia ? (
                    // eslint-disable-next-line @next/next/no-img-element -- avatar dessiné, servi tel quel
                    <img src={srcAvatarIa(ia)} alt="Avatar signalé" className="size-16 shrink-0 rounded-xl object-cover" />
                  ) : null}
                  <p className="min-w-0 text-sm">
                    Pseudo : <strong>{l.pseudo || '—'}</strong> · Prénom : <strong>{l.nom || '—'}</strong>
                    <span className="text-muted-foreground block truncate text-xs">
                      Portrait : {l.portrait || 'par défaut'} · joueur {l.cible_id}
                    </span>
                  </p>
                </div>
                {l.detail ? (
                  <p className="bg-secondary/60 rounded-xl px-3 py-2 text-sm whitespace-pre-wrap">{l.detail}</p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  {l.traite_le ? null : (
                    <>
                      <form action={modererJoueurAction}>
                        <input type="hidden" name="id" value={l.id} />
                        <input type="hidden" name="cible" value={l.cible_id} />
                        <input type="hidden" name="quoi" value="pseudo" />
                        <Button type="submit" size="sm" variant="destructive">Retirer le pseudo</Button>
                      </form>
                      <form action={modererJoueurAction}>
                        <input type="hidden" name="id" value={l.id} />
                        <input type="hidden" name="cible" value={l.cible_id} />
                        <input type="hidden" name="quoi" value="avatar" />
                        <Button type="submit" size="sm" variant="destructive">Retirer l’avatar</Button>
                      </form>
                      <form action={marquerTraiteAction}>
                        <input type="hidden" name="id" value={l.id} />
                        <Button type="submit" size="sm">Traité</Button>
                      </form>
                    </>
                  )}
                  <form action={supprimerSignalementAction}>
                    <input type="hidden" name="id" value={l.id} />
                    <Button type="submit" size="sm" variant="outline">Supprimer</Button>
                  </form>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
