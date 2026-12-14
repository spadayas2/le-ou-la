import { levels, uniqueCards } from './data'
import { daysBetween } from './logic'
import type { Attempt, Progress, Slot, WordCard, WordMemory, Worn, World } from './types'
import { CHEST_AT, animals, itemById, items } from './wardrobe'

// Open the app with ?test to get a separate save with every level unlocked.
export const TEST_MODE = typeof location !== 'undefined' && new URLSearchParams(location.search).has('test')
const KEY = TEST_MODE ? 'french-swipe-test' : 'french-swipe-v1'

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
    goal: { day: '', rounds: 0 },
    goalDays: 0,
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
  const goal =
    progress.goal && typeof progress.goal.day === 'string' && Number.isFinite(progress.goal.rounds)
      ? { day: progress.goal.day, rounds: Math.max(0, Math.floor(progress.goal.rounds)) }
      : { day: '', rounds: 0 }
  const goalDays = Number.isFinite(progress.goalDays) ? Math.max(0, Math.floor(progress.goalDays)) : 0
  return { ...progress, owned, worn, look, chests, goal, goalDays, offer: offer.length > 0 ? offer : null }
}

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return TEST_MODE ? testProgress() : defaultProgress()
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
  if (TEST_MODE || index <= 0) return true
  if (progress.cleared[levelId]) return true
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

// A missed word joins the hard deck and leaves after this many clean first tries.
const HARD_CLEAN = 2

export const GOAL_TARGET = 3

export function applyAttempts(progress: Progress, attempts: Attempt[], today: string): Progress {
  const words = { ...progress.words }
  for (const attempt of attempts) {
    const prev = words[attempt.id] ?? { strength: 0 as const, lastCorrect: null }
    const base = attempt.correct ? bump(prev, today) : prev
    let hard = prev.hard ?? 0
    if (!attempt.correct) hard = HARD_CLEAN
    else if (hard > 0) hard -= 1
    const { hard: _dropped, ...plain } = base
    words[attempt.id] = hard > 0 ? { ...plain, hard } : plain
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

export function hardWords(progress: Progress): WordCard[] {
  return uniqueCards().filter((card) => (progress.words[card.id]?.hard ?? 0) > 0)
}

export function hardDeck(progress: Progress, today: string): WordCard[] {
  const pool = hardWords(progress)
  return shuffle(pool, `${today}:hard:${pool.length}`).slice(0, 8)
}

export function goalRounds(progress: Progress, today: string): number {
  return progress.goal.day === today ? progress.goal.rounds : 0
}

export function streak(progress: Progress, today: string): number {
  const days = [...new Set(progress.days.filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day)))].sort()
  const last = days.at(-1)
  if (!last || daysBetween(last, today) > 1) return 0
  let count = 1
  for (let index = days.length - 1; index > 0; index -= 1) {
    if (daysBetween(days[index - 1], days[index]) !== 1) break
    count += 1
  }
  return count
}

export function addRound(progress: Progress, today: string): { progress: Progress; reached: boolean } {
  const before = goalRounds(progress, today)
  const rounds = before + 1
  const reached = before < GOAL_TARGET && rounds >= GOAL_TARGET
  return {
    progress: { ...progress, goal: { day: today, rounds }, goalDays: progress.goalDays + (reached ? 1 : 0) },
    reached,
  }
}

export function worldDone(world: World, progress: Progress): boolean {
  return world.levels.every((level) => progress.cleared[level.id])
}

export function worldGold(world: World, progress: Progress): boolean {
  return world.levels.every((level) => progress.stars[level.id] === 3)
}

function testProgress(): Progress {
  const base = defaultProgress()
  const done = levels.slice(0, 12)
  const today = new Date()
  const day = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const words: Record<string, WordMemory> = {}
  for (const card of uniqueCards().slice(0, 6)) words[card.id] = { strength: 1, lastCorrect: null, hard: 2 }
  return {
    ...base,
    stars: Object.fromEntries(done.map((level) => [level.id, 3 as const])),
    cleared: Object.fromEntries(done.map((level) => [level.id, true])),
    words,
    owned: items.slice(0, 4).map((item) => item.id),
    goal: { day, rounds: 2 },
    goalDays: 3,
  }
}

export function testFinishAll(progress: Progress): Progress {
  return {
    ...progress,
    stars: Object.fromEntries(levels.map((level) => [level.id, 3 as const])),
    cleared: Object.fromEntries(levels.map((level) => [level.id, true])),
  }
}

export function testAllItems(progress: Progress): Progress {
  return { ...progress, owned: items.map((item) => item.id), offer: null }
}