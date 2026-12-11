import { useEffect, useState } from 'react'
import { levels, worlds } from '../data'
import { isLevelUnlocked, starTotal } from '../progress'
import type { Progress } from '../types'
import { Animal, Face, companionFor, latestWear, lookOwned, looks } from './looks'
import { LockIcon, Mascot, MuteIcon, StarMark, StarRow } from './visuals'

type Props = {
  progress: Progress
  onOpenLevel: (levelId: string) => void
  onToggleMute: () => void
  onReset: () => void
  onEquip: (look: string) => void
}

export function MapScreen({ progress, onOpenLevel, onToggleMute, onReset, onEquip }: Props) {
  const [resetArmed, setResetArmed] = useState(false)

  useEffect(() => {
    if (!resetArmed) return
    const id = window.setTimeout(() => setResetArmed(false), 2800)
    return () => window.clearTimeout(id)
  }, [resetArmed])
  const order = levels.map((level) => level.id)
  const stars = starTotal(progress)
  const currentId = order.find((id) => isLevelUnlocked(id, progress, order) && !progress.cleared[id])
  const pathComplete = order.every((id) => progress.cleared[id])
  const days = progress.days.length

  return (
    <div className="screen">
      <header className="map-bar">
        <div>
          <h1 className="brand">Le ou La</h1>
          <p className="tagline">Masculine, feminine, by heart</p>
        </div>
        <button type="button" className="icon-btn" onClick={onToggleMute} aria-label={progress.muted ? 'Turn sound on' : 'Turn sound off'} aria-pressed={progress.muted}>
          <MuteIcon muted={progress.muted} />
        </button>
      </header>
      <div className="scroll">
        <section className="hero">
          <Mascot look={lookOwned(progress.look, stars) ? progress.look : 'cat'} />
          <div className="hero-score">
            <p className="hero-count">
              <span>{stars}</span>
              <StarMark />
            </p>
            <p className="hero-label">{stars === 1 ? 'star' : 'stars'}</p>
            {pathComplete && <p className="hero-note">Path complete. Replay any level for a cleaner pass.</p>}
          </div>
        </section>

        <p className="day-pill">{days === 0 ? 'New here' : days === 1 ? '1 day practiced' : `${days} days practiced`}</p>

        {worlds.map((world) => {
          const clearedCount = world.levels.filter((level) => progress.cleared[level.id]).length
          return (
            <section className="world" key={world.id}>
              <div className="world-head" style={{ background: world.accent, color: world.onAccent }}>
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
                  const guest = companionFor(world.id)
                  const slot = Math.min(1, world.levels.length - 1)
                  const showGuest = guest && index === slot
                  const faceOwned = guest ? lookOwned(guest.face, stars) : false
                  const wear = guest ? latestWear(guest.wears, stars) : null
                  const wornId = wear ?? guest?.face ?? 'cat'
                  const wearing = Boolean(showGuest && faceOwned && progress.look === wornId)
                  const faceLook = looks.find((item) => item.id === guest?.face)
                  const copy = (
                    <span className="level-copy">
                      <span className="level-name">{level.title}</span>
                      {cleared ? <StarRow value={progress.stars[level.id] ?? 1} /> : current ? <span className="play-tag">Play</span> : null}
                    </span>
                  )
                  return (
                    <div
                      key={level.id}
                      className={`level-row${current ? ' current' : ''}${cleared ? ' done' : ''}${unlocked ? '' : ' locked'}`}
                    >
                      <button
                        type="button"
                        className="level-open"
                        disabled={!unlocked}
                        onClick={() => onOpenLevel(level.id)}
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
                      {showGuest && guest && (
                        <button
                          type="button"
                          className={`companion${flip ? ' on-left' : ' on-right'}${faceOwned ? '' : ' locked'}${wearing ? ' wearing' : ''}`}
                          disabled={!faceOwned}
                          aria-pressed={wearing}
                          aria-label={faceOwned ? (wearing ? `Wearing ${faceLook?.name ?? 'this'}. Tap to wear the cat again.` : `Wear the ${faceLook?.name ?? 'companion'}`) : `${faceLook?.name ?? 'Companion'} unlocks at ${faceLook?.stars ?? 0} stars`}
                          onClick={() => onEquip(wearing ? 'cat' : wornId)}
                        >
                          <span className="companion-art">
                            <Animal id={guest.face} className="companion-face" />
                            {wear && (
                              <span className="companion-badge">
                                <Face id={wear} />
                              </span>
                            )}
                          </span>
                          {!faceOwned && <span className="companion-tag">{faceLook?.stars} stars</span>}
                        </button>
                      )}
                    </div>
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
