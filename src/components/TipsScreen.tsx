import { spanishDifferent, spanishSame, tips } from '../data'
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
        <section className="spanish" aria-labelledby="spanish-title">
          <h2 id="spanish-title" className="spanish-title">Pour les hispanophones</h2>
          <p className="spanish-lead">Beaucoup de mots ont le même genre qu’en espagnol. Quelques-uns changent.</p>
          <SpanishList title="Pareil qu’en espagnol" tone="same" pairs={spanishSame} />
          <SpanishList title="Attention, c’est différent" tone="diff" pairs={spanishDifferent} />
        </section>
      </div>
    </div>
  )
}

function SpanishList({ title, tone, pairs }: { title: string; tone: 'same' | 'diff'; pairs: { es: string; fr: string }[] }) {
  return (
    <article className={`rule-card spanish-card ${tone}`}>
      <p className="kicker">{title}</p>
      <ul className="pair-list">
        {pairs.map((pair) => (
          <li key={pair.fr}>
            <span className="pair-es" lang="es">{pair.es}</span>
            <span className="pair-arrow" aria-hidden="true">→</span>
            <span className="pair-fr" lang="fr">{pair.fr}</span>
            <button type="button" className="icon-btn small" aria-label={`Écouter ${pair.fr}`} onClick={() => speakFrench(pair.fr)}>
              <SpeakerIcon />
            </button>
          </li>
        ))}
      </ul>
    </article>
  )
}
