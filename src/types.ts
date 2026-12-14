export type Gender = 'm' | 'f'
export type Choice = Gender | 'help'
export type StarRule = 'perfect' | 'oneMiss' | 'twoMiss'

export type WordCard = {
  id: string
  noun: string
  gender: Gender
  reveal: string
  prompt?: string
  kicker?: string
  hint?: string
}

export type Level = {
  id: string
  title: string
  rule: string
  example: string
  starRule: StarRule
  boss?: boolean
  cards: WordCard[]
}

export type World = {
  id: string
  title: string
  subtitle: string
  accent: string
  onAccent: string
  levels: Level[]
}

export type Attempt = {
  id: string
  correct: boolean
}

export type RoundResult = {
  stars: 1 | 2 | 3
  attempts: Attempt[]
  missed: WordCard[]
}

export type WordMemory = {
  strength: 0 | 1 | 2 | 3
  lastCorrect: string | null
  hard?: number
}

export type Slot = 'tete' | 'visage' | 'cou' | 'cote'
export type Worn = Partial<Record<Slot, string>>

export type Progress = {
  stars: Record<string, 1 | 2 | 3>
  cleared: Record<string, true>
  words: Record<string, WordMemory>
  days: string[]
  muted: boolean
  dailyDone: string | null
  look: string
  owned: string[]
  worn: Worn
  chests: number
  offer: string[] | null
  goal: { day: string; rounds: number }
  goalDays: number
}
