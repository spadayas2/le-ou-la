import { BackIcon, MuteIcon } from './visuals'

type Props = {
  title?: string
  muted: boolean
  onToggleMute: () => void
  onBack?: () => void
}

export function TopBar({ title, muted, onToggleMute, onBack }: Props) {
  return (
    <header className="topbar">
      {onBack ? (
        <button type="button" className="icon-btn" onClick={onBack} aria-label="Retour">
          <BackIcon />
        </button>
      ) : (
        <span className="icon-spacer" />
      )}
      {title ? <p className="topbar-title">{title}</p> : <span />}
      <button type="button" className="icon-btn" onClick={onToggleMute} aria-label={muted ? 'Activer le son' : 'Couper le son'} aria-pressed={muted}>
        <MuteIcon muted={muted} />
      </button>
    </header>
  )
}
