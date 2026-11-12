'use client'

import { useState, useTransition } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Check, Lock, Pencil } from 'lucide-react'
import { applyFreeAvatarField, type AvatarConfig } from '@/lib/avatar'
import { isPortraitKey, portraitActuel, type PortraitKey } from '@/lib/portraits'
import type { BadgeState } from '@/lib/badges'
import { MAX_EQUIPPED } from '@/lib/badges'
import {
  LIBELLE_RARETE,
  NIVEAU_RARETE,
  PERSONNAGES_HISTORIQUES,
  imagePersonnage,
  personnageDebloque,
  personnageDuPortrait,
  portraitDePersonnage,
  type RaretePersonnage,
} from '@/lib/personnages-historiques'
import { choisirPersonnageAction, setAvatarFieldAction } from '@/app/moi/avatar/actions'
import { setEquippedBadges, updateGamertag } from '@/app/defi/profile-actions'
import ChoixPortrait from '@/components/avatar/ChoixPortrait'
import AtelierAvatarIa from '@/components/moi/AtelierAvatarIa'
import BadgeIcone from '@/components/BadgeIcone'
import type { BadgeRank } from '@/components/defi/RankBadge'
import { useTablist } from '@/components/useTablist'
import { sfx } from '@/lib/sounds'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'

// -----------------------------------------------------------------------------
// LE VESTIAIRE (revu le 05/10/2026). En haut, la photo dans son cadre gagné
// (lib/moi/cadre-profil), le nom et le pseudo qui se change d'un toucher. En
// bas, trois onglets :
//   · PORTRAIT — les treize avatars libres, dans le gabarit partagé
//     `ChoixPortrait` (25/10/2026 : le personnage en pied en grand aperçu,
//     Garçons / Filles, la grille) ; on choisit, puis « Confirmer » enregistre
//     — un seul geste, le brouillon ne touche pas au compte avant ;
//   · BADGES — le milieu et la fin du jeu (Lucas) : tous les badges, gagnés en
//     couleurs, à gagner en OMBRE ; un badge gagné se met en avant (trois au
//     plus), un badge en ombre dit comment on l'obtient ;
//   · PERSONNAGES — les personnages historiques, débloqués au niveau par
//     rareté (lib/personnages-historiques) ; le serveur relit le niveau avant
//     d'équiper.
// L'équipement est OPTIMISTE : appliqué tout de suite, défait si le serveur
// refuse.
// -----------------------------------------------------------------------------

const ONGLETS = [
  { id: 'portrait', label: 'Portrait' },
  { id: 'badges', label: 'Badges' },
  { id: 'personnages', label: 'Personnages' },
] as const
type Onglet = (typeof ONGLETS)[number]['id']

const ORDRE_RARETE: readonly RaretePersonnage[] = ['rare', 'epique', 'legendaire']

