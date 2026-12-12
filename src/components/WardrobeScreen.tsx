import type { Progress, Slot } from '../types'
import { animals, items, slots } from '../wardrobe'
import { Animal, ItemIcon } from './looks'
import { TopBar } from './TopBar'
import { Mascot } from './visuals'

type Props = {
  progress: Progress
  muted: boolean
  onToggleMute: () => void
  onLook: (id: string) => void
  onWear: (slot: Slot, id: string) => void
  onClear: () => void
  onBack: () => void
}

export function WardrobeScreen({ progress, muted, onToggleMute, onLook, onWear, onClear, onBack }: Props) {
  const wearing = Object.values(progress.worn).some(Boolean)
  return (
    <div className="screen">
      <TopBar title="Garde-robe" muted={muted} onToggleMute={onToggleMute} onBack={onBack} />
      <div className="wardrobe-fixed">
        <div className="wardrobe-stage">
          <Mascot className="wardrobe-mascot" look={progress.look} worn={progress.worn} />
          {wearing && (
            <button type="button" className="text-btn tiny" onClick={onClear}>Tout enlever</button>
          )}
        </div>

        <p className="kicker">Ma mascotte</p>
        <div className="animal-row">
          {animals.map((animal) => (
            <button
              key={animal.id}
              type="button"
              className={`animal-chip${progress.look === animal.id ? ' on' : ''}`}
              aria-pressed={progress.look === animal.id}
              aria-label={animal.name}
              onClick={() => onLook(animal.id)}
            >
              <Animal id={animal.id} className="chip-art" />
              <span>{animal.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="scroll wardrobe">

        <p className="count">{progress.owned.length}/{items.length} accessoires</p>

        {slots.map((slot) => {
          const group = items.filter((item) => item.slot === slot.id)
          const have = group.filter((item) => progress.owned.includes(item.id)).length
          return (
            <section className="slot-group" key={slot.id}>
              <h2>
                {slot.label}
                <span>{have}/{group.length}</span>
              </h2>
              <div className="item-grid">
                {group.map((item) => {
                  const owned = progress.owned.includes(item.id)
                  const on = progress.worn[item.slot] === item.id
                  if (!owned) {
                    return (
                      <div key={item.id} className="item-tile locked" aria-label="Pas encore trouvé">
                        <span className="item-lock">?</span>
                        <span className="item-name">À trouver</span>
                      </div>
                    )
                  }
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`item-tile${on ? ' on' : ''}`}
                      aria-pressed={on}
                      onClick={() => onWear(item.slot, item.id)}
                    >
                      <ItemIcon id={item.id} className="item-art" />
                      <span className="item-name">{item.name}</span>
                      {item.origin && <span className="origin">{item.origin}</span>}
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
