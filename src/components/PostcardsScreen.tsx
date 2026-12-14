import { worlds } from '../data'
import { worldDone, worldGold } from '../progress'
import type { Progress } from '../types'
import { TopBar } from './TopBar'
import { Postcard, postcardTitle } from './worldart'

type Props = {
  progress: Progress
  muted: boolean
  focus?: string
  onToggleMute: () => void
  onBack: () => void
}

export function PostcardsScreen({ progress, muted, focus, onToggleMute, onBack }: Props) {
  const got = worlds.filter((world) => worldDone(world, progress)).length
  return (
    <div className="screen">
      <TopBar title="Cartes postales" muted={muted} onToggleMute={onToggleMute} onBack={onBack} />
      <div className="scroll postcards">
        <p className="count">{got}/{worlds.length} cartes</p>
        <div className="postcard-grid">
          {worlds.map((world) => {
            const done = worldDone(world, progress)
            const gold = done && worldGold(world, progress)
            const cleared = world.levels.filter((level) => progress.cleared[level.id]).length
            const perfect = world.levels.filter((level) => progress.stars[level.id] === 3).length
            return (
              <article className={`postcard-item${focus === world.id ? ' focus' : ''}`} key={world.id}>
                <Postcard id={world.id} accent={world.accent} locked={!done} gold={gold} />
                <h2>{done ? postcardTitle[world.id] : world.title}</h2>
                <p>
                  {!done
                    ? `Termine ce monde pour la gagner · ${cleared}/${world.levels.length}`
                    : gold
                      ? 'Édition dorée'
                      : `Trois étoiles partout pour l’édition dorée · ${perfect}/${world.levels.length}`}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
