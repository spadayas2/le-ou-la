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
    ? 'Three stars means every first swipe is right.'
    : 'Three stars means you miss or skip at most once.'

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
            <button type="button" className="icon-btn" aria-label="Hear the example" onClick={() => speakFrench(level.example)}>
              <SpeakerIcon />
            </button>
          </div>
        </div>
        <div className="fine-print">
          <p>Swipe, or tap Speak and leave the mic on.</p>
          <p>{starLine}</p>
          <p>You clear the level either way. A miss comes back before the end.</p>
        </div>
        <div className="actions">
          <button type="button" className="btn" onClick={onStart}>Start</button>
        </div>
      </div>
    </div>
  )
}
