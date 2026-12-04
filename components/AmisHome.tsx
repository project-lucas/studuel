'use client'

import { useCallback, useEffect, useRef, useState, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import ConcoursEtablissement from '@/components/amis/ConcoursEtablissement'
import ChoixClassement, { type VueAmis } from '@/components/amis/ChoixClassement'
import Feuille from '@/components/boutique/Feuille'
import { Bell, Check, UserPlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import MesAmis from '@/components/amis/MesAmis'
import PortraitJoueur from '@/components/amis/PortraitJoueur'
import LigueSemaine from '@/components/amis/ligue/LigueSemaine'
import PopupInviterAmis from '@/components/amis/ligue/PopupInviterAmis'
import BilanSemaine from '@/components/amis/ligue/BilanSemaine'
import { useFermeAuMasquage } from '@/components/useFermeAuMasquage'
import {
  bilanLigueEnAttente,
  calculerCoffre,
  coffrePretEnAttente,
  doitProposerInvitation,
  ecouterBilanLigue,
  ecouterCoffrePret,
  type EtatLigue,
  type CoffreSemaine,
  type JoueurAmi,
} from '@/lib/ligue'
import type { ReferralSummary } from '@/lib/gems'
import type { Friend, PendingRequest } from '@/lib/social'
import type { AvatarAffiche } from '@/lib/avatar-affiche'
import { acceptFriend, removeFriend } from '@/app/amis/actions'
import { sfx } from '@/lib/sounds'
import DefisRecus from '@/components/amis/DefisRecus'
import type { DefiRecu } from '@/lib/amis/defi-ami'

// -----------------------------------------------------------------------------
// L'ONGLET AMIS — TROIS VUES, UNE À LA FOIS (refonte du 03/12/2026 — Lucas :
// « il faut absolument limiter le scrolling, que ça soit clair, intuitif » ;
// avant, huit blocs s'empilaient et les amis passaient sous la ligue) :
//
//   · AMIS (par défaut) : MES AMIS, un seul bloc — le COFFRE D'ÉQUIPE en
//     ligne, le classement de la semaine (qui est passé devant, le mot du
//     rival sous ma ligne), « Inviter un ami » ; les défis et demandes reçus
//     attendent derrière la CLOCHE de l'angle (pastille du nombre) ;
//   · LIGUE : le rail des rangs, « Ligue Bronze 4 », la règle, le compte à
//     rebours, et les 30 joueurs classés à l'XP de la semaine (24/09/2026) ;
//   · ÉTABLISSEMENT : le concours des établissements (30/11/2026).
//
// La carte du rival, les stories et « Mon groupe » ont quitté l'onglet : ils
// redisaient les mêmes amis. Le visiteur, lui, ne voit que la ligue d'exemple.
//
// Deux écrans s'ouvrent d'eux-mêmes : la FIN DE SEMAINE (BilanSemaine) quand
// la semaine passée vient d'être close — elle passe toujours d'abord —, puis,
// une fois par semaine, la fenêtre « Fais équipe avec tes amis » tant que le
// bonus n'est pas plein.
//
// Les trophées ne jouent plus ici : ils restent au duel classé de l'arène.
// -----------------------------------------------------------------------------

/** La semaine où la fenêtre d'invitation s'est ouverte d'elle-même. */
const CLE_INVITATION = 'studuel-invitation-semaine'
/** Le temps de voir l'onglet avant que la fenêtre ne s'ouvre. */
const DELAI_INVITATION_MS = 1200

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
    // stockage indisponible : la fenêtre pourra revenir, sans gravité
  }
}

