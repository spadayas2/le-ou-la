import type { CSSProperties } from 'react'
import type { Worn } from '../types'
import { Animal, isAnimal } from './looks'

type Props = {
  className?: string
  look?: string
  worn?: Worn
}

export function Mascot({ className = '', look = 'cat', worn = {} }: Props) {
  return <Animal id={isAnimal(look) ? look : 'cat'} worn={worn} className={`mascot ${className}`} />
}

export function ChestIcon({ state, className = '' }: { state: 'locked' | 'ready' | 'open'; className?: string }) {
  const grey = state === 'locked'
  const body = grey ? '#d8cbbf' : '#b9794a'
  const bodyLip = grey ? '#c4b5a7' : '#96592f'
  const lid = grey ? '#e6dbd0' : '#d48e56'
  const band = grey ? '#c9baab' : '#ffc800'
  const lock = grey ? '#b3a394' : '#f2a900'
  const key = grey ? '#9d8d7e' : '#7a4a24'
  const lidParts = (
    <>
      <path fill={lid} d="M7 30V26C7 13 19 8 32 8C45 8 57 13 57 26V30Z" />
      <rect fill={band} x="14" y="13" width="6" height="17" />
      <rect fill={band} x="44" y="13" width="6" height="17" />
    </>
  )
  return (
    <svg className={`chest-icon ${state} ${className}`} viewBox="0 0 64 60" overflow="visible" aria-hidden="true">
      <rect fill={bodyLip} x="7" y="29" width="50" height="26" rx="7" />
      <rect fill={body} x="7" y="26" width="50" height="26" rx="7" />
      <rect fill={band} x="14" y="26" width="6" height="26" />
      <rect fill={band} x="44" y="26" width="6" height="26" />
      {state === 'open' ? (
        <>
          <rect fill="#5b3a22" x="9" y="24" width="46" height="8" rx="4" />
          <circle fill="#ffc800" cx="22" cy="23" r="5" />
          <circle fill="#ffd84d" cx="33" cy="20" r="6" />
          <circle fill="#f2a900" cx="44" cy="23" r="4.6" />
          <path fill="#fff" d="M32 2L34 8L40 10L34 12L32 18L30 12L24 10L30 8Z" />
          <g transform="rotate(-34 9 26)">{lidParts}</g>
        </>
      ) : (
        <>
          <rect fill={bodyLip} x="7" y="25" width="50" height="3" />
          {lidParts}
          <rect fill={lock} x="26" y="23" width="12" height="14" rx="3.4" />
          <circle fill={key} cx="32" cy="28.6" r="2.2" />
          <rect fill={key} x="31" y="29" width="2" height="4.6" rx="1" />
        </>
      )}
      {state === 'ready' && (
        <path fill="#fff" stroke="#ffc800" strokeWidth="1.4" strokeLinejoin="round" d="M54 4L56 9L61 11L56 13L54 18L52 13L47 11L52 9Z" />
      )}
    </svg>
  )
}

function starPoints(outer: number, inner: number): string {
  const points: string[] = []
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const radius = i % 2 === 0 ? outer : inner
    points.push(`${(12 + radius * Math.cos(angle)).toFixed(2)},${(13 + radius * Math.sin(angle)).toFixed(2)}`)
  }
  return points.join(' ')
}

const star = starPoints(8.4, 4.5)

export function StarRow({ value, big = false }: { value: number; big?: boolean }) {
  return (
    <span className={big ? 'stars big' : 'stars'} aria-label={`${value} sur 3 étoiles`}>
      {[0, 1, 2].map((index) => (
        <span key={index} className={`star-tilt t${index}`}>
          <svg viewBox="0 0 24 24" className={index < value ? 'star on' : 'star'}>
            <polygon className="star-base-lip" points={star} transform="translate(0 1.8)" />
            <polygon className="star-base" points={star} />
            <g className="star-fill">
              <polygon className="star-lip" points={star} transform="translate(0 1.8)" />
              <polygon className="star-face" points={star} />
              <ellipse className="star-shine" cx="8.6" cy="8.4" rx="1.5" ry="0.8" transform="rotate(-38 8.6 8.4)" />
            </g>
          </svg>
        </span>
      ))}
    </span>
  )
}

