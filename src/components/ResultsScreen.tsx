import type { RoundResult, WordCard, Worn } from '../types'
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
  worn: Worn
  chests: number
  onChest: () => void
}

function groupsFor(missed: WordCard[]) {
  const groups = new Map<string, string[]>()
  for (const card of missed) {
    const hint = card.hint ?? 'Dis l’article avec le nom.'
    const nouns = groups.get(hint) ?? []
    nouns.push(card.noun)
    groups.set(hint, nouns)
  }
  return [...groups.entries()].slice(0, 3)
}

export function ResultsScreen({ levelTitle, result, nextTitle, muted, onToggleMute, onNext, onReplay, onMap, look, worn, chests, onChest }: ResultsProps) {
  const lead = result.stars === 3
    ? 'Sans faute.'
    : result.stars === 2
      ? 'Rejoue pour la dernière étoile.'
      : 'Le niveau suivant est ouvert. Rejoue celui-ci quand tu veux les autres étoiles.'
  const heading = result.stars === 3 ? 'Les trois étoiles' : result.stars === 2 ? 'Deux étoiles' : 'Niveau réussi'
  const groups = groupsFor(result.missed)

  return (
    <div className="screen">
      <TopBar title={levelTitle} muted={muted} onToggleMute={onToggleMute} onBack={onMap} />
      <div className="results">
        <Mascot className="hop" look={look} worn={worn} />
        <StarRow value={result.stars} big />
        <h1 className="display">{heading}</h1>
        <p className="lead">{lead}</p>
        {groups.length > 0 && (
          <div className="recap">
            <p className="kicker">À revoir</p>
            {groups.map(([hint, nouns]) => (
              <p key={hint}>
                <b lang="fr">{nouns.join(', ')}</b>
                <span>{hint}</span>
              </p>
            ))}
          </div>
        )}
        <div className="actions stack">
          {chests > 0 && (
            <button type="button" className="btn gold" onClick={onChest}>
              {chests === 1 ? 'Ouvrir le coffre' : `Ouvrir un coffre (${chests})`}
            </button>
          )}
          {nextTitle && (
            <button type="button" className={chests > 0 ? 'btn ghost' : 'btn'} onClick={onNext}>Suivant · {nextTitle}</button>
          )}
          <button type="button" className="btn ghost" onClick={onReplay}>
            {result.stars < 3 ? 'Rejouer pour les étoiles' : 'Rejouer'}
          </button>
          <button type="button" className="text-btn" onClick={onMap}>Retour au chemin</button>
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
      <TopBar title="Aujourd’hui" muted={muted} onToggleMute={onToggleMute} onBack={onMap} />
      <div className="results">
        <Mascot className="hop" />
        <h1 className="display">C’est fait pour aujourd’hui</h1>
        <p className="lead">Retrouve-les un autre jour et ils seront à toi.</p>
        <ul className="review-list">
          {cards.map((card) => (
            <li key={card.id}>
              <span lang="fr">{card.reveal}</span>
              <button type="button" className="icon-btn" aria-label={`Écouter ${card.reveal}`} onClick={() => speakFrench(card.reveal)}>
                <SpeakerIcon />
              </button>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button type="button" className="btn" onClick={onMap}>Retour au chemin</button>
        </div>
      </div>
    </div>
  )
}
