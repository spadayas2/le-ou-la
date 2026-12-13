import { useEffect, useState } from 'react'
import { levels, worlds } from '../data'
import { chestsReady, isLevelUnlocked, starTotal } from '../progress'
import type { Progress } from '../types'
import { CHEST_AT, items } from '../wardrobe'
import { Animal } from './looks'
import { ChestIcon, LockIcon, Mascot, MiniStar, MuteIcon, StarMark, StarRow, TriStarIcon } from './visuals'

type Props = {
  progress: Progress
  onOpenLevel: (levelId: string) => void
  onToggleMute: () => void
  onReset: () => void
  onOpenChest: () => void
  onOpenWardrobe: () => void
  onOpenTips: () => void
}

export function MapScreen({ progress, onOpenLevel, onToggleMute, onReset, onOpenChest, onOpenWardrobe, onOpenTips }: Props) {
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
  const perfect = Object.values(progress.stars).filter((value) => value === 3).length
  const days = progress.days.length
  const ready = chestsReady(progress)

  return (
    <div className="screen">
      <div className="stats-bar">
        <button type="button" className="stat-avatar" onClick={onOpenWardrobe} aria-label="Ouvrir la garde-robe">
          <Animal id={progress.look} />
        </button>
        <p className="stat stars-stat" aria-label={`${stars} ${stars === 1 ? 'étoile' : 'étoiles'}`}>
          <MiniStar />
          <span>{stars}</span>
        </p>
        <p className="stat crown-stat" aria-label={`${perfect} ${perfect === 1 ? 'niveau' : 'niveaux'} à trois étoiles`}>
          <TriStarIcon />
          <span>{perfect}</span>
        </p>
        <button type="button" className="icon-btn small" onClick={onToggleMute} aria-label={progress.muted ? 'Activer le son' : 'Couper le son'} aria-pressed={progress.muted}>
          <MuteIcon muted={progress.muted} />
        </button>
      </div>
      <div className="scroll">
        <header className="title-block">
          <h1 className="brand">
            <span className="le">Le</span> <span className="brand-ou">ou</span> <span className="la">La</span>
          </h1>
          <p className="tagline">Le masculin et le féminin, par cœur</p>
        </header>

        <section className="hero">
          <button type="button" className="hero-mascot" onClick={onOpenWardrobe} aria-label="Ouvrir la garde-robe">
            <Mascot look={progress.look} worn={progress.worn} />
          </button>
          <div className="hero-score">
            <p className="hero-count">
              <span>{stars}</span>
              <StarMark />
            </p>
            <p className="hero-label">{stars === 1 ? 'étoile' : 'étoiles'}</p>
            {pathComplete && <p className="hero-note">Chemin terminé. Rejoue un niveau pour un passage plus net.</p>}
          </div>
        </section>

        <div className="pills">
          <p className="day-pill">{days === 0 ? 'Première visite' : days === 1 ? '1 jour' : `${days} jours`}</p>
          <button type="button" className="day-pill pill-btn" onClick={onOpenTips}>Règles</button>
          <button type="button" className="day-pill pill-btn" onClick={onOpenWardrobe}>
            Garde-robe · {progress.owned.length}/{items.length}
          </button>
        </div>

        {ready > 0 && (
          <button type="button" className="chest-banner" onClick={onOpenChest}>
            <ChestIcon state="ready" />
            <span>{ready === 1 ? 'Un coffre t’attend !' : `${ready} coffres t’attendent !`}</span>
            <b>Ouvrir</b>
          </button>
        )}

        {worlds.map((world, worldIndex) => {
          const clearedCount = world.levels.filter((level) => progress.cleared[level.id]).length
          const chestAt = CHEST_AT[worldIndex]
          const chestRow = Math.min(1, world.levels.length - 1)
          const chestState = worldIndex < progress.chests ? 'open' : (chestAt ?? Infinity) <= stars ? 'ready' : 'locked'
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
                  const showChest = chestAt !== undefined && index === chestRow
                  const copy = (
                    <span className="level-copy">
                      <span className="level-name">{level.title}</span>
                      {cleared ? <StarRow value={progress.stars[level.id] ?? 1} /> : current ? <span className="play-tag">Jouer</span> : null}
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
                      {showChest && (
                      <button
                        type="button"
                        className={`chest-slot${flip ? ' on-left' : ' on-right'} ${chestState}`}
                        disabled={chestState !== 'ready'}
                        onClick={onOpenChest}
                        aria-label={
                          chestState === 'ready'
                            ? 'Ouvrir le coffre'
                            : chestState === 'open'
                              ? 'Coffre ouvert'
                              : `Ce coffre s’ouvre à ${chestAt} étoiles`
                        }
                      >
                        <ChestIcon state={chestState} />
                        {chestState === 'locked' && <span className="chest-tag">{chestAt} étoiles</span>}
                        {chestState === 'ready' && <span className="chest-tag go">Ouvrir</span>}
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
          {resetArmed ? 'Touche encore pour effacer' : 'Effacer la progression'}
        </button>
      </div>
    </div>
  )
}
