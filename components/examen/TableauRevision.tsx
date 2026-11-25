'use client'

import { useState, useTransition } from 'react'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import EnTetePage from '@/components/reviser/EnTetePage'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { sfx } from '@/lib/sounds'
import {
  DEGRES,
  MATIERE_MAX,
  NOMS_EXAMENS,
  PLAFOND_LIGNES,
  TITRE_MAX,
  bilan,
  matieresFixes,
  nettoyer,
  nomDeLigne,
  nomDuDegre,
  normaliserLigne,
  sections,
  type Ligne,
  type Maitrise,
  type Tableau,
} from '@/lib/tableau-revision'
import { ajouterLigne, noterLigne, renommerLigne, supprimerLigne } from '@/app/examen/tableau/actions'
import s from './tableau.module.css'

const TON = { rouge: s.rouge, orange: s.orange, jaune: s.jaune, vert: s.vert } as const
const TON_DE: Record<number, string> = Object.fromEntries(DEGRES.map((d) => [d.note, TON[d.ton]]))

const MESSAGES: Record<string, string> = {
  plein: `Ton tableau est plein (${PLAFOND_LIGNES} lignes). Supprime-en pour en ajouter.`,
  titre: 'Écris un nom.',
  matiere: 'Écris le nom de la matière.',
  bientot: 'Ça arrive très bientôt.',
  anonyme: 'Connecte-toi pour continuer.',
}

/**
 * LE TABLEAU DE RÉVISION (25/11/2026, migration 630) — Lucas : « la liste des
 * matières, verticales, avec leurs chapitres et une notation par l'élève de
 * son degré de maîtrise ; supprimer, ajouter, renommer un chapitre ; une vue
 * visuelle de l'avancée sur ses examens ».
 *
 * L'écran est OPTIMISTE : la note change sous le doigt, la base suit. Deux
 * modes : NOTER (par défaut — quatre pastilles par ligne, retaper la même
 * efface la note) et MODIFIER (le crayon : renommer, supprimer, ajouter).
 * Dérogation de couleur assumée, comme le tableau Progrès de Marcel : la
 * maîtrise se juge au feu tricolore (corail, ambre, or, vert), le violet
 * reste aux boutons.
 */
