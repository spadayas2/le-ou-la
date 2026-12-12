import { elidedSpeech } from './logic'

type VoiceInfo = { name: string; lang: string; localService?: boolean }

const FEMALE = [
  'denise', 'eloise', 'éloïse', 'vivienne', 'brigitte', 'celeste', 'céleste', 'coralie', 'jacqueline', 'josephine',
  'yvette', 'hortense', 'julie', 'amelie', 'amélie', 'audrey', 'aurelie', 'aurélie', 'marie', 'virginie', 'lea', 'léa',
  'sylvie', 'charline', 'ariane', 'female', 'femme', 'thierry-f',
]
const MALE = [
  'henri', 'remy', 'rémy', 'claude', 'antoine', 'jean', 'paul', 'thomas', 'maurice', 'fabrice', 'alain', 'jerome',
  'jérôme', 'gerard', 'gérard', 'guy', 'nicolas', 'daniel', 'mathieu', 'male', 'homme', 'fred', 'louis',
]
const ROBOTIC = ['espeak', 'compact', 'novelty', 'festival', 'mbrola']

export function voiceScore(voice: VoiceInfo): number {
  const name = voice.name.toLowerCase()
  const lang = voice.lang.toLowerCase().replace('_', '-')
  if (!lang.startsWith('fr')) return -Infinity
  let score = 0
  if (lang === 'fr-fr') score += 12
  else if (lang === 'fr-ca' || lang === 'fr-be' || lang === 'fr-ch') score += 4
  if (/natural|neural|online|premium|enhanced|siri/.test(name)) score += 60
  if (name.includes('google')) score += 45
  if (FEMALE.some((item) => name.includes(item))) score += 30
  if (MALE.some((item) => name.includes(item))) score -= 100
  if (ROBOTIC.some((item) => name.includes(item))) score -= 80
  return score
}

export function pickFrenchVoice<T extends VoiceInfo>(voices: T[]): T | undefined {
  let best: T | undefined
  let bestScore = -Infinity
  for (const voice of voices) {
    const score = voiceScore(voice)
    if (score > bestScore) {
      best = voice
      bestScore = score
    }
  }
  return best
}

function frenchVoice(): SpeechSynthesisVoice | undefined {
  return pickFrenchVoice(window.speechSynthesis.getVoices())
}

export function primeVoices(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.getVoices()
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    window.speechSynthesis.getVoices()
  })
}

export function stopSpeaking(): void {
  window.speechSynthesis?.cancel()
}

export function speakFrench(text: string): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const synth = window.speechSynthesis
  synth.cancel()
  const utterance = new SpeechSynthesisUtterance(elidedSpeech(text))
  const voice = frenchVoice()
  utterance.lang = voice?.lang ?? 'fr-FR'
  utterance.rate = 0.92
  utterance.pitch = 1.04
  if (voice) utterance.voice = voice
  synth.resume()
  synth.speak(utterance)
}

export function nudge(): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(12)
  }
}

export type ListenResult =
  | { ok: true; transcripts: string[] }
  | { ok: false; reason: 'denied' | 'no-speech' | 'unavailable' | 'no-mic' | 'failed' }

type HeardLine = { transcript: string }

type HeardResult = {
  length: number
  [index: number]: HeardLine
}

type RecognitionEvent = {
  results: ArrayLike<HeardResult> & { length: number }
}

type RecognitionErrorEvent = {
  error: string
}

type Recognition = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  continuous: boolean
  onresult: ((event: RecognitionEvent) => void) | null
  onerror: ((event: RecognitionErrorEvent) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

type RecognitionCtor = new () => Recognition

function recognitionCtor(): RecognitionCtor | null {
  if (typeof window === 'undefined') return null
  const host = window as Window & {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null
}

export function speechInputAvailable(): boolean {
  return recognitionCtor() !== null
}

export function listenFrench(onDone: (result: ListenResult) => void): () => void {
  const Ctor = recognitionCtor()
  if (!Ctor) {
    onDone({ ok: false, reason: 'unavailable' })
    return () => {}
  }

  const recognition = new Ctor()
  recognition.lang = 'fr-FR'
  recognition.interimResults = false
  recognition.maxAlternatives = 5
  recognition.continuous = false

  let settled = false
  const finish = (result: ListenResult) => {
    if (settled) return
    settled = true
    try {
      recognition.stop()
    } catch {
      /* already stopped */
    }
    onDone(result)
  }

  recognition.onresult = (event) => {
    const heard = event.results[event.results.length - 1]
    const transcripts: string[] = []
    for (let index = 0; index < heard.length; index += 1) transcripts.push(heard[index].transcript)
    finish({ ok: true, transcripts })
  }

  recognition.onerror = (event) => {
    if (event.error === 'aborted') return
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') finish({ ok: false, reason: 'denied' })
    else if (event.error === 'no-speech') finish({ ok: false, reason: 'no-speech' })
    else if (event.error === 'audio-capture') finish({ ok: false, reason: 'no-mic' })
    else finish({ ok: false, reason: 'failed' })
  }

  recognition.onend = () => finish({ ok: false, reason: 'no-speech' })

  try {
    recognition.start()
  } catch {
    finish({ ok: false, reason: 'failed' })
  }

  return () => {
    if (settled) return
    settled = true
    try {
      recognition.abort()
    } catch {
      /* already stopped */
    }
  }
}
