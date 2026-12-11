import { useId } from 'react'

type Props = {
  className?: string
}

export function Mascot({ className = '' }: Props) {
  return (
    <svg className={`mascot ${className}`} viewBox="0 0 160 150" aria-hidden="true">
      <ellipse className="ground" cx="80" cy="138" rx="40" ry="8" />
      <path className="cape" d="M38 92c-18 10-24 32-16 42 22-8 32-8 42-4-10-14-16-24-26-38Z" />
      <ellipse className="ear" cx="46" cy="52" rx="18" ry="22" transform="rotate(-16 46 52)" />
      <ellipse className="ear" cx="114" cy="52" rx="18" ry="22" transform="rotate(16 114 52)" />
      <ellipse className="inner" cx="46" cy="56" rx="9" ry="12" transform="rotate(-16 46 56)" />
      <ellipse className="inner" cx="114" cy="56" rx="9" ry="12" transform="rotate(16 114 56)" />
      <circle className="body" cx="80" cy="80" r="46" />
      <ellipse className="belly" cx="80" cy="98" rx="24" ry="16" />
      <circle className="eye" cx="62" cy="74" r="9" />
      <circle className="eye" cx="98" cy="74" r="9" />
      <circle className="shine" cx="65" cy="70" r="3.2" />
      <circle className="shine" cx="101" cy="70" r="3.2" />
      <path className="smile" d="M64 92c7 12 25 12 32 0" />
      <ellipse className="blush" cx="46" cy="90" rx="8" ry="5" />
      <ellipse className="blush" cx="114" cy="90" rx="8" ry="5" />
    </svg>
  )
}

const starPath = 'M12 2.5c.45 0 .8.35 1 .9l1.35 3.75c.15.45.55.75 1.05.8l4.15.4c.65.07.95.85.5 1.27l-3.15 2.73c-.35.3-.5.77-.38 1.2l.93 4.05c.17.62-.5 1.12-1.07.8l-3.73-2.1c-.4-.22-.9-.22-1.3 0l-3.73 2.1c-.57.32-1.24-.18-1.07-.8l.93-4.05c.12-.43-.03-.9-.38-1.2l-3.15-2.73c-.45-.42-.15-1.2.5-1.27l4.15-.4c.5-.05.9-.35 1.05-.8l1.35-3.75c.2-.55.55-.9 1-.9z'

export function StarRow({ value, big = false }: { value: number; big?: boolean }) {
  const grad = `star-gold-${useId().replace(/:/g, '')}`
  return (
    <span className={big ? 'stars big' : 'stars'} aria-label={`${value} of 3 stars`}>
      <svg className="star-defs" aria-hidden="true">
        <defs>
          <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe7a3" />
            <stop offset="55%" stopColor="#f5c043" />
            <stop offset="100%" stopColor="#e2a322" />
          </linearGradient>
        </defs>
      </svg>
      {[0, 1, 2].map((index) => (
        <span key={index} className={`star-tilt t${index}`}>
          <svg viewBox="0 0 24 24" className={index < value ? 'star on' : 'star'}>
            <path className="star-base" d={starPath} />
            <g className="star-fill">
              <path fill={`url(#${grad})`} d={starPath} />
              <ellipse className="star-shine" cx="11.1" cy="8.4" rx="1.35" ry="0.85" />
            </g>
          </svg>
        </span>
      ))}
    </span>
  )
}

export function SpeakerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9.5h3.2L11 6.2v11.6l-3.8-3.3H4z" fill="currentColor" />
      <path d="M15 9.2a4 4 0 0 1 0 5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17.4 7a7 7 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function MuteIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9.5h3.2L11 6.2v11.6l-3.8-3.3H4z" fill="currentColor" />
      {muted ? (
        <path d="M15 9.5 20 14.5M20 9.5 15 14.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <>
          <path d="M15 9.2a4 4 0 0 1 0 5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M17.4 7a7 7 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

export function BackIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MicIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
      <path d="M6.5 11a5.5 5.5 0 0 0 11 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 16.5V20M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2.4" fill="currentColor" />
      <path d="M8 11V8.2a4 4 0 0 1 8 0V11" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
