import { useEffect, useState } from 'react'
import { levelById, nextLevelId, worldOf } from './data'
import { todayString } from './logic'
import { applyAttempts, chestsReady, defaultProgress, loadProgress, markLevel, saveProgress } from './progress'
import { drawOffer, itemById } from './wardrobe'
import { primeVoices, stopSpeaking } from './speech'
import type { RoundResult, WordCard } from './types'
import { ChestScreen } from './components/ChestScreen'
import { DailyDoneScreen, ResultsScreen } from './components/ResultsScreen'
import { IntroScreen } from './components/IntroScreen'
import { MapScreen } from './components/MapScreen'
import { PlayScreen } from './components/PlayScreen'
import { TipsScreen } from './components/TipsScreen'
import { WardrobeScreen } from './components/WardrobeScreen'

type Screen =
  | { name: 'map' }
  | { name: 'chest'; n: number }
  | { name: 'wardrobe' }
  | { name: 'tips' }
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
    const fit = () => {
      const view = window.visualViewport
      const root = document.documentElement
      if (!view) return
      const top = view.offsetTop
      const bottom = Math.max(0, window.innerHeight - top - view.height)
      root.style.setProperty('--vv-top', `${top}px`)
      root.style.setProperty('--vv-bottom', `${bottom}px`)
    }
    fit()
    window.visualViewport?.addEventListener('resize', fit)
    window.visualViewport?.addEventListener('scroll', fit)
    window.addEventListener('orientationchange', fit)
    try {
      localStorage.removeItem('french-swipe-theme')
      delete document.documentElement.dataset.theme
    } catch {
      /* storage can be blocked */
    }
    return () => {
      window.visualViewport?.removeEventListener('resize', fit)
      window.visualViewport?.removeEventListener('scroll', fit)
      window.removeEventListener('orientationchange', fit)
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
  const ready = chestsReady(progress)

  function openChest() {
    if (ready <= 0) return
    const offer = progress.offer ?? drawOffer(progress.owned)
    if (offer.length === 0) {
      setProgress((current) => ({ ...current, chests: current.chests + 1, offer: null }))
      return
    }
    setProgress((current) => ({ ...current, offer }))
    setScreen({ name: 'chest', n: Date.now() })
  }

  function chooseItem(id: string) {
    const item = itemById(id)
    if (!item) return
    setProgress((current) => ({
      ...current,
      owned: current.owned.includes(id) ? current.owned : [...current.owned, id],
      worn: { ...current.worn, [item.slot]: id },
      chests: current.chests + 1,
      offer: null,
    }))
  }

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
        onOpenChest={openChest}
        onOpenWardrobe={() => setScreen({ name: 'wardrobe' })}
        onOpenTips={() => setScreen({ name: 'tips' })}
      />
    )
  } else if (screen.name === 'chest') {
    body = (
      <ChestScreen
        key={screen.n}
        offered={progress.offer ?? []}
        look={progress.look}
        worn={progress.worn}
        ready={ready}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onChoose={chooseItem}
        onMore={openChest}
        onWardrobe={() => setScreen({ name: 'wardrobe' })}
        onMap={goMap}
      />
    )
  } else if (screen.name === 'wardrobe') {
    body = (
      <WardrobeScreen
        progress={progress}
        muted={progress.muted}
        onToggleMute={toggleMute}
        onLook={(look) => setProgress((current) => ({ ...current, look }))}
        onWear={(slot, id) =>
          setProgress((current) => {
            const worn = { ...current.worn }
            if (worn[slot] === id) delete worn[slot]
            else worn[slot] = id
            return { ...current, worn }
          })
        }
        onClear={() => setProgress((current) => ({ ...current, worn: {} }))}
        onBack={goMap}
      />
    )
  } else if (screen.name === 'tips') {
    body = (
      <TipsScreen
        muted={progress.muted}
        onToggleMute={toggleMute}
        onBack={goMap}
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
        worn={progress.worn}
        chests={ready}
        onChest={openChest}
      />
    ) : null
  } else if (screen.name === 'daily') {
    body = (
      <PlayScreen
        key={screen.cards.map((card) => card.id).join('-')}
        title="Aujourd’hui"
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
