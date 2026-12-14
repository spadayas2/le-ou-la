import type { Choice, StarRule } from './types'

const COMMIT_X = 108

export function decideSwipe(x: number, y: number): Choice | null {
  const ax = Math.abs(x)
  const ay = Math.abs(y)
  if (x > COMMIT_X && ax > ay * 0.75) return 'f'
  if (x < -COMMIT_X && ax > ay * 0.75) return 'm'
  return null
}

function spokenTokens(transcript: string): string[] {
  return transcript
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
}

function bareWord(word: string): string {
  return word.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function elides(noun: string): boolean {
  const first = bareWord(noun)[0]
  return Boolean(first && 'aeiouh'.includes(first))
}

function saidElidedNoun(text: string, noun: string): boolean {
  if (!elides(noun)) return false
  const name = bareWord(noun)
  const flat = text.replace(/['’]/g, '').replace(/\s+/g, '')
  return flat.startsWith(`l${name}`) || flat.startsWith(`le${name}`) || flat.startsWith(`la${name}`)
}

export function heardChoice(transcript: string, noun?: string, gender?: 'm' | 'f'): Choice | null {
  const tokens = spokenTokens(transcript)
  if (tokens.length === 0) return null
  const text = tokens.join(' ')
  if (noun && gender && saidElidedNoun(text, noun)) return gender
  const masculine = tokens.some((token) => token === 'le' || token === 'un' || token === 'masculin' || token === 'masculine')
  const feminine = tokens.some((token) => token === 'la' || token === 'une' || token === 'feminin' || token === 'feminine')
  const help = /sais pas|pas sur|je passe|no se|no lo se|not sure|dont know|do not know/.test(text)
    || tokens.some((token) => token === 'passe' || token === 'aide' || token === 'ayuda' || token === 'help' || token === 'skip')

  if (masculine && !feminine) return 'm'
  if (feminine && !masculine) return 'f'
  if (masculine && feminine) {
    const maleAt = tokens.findIndex((token) => token === 'le' || token === 'un' || token === 'masculin' || token === 'masculine')
    const femaleAt = tokens.findIndex((token) => token === 'la' || token === 'une' || token === 'feminin' || token === 'feminine')
    return maleAt < femaleAt ? 'm' : 'f'
  }
  if (help) return 'help'
  return null
}

export function elidedSpeech(text: string): string {
  return text.replace(/\bl['’]\s*/gi, 'l')
}

export function starsFor(misses: number, rule: StarRule): 1 | 2 | 3 {
  const allowed = rule === 'perfect' ? 0 : rule === 'twoMiss' ? 2 : 1
  if (misses <= allowed) return 3
  if (misses <= (rule === 'twoMiss' ? 4 : 2)) return 2
  return 1
}

export function todayString(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function daysBetween(earlier: string, later: string): number {
  const [ay, am, ad] = earlier.split('-').map(Number)
  const [by, bm, bd] = later.split('-').map(Number)
  const start = Date.UTC(ay, am - 1, ad)
  const end = Date.UTC(by, bm - 1, bd)
  return Math.round((end - start) / 86_400_000)
}