export function StarMark() {
  return (
    <svg className="hero-star" viewBox="0 0 24 24" aria-hidden="true">
      <polygon className="star-lip" points={star} transform="translate(0 1.8)" />
      <polygon className="star-face" points={star} />
      <ellipse className="star-shine" cx="8.6" cy="8.4" rx="1.5" ry="0.8" transform="rotate(-38 8.6 8.4)" />
    </svg>
  )
}

export function FlameIcon() {
  return (
    <svg className="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path className="flame-lip" d="M12 22c4.2-2.6 6.2-6.2 6.2-9.8 0-2-.9-3.8-.9-3.8s.3 2.2-1.3 3.4C15.2 8.2 13.2 4.2 12 1.8 10.6 5 8.2 8 7.7 11.2 6.3 10 6.6 8 6.6 8S5.6 10 5.6 12.6C5.6 16.4 7.6 19.6 12 22z" />
      <path className="flame-face" d="M12 20.4c3.2-2 4.8-4.8 4.8-7.6 0-1.4-.6-2.8-.6-2.8s.2 1.6-1 2.6C14.4 10 13 6.4 12 4.2 10.9 7 9 9.4 8.6 12 7.5 11 7.7 9.4 7.7 9.4S7 11 7 13.2c0 3 1.6 5.6 5 7.2z" />
    </svg>
  )
}

export function MiniStar() {
  return (
    <svg className="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
      <polygon className="star-lip" points={star} transform="translate(0 1.8)" />
      <polygon className="star-face" points={star} />
      <ellipse className="star-shine" cx="8.6" cy="8.4" rx="1.5" ry="0.8" transform="rotate(-38 8.6 8.4)" />
    </svg>
  )
}

const triStar = starPoints(5.4, 2.9)

export function TriStarIcon() {
  const spots = [
    { x: -11, y: 3.6, s: 0.85 },
    { x: 11, y: 3.6, s: 0.85 },
    { x: 0, y: -1.8, s: 1.2 },
  ]
  return (
    <svg className="stat-icon tri" viewBox="0 0 44 24" aria-hidden="true">
      {spots.map((spot, index) => (
        <g key={index} transform={`translate(${22 + spot.x} ${12 + spot.y}) scale(${spot.s}) translate(-12 -13)`}>
          <polygon className="star-lip" points={triStar} transform="translate(0 1.6)" />
          <polygon className="star-face" points={triStar} />
        </g>
      ))}
    </svg>
  )
}

export function TrophyIcon() {
  return (
    <svg className="trophy-icon" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M9 5H23V13C23 18 19.5 21 16 21C12.5 21 9 18 9 13Z" fill="currentColor" />
      <path d="M9 7H4C4 12 6 15 10 15M23 7H28C28 12 26 15 22 15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="14.2" y="20" width="3.6" height="5" fill="currentColor" />
      <rect x="9.5" y="25" width="13" height="3.6" rx="1.8" fill="currentColor" />
      <polygon points="16,8 17.2,11 20.4,11.2 18,13.2 18.8,16.2 16,14.6 13.2,16.2 14,13.2 11.6,11.2 14.8,11" fill="#fff" fillOpacity="0.85" />
    </svg>
  )
}

const confettiColors = ['#f07018', '#e23b6c', '#128a96', '#f5b400', '#5b45c6', '#6bb86a']

export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <i
          key={i}
          style={
            {
              left: `${(i * 37 + 5) % 100}%`,
              background: confettiColors[i % confettiColors.length],
              animationDelay: `${(i % 10) * 0.11}s`,
              animationDuration: `${2.6 + (i % 5) * 0.4}s`,
              '--drift': `${((i * 53) % 90) - 45}px`,
              '--turn': `${360 + ((i * 47) % 360)}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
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
