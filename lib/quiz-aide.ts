// L'AIDE PENDANT LE QUIZ (30/11/2026, d'après Wilgo) : signaler une question,
// et demander à Marcel SANS quitter la manche. Les règles pures : les raisons
// proposées, les messages de retour, la demande envoyée à Marcel (la question,
// ses choix, la bonne réponse, celle de l'élève — tout ce qu'il faut pour qu'il
// explique CETTE question-là et pas une autre).

export type RaisonQuestion = 'faux' | 'mal_posee' | 'autre'

export const RAISONS_QUESTION: readonly { id: RaisonQuestion; libelle: string }[] = [
  { id: 'faux', libelle: 'La bonne réponse est fausse' },
  { id: 'mal_posee', libelle: 'La question est mal posée' },
  { id: 'autre', libelle: 'Autre chose' },
]

export function estRaisonQuestion(valeur: string): valeur is RaisonQuestion {
  return RAISONS_QUESTION.some((r) => r.id === valeur)
}

const MESSAGES: Record<string, string> = {
  ok: 'Merci, c’est noté : on va relire cette question.',
  trop: 'Tu as déjà beaucoup signalé aujourd’hui. Merci !',
  anonyme: 'Reconnecte-toi pour signaler cette question.',
  panne: 'Impossible pour le moment. Réessaie dans un instant.',
}

export function messageSignalementQuestion(code: string): string {
  return MESSAGES[code] ?? MESSAGES.panne
}

/**
 * Les demandes toutes prêtes, selon le moment : AVANT la réponse (`juste`
 * null, 01/12/2026) un indice sans la solution ; après, selon le verdict.
 */
export function suggestionsMarcel(juste: boolean | null): string[] {
  if (juste === null) return ['Donne-moi un indice', 'Explique-moi la question', 'Rappelle-moi le cours']
  return juste
    ? ['Explique-moi pourquoi c’est juste', 'Donne-moi un moyen de le retenir', 'Pose-moi une question du même genre']
    : ['Pourquoi ma réponse est fausse ?', 'Explique-moi la bonne réponse', 'Donne-moi un moyen de le retenir']
}

export type QuestionPourMarcel = {
  matiere: string | null
  enonce: string
  options: readonly string[]
  bonne: number
  /** L'index choisi par l'élève ; null pour « Je ne sais pas ». */
  choisie: number | null
  explication: string | null
}

const LETTRES = ['A', 'B', 'C', 'D', 'E', 'F']

/**
 * Le CONTEXTE de la question, collé devant la demande de l'élève. Marcel n'a
 * pas l'écran sous les yeux : sans lui, « pourquoi c'est faux ? » ne veut rien
 * dire. Borné (l'énoncé et les choix tronqués) pour ne pas gonfler le coût.
 */
export function demandeSurQuestion(q: QuestionPourMarcel, demande: string, revele = true): string {
  const court = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1)}…` : t)
  const enTete = [
    `Je fais un quiz${q.matiere ? ` de ${q.matiere}` : ''}. Voici la question :`,
    `« ${court(q.enonce.trim(), 600)} »`,
    ...q.options.slice(0, LETTRES.length).map((o, i) => `${LETTRES[i]}. ${court(o.trim(), 200)}`),
  ]
  // AVANT la réponse (01/12/2026) : Marcel ne connaît PAS la solution, il ne
  // peut donc pas la souffler ; on lui demande un coup de pouce.
  if (!revele) {
    return [
      ...enTete,
      'Je n’ai pas encore répondu. Aide-moi à réfléchir sans me donner la réponse ni éliminer de choix.',
      '',
      `Ma demande : ${court(demande.trim(), 500)}`,
    ].join('\n')
  }
  const lignes = [
    ...enTete,
    `La bonne réponse : ${LETTRES[q.bonne] ?? '?'}.`,
    q.choisie === null
      ? 'Je n’ai pas su répondre.'
      : q.choisie === q.bonne
        ? `J’ai répondu ${LETTRES[q.choisie]}, c’était juste.`
        : `J’ai répondu ${LETTRES[q.choisie] ?? '?'}, c’était faux.`,
  ]
  if (q.explication && q.explication.trim().length > 0) {
    lignes.push(`Le corrigé dit : « ${court(q.explication.trim(), 500)} »`)
  }
  lignes.push('', `Ma demande : ${court(demande.trim(), 500)}`)
  return lignes.join('\n')
}
