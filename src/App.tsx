import { useEffect, useState } from 'react'
import { levelById, nextLevelId, worldOf } from './data'
import { todayString } from './logic'
import { applyAttempts, defaultProgress, loadProgress, markLevel, saveProgress } from './progress'
import { primeVoices, stopSpeaking } from './speech'
import type { RoundResult, WordCard } from './types'
import { DailyDoneScreen, ResultsScreen } from './components/ResultsScreen'
import { IntroScreen } from './components/IntroScreen'
import { MapScreen } from './components/MapScreen'
import { PlayScreen } from './components/PlayScreen'

type Screen =
  | { name: 'map' }
  | { name: 'intro'; levelId: string }
  | { name: 'play'; levelId: string }
  | { name: 'results'; levelId: string; result: RoundResult }
  | { name: 'daily'; cards: WordCard[] }
  | { name: 'dailyDone'; cards: WordCard[] }

export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [screen, setScreen] = useState<Screen>({ name: 'map' })

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    primeVoices()
    try {
      localStorage.removeItem('french-swipe-theme')
      delete document.documentElement.dataset.theme
    } catch {
      /* storage can be blocked */
    }
  }, [])

  function toggleMute() {
    stopSpeaking()
    setProgress((current) => ({ ...current, muted: !current.muted }))
  }

  function goMap() {
    stopSpeaking()
    setScreen({ name: 'map' })
  }

  function completeLevel(levelId: string, result: RoundResult) {
    const day = todayString()
    setProgress((current) => markLevel(applyAttempts(current, result.attempts, day), levelId, result.stars))
    setScreen({ name: 'results', levelId, result })
  }

  function completeDaily(cards: WordCard[], result: RoundResult) {
    const day = todayString()
    setProgress((current) => ({
      ...applyAttempts(current, result.attempts, day),
      dailyDone: day,
    }))
    setScreen({ name: 'dailyDone', cards })
  }

  const guide = Object.keys(progress.cleared).length === 0 && Object.keys(progress.words).length === 0

  let body
  if (screen.name === 'map') {
    body = (
      <MapScreen
        progress={progress}
        onOpenLevel={(levelId) => setScreen({ name: 'intro', levelId })}
        onToggleMute={toggleMute}
        onReset={() => {
          stopSpeaking()
          setProgress(defaultProgress())
        }}
        onEquip={(look) => setProgress((current) => ({ ...current, look }))}
      />
    )
  } else if (screen.name === 'intro') {
    const level = levelById(screen.levelId)
    const world = worldOf(screen.levelId)
    if (!level || !world) {
      body = null
    } else {
      const index = world.levels.findIndex((item) => item.id === level.id) + 1
      body = (
        <IntroScreen
          level={level}
          eyebrow={`${world.title} · ${index}`}
          muted={progress.muted}
          onToggleMute={toggleMute}
          onBack={goMap}
          onStart={() => setScreen({ name: 'play', levelId: level.id })}
        />
      )
    }
  } else if (screen.name === 'play') {
    const level = levelById(screen.levelId)
    body = level ? (
      <PlayScreen
        key={level.id}
        title={level.title}
        cards={level.cards}
        starRule={level.starRule}
        guide={guide}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onExit={goMap}
        onComplete={(result) => completeLevel(level.id, result)}
      />
    ) : null
  } else if (screen.name === 'results') {
    const level = levelById(screen.levelId)
    const nextId = nextLevelId(screen.levelId)
    const next = nextId ? levelById(nextId) : undefined
    body = level ? (
      <ResultsScreen
        levelTitle={level.title}
        result={screen.result}
        nextTitle={next?.title ?? null}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onNext={() => {
          if (next) setScreen({ name: 'intro', levelId: next.id })
        }}
        onReplay={() => setScreen({ name: 'play', levelId: level.id })}
        onMap={goMap}
        look={progress.look}
      />
    ) : null
  } else if (screen.name === 'daily') {
    body = (
      <PlayScreen
        key={screen.cards.map((card) => card.id).join('-')}
        title="Today"
        cards={screen.cards}
        starRule="oneMiss"
        guide={guide}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onExit={goMap}
        onComplete={(result) => completeDaily(screen.cards, result)}
      />
    )
  } else {
    body = (
      <DailyDoneScreen
        cards={screen.cards}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onMap={goMap}
      />
    )
  }

  return <div className="shell">{body}</div>
}