// ------------------------------------------------------------- Demandes reçues
// Une demande d'ami à accepter ou refuser. Optimiste : la ligne se fige sur son
// issue dès l'action réussie, sans attendre le rechargement de la page.
function PendingRow({ request }: { request: PendingRequest }) {
  const [pending, start] = useTransition()
  const [done, setDone] = useState<'accepted' | 'refused' | null>(null)

  if (done === 'refused') return null

  if (done === 'accepted') {
    return (
      <li className="flex items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-foreground/10">
        <PortraitJoueur id={request.id} portrait={request.portrait} className="size-9" />
        <span className="min-w-0 flex-1 truncate text-sm font-semibold">{request.name}</span>
        <span className="flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
          <Check className="size-3.5" /> Ami ajouté
        </span>
      </li>
    )
  }

  return (
    <li className="flex items-center gap-3 rounded-2xl bg-card p-3 ring-1 ring-foreground/10">
      <PortraitJoueur id={request.id} portrait={request.portrait} className="size-9" />
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
        {request.name}
        <span className="block text-xs font-normal text-muted-foreground">veut être ton ami</span>
      </span>
      <Button
        size="sm"
        className="rounded-full"
        disabled={pending}
        onClick={() => {
          start(async () => {
            const res = await acceptFriend(request.id)
            if (res.ok) setDone('accepted')
          })
        }}
      >
        Accepter
      </Button>
      <button
        type="button"
        aria-label={`Refuser la demande de ${request.name}`}
        disabled={pending}
        className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted disabled:opacity-50"
        onClick={() => {
          sfx.tap()
          start(async () => {
            const res = await removeFriend(request.id)
            if (res.ok) setDone('refused')
          })
        }}
      >
        <X className="size-4" />
      </button>
    </li>
  )
}

function DemandesRecues({ demandes }: { demandes: PendingRequest[] }) {
  if (demandes.length === 0) return null
  return (
    <section aria-labelledby="demandes-titre">
      <div className="mb-2 flex items-center justify-between">
        <h2 id="demandes-titre" className="titre-section flex items-center gap-2">
          <UserPlus className="size-4 text-primary" strokeWidth={2.4} aria-hidden="true" />
          Demandes reçues
        </h2>
        <span className="rounded-full bg-highlight px-2.5 py-0.5 font-mono text-xs font-bold text-foreground tabular-nums">
          {demandes.length}
        </span>
      </div>
      <ul className="flex flex-col gap-2">
        {demandes.map((r) => (
          <PendingRow key={r.id} request={r} />
        ))}
      </ul>
    </section>
  )
}