export default function TableauRevision({ tableau }: { tableau: Tableau }) {
  const { examen } = tableau
  const mot = nomDeLigne(examen)
  const [lignes, setLignes] = useState<Ligne[]>(tableau.lignes)
  const [edition, setEdition] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [, demarrer] = useTransition()
  const total = bilan(lignes)
  const colonnes = sections(lignes, matieresFixes(examen))

  const refuse = (raison: string, avant: Ligne[]) => {
    sfx.wrong()
    setLignes(avant)
    setMessage(MESSAGES[raison] ?? 'Ça n’a pas marché. Réessaie dans un instant.')
  }

  const noter = (ligne: Ligne, note: Maitrise) => {
    const avant = lignes
    const nouvelle = ligne.maitrise === note ? 0 : note
    setMessage(null)
    sfx.tap()
    setLignes((ls) => ls.map((l) => (l.id === ligne.id ? { ...l, maitrise: nouvelle } : l)))
    demarrer(async () => {
      const r = await noterLigne(ligne.id, nouvelle)
      if (!r.ok) refuse(r.raison, avant)
    })
  }

  const renommer = (ligne: Ligne, titre: string) => {
    const propre = nettoyer(titre, TITRE_MAX)
    if (!propre || propre === ligne.titre) return
    const avant = lignes
    setMessage(null)
    setLignes((ls) => ls.map((l) => (l.id === ligne.id ? { ...l, titre: propre } : l)))
    demarrer(async () => {
      const r = await renommerLigne(ligne.id, propre)
      if (!r.ok) refuse(r.raison, avant)
    })
  }

  const supprimer = (ligne: Ligne) => {
    const avant = lignes
    setMessage(null)
    sfx.back()
    setLignes((ls) => ls.filter((l) => l.id !== ligne.id))
    demarrer(async () => {
      const r = await supprimerLigne(ligne.id)
      if (!r.ok) refuse(r.raison, avant)
    })
  }

  const ajouter = (matiere: string, titre: string, apres?: () => void) => {
    const m = nettoyer(matiere, MATIERE_MAX)
    const t = nettoyer(titre, TITRE_MAX)
    if (!m || !t) {
      setMessage(MESSAGES[m ? 'titre' : 'matiere'])
      return
    }
    setMessage(null)
    demarrer(async () => {
      const r = await ajouterLigne(examen, m, t)
      if (!r.ok) {
        refuse(r.raison, lignes)
        return
      }
      const ligne = normaliserLigne(r.data.ligne)
      if (ligne) {
        sfx.coin()
        setLignes((ls) => [...ls, ligne])
        apres?.()
      }
    })
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 pb-10">
      <EnTetePage
        retour={{ fallback: '/reviser' }}
        titre="Mon tableau"
        sousTitre={NOMS_EXAMENS[examen]}
        enLigne
        droite={
          <button
            type="button"
            aria-pressed={edition}
            aria-label={edition ? 'Terminer les modifications' : 'Modifier le tableau'}
            onClick={() => {
              sfx.tap()
              setMessage(null)
              setEdition((e) => !e)
            }}
            className={cn(
              'olympe-press flex size-10 items-center justify-center rounded-full shadow-carte',
              edition ? 'bg-primary text-primary-foreground' : 'bg-card',
            )}
          >
            {edition ? <Check className="size-5" strokeWidth={3} aria-hidden="true" /> : <Pencil className="size-4.5" strokeWidth={2.6} aria-hidden="true" />}
          </button>
        }
      />

      {/* LA VUE D'ENSEMBLE : un chiffre, et la bande des quatre degrés. */}
      <section className="carte flex flex-col gap-2.5 p-4" aria-label="Avancée d’ensemble">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-heading text-3xl leading-none font-extrabold">{Math.round(total.avancee * 100)} %</p>
          <p className="text-sm font-bold text-muted-foreground">
            {total.parDegre[4]} sur {total.total} {total.total > 1 ? `${mot.pluriel} maîtrisés` : `${mot.pluriel.slice(0, -1)} maîtrisé`}
          </p>
        </div>
        {total.total > 0 ? (
          <div className={s.bande} role="img" aria-label={DEGRES.map((d) => `${total.parDegre[d.note]} ${d.nom.toLowerCase()}`).join(', ')}>
            {[...DEGRES].reverse().map((d) =>
              total.parDegre[d.note] > 0 ? <span key={d.note} className={TON[d.ton]} style={{ flexGrow: total.parDegre[d.note] }} /> : null,
            )}
            {total.parDegre[0] > 0 ? <span className={s.vide} style={{ flexGrow: total.parDegre[0] }} /> : null}
          </div>
        ) : null}
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-muted-foreground">
          {DEGRES.map((d) => (
            <li key={d.note} className="flex items-center gap-1.5">
              <span className={cn(s.point, TON[d.ton])} aria-hidden="true" />
              {d.nom}
            </li>
          ))}
        </ul>
      </section>

      {message ? (
        <p role="alert" className="rounded-2xl bg-destructive/10 px-3 py-2 text-sm font-bold text-destructive">
          {message}
        </p>
      ) : null}

      {total.total === 0 && !edition ? (
        <p className="carte p-4 text-sm font-bold text-balance">
          {examen === 'bac-francais'
            ? 'Inscris les textes de ta liste d’oral dans chaque objet d’étude, puis note-toi au fil de l’année.'
            : 'Ton tableau est vide. Ajoute tes matières et leurs chapitres avec le crayon.'}
        </p>
      ) : null}

      {colonnes.map((col) => (
        <section key={col.matiere} className="carte flex flex-col gap-1 p-3" aria-label={col.matiere}>
          <div className="flex items-center gap-3 px-1 pb-1.5">
            <h2 className="titre-section min-w-0 flex-1 truncate">{col.matiere}</h2>
            <span className="shrink-0 text-xs font-extrabold text-muted-foreground">
              {col.lignes.length === 0 ? '' : `${Math.round(col.avancee * 100)} %`}
            </span>
            <span className={s.jauge} role="img" aria-label={`${Math.round(col.avancee * 100)} % d’avancée`}>
              <span style={{ width: `${Math.round(col.avancee * 100)}%` }} />
            </span>
          </div>

          <ul className="flex flex-col">
            {col.lignes.map((l) => (
              <li key={l.id} className={s.ligne}>
                {edition ? (
                  <>
                    <input
                      defaultValue={l.titre}
                      maxLength={TITRE_MAX}
                      aria-label={`Nom : ${l.titre}`}
                      className={s.champ}
                      onBlur={(e) => renommer(l, e.currentTarget.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') e.currentTarget.blur()
                      }}
                    />
                    <button type="button" aria-label={`Supprimer ${l.titre}`} onClick={() => supprimer(l)} className={cn(s.outil, 'olympe-press')}>
                      <Trash2 className="size-4.5" strokeWidth={2.4} aria-hidden="true" />
                    </button>
                  </>
                ) : (
                  <>
                    <span className="min-w-0 flex-1 text-sm leading-snug font-bold text-pretty">{l.titre}</span>
                    <span className={s.notes} role="radiogroup" aria-label={`Maîtrise de ${l.titre} : ${nomDuDegre(l.maitrise)}`}>
                      {DEGRES.map((d) => (
                        <button
                          key={d.note}
                          type="button"
                          role="radio"
                          aria-checked={l.maitrise === d.note}
                          aria-label={d.nom}
                          title={d.nom}
                          onClick={() => noter(l, d.note)}
                          className={cn(s.note, l.maitrise >= d.note && TON_DE[l.maitrise])}
                        />
                      ))}
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>

          {edition || col.lignes.length === 0 ? <Ajout placeholder={`Ajouter ${mot.un}`} onAjouter={(titre, vider) => ajouter(col.matiere, titre, vider)} /> : null}
        </section>
      ))}

      {edition ? <NouvelleMatiere mot={mot.le} onAjouter={ajouter} /> : null}
    </div>
  )
}

/** La ligne d'ajout au pied d'une matière : un champ, un bouton « + ». */
function Ajout({ placeholder, onAjouter }: { placeholder: string; onAjouter: (titre: string, vider: () => void) => void }) {
  const [titre, setTitre] = useState('')
  const valider = () => onAjouter(titre, () => setTitre(''))
  return (
    <div className={cn(s.ligne, s.ajout)}>
      <input
        value={titre}
        maxLength={TITRE_MAX}
        placeholder={placeholder}
        aria-label={placeholder}
        className={s.champ}
        onChange={(e) => setTitre(e.currentTarget.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') valider()
        }}
      />
      <button type="button" aria-label={placeholder} disabled={!titre.trim()} onClick={valider} className={cn(s.outil, s.outilPlein, 'olympe-press')}>
        <Plus className="size-5" strokeWidth={3} aria-hidden="true" />
      </button>
    </div>
  )
}

/** Une matière de plus : son nom et son premier chapitre. */
function NouvelleMatiere({ mot, onAjouter }: { mot: string; onAjouter: (matiere: string, titre: string, apres?: () => void) => void }) {
  const [ouvert, setOuvert] = useState(false)
  const [matiere, setMatiere] = useState('')
  const [titre, setTitre] = useState('')
  if (!ouvert) {
    return (
      <Button variant="secondary" size="lg" className="w-full" onClick={() => setOuvert(true)}>
        <Plus /> Ajouter une matière
      </Button>
    )
  }
  return (
    <section className="carte flex flex-col gap-2.5 p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="titre-section">Nouvelle matière</h2>
        <button type="button" aria-label="Annuler" onClick={() => setOuvert(false)} className={cn(s.outil, 'olympe-press')}>
          <X className="size-5" strokeWidth={2.6} aria-hidden="true" />
        </button>
      </div>
      <input value={matiere} maxLength={MATIERE_MAX} placeholder="Nom de la matière" aria-label="Nom de la matière" className={cn(s.champ, s.champPlein)} onChange={(e) => setMatiere(e.currentTarget.value)} />
      <input value={titre} maxLength={TITRE_MAX} placeholder={`Son premier élément : ${mot}`} aria-label="Premier chapitre" className={cn(s.champ, s.champPlein)} onChange={(e) => setTitre(e.currentTarget.value)} />
      <Button
        size="lg"
        className="w-full"
        disabled={!matiere.trim() || !titre.trim()}
        onClick={() =>
          onAjouter(matiere, titre, () => {
            setMatiere('')
            setTitre('')
            setOuvert(false)
          })
        }
      >
        Ajouter
      </Button>
    </section>
  )
}
