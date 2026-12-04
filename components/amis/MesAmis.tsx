'use client'

import { useEffect, useRef, useState, useTransition, type ReactNode } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowUp, Check, Crown, Pencil, Plus, Swords, UserPlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CristalIcon } from '@/components/ui/MonnaieIcon'
import { FenetreAjouterAmi } from '@/components/FriendAddButton'
import PortraitJoueur from '@/components/amis/PortraitJoueur'
import CompteXp from '@/components/amis/ligue/CompteXp'
import CoffreLigne from '@/components/amis/ligue/CoffreLigne'
import { PanneauDefi } from '@/components/amis/DefiAmis'
import FicheJoueur from '@/components/amis/FicheJoueur'
import { inviterAmiAuDefi } from '@/app/amis/defi-actions'
import { toast } from '@/lib/toast'
import { useFermeAuMasquage } from '@/components/useFermeAuMasquage'
import { renameSquad } from '@/app/amis/actions'
import {
  AMIS_MAX,
  LIBELLE_BONUS_AMI,
  classerAmis,
  echelon,
  libelleMultiplicateur,
  multiplicateurXp,
  type CoffrePret,
  type CoffreSemaine,
  type JoueurAmi,
} from '@/lib/ligue'
import { ecrireInstantane, lireInstantane, motDuRival, mouvementsDepuis } from '@/lib/amis/classement-amis'
import type { AvatarAffiche } from '@/lib/avatar-affiche'
import { REFERRAL_GEM_REWARD, type ReferralSummary } from '@/lib/gems'
import { sfx } from '@/lib/sounds'
import { cn } from '@/lib/utils'

// -----------------------------------------------------------------------------
// MES AMIS — LE CLASSEMENT D'ABORD (refonte du 03/12/2026 — Lucas : « il faut
// absolument limiter le scrolling ; le côté compétition entre les amis, on
// doit le voir tout de suite, qui est passé devant, qui a révisé le plus »).
// Le bloc tient sur un écran, de haut en bas :
//
//   1. le nom du groupe, LE MULTIPLICATEUR D'XP en pastille (« ×1,3 » : il se
//      lit déjà dans le bandeau, il ne prend plus un tiers du bloc), et la
//      cloche des défis et demandes reçus (`actions`) ;
//   2. LE COFFRE D'ÉQUIPE, en ligne : sa barre en deux parts, moi et mes amis ;
//   3. LE CLASSEMENT de la semaine : rang, flèche de qui est monté ou descendu
//      depuis ma dernière visite, point vert « en ligne », XP, épée ; sous ma
//      ligne, le mot du rival (« 32 XP pour doubler Léa ») ;
//   4. UNE ligne « Inviter un ami » (+0,1 · +30 gemmes) tant qu'il reste une
//      place sur dix — sans ami, c'est le gros bouton.
//
// Les dix places en ronds (maquette « A » du 01/10/2026), la carte du rival
// et les stories ont quitté l'onglet : ils redisaient les mêmes amis.
//
// ⚠️ Le multiplicateur porte sur l'XP (migration 380). Les gemmes n'en
// profitent qu'indirectement, par les niveaux gagnés plus vite : le bloc dit
// donc « XP », jamais « gemmes ».
// -----------------------------------------------------------------------------

/** Les rangs vus à la dernière visite, pour les flèches du classement. */
const CLE_RANGS = 'studuel-amis-rangs'

function lireStockage(cle: string): string | null {
  try {
    return localStorage.getItem(cle)
  } catch {
    return null
  }
}

function ecrireStockage(cle: string, valeur: string): void {
  try {
    localStorage.setItem(cle, valeur)
  } catch {
    // stockage indisponible : pas de flèches, sans gravité
  }
}

const NOM_PAR_DEFAUT = 'Mes amis'

/** L'épée d'une ligne : défier cet ami (invitation, puis choix du mode). */
function BoutonDefi({ nom, onDefier, enCours }: { nom: string; onDefier: () => void; enCours: boolean }) {
  return (
    <Button
      type="button"
      size="icon-sm"
      aria-label={`Défier ${nom}`}
      disabled={enCours}
      onClick={(e) => {
        e.stopPropagation()
        onDefier()
      }}
    >
      {enCours ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Swords className="size-4" strokeWidth={2.6} aria-hidden="true" />
      )}
    </Button>
  )
}

