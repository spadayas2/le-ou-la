import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { levels, worlds } from '../data'
import { todayString } from '../logic'
import { GOAL_TARGET, chestsReady, goalRounds, hardWords, isLevelUnlocked, starTotal, worldDone } from '../progress'
import type { Progress } from '../types'
import { CHEST_AT, items } from '../wardrobe'
import { Animal } from './looks'
import { ChestIcon, LockIcon, Mascot, MiniStar, MuteIcon, StarMark, StarRow, TriStarIcon, TrophyIcon } from './visuals'
import { Ground, Prop, worldProps } from './worldart'

const chestByLevel = (() => {
  const map = new Map<string, number>()
  const taken = new Set<number>()
  CHEST_AT.forEach((at, chest) => {
    let row = Math.min(Math.ceil(at / 3) - 1, levels.length - 1)
    while (taken.has(row) && row < levels.length - 1) row += 1
    taken.add(row)
    map.set(levels[row].id, chest)
  })
  return map
})()

type Props = {
  progress: Progress
  onOpenLevel: (levelId: string) => void
  onToggleMute: () => void
  onReset: () => void
  onOpenChest: () => void
  onOpenWardrobe: () => void
  onOpenTips: () => void
  onOpenHard: () => void
  onOpenPostcards: () => void
}

export function MapScreen({ progress, onOpenLevel, onToggleMute, onReset, onOpenChest, onOpenWardrobe, onOpenTips, onOpenHard, onOpenPostcards }: Props) {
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
  const hardCount = hardWords(progress).length
  const rounds = goalRounds(progress, todayString())
  const goalMet = rounds >= GOAL_TARGET
  const left = GOAL_TARGET - rounds
  const postcards = worlds.filter((world) => worldDone(world, progress)).length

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
          <button type="button" className="day-pill pill-btn" onClick={onOpenPostcards}>
            Cartes postales · {postcards}/{worlds.length}
          </button>
        </div>

        <section className={`goal-card${goalMet ? ' met' : ''}`} aria-label="Objectif du jour">
          <GoalRing done={Math.min(rounds, GOAL_TARGET)} />
          <div>
            <h2>Objectif du jour</h2>
            <p>{goalMet ? 'Atteint. Bravo !' : `Joue ${left} ${left === 1 ? 'partie' : 'parties'} de plus aujourd’hui`}</p>
            {progress.goalDays > 0 && (
              <p className="goal-days">{progress.goalDays} {progress.goalDays === 1 ? 'jour' : 'jours'} d’objectif atteint</p>
            )}
          </div>
        </section>

        <button type="button" className="hard-card" onClick={onOpenHard} disabled={hardCount === 0}>
          <span className="hard-badge">{hardCount}</span>
          <span className="hard-copy">
            <b>Mes mots difficiles</b>
            <span>
              {hardCount === 0 ? 'Les mots ratés du premier coup viendront ici' : hardCount === 1 ? 'Un mot à revoir' : `${hardCount} mots à revoir`}
            </span>
          </span>
          {hardCount > 0 && <i>Réviser</i>}
        </button>

        {ready > 0 && (
          <button type="button" className="chest-banner" onClick={onOpenChest}>
            <ChestIcon state="ready" />
            <span>{ready === 1 ? 'Un coffre t’attend !' : `${ready} coffres t’attendent !`}</span>
            <b>Ouvrir</b>
          </button>
        )}

        {worlds.map((world) => {
          const clearedCount = world.levels.filter((level) => progress.cleared[level.id]).length
          const propKinds = worldProps[world.id] ?? []
          return (
            <section className="world" key={world.id} style={{ '--accent': world.accent } as CSSProperties}>
              <div className="world-head" style={{ background: world.accent, color: world.onAccent }}>
                {propKinds[0] && <Prop kind={propKinds[0]} className="world-emblem" />}
                <div>
                  <h2>{world.title}</h2>
                  <p>{world.subtitle}</p>
                </div>
                <span className="world-count">{clearedCount}/{world.levels.length}</span>
              </div>
              <div className="level-list">
                <Ground id={world.id} />
                {world.levels.map((level, index) => {
                  const unlocked = isLevelUnlocked(level.id, progress, order)
                  const cleared = Boolean(progress.cleared[level.id])
                  const current = level.id === currentId
                  const flip = index % 2 === 1
                  const chest = chestByLevel.get(level.id)
                  const showChest = chest !== undefined
                  const chestAt = chest === undefined ? 0 : CHEST_AT[chest]
                  const chestState = chest === undefined ? 'locked' : chest < progress.chests ? 'open' : chestAt <= stars ? 'ready' : 'locked'
                  const propKind = propKinds[index % propKinds.length]
                  const copy = (
                    <span className="level-copy">
                      <span className="level-name">{level.title}</span>
                      {cleared ? <StarRow value={progress.stars[level.id] ?? 1} /> : current ? <span className="play-tag">Jouer</span> : null}
                    </span>
                  )
                  return (
                    <div
                      key={level.id}
                      className={`level-row${level.boss ? ' boss' : ''}${current ? ' current' : ''}${cleared ? ' done' : ''}${unlocked ? '' : ' locked'}`}
                    >
                      {!showChest && propKind && (
                        <Prop kind={propKind} className={`row-art ${flip ? 'left' : 'right'}`} />
                      )}
                      <button
                        type="button"
                        className="level-open"
                        disabled={!unlocked}
                        onClick={() => onOpenLevel(level.id)}
                      >
                        <span className="copy left">{flip ? null : copy}</span>
                        <span
                          className="bubble"
                          style={cleared && !level.boss ? { background: world.accent, color: world.onAccent } : undefined}
                        >
                          {!unlocked ? <LockIcon /> : level.boss ? <TrophyIcon /> : index + 1}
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

function GoalRing({ done }: { done: number }) {
  const radius = 22
  const length = 2 * Math.PI * radius
  return (
    <div className="goal-ring" role="img" aria-label={`${done} sur ${GOAL_TARGET}`}>
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r={radius} className="ring-bg" />
        <circle
          cx="28"
          cy="28"
          r={radius}
          className="ring-fg"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - done / GOAL_TARGET)}
          transform="rotate(-90 28 28)"
        />
      </svg>
      <span>{done}/{GOAL_TARGET}</span>
    </div>
  )
}
