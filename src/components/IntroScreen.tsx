import type { Level } from '../types'
import { speakFrench } from '../speech'
import { TopBar } from './TopBar'
import { SpeakerIcon } from './visuals'

type Props = {
  level: Level
  eyebrow: string
  muted: boolean
  onToggleMute: () => void
  onBack: () => void
  onStart: () => void
}

export function IntroScreen({ level, eyebrow, muted, onToggleMute, onBack, onStart }: Props) {
  const starLine = level.starRule === 'perfect'
    ? 'Trois étoiles : chaque premier geste est juste.'
    : level.starRule === 'twoMiss'
      ? 'Trois étoiles : deux erreurs au plus.'
      : 'Trois étoiles : une erreur au plus.'

  return (
    <div className="screen">
      <TopBar muted={muted} onToggleMute={onToggleMute} onBack={onBack} />
      <div className="intro">
        <p className="kicker">{eyebrow}</p>
        <h1 className="display">{level.title}</h1>
        <div className="rule-card">
          <p>{level.rule}</p>
          <div className="example-row">
            <p className="example" lang="fr">{level.example}</p>
            <button type="button" className="icon-btn" aria-label="Écouter l’exemple" onClick={() => speakFrench(level.example)}>
              <SpeakerIcon />
            </button>
          </div>
        </div>
        <div className="fine-print">
          <p>Glisse, ou touche Parler et laisse le micro ouvert.</p>
          <p>{starLine}</p>
          <p>Tu réussis le niveau dans tous les cas. Une erreur revient avant la fin.</p>
        </div>
        <div className="actions">
          <button type="button" className="btn" onClick={onStart}>Commencer</button>
        </div>
      </div>
    </div>
  )
}