/** Le nom du groupe d'amis, renommable par le n°1 de la semaine. */
function NomDuGroupe({ squadName, canRename }: { squadName: string | null; canRename: boolean }) {
  // Le nom renommé ICI, valable tant que le serveur rend le nom d'avant :
  // l'onglet reste monté, un nom venu d'ailleurs doit l'emporter.
  const [renomme, setRenomme] = useState<{ avant: string | null; nom: string | null } | null>(null)
  const name = renomme && renomme.avant === squadName ? renomme.nom : squadName
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(squadName ?? '')
  const [pending, start] = useTransition()

  const submit = () => {
    if (pending) return
    start(async () => {
      const res = await renameSquad(draft)
      if (res.ok) {
        setRenomme({ avant: squadName, nom: res.name })
        setEditing(false)
      }
    })
  }

  if (editing) {
    return (
      <div className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={40}
          autoFocus
          aria-label="Nom du groupe"
          placeholder="Nom de ton groupe d’amis…"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              sfx.tap()
              submit()
            }
            if (e.key === 'Escape') setEditing(false)
          }}
          className="font-heading min-h-10 min-w-0 flex-1 rounded-full border border-primary/40 bg-white px-4 text-base font-extrabold text-foreground"
        />
        <Button type="button" size="icon" onClick={submit} disabled={pending} aria-label="Valider le nom" className="shrink-0">
          <Check className="size-5" strokeWidth={2.6} aria-hidden="true" />
        </Button>
        <button
          type="button"
          onClick={() => {
            sfx.tap()
            setDraft(name ?? '')
            setEditing(false)
          }}
          aria-label="Annuler"
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted active:scale-90"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex min-w-0 items-center gap-1">
      <h2 className="titre-section truncate">{name ?? NOM_PAR_DEFAUT}</h2>
      {canRename ? (
        <button
          type="button"
          onClick={() => {
            sfx.tap()
            setDraft(name ?? '')
            setEditing(true)
          }}
          aria-label="Renommer le groupe"
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/10 active:scale-90"
        >
          <Pencil className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}

export default function MesAmis({
  joueurs,
  coffre,
  coffresPrets,
  coffreOuvrable,
  finIso,
  maintenantIso,
  onlineFriendIds,
  myFriendCode,
  squadName,
  canRenameSquad,
  referral,
  monAvatar = null,
  premium = false,
  dayKey,
  actions = null,
}: {
  /** Moi et mes amis, avec l'XP de la semaine et l'échelon de ligue. */
  joueurs: JoueurAmi[]
  coffre: CoffreSemaine
  coffresPrets: CoffrePret[]
  /** La migration 379 est là : le coffre s'ouvre. */
  coffreOuvrable: boolean
  /** Fin de la semaine (ISO) : l'ouverture du coffre. */
  finIso: string | null
  maintenantIso: string
  onlineFriendIds: string[]
  myFriendCode: string
  squadName: string | null
  canRenameSquad: boolean
  referral: ReferralSummary
  monAvatar?: AvatarAffiche | null
  /** Studuel+ : tous les jeux se défient. */
  premium?: boolean
  /** Le jour (clé UTC) : le mode du jour des billets ; par défaut, celui de `maintenantIso`. */
  dayKey?: string
  /** L'angle haut-droit du bloc : la cloche des défis et demandes reçus. */
  actions?: ReactNode
}) {
  const [ajout, setAjout] = useState(false)
  useFermeAuMasquage(setAjout, false)
  // LE DÉFI (05/10/2026) : l'épée d'une ligne invite l'ami (il est notifié),
  // puis le panneau des modes s'ouvre. Toucher la ligne ouvre sa FICHE.
  const [cible, setCible] = useState<{ id: string; nom: string; portrait: string } | null>(null)
  const [invitant, setInvitant] = useState<string | null>(null)
  const [fiche, setFiche] = useState<string | null>(null)
  const [, startDefi] = useTransition()
  useFermeAuMasquage(setFiche, null)

  const defier = (ami: { id: string; nom: string; portrait: string }) => {
    if (invitant) return
    sfx.tap()
    setInvitant(ami.id)
    setFiche(null)
    startDefi(async () => {
      const r = await inviterAmiAuDefi(ami.id)
      setInvitant(null)
      if (r.ok) {
        setCible(ami)
      } else if (r.raison === 'absent') {
        toast('Le défi entre amis arrive très bientôt.')
      } else {
        toast(`Impossible de défier ${ami.nom} pour le moment.`, 'error')
      }
    })
  }

  const lignes = classerAmis(joueurs)
  const amis = lignes.filter((l) => !l.moi)
  const enLigne = new Set(onlineFriendIds)
  const rival = motDuRival(lignes)

  // QUI EST PASSÉ DEVANT : les rangs vus à la dernière visite, relus une fois
  // par semaine de ligue ; ceux d'aujourd'hui les remplacent pour la prochaine.
  const semaine = finIso ?? ''
  const instantane = ecrireInstantane(semaine, lignes)
  const [avant, setAvant] = useState<Record<string, number> | null>(null)
  const reluPour = useRef<string | null>(null)
  useEffect(() => {
    if (!semaine) return
    if (reluPour.current !== semaine) {
      reluPour.current = semaine
      setAvant(lireInstantane(lireStockage(CLE_RANGS), semaine))
    }
    ecrireStockage(CLE_RANGS, instantane)
  }, [semaine, instantane])
  const mouvements = mouvementsDepuis(avant, lignes)

  // Le nombre d'amis qui COMPTE est celui du serveur (le coffre) ; la liste
  // affichée peut en porter davantage ou, hors ligue, tenir lieu de compte.
  const nbAmis = Math.max(coffre.nbAmis, amis.length)
  const aDesAmis = nbAmis > 0
  const complet = nbAmis >= AMIS_MAX
  const multiplicateur = libelleMultiplicateur(multiplicateurXp(nbAmis, false))
  const sommet = libelleMultiplicateur(multiplicateurXp(AMIS_MAX, false))

  return (
    <section aria-label="Mes amis" data-tour="amis-places" className="carte flex flex-col gap-3 p-3.5 text-foreground">
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <NomDuGroupe squadName={squadName} canRename={canRenameSquad} />
        </div>
        <p
          className={cn(
            'font-heading shrink-0 rounded-full px-2.5 text-sm leading-7 font-extrabold tabular-nums',
            aDesAmis ? 'bg-secondary text-primary' : 'bg-muted text-muted-foreground',
          )}
        >
          <span className="sr-only">Ton multiplicateur d’XP : </span>
          {multiplicateur}
          <span aria-hidden="true" className="ml-1 text-[11px]">
            XP
          </span>
        </p>
        {actions}
      </div>

      <CoffreLigne
        coffre={coffre}
        prets={coffresPrets}
        ouvrable={coffreOuvrable}
        finIso={finIso}
        maintenantIso={maintenantIso}
      />

      {amis.length > 0 ? (
        <ol aria-label="Mes amis, classés à l’XP de la semaine" className="flex flex-col gap-0.5">
          {lignes.map((l) => {
            const division = echelon(l.echelon)
            const connecte = !l.moi && enLigne.has(l.id)
            const mouvement = mouvements[l.id]
            return (
              <li
                key={l.id}
                data-moi={l.moi || undefined}
                onClick={l.moi ? undefined : () => setFiche(l.id)}
                className={cn(
                  'flex items-center gap-2 rounded-2xl px-2 py-1.5',
                  l.moi && 'bg-primary/10 ring-2 ring-primary/50',
                  !l.moi && 'cursor-pointer active:bg-muted/60',
                )}
              >
                <span className="flex w-4 shrink-0 flex-col items-center">
                  <span className="font-heading text-sm leading-tight font-extrabold text-muted-foreground tabular-nums">
                    {l.rang}
                  </span>
                  {mouvement === 'monte' ? (
                    <ArrowUp role="img" aria-label="Monte au classement" className="size-3 text-success" strokeWidth={3.2} />
                  ) : mouvement === 'descend' ? (
                    <ArrowDown role="img" aria-label="Descend au classement" className="size-3 text-destructive" strokeWidth={3.2} />
                  ) : null}
                </span>
                <span className="relative shrink-0">
                  <PortraitJoueur
                    id={l.id}
                    portrait={l.portrait}
                    avatar={l.moi ? monAvatar : null}
                    className="size-10 ring-1 ring-foreground/10"
                  />
                  {connecte ? (
                    <span
                      role="img"
                      aria-label="En ligne"
                      className="absolute -right-1 -bottom-1 flex size-3.5 items-center justify-center rounded-full border-2 border-card bg-success"
                    >
                      <span className="absolute size-full animate-ping rounded-full bg-success/70" />
                    </span>
                  ) : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn('flex items-center gap-1 truncate text-sm', l.moi ? 'font-extrabold' : 'font-semibold')}>
                    {l.moi ? 'Toi' : l.nom}
                    {l.rang === 1 && l.xp > 0 ? (
                      <Crown className="inline size-3.5 shrink-0 text-highlight" aria-hidden="true" />
                    ) : null}
                  </span>
                  {l.moi && rival ? (
                    <span className="mt-0.5 block text-xs leading-tight font-extrabold text-primary text-balance">{rival}</span>
                  ) : (
                    <span className="mt-0.5 flex min-w-0 items-center gap-1 text-xs font-semibold text-primary">
                      <Image
                        src={division.rang.image}
                        alt=""
                        aria-hidden="true"
                        width={48}
                        height={48}
                        className="size-[20px] shrink-0 select-none object-contain"
                      />
                      <span className="truncate">{division.nom}</span>
                    </span>
                  )}
                </span>
                <CompteXp xp={l.xp} accent={l.moi} />
                {l.moi ? null : <BoutonDefi nom={l.nom} enCours={invitant === l.id} onDefier={() => defier(l)} />}
              </li>
            )
          })}
        </ol>
      ) : null}

      {amis.length === 0 ? (
        <>
          <p className="text-center text-xs leading-snug font-semibold text-muted-foreground text-balance">
            Chaque ami ajoute {LIBELLE_BONUS_AMI} à toute l’XP que tu gagnes, jusqu’à {sommet}, et remplit le coffre avec toi.
          </p>
          <Button type="button" size="xl" onClick={() => setAjout(true)} aria-haspopup="dialog" className="w-full">
            <UserPlus strokeWidth={2.8} aria-hidden="true" />
            Ajouter mon premier ami
            <span className="font-heading ml-1 inline-flex items-center gap-0.5 rounded-full bg-highlight py-0.5 pr-1 pl-2 text-xs leading-none font-extrabold text-foreground">
              +{REFERRAL_GEM_REWARD}
              <CristalIcon className="-my-1 size-4" />
              <span className="sr-only"> gemmes chacun</span>
            </span>
          </Button>
        </>
      ) : complet ? (
        <p className="text-center text-xs font-semibold text-muted-foreground">
          <strong className="font-extrabold text-foreground">
            {AMIS_MAX} amis sur {AMIS_MAX}
          </strong>
          {' · ton multiplicateur est au sommet'}
        </p>
      ) : (
        <button
          type="button"
          onClick={() => {
            sfx.tap()
            setAjout(true)
          }}
          aria-haspopup="dialog"
          className="flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 px-2 py-1.5 text-left transition-transform active:scale-[0.98]"
        >
          <span aria-hidden="true" className="w-4 shrink-0" />
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary">
            <Plus className="size-5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5">
              <span className="font-heading text-sm leading-tight font-extrabold text-primary">Inviter un ami</span>
              <span className="font-heading inline-flex shrink-0 items-center gap-0.5 rounded-full bg-highlight py-0.5 pr-1 pl-2 text-xs leading-none font-extrabold text-foreground">
                +{REFERRAL_GEM_REWARD}
                <CristalIcon className="-my-1 size-4" />
                <span className="sr-only"> gemmes chacun</span>
              </span>
            </span>
            <span className="mt-0.5 block text-xs leading-tight font-semibold text-muted-foreground">
              {nbAmis} sur {AMIS_MAX} · {LIBELLE_BONUS_AMI} d’XP par ami
            </span>
          </span>
        </button>
      )}

      <PanneauDefi cible={cible} dayKey={dayKey ?? maintenantIso.slice(0, 10)} premium={premium} onClose={() => setCible(null)} />
      <FicheJoueur id={fiche} onClose={() => setFiche(null)} onDefier={(id, nom) => defier({ id, nom, portrait: amis.find((a) => a.id === id)?.portrait ?? '' })} />

      <FenetreAjouterAmi
        open={ajout}
        onClose={() => setAjout(false)}
        myFriendCode={myFriendCode}
        referral={referral}
      />
    </section>
  )
}
