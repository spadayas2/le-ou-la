import { useEffect, useState } from 'react'
import { levels, worlds } from '../data'
import { isLevelUnlocked, ownedCount } from '../progress'
import type { Progress } from '../types'
import { LockIcon, Mascot, MuteIcon, StarRow } from './visuals'

type Props = {
  progress: Progress
  today: string
  onOpenLevel: (levelId: string) => void
  onDaily: () => void
  onToggleMute: () => void
  onReset: () => void
}

export function MapScreen({ progress, today, onOpenLevel, onDaily, onToggleMute, onReset }: Props) {
  const [resetArmed, setResetArmed] = useState(false)

  useEffect(() => {
    if (!resetArmed) return
    const id = window.setTimeout(() => setResetArmed(false), 2800)
    return () => window.clearTimeout(id)
  }, [resetArmed])
  const order = levels.map((level) => level.id)
  const owned = ownedCount(progress)
  const seen = Object.keys(progress.words).length > 0
  const dailyDone = progress.dailyDone === today
  const currentId = order.find((id) => isLevelUnlocked(id, progress, order) && !progress.cleared[id])
  const pathComplete = order.every((id) => progress.cleared[id])
  const started = order.some((id) => progress.cleared[id])
  const days = progress.days.length

  return (
    <div className="screen">
      <header className="map-bar">
        <div>
          <h1 className="brand">French Swipe</h1>
          <p className="tagline">Masculine, feminine, by heart</p>
        </div>
        <button type="button" className="icon-btn" onClick={onToggleMute} aria-label={progress.muted ? 'Turn sound on' : 'Turn sound off'} aria-pressed={progress.muted}>
          <MuteIcon muted={progress.muted} />
        </button>
      </header>
      <div className="scroll">
        <section className="hero">
          <Mascot />
          <div>
            <p className="hero-count">{owned}</p>
            <p className="hero-label">{owned === 1 ? 'word you own' : 'words you own'}</p>
            <p className="hero-note">
              {pathComplete ? 'Path complete. Replay any level for a cleaner pass.' : 'A word becomes yours across different days.'}
            </p>
          </div>
        </section>

        <p className="day-pill">{days === 0 ? 'New here' : days === 1 ? '1 day practiced' : `${days} days practiced`}</p>

        <button type="button" className={dailyDone ? 'daily done' : 'daily'} onClick={dailyDone ? undefined : onDaily}>
          <span className="daily-mark" aria-hidden="true">{dailyDone ? '✓' : '3'}</span>
          <span className="daily-copy">
            <span className="kicker">Today</span>
            <span className="daily-title">
              {dailyDone ? 'You practiced today' : seen ? 'Three words coming back' : 'Three easy cards'}
            </span>
            <span className="daily-sub">{dailyDone ? 'Come back tomorrow.' : 'No stars to lose.'}</span>
          </span>
        </button>

        {!started && (
          <div className="howto">
            <p>Swipe, or tap Speak</p>
            <div className="howto-row">
              <span className="le">← le</span>
              <span className="up">↑ not sure</span>
              <span className="la">la →</span>
            </div>
          </div>
        )}

        {worlds.map((world) => {
          const clearedCount = world.levels.filter((level) => progress.cleared[level.id]).length
          return (
            <section className="world" key={world.id}>
              <div className="world-head">
                <div>
                  <h2>{world.title}</h2>
                  <p>{world.subtitle}</p>
                </div>
                <span className="world-count">{clearedCount}/{world.levels.length}</span>
              </div>
              <div className="level-list">
                {world.levels.map((level, index) => {
                  const unlocked = isLevelUnlocked(level.id, progress, order)
                  const cleared = Boolean(progress.cleared[level.id])
                  const current = level.id === currentId
                  const flip = index % 2 === 1
                  const copy = (
                    <span className="level-copy">
                      <span className="level-name">{level.title}</span>
                      {cleared ? <StarRow value={progress.stars[level.id] ?? 1} /> : current ? <span className="play-tag">Play</span> : null}
                    </span>
                  )
                  return (
                    <button
                      key={level.id}
                      type="button"
                      className={`level-row${current ? ' current' : ''}${cleared ? ' done' : ''}${unlocked ? '' : ' locked'}`}
                      onClick={() => {
                        if (unlocked) onOpenLevel(level.id)
                      }}
                    >
                      <span className="copy left">{flip ? null : copy}</span>
                      <span
                        className="bubble"
                        style={cleared ? { background: world.accent, color: world.onAccent } : undefined}
                      >
                        {unlocked ? index + 1 : <LockIcon />}
                      </span>
                      <span className="copy right">{flip ? copy : null}</span>
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}

        <button
          type="button"
          className="text-btn"
          onClick={() => {
            if (!resetArmed) {
              setResetArmed(true)
              return
            }
            setResetArmed(false)
            onReset()
          }}
        >
          {resetArmed ? 'Tap again to reset' : 'Reset progress'}
        </button>
      </div>
    </div>
  )
}
