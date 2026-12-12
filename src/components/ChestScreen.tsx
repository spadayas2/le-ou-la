import { useEffect, useState } from 'react'
import type { Worn } from '../types'
import { itemById } from '../wardrobe'
import { Animal } from './looks'
import { TopBar } from './TopBar'
import { ChestIcon, Mascot } from './visuals'

type Props = {
  offered: string[]
  look: string
  worn: Worn
  ready: number
  muted: boolean
  onToggleMute: () => void
  onChoose: (id: string) => void
  onMore: () => void
  onWardrobe: () => void
  onMap: () => void
}

type Stage = 'closed' | 'opening' | 'choose' | 'done'

export function ChestScreen({ offered, look, worn, ready, muted, onToggleMute, onChoose, onMore, onWardrobe, onMap }: Props) {
  const [stage, setStage] = useState<Stage>('closed')
  const [selected, setSelected] = useState<string | null>(null)
  const [picked, setPicked] = useState<string | null>(null)
  const [choices] = useState(offered)

  useEffect(() => {
    if (stage !== 'opening') return
    const id = window.setTimeout(() => setStage('choose'), 620)
    return () => window.clearTimeout(id)
  }, [stage])

  const pickedItem = picked ? itemById(picked) : undefined

  return (
    <div className="screen">
      <TopBar title="Coffre" muted={muted} onToggleMute={onToggleMute} onBack={onMap} />
      <div className="results chest-screen">
        {(stage === 'closed' || stage === 'opening') && (
          <>
            <ChestIcon state="ready" className={`chest-big${stage === 'opening' ? ' shake' : ''}`} />
            <h1 className="display">Un coffre !</h1>
            <p className="lead">Trois accessoires au hasard. Tu en gardes un.</p>
            <div className="actions stack">
              <button type="button" className="btn gold" disabled={stage === 'opening'} onClick={() => setStage('opening')}>
                Ouvrir
              </button>
            </div>
          </>
        )}

        {stage === 'choose' && (
          <>
            <ChestIcon state="open" className="chest-mid" />
            <h1 className="display small">Choisis-en un</h1>
            <div className="offer">
              {choices.map((id, index) => {
                const item = itemById(id)
                if (!item) return null
                const active = selected === id
                return (
                  <button
                    key={id}
                    type="button"
                    className={`offer-card${active ? ' on' : ''}`}
                    style={{ animationDelay: `${index * 90}ms` }}
                    aria-pressed={active}
                    onClick={() => setSelected(id)}
                  >
                    <Animal id={look} worn={{ ...worn, [item.slot]: id }} className="offer-art" />
                    <span className="offer-name">{item.name}</span>
                    {item.origin && <span className="origin">{item.origin}</span>}
                  </button>
                )
              })}
            </div>
            <div className="actions stack">
              <button
                type="button"
                className="btn"
                disabled={!selected}
                onClick={() => {
                  if (!selected) return
                  setPicked(selected)
                  onChoose(selected)
                  setStage('done')
                }}
              >
                Choisir
              </button>
            </div>
          </>
        )}

        {stage === 'done' && (
          <>
            <Mascot className="hop big" look={look} worn={worn} />
            <h1 className="display small">{pickedItem?.name ?? 'Bravo'}</h1>
            <p className="lead">Tu le portes déjà. Tu peux changer dans la garde-robe.</p>
            <div className="actions stack">
              {ready > 0 && (
                <button type="button" className="btn gold" onClick={onMore}>
                  {ready === 1 ? 'Ouvrir le coffre suivant' : `Ouvrir le coffre suivant (${ready})`}
                </button>
              )}
              <button type="button" className={ready > 0 ? 'btn ghost' : 'btn'} onClick={onWardrobe}>Garde-robe</button>
              <button type="button" className="text-btn" onClick={onMap}>Retour au chemin</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
