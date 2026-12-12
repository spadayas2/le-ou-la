import { uniqueCards } from './data'
import { daysBetween } from './logic'
import type { Attempt, Progress, Slot, WordCard, WordMemory, Worn } from './types'
import { CHEST_AT, animals, itemById } from './wardrobe'

const KEY = 'french-swipe-v1'

export function defaultProgress(): Progress {
  return {
    stars: {},
    cleared: {},
    words: {},
    days: [],
    muted: false,
    dailyDone: null,
    look: 'cat',
    owned: [],
    worn: {},
    chests: 0,
    offer: null,
  }
}

function tidy(progress: Progress): Progress {
  const owned = Array.isArray(progress.owned)
    ? [...new Set(progress.owned.filter((id) => itemById(id)))]
    : []
  const worn: Worn = {}
  for (const [slot, id] of Object.entries(progress.worn ?? {})) {
    const item = id ? itemById(id) : undefined
    if (item && item.slot === slot && owned.includes(item.id)) worn[slot as Slot] = item.id
  }
  const offer = Array.isArray(progress.offer)
    ? progress.offer.filter((id) => itemById(id) && !owned.includes(id))
    : []
  const look = animals.some((animal) => animal.id === progress.look) ? progress.look : 'cat'
  const total = Object.values(progress.stars ?? {}).reduce((sum, value) => sum + value, 0)
  const earned = CHEST_AT.filter((at) => total >= at).length
  const chests = Math.min(Number.isFinite(progress.chests) ? Math.max(0, Math.floor(progress.chests)) : 0, earned)
  return { ...progress, owned, worn, look, chests, offer: offer.length > 0 ? offer : null }
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultProgress()
    const parsed = JSON.parse(raw) as Partial<Progress>
    return tidy({ ...defaultProgress(), ...parsed })
  } catch {
    return defaultProgress()
  }
}

export function chestTotal(): number {
  return CHEST_AT.length
}

export function chestsEarned(stars: number): number {
  return CHEST_AT.filter((at) => stars >= at).length
}

export function chestsReady(progress: Progress): number {
  return Math.max(0, chestsEarned(starTotal(progress)) - progress.chests)
}

export function saveProgress(progress: Progress): void {
  localStorage.setItem(KEY, JSON.stringify(progress))
}

export function isLevelUnlocked(levelId: string, progress: Progress, order: string[]): boolean {
  const index = order.indexOf(levelId)
  if (index <= 0) return true
  return Boolean(progress.cleared[order[index - 1]])
}

export function starTotal(progress: Progress): number {
  return Object.values(progress.stars).reduce((sum, value) => sum + value, 0)
}

function bump(prev: WordMemory, today: string): WordMemory {
  if (prev.lastCorrect === today) return prev
  if (prev.strength <= 0) return { strength: 1, lastCorrect: today }
  if (prev.strength === 1) return { strength: 2, lastCorrect: today }
  if (prev.strength === 2 && prev.lastCorrect && daysBetween(prev.lastCorrect, today) >= 2) {
    return { strength: 3, lastCorrect: today }
  }
  if (prev.strength === 2) return { ...prev, lastCorrect: today }
  return prev
}

export function applyAttempts(progress: Progress, attempts: Attempt[], today: string): Progress {
  const words = { ...progress.words }
  for (const attempt of attempts) {
    const prev = words[attempt.id] ?? { strength: 0 as const, lastCorrect: null }
    words[attempt.id] = attempt.correct ? bump(prev, today) : prev
  }
  const days = progress.days.includes(today) ? progress.days : [...progress.days, today]
  return { ...progress, words, days }
}

export function markLevel(progress: Progress, levelId: string, stars: 1 | 2 | 3): Progress {
  const previous = progress.stars[levelId] ?? 0
  const best = Math.max(previous, stars) as 1 | 2 | 3
  return {
    ...progress,
    cleared: { ...progress.cleared, [levelId]: true },
    stars: { ...progress.stars, [levelId]: best },
  }
}

function hash(seed: string): number {
  let value = 2166136261
  for (const char of seed) {
    value = Math.imul(value ^ char.charCodeAt(0), 16777619)
  }
  return value >>> 0
}

function shuffle<T>(items: T[], seed: string): T[] {
  let state = hash(seed)
  const copy = [...items]
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1))
    const current = copy[index]
    copy[index] = copy[swap]
    copy[swap] = current
  }
  return copy
}

export function dailyCards(progress: Progress, today: string): WordCard[] {
  const unique = uniqueCards()
  const learning = unique.filter((card) => {
    const memory = progress.words[card.id]
    return memory !== undefined && memory.strength < 3
  })
  const unseen = unique.filter((card) => progress.words[card.id] === undefined)
  const graduated = unique.filter((card) => progress.words[card.id]?.strength === 3)
  const picked = shuffle(learning, `${today}:learning`).slice(0, 3)
  if (picked.length < 3) {
    picked.push(...shuffle(unseen, `${today}:new`).slice(0, 3 - picked.length))
  }
  if (picked.length < 3) {
    picked.push(...shuffle(graduated, `${today}:kept`).slice(0, 3 - picked.length))
  }
  return picked
}