export default function AvatarStudio({
  initialConfig,
  gamertag,
  niveau,
  badges,
  initialEquipped,
  abonne,
}: {
  initialConfig: AvatarConfig
  name: string
  gamertag: string | null
  niveau: number
  /** Le rang de ligue (l'anneau autour de la photo) ; null avant la première XP. */
  rang: BadgeRank | null
  levelLabel: string
  badges: readonly BadgeState[]
  initialEquipped: readonly string[]
  /** Studuel+ : Marcel dessine l'avatar (migration 378). */
  abonne: boolean
}) {
  const [config, setConfig] = useState(initialConfig)
  const [onglet, setOnglet] = useState<Onglet>('portrait')
  const [equipes, setEquipes] = useState<string[]>([...initialEquipped])
  const [pseudo, setPseudo] = useState(gamertag ?? '')
  const [editionPseudo, setEditionPseudo] = useState(false)
  const [atelier, setAtelier] = useState(false)
  // Le portrait en BROUILLON de l'onglet Portrait : choisi dans la grille, il
  // n'est écrit qu'au « Confirmer ». Part du portrait porté, s'il en est un.
  const [brouillon, setBrouillon] = useState<PortraitKey | null>(() =>
    isPortraitKey(portraitActuel(initialConfig.portrait)) ? (portraitActuel(initialConfig.portrait) as PortraitKey) : null,
  )
  const [enregistrement, setEnregistrement] = useState(false)
  const [, startTransition] = useTransition()
  const router = useRouter()
  const tabs = useTablist(ONGLETS.length, (i) => setOnglet(ONGLETS[i].id))
  const persoActuel = personnageDuPortrait(config.portrait)
  const portraitEquipe = isPortraitKey(portraitActuel(config.portrait))
    ? (portraitActuel(config.portrait) as PortraitKey)
    : null

  // Retour : d'où l'on vient (le carnet de Moi, ou la page du joueur depuis le
  // 25/10/2026) ; sans historique (adresse tapée), le carnet.
  const retour = () => {
    sfx.back()
    if (window.history.length > 1) router.back()
    else router.push('/moi')
  }

  const confirmerPortrait = () => {
    if (!brouillon) return
    if (config.portrait === brouillon) {
      toast('C’est déjà ton portrait.')
      return
    }
    const prev = config
    const next = applyFreeAvatarField(prev, 'portrait', brouillon)
    if (next === prev) return
    setConfig(next)
    setEnregistrement(true)
    startTransition(async () => {
      const { ok } = await setAvatarFieldAction('portrait', brouillon)
      setEnregistrement(false)
      if (ok) {
        toast('Portrait enregistré.')
      } else {
        setConfig(prev)
        toast('Impossible d’enregistrer ce portrait pour le moment.', 'error')
      }
    })
  }

  const choisirPersonnage = (id: string) => {
    sfx.tap()
    const prev = config
    setConfig({ ...prev, portrait: portraitDePersonnage(id) })
    startTransition(async () => {
      const { ok } = await choisirPersonnageAction(id)
      if (!ok) {
        setConfig(prev)
        toast('Ce personnage n’est pas encore débloqué.', 'error')
      }
    })
  }

  const basculerBadge = (b: BadgeState) => {
    if (!b.earned) {
      sfx.tap()
      toast(`À gagner : ${b.description}`)
      return
    }
    const next = equipes.includes(b.id)
      ? equipes.filter((x) => x !== b.id)
      : equipes.length >= MAX_EQUIPPED
        ? equipes
        : [...equipes, b.id]
    if (next === equipes) {
      toast(`Trois badges au plus. Retires-en un d’abord.`)
      return
    }
    sfx.tap()
    setEquipes(next)
    startTransition(async () => {
      const r = await setEquippedBadges(next)
      if (r.ok && r.equipped) setEquipes(r.equipped)
      else if (!r.ok) setEquipes(equipes)
    })
  }

  const enregistrerPseudo = (valeur: string) => {
    const propre = valeur.trim()
    setEditionPseudo(false)
    if (propre === (gamertag ?? '') || propre === '') return
    startTransition(async () => {
      const r = await updateGamertag(propre)
      if (r.ok) {
        setPseudo(propre)
        toast('Pseudo enregistré.')
      } else {
        toast(r.error ?? 'Impossible d’enregistrer le pseudo.', 'error')
      }
    })
  }

  return (
    <div role="region" aria-label="Mon vestiaire" className="fixed inset-0 z-50 flex flex-col bg-background">
      {/* --- Barre supérieure épurée (sans bandeau violet) : Retour · Onglets · Pseudo --- */}
      <div className="flex shrink-0 flex-col gap-2 border-b border-border bg-background px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={retour}
            aria-label="Retour"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-foreground shadow-sm ring-1 ring-border transition active:scale-90"
          >
            <ArrowLeft className="size-4.5" strokeWidth={2.6} aria-hidden="true" />
          </button>

          <div role="tablist" aria-label="Catégories du vestiaire" className="flex min-w-0 flex-1 gap-1 rounded-full bg-muted p-1">
            {ONGLETS.map((t, i) => {
              const selected = t.id === onglet
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`vestiaire-tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls="vestiaire-panel"
                  {...tabs.props(i, selected)}
                  onClick={() => {
                    sfx.tap()
                    setOnglet(t.id)
                  }}
                  className={cn(
                    'min-h-8 flex-1 truncate rounded-full px-2.5 py-1 text-xs font-extrabold transition-colors',
                    selected ? 'bg-primary text-primary-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          {!editionPseudo ? (
            <button
              type="button"
              onClick={() => {
                sfx.tap()
                setEditionPseudo(true)
              }}
              title="Modifier mon pseudo"
              className="flex h-9 shrink-0 items-center gap-1 rounded-full bg-card px-2.5 text-xs font-bold text-foreground shadow-xs ring-1 ring-border transition active:scale-95"
            >
              <span className="max-w-20 truncate">{pseudo ? pseudo : 'Pseudo'}</span>
              <Pencil className="size-3 shrink-0 text-primary" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {editionPseudo ? (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              const champ = e.currentTarget.elements.namedItem('pseudo') as HTMLInputElement | null
              enregistrerPseudo(champ?.value ?? '')
            }}
          >
            <input
              name="pseudo"
              defaultValue={pseudo}
              autoFocus
              maxLength={16}
              placeholder="Ton pseudo"
              aria-label="Pseudo de jeu"
              className="h-9 min-w-0 flex-1 rounded-full bg-card px-4 text-sm font-bold text-foreground ring-1 ring-border outline-none"
            />
            <button
              type="submit"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"
            >
              <Check className="size-4.5" strokeWidth={3} aria-hidden="true" />
              <span className="sr-only">Valider le pseudo</span>
            </button>
          </form>
        ) : null}
      </div>

      {/* --- Contenu principal --------------------------------------------- */}
      <div
        id="vestiaire-panel"
        role="tabpanel"
        aria-labelledby={`vestiaire-tab-${onglet}`}
        className="mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col overflow-y-auto px-3.5 py-2.5 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        {onglet === 'portrait' ? (
          <ChoixPortrait
            choisi={brouillon}
            actuel={portraitEquipe}
            onChoisir={setBrouillon}
            onConfirmer={confirmerPortrait}
            onCreerAvatar={() => setAtelier(true)}
            abonne={abonne}
            libelleConfirmer="Valider"
            enCours={enregistrement}
          />
        ) : onglet === 'badges' ? (
          <OngletBadges badges={badges} equipes={equipes} onTap={basculerBadge} />
        ) : (
          <OngletPersonnages niveau={niveau} actuel={persoActuel?.id ?? null} onChoisir={choisirPersonnage} />
        )}
      </div>
      <AtelierAvatarIa open={atelier} onClose={() => setAtelier(false)} abonne={abonne} />
    </div>
  )
}

/** Les badges : gagnés en couleurs, à gagner en ombre ; trois mis en avant. */
function OngletBadges({
  badges,
  equipes,
  onTap,
}: {
  badges: readonly BadgeState[]
  equipes: readonly string[]
  onTap: (b: BadgeState) => void
}) {
  const gagnes = badges.filter((b) => b.earned).length
  const ranges = [...badges].sort((a, b) => Number(b.earned) - Number(a.earned))
  return (
    <>
      <p className="mb-3 text-sm font-bold text-muted-foreground">
        <span className="text-foreground">{gagnes}</span> sur {badges.length} gagnés · touche un badge gagné pour le mettre
        en avant ({equipes.length}/{MAX_EQUIPPED}), une ombre pour savoir comment l’obtenir.
      </p>
      <ul className="grid grid-cols-3 gap-3">
        {ranges.map((b) => {
          const rang = equipes.indexOf(b.id)
          return (
            <li key={b.id}>
              <button
                type="button"
                onClick={() => onTap(b)}
                aria-pressed={b.earned ? rang >= 0 : undefined}
                className={cn(
                  'carte relative flex w-full flex-col items-center gap-1 p-2 text-center transition active:scale-95',
                  rang >= 0 && 'ring-2 ring-highlight',
                )}
              >
                <span
                  className={cn(
                    'flex size-16 items-center justify-center text-5xl leading-none',
                    b.earned ? 'drop-shadow-[0_3px_3px_rgba(40,20,80,0.3)]' : 'opacity-20 brightness-0',
                  )}
                >
                  <BadgeIcone slug={b.slug} icon={b.icon} tailleImage="size-16" />
                </span>
                <span className="line-clamp-2 text-xs leading-tight font-bold">{b.title}</span>
                {rang >= 0 ? (
                  <span className="absolute -top-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full bg-highlight text-xs font-extrabold">
                    {rang + 1}
                  </span>
                ) : null}
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

/** Les personnages historiques, par rareté ; verrouillés jusqu'à leur niveau. */
function OngletPersonnages({
  niveau,
  actuel,
  onChoisir,
}: {
  niveau: number
  actuel: string | null
  onChoisir: (id: string) => void
}) {
  return (
    <div className="flex flex-col gap-5">
      {ORDRE_RARETE.map((rarete) => {
        const liste = PERSONNAGES_HISTORIQUES.filter((p) => p.rarete === rarete)
        const ouvert = niveau >= NIVEAU_RARETE[rarete]
        return (
          <section key={rarete}>
            <h2 className="titre-section flex items-baseline justify-between">
              {LIBELLE_RARETE[rarete]}
              <span className="text-sm font-bold text-muted-foreground">
                {ouvert ? `${liste.length} débloqués` : `Niveau ${NIVEAU_RARETE[rarete]}`}
              </span>
            </h2>
            <ul className="mt-2 grid grid-cols-3 gap-2.5">
              {liste.map((p) => {
                const libre = personnageDebloque(p, niveau)
                const porte = actuel === p.id
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() =>
                        libre
                          ? porte || onChoisir(p.id)
                          : toast(`${p.nom} se débloque au niveau ${NIVEAU_RARETE[p.rarete]}.`)
                      }
                      aria-pressed={porte}
                      aria-label={libre ? p.nom : `${p.nom} — niveau ${NIVEAU_RARETE[p.rarete]}`}
                      className={cn(
                        'carte relative flex w-full flex-col items-center gap-1.5 p-1.5 pb-2 text-center transition active:scale-95',
                        porte && 'ring-2 ring-primary',
                      )}
                    >
                      <span className="relative block aspect-square w-full overflow-hidden rounded-xl bg-secondary">
                        <Image
                          src={imagePersonnage(p.id)}
                          alt=""
                          fill
                          sizes="120px"
                          className={cn('object-cover', !libre && 'brightness-[0.35] grayscale')}
                        />
                        {!libre ? (
                          <span className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 text-white">
                            <Lock className="size-5" strokeWidth={2.6} aria-hidden="true" />
                            <span className="text-[11px] font-extrabold">Niv. {NIVEAU_RARETE[p.rarete]}</span>
                          </span>
                        ) : null}
                        {porte ? (
                          <span className="absolute top-1.5 right-1.5 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                            <Check className="size-3.5" strokeWidth={3.2} aria-hidden="true" />
                          </span>
                        ) : null}
                      </span>
                      <span className="font-heading line-clamp-1 w-full px-0.5 text-xs leading-tight font-extrabold">
                        {p.nom}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
