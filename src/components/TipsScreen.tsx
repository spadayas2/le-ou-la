import { tips } from '../data'
import { speakFrench } from '../speech'
import { TopBar } from './TopBar'
import { SpeakerIcon } from './visuals'

type Props = {
  muted: boolean
  onToggleMute: () => void
  onBack: () => void
}

export function TipsScreen({ muted, onToggleMute, onBack }: Props) {
  return (
    <div className="screen">
      <TopBar title="Règles" muted={muted} onToggleMute={onToggleMute} onBack={onBack} />
      <div className="scroll tips">
        {tips.map((tip) => (
          <article className="rule-card" key={tip.title}>
            <p className="kicker">{tip.title}</p>
            <p>{tip.body}</p>
            <div className="example-row">
              <p className="example" lang="fr">{tip.example}</p>
              <button type="button" className="icon-btn" aria-label={`Écouter ${tip.example}`} onClick={() => speakFrench(tip.example)}>
                <SpeakerIcon />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
