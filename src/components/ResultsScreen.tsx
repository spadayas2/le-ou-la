import type { RoundResult, WordCard } from '../types'
import { speakFrench } from '../speech'
import { TopBar } from './TopBar'
import { Mascot, SpeakerIcon, StarRow } from './visuals'

type ResultsProps = {
  levelTitle: string
  result: RoundResult
  nextTitle: string | null
  muted: boolean
  onToggleMute: () => void
  onNext: () => void
  onReplay: () => void
  onMap: () => void
  look: string
}

function groupsFor(missed: WordCard[]) {
  const groups = new Map<string, string[]>()
  for (const card of missed) {
    const hint = card.hint ?? 'Say the article with the noun.'
    const nouns = groups.get(hint) ?? []
    nouns.push(card.noun)
    groups.set(hint, nouns)
  }
  return [...groups.entries()].slice(0, 3)
}

export function ResultsScreen({ levelTitle, result, nextTitle, muted, onToggleMute, onNext, onReplay, onMap, look }: ResultsProps) {
  const lead = result.stars === 3
    ? 'That was a clean pass.'
    : result.stars === 2
      ? 'The last star is a short replay away.'
      : 'The next level is open. Replay this one whenever you want the other stars.'
  const heading = result.stars === 3 ? 'All three stars' : result.stars === 2 ? 'Two stars' : 'Level clear'
  const groups = groupsFor(result.missed)

  return (
    <div className="screen">
      <TopBar title={levelTitle} muted={muted} onToggleMute={onToggleMute} onBack={onMap} />
      <div className="results">
        <Mascot className="hop" look={look} />
        <StarRow value={result.stars} big />
        <h1 className="display">{heading}</h1>
        <p className="lead">{lead}</p>
        {groups.length > 0 && (
          <div className="recap">
            <p className="kicker">Worth another look</p>
            {groups.map(([hint, nouns]) => (
              <p key={hint}>
                <b lang="fr">{nouns.join(', ')}</b>
                <span>{hint}</span>
              </p>
            ))}
          </div>
        )}
        <div className="actions stack">
          {nextTitle && (
            <button type="button" className="btn" onClick={onNext}>Next · {nextTitle}</button>
          )}
          <button type="button" className="btn ghost" onClick={onReplay}>
            {result.stars < 3 ? 'Replay for stars' : 'Play again'}
          </button>
          <button type="button" className="text-btn" onClick={onMap}>Back to the path</button>
        </div>
      </div>
    </div>
  )
}

export function DailyDoneScreen({
  cards,
  muted,
  onToggleMute,
  onMap,
}: {
  cards: WordCard[]
  muted: boolean
  onToggleMute: () => void
  onMap: () => void
}) {
  return (
    <div className="screen">
      <TopBar title="Today" muted={muted} onToggleMute={onToggleMute} onBack={onMap} />
      <div className="results">
        <Mascot className="hop" />
        <h1 className="display">Today is done</h1>
        <p className="lead">Get these right again on another day and they become yours.</p>
        <ul className="review-list">
          {cards.map((card) => (
            <li key={card.id}>
              <span lang="fr">{card.reveal}</span>
              <button type="button" className="icon-btn" aria-label={`Hear ${card.reveal}`} onClick={() => speakFrench(card.reveal)}>
                <SpeakerIcon />
              </button>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button type="button" className="btn" onClick={onMap}>Back to the path</button>
        </div>
      </div>
    </div>
  )
}
