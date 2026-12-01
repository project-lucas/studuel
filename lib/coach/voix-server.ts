// LA VOIX DE MARCEL AU TÉLÉPHONE (30/11/2026) — ElevenLabs, côté serveur
// seulement : la clé (ELEVENLABS_API_KEY) ne quitte jamais le serveur.
//   · `transcrire` : la parole de l'élève → texte (Scribe) ;
//   · `dire`       : le texte de Marcel → mp3 (Flash v2.5, faible latence).
// La voix est celle des dictées (« Nicolas Petit », voix masculine française
// posée) tant que MARCEL_VOIX_ID ne dit pas autre chose.

const API = 'https://api.elevenlabs.io/v1'
const VOIX_PAR_DEFAUT = 'AmMsHJaCw4BtwV3KoUXF'
const MODELE_VOIX = 'eleven_flash_v2_5'
const MODELE_ECOUTE = 'scribe_v1'

export function voixDisponible(): boolean {
  return typeof process.env.ELEVENLABS_API_KEY === 'string' && process.env.ELEVENLABS_API_KEY.length > 0
}

function cle(): string {
  const k = process.env.ELEVENLABS_API_KEY
  if (!k) throw new Error('ELEVENLABS_API_KEY absente')
  return k
}

/** Ce que l'élève a dit, et combien de temps il a parlé (secondes, d'après les mots). */
export async function transcrire(
  audio: Blob,
  langue: string,
): Promise<{ texte: string; secondes: number }> {
  const corps = new FormData()
  corps.append('model_id', MODELE_ECOUTE)
  corps.append('language_code', langue)
  corps.append('tag_audio_events', 'false')
  corps.append('file', audio, 'parole.webm')
  const r = await fetch(`${API}/speech-to-text`, {
    method: 'POST',
    headers: { 'xi-api-key': cle() },
    body: corps,
    signal: AbortSignal.timeout(20_000),
  })
  if (!r.ok) throw new Error(`écoute ${r.status} : ${(await r.text()).slice(0, 160)}`)
  const j = (await r.json()) as { text?: unknown; words?: { end?: unknown }[] }
  const texte = typeof j.text === 'string' ? j.text.trim() : ''
  const fins = (Array.isArray(j.words) ? j.words : []).map((w) => Number(w?.end)).filter(Number.isFinite)
  return { texte, secondes: fins.length > 0 ? Math.max(...fins) : 0 }
}

/** Le mp3 de la phrase de Marcel, en base64 (prêt pour une balise audio). */
export async function dire(texte: string, langue: string): Promise<string> {
  const voix = process.env.MARCEL_VOIX_ID || VOIX_PAR_DEFAUT
  const r = await fetch(`${API}/text-to-speech/${voix}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': cle(), 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({
      text: texte,
      model_id: MODELE_VOIX,
      language_code: langue,
      voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.2, speed: 1.0 },
    }),
    signal: AbortSignal.timeout(20_000),
  })
  if (!r.ok) throw new Error(`voix ${r.status} : ${(await r.text()).slice(0, 160)}`)
  return Buffer.from(await r.arrayBuffer()).toString('base64')
}
