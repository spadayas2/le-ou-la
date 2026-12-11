import { useId } from 'react'
import { Animal, isWear } from './looks'

type Props = {
  className?: string
  look?: string
}

export function Mascot({ className = '', look = 'cat' }: Props) {
  if (look !== 'cat' && !isWear(look)) return <Animal id={look} className={`mascot ${className}`} />
  return (
    <svg className={`mascot cat ${className}`} viewBox="0 0 160 150" aria-hidden="true">
      <path className="ear" d="M34 80C22 52 26 24 46 12c16 8 26 28 22 52-8 8-22 14-34 16z" />
      <path className="ear" d="M126 80c12-28 8-56-12-68-16 8-26 28-22 52 8 8 22 14 34 16z" />
      <path className="inner" d="M40 70c-6-18-2-36 12-44 10 8 14 22 10 38-8 4-16 6-22 6z" />
      <path className="inner" d="M120 70c6-18 2-36-12-44-10 8-14 22-10 38 8 4 16 6 22 6z" />
      <circle className="head" cx="80" cy="98" r="44" />
      <path className="blaze" d="M80 92c6 8 16 16 22 24 6 10 4 22-22 24-26-2-28-14-22-24 6-8 16-16 22-24z" />
      <circle className="eye" cx="56" cy="96" r="6" />
      <circle className="eye" cx="104" cy="96" r="6" />
      <ellipse className="nose" cx="80" cy="118" rx="8" ry="5.5" />
      <path className="smile" d="M72 126c3 5 13 5 16 0" />
      <path className="whisker" d="M50 112 22 106" />
      <path className="whisker" d="M48 120 18 122" />
      <path className="whisker" d="M50 128 24 136" />
      <path className="whisker" d="M110 112c10-2 22-4 30-1" />
      <path className="whisker" d="M112 120c10 1 24 2 32 5" />
      <path className="whisker" d="M110 128c8 4 18 8 26 12" />
      {look === 'bow' && (
        <>
          <path fill="#e23b6c" d="M80 34C70 16 46 14 42 28c10 8 24 10 38 6z" />
          <path fill="#e23b6c" d="M80 34c10-18 34-20 38-6-10 8-24 10-38 6z" />
          <circle fill="#c21e52" cx="80" cy="36" r="6" />
        </>
      )}
      {look === 'glasses' && (
        <>
          <circle fill="none" stroke="#3d2c24" strokeWidth="3.2" cx="56" cy="96" r="14" />
          <circle fill="none" stroke="#3d2c24" strokeWidth="3.2" cx="104" cy="96" r="14" />
          <path fill="none" stroke="#3d2c24" strokeWidth="3.2" strokeLinecap="round" d="M70 96h20" />
        </>
      )}
      {look === 'flower' && (
        <>
          <circle fill="#f5b400" cx="30" cy="28" r="7" />
          <circle fill="#f5b400" cx="44" cy="20" r="7" />
          <circle fill="#f5b400" cx="40" cy="36" r="7" />
          <circle fill="#f5b400" cx="24" cy="36" r="7" />
          <circle fill="#f5b400" cx="18" cy="24" r="7" />
          <circle fill="#e23b6c" cx="32" cy="28" r="5.5" />
        </>
      )}
      {look === 'scarf' && (
        <>
          <path fill="#128a96" d="M46 124c8 12 60 12 68 0 4 16-10 24-34 24S42 140 46 124z" />
          <path fill="#0e6e78" d="M72 140c3 12 8 16 12 12 2-8-1-14-4-18z" />
        </>
      )}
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

export function StarMark() {
  return (
    <svg className="hero-star" viewBox="0 0 24 24" aria-hidden="true">
      <path d={starPath} />
    </svg>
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