// ------------------------------------------------------------------------- Page
export default function AmisHome({
  connecte,
  inviterAuto = true,
  ligue,
  ligueApercu,
  joueurs,
  monId,
  monPortrait,
  monAvatar = null,
  onlineFriendIds,
  friends,
  pendingRequests,
  myFriendCode,
  squadName,
  canRenameSquad,
  referral,
  maintenantIso,
  defisRecus = [],
  premium = false,
}: {
  connecte: boolean
  /** La fenêtre d'invitation peut s'ouvrir d'elle-même (faux : page d'aperçu). */
  inviterAuto?: boolean
  /** La ligue de la semaine (migration 376) ; null = pas encore ouverte. */
  ligue: EtatLigue | null
  /** Ligue d'exemple (visiteur) : signalée « Aperçu ». */
  ligueApercu: boolean
  /** Moi et mes amis, à l'XP de la semaine. */
  joueurs: JoueurAmi[]
  monId: string
  monPortrait: string
  /** Mon avatar tel que l'onglet Moi le montre (null : visiteur). */
  monAvatar?: AvatarAffiche | null
  // Amis actuellement en session (RPC friends_live) : point vert.
  onlineFriendIds: string[]
  friends: Friend[]
  pendingRequests: PendingRequest[]
  myFriendCode: string
  // Nom du groupe d'amis (« squad », migration 176) et droit de le renommer.
  squadName: string | null
  canRenameSquad: boolean
  // Parrainage (migration 183) : où en sont mes invitations.
  referral: ReferralSummary
  // Clan hebdo (migration 204) — null tant que la migration n'est pas passée.
  maintenantIso: string
  /** Les défis qu'on m'a lancés (558), en tête de l'onglet. */
  defisRecus?: DefiRecu[]
  /** Studuel+ : tous les jeux se défient. */
  premium?: boolean
}) {
  const router = useRouter()
  const [invitation, setInvitation] = useState(false)
  // AMIS | LIGUE | ÉTABLISSEMENT : la vue « Amis » d'abord ; le concours des
  // établissements est lu à la demande, au premier passage sur sa vue.
  const [vueClassement, setVueClassement] = useState<VueAmis>('amis')
  // LA CLOCHE : les défis et demandes reçus, dans une feuille.
  const [recus, setRecus] = useState(false)
  useFermeAuMasquage(setRecus, false)
  useFermeAuMasquage(setInvitation, false)
  const fermerInvitation = useCallback(() => setInvitation(false), [])

  // La fin de semaine se joue UNE fois : on retient la semaine rejouée.
  const [bilanJoue, setBilanJoue] = useState<string | null>(null)
  const bilan = connecte && !ligueApercu && ligue?.bilan && ligue.bilan.semaine !== bilanJoue ? ligue.bilan : null
  const semaineDuBilan = ligue?.bilan?.semaine ?? null
  const finirBilan = useCallback(() => {
    if (semaineDuBilan) setBilanJoue(semaineDuBilan)
  }, [semaineDuBilan])

  // UN BILAN EST ARRIVÉ PENDANT QUE L'ONGLET ÉTAIT GARDÉ (le réveil de la
  // ligue l'a annoncé, la pastille de l'onglet s'est allumée) : l'onglet a été
  // construit avant la clôture, il se relit — une fois PAR SEMAINE : l'onglet
  // peut rester monté des semaines, un simple booléen ne se réarmerait jamais.
  // Même chose quand un COFFRE D'ÉQUIPE devient prêt à ouvrir (379) : il
  // arrive d'ordinaire avec le bilan, mais un élève sans groupe de ligue a un
  // coffre sans bilan.
  const reluPour = useRef<string | null>(null)
  useEffect(() => {
    if (!connecte || !ligue || ligue.bilan) return
    const semaine = ligue.semaine
    const relire = () => {
      if (reluPour.current === semaine) return
      reluPour.current = semaine
      router.refresh()
    }
    const coffreDejaLa = ligue.coffresPrets.length > 0
    if (bilanLigueEnAttente() || (!coffreDejaLa && coffrePretEnAttente())) relire()
    const arreterBilan = ecouterBilanLigue((enAttente) => {
      if (enAttente) relire()
    })
    const arreterCoffre = ecouterCoffrePret((pret) => {
      if (pret && !coffreDejaLa) relire()
    })
    return () => {
      arreterBilan()
      arreterCoffre()
    }
  }, [connecte, ligue, router])

  // « FAIS ÉQUIPE AVEC TES AMIS » s'ouvre d'elle-même une fois par semaine.
  // L'effet ne tourne que lorsque l'onglet est VISIBLE : un onglet gardé
  // caché (<Activity>) a ses effets suspendus.
  useEffect(() => {
    if (!inviterAuto || !connecte || ligueApercu || !ligue || !myFriendCode) return
    const proposer = doitProposerInvitation({
      nbAmis: ligue.nbAmis,
      bilanEnAttente: bilan !== null,
      semaine: ligue.semaine,
      derniereSemaineVue: lireStockage(CLE_INVITATION),
    })
    if (!proposer) return
    const id = window.setTimeout(() => {
      ecrireStockage(CLE_INVITATION, ligue.semaine)
      setInvitation(true)
    }, DELAI_INVITATION_MS)
    return () => window.clearTimeout(id)
  }, [inviterAuto, connecte, ligueApercu, ligue, myFriendCode, bilan])

  const defisOuverts = defisRecus.filter((d) => d.mode !== null)
  const nbRecus = defisOuverts.length + pendingRequests.length
  // Le visiteur n'a que la ligue d'exemple : pas de vues à choisir.
  const vue: VueAmis = connecte && !ligueApercu ? vueClassement : 'ligue'
  // Le coffre du serveur (379) ; à défaut, la même règle recalculée ici
  // depuis la ligue (376) — montré, pas encore ouvrable.
  const coffre: CoffreSemaine = ligue?.coffre ?? {
    xpMoi: ligue?.xpSemaine ?? 0,
    nbAmis: ligue?.nbAmis ?? friends.length,
    ...calculerCoffre(ligue?.xpSemaine ?? 0, ligue?.amis.map((a) => a.xp) ?? friends.map(() => 0)),
  }

  return (
    <div className="flex flex-col gap-4">
      {connecte && !ligueApercu ? (
        <ChoixClassement vue={vueClassement} onChange={setVueClassement} />
      ) : null}

      {vue === 'etablissement' ? (
        <section aria-label="Concours des établissements">
          <ConcoursEtablissement maintenantIso={maintenantIso} />
        </section>
      ) : null}

      {vue === 'ligue' ? (
        <LigueSemaine etat={ligue} apercu={ligueApercu} maintenantIso={maintenantIso} monAvatar={monAvatar} />
      ) : null}

      {/* Le visiteur voit une ligue d'exemple : on lui dit comment avoir la sienne. */}
      {!connecte ? (
        <div className="carte flex flex-col items-center gap-3 p-4 text-center">
          <p className="text-sm font-semibold text-muted-foreground text-balance">
            Crée ton compte&nbsp;: dès ta première XP, tu entres dans ta ligue de 30 joueurs.
          </p>
          <Button asChild size="lg" className="w-full">
            <Link href="/bienvenue">Commencer</Link>
          </Button>
        </div>
      ) : null}

      {/* MES AMIS, UN SEUL BLOC : le coffre d'équipe, mes amis classés,
          « Inviter un ami » ; la cloche des défis et demandes dans l'angle. */}
      {vue === 'amis' ? (
        <MesAmis
          joueurs={joueurs}
          coffre={coffre}
          coffresPrets={ligue?.coffresPrets ?? []}
          coffreOuvrable={ligue?.coffre != null}
          finIso={ligue?.fin ?? null}
          maintenantIso={maintenantIso}
          onlineFriendIds={onlineFriendIds}
          myFriendCode={myFriendCode}
          squadName={squadName}
          canRenameSquad={canRenameSquad}
          referral={referral}
          monAvatar={monAvatar}
          premium={premium}
          actions={
            nbRecus > 0 ? (
              <button
                type="button"
                onClick={() => {
                  sfx.tap()
                  setRecus(true)
                }}
                aria-haspopup="dialog"
                aria-label={`${nbRecus} défi${nbRecus > 1 ? 's' : ''} ou demande${nbRecus > 1 ? 's' : ''} en attente`}
                className="relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-secondary text-primary transition-transform active:scale-90"
              >
                <Bell className="size-5" strokeWidth={2.6} aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="font-heading absolute -top-1 -right-1 min-w-5 rounded-full bg-destructive px-1 text-center text-[11px] leading-5 font-extrabold text-white ring-2 ring-card tabular-nums"
                >
                  {nbRecus}
                </span>
              </button>
            ) : null
          }
        />
      ) : null}

      <Feuille open={recus && nbRecus > 0} onClose={() => setRecus(false)} label="Défis et demandes reçus">
        <div className="flex flex-col gap-5 px-1 pt-10 pb-4">
          <DefisRecus defis={defisOuverts} />
          <DemandesRecues demandes={pendingRequests} />
        </div>
      </Feuille>

      <PopupInviterAmis
        // Jamais par-dessus la fin de semaine : elle passe d'abord.
        open={invitation && bilan === null}
        onClose={fermerInvitation}
        nbAmis={ligue?.nbAmis ?? friends.length}
        myFriendCode={myFriendCode}
        monId={monId}
        monPortrait={monPortrait}
        monAvatar={monAvatar}
      />
      {bilan ? <BilanSemaine key={bilan.semaine} bilan={bilan} onFini={finirBilan} /> : null}
    </div>
  )
}
