import type { RoundResult, WordCard, Worn } from '../types'
import { speakFrench } from '../speech'
import { TopBar } from './TopBar'
import { Confetti, Mascot, SpeakerIcon, StarRow } from './visuals'
import { Postcard } from './worldart'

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
  goalReached: boolean
  postcard: { id: string; title: string; accent: string; gold: boolean } | null
  onPostcards: () => void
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

export function ResultsScreen({ levelTitle, result, nextTitle, muted, onToggleMute, onNext, onReplay, onMap, look, worn, chests, onChest, goalReached, postcard, onPostcards }: ResultsProps) {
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
      {(postcard || goalReached) && <Confetti />}
      <div className="results">
        <Mascot className="hop" look={look} worn={worn} />
        <StarRow value={result.stars} big />
        <h1 className="display">{heading}</h1>
        <p className="lead">{lead}</p>
        {goalReached && <p className="goal-pill">Objectif du jour atteint</p>}
        {postcard && (
          <div className="postcard-win">
            <Postcard id={postcard.id} accent={postcard.accent} gold={postcard.gold} />
            <p className="kicker">Carte postale débloquée</p>
            <p className="postcard-win-title">{postcard.title}</p>
            <button type="button" className="text-btn" onClick={onPostcards}>Voir mes cartes postales</button>
          </div>
        )}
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

export function PracticeDoneScreen({
  title,
  heading,
  lead,
  cards,
  goalReached,
  muted,
  onToggleMute,
  onMap,
}: {
  title: string
  heading: string
  lead: string
  cards: WordCard[]
  goalReached: boolean
  muted: boolean
  onToggleMute: () => void
  onMap: () => void
}) {
  return (
    <div className="screen">
      <TopBar title={title} muted={muted} onToggleMute={onToggleMute} onBack={onMap} />
      {goalReached && <Confetti />}
      <div className="results">
        <Mascot className="hop" />
        <h1 className="display">{heading}</h1>
        <p className="lead">{lead}</p>
        {goalReached && <p className="goal-pill">Objectif du jour atteint</p>}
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