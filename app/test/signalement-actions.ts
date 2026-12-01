'use server'

import { createClient } from '@/lib/supabase/server'
import { estRaisonQuestion, messageSignalementQuestion } from '@/lib/quiz-aide'

/**
 * Signaler une question du quiz (migration 653). La base revérifie tout
 * (raison, question existante, 30 par jour) : ici, on ne fait que relayer.
 */
export async function signalerQuestion(
  questionId: string,
  raison: string,
  note: string,
): Promise<{ ok: boolean; message: string }> {
  if (!estRaisonQuestion(raison) || !/^[0-9a-f-]{36}$/i.test(questionId)) {
    return { ok: false, message: messageSignalementQuestion('panne') }
  }
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('question_signaler', {
    p_question: questionId,
    p_raison: raison,
    p_note: typeof note === 'string' ? note.slice(0, 500) : '',
  })
  if (error) return { ok: false, message: messageSignalementQuestion('panne') }
  return { ok: data === 'ok', message: messageSignalementQuestion(String(data)) }
}
