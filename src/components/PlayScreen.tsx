import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { decideSwipe, heardChoice, starsFor } from '../logic'
import { listenFrench, nudge, speakFrench, speechInputAvailable } from '../speech'
import type { Choice, RoundResult, StarRule, WordCard } from '../types'
import { TopBar } from './TopBar'
import { MicIcon } from './visuals'

type Props = {
  title: string
  cards: WordCard[]
  starRule: StarRule
  guide?: boolean
  muted: boolean
  onToggleMute: () => void
  onExit: () => void
  onComplete: (result: RoundResult) => void
}

type Stage = 'play' | 'hold' | 'reveal'

function GhostArrow() {
  return (
    <svg className="ghost-arrow-icon" viewBox="0 0 48 32" aria-hidden="true">
      <path d="M40 16H10M18 8 8 16l10 8" />
    </svg>
  )
}

export function PlayScreen({ title, cards, starRule, guide = false, muted, onToggleMute, onExit, onComplete }: Props) {
  const [queue, setQueue] = useState(cards)
  const [stage, setStage] = useState<Stage>('play')
  const [pose, setPose] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [instant, setInstant] = useState(false)
  const [choice, setChoice] = useState<Choice | null>(null)
  const [solved, setSolved] = useState<string[]>([])
  const [faceKey, setFaceKey] = useState(0)
  const [micOn, setMicOn] = useState(false)
  const [listening, setListening] = useState(false)
  const [voiceNote, setVoiceNote] = useState<string | null>(null)
  const [guideOn, setGuideOn] = useState(guide)

  const queueRef = useRef(queue)
  queueRef.current = queue
  const stageRef = useRef<Stage>('play')
  const propsRef = useRef({ muted, cards, starRule, onComplete })
  propsRef.current = { muted, cards, starRule, onComplete }
  const origin = useRef<{ x: number; y: number } | null>(null)
  const point = useRef({ x: 0, y: 0 })
  const armed = useRef(false)
  const firstTry = useRef<Record<string, 'ok' | Choice>>({})
  const timers = useRef<number[]>([])
  const revealReady = useRef(false)
  const busy = useRef(false)
  const continueBtn = useRef<HTMLButtonElement>(null)
  const stopListen = useRef<(() => void) | null>(null)
  const resumeTimer = useRef<number | null>(null)
  const micOnRef = useRef(false)
  const voiceMisses = useRef(0)
  const quietWaits = useRef(0)
  micOnRef.current = micOn
  const commitRef = useRef<(next: Choice) => void>(() => {})
  const continueRef = useRef<() => void>(() => {})
  const exitRef = useRef(onExit)
  exitRef.current = onExit

  useEffect(() => {
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id))
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current)
      stopListen.current?.()
    }
  }, [])

  useEffect(() => {
    if (stage === 'reveal') continueBtn.current?.focus()
  }, [stage, faceKey])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        exitRef.current()
        return
      }
      if (stageRef.current === 'reveal' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        continueRef.current()
        return
      }
      if (stageRef.current !== 'play') return
      if (event.key === 'ArrowLeft') commitRef.current('m')
      if (event.key === 'ArrowRight') commitRef.current('f')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function later(fn: () => void, ms: number) {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
  }

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
  }

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  function finishRound() {
    const deck = propsRef.current.cards
    const attempts = deck.map((card) => ({
      id: card.id,
      correct: firstTry.current[card.id] === 'ok',
    }))
    const missed = deck.filter((card) => firstTry.current[card.id] !== 'ok')
    propsRef.current.onComplete({
      stars: starsFor(missed.length, propsRef.current.starRule),
      attempts,
      missed,
    })
  }

  function advance(remove: boolean) {
    clearTimers()
    const current = queueRef.current
    const card = current[0]
    if (!card) return
    const next = remove ? current.slice(1) : [...current.slice(1), card]
    if (remove) {
      setSolved((ids) => (ids.includes(card.id) ? ids : [...ids, card.id]))
    }
    if (next.length === 0) {
      busy.current = true
      finishRound()
      return
    }
    queueRef.current = next
    revealReady.current = false
    stageRef.current = 'play'
    busy.current = false
    setInstant(true)
    setLeaving(false)
    setStage('play')
    setChoice(null)
    setPose({ x: 0, y: 0 })
    setQueue(next)
    setFaceKey((key) => key + 1)
    setVoiceNote(null)
    window.requestAnimationFrame(() => setInstant(false))
  }

  function stopVoice() {
    stopListen.current?.()
    stopListen.current = null
    setListening(false)
  }

  function commit(nextChoice: Choice) {
    if (busy.current || stageRef.current !== 'play') return
    setGuideOn(false)
    const card = queueRef.current[0]
    if (!card) return
    stopVoice()
    busy.current = true
    const correct = nextChoice !== 'help' && nextChoice === card.gender
    if (!(card.id in firstTry.current)) {
      firstTry.current[card.id] = correct ? 'ok' : nextChoice
    }
    setChoice(nextChoice)
    setDragging(false)
    if (!propsRef.current.muted) speakFrench(card.reveal)

    if (correct) {
      stageRef.current = 'hold'
      const holdMs = prefersReducedMotion() ? 240 : 400
      const leaveMs = prefersReducedMotion() ? 90 : 230
      const direction = nextChoice === 'f' ? 1 : -1
      window.requestAnimationFrame(() => {
        setStage('hold')
        setPose({ x: direction * 64, y: 0 })
      })
      later(() => {
        setLeaving(true)
        setPose({ x: direction * 640, y: -24 })
        later(() => advance(true), leaveMs)
      }, holdMs)
      return
    }

    stageRef.current = 'reveal'
    revealReady.current = false
    window.requestAnimationFrame(() => {
      setStage('reveal')
      setPose({ x: 0, y: 0 })
    })
    later(() => {
      revealReady.current = true
    }, 340)
  }

  commitRef.current = commit

  function continueReveal() {
    if (!revealReady.current || stageRef.current !== 'reveal') return
    advance(false)
  }

  continueRef.current = continueReveal

  function clearResume() {
    if (resumeTimer.current === null) return
    window.clearTimeout(resumeTimer.current)
    resumeTimer.current = null
  }

  function scheduleListen(delay: number) {
    clearResume()
    resumeTimer.current = window.setTimeout(() => {
      resumeTimer.current = null
      beginListen()
    }, delay)
  }

  function beginListen() {
    if (stopListen.current || !micOnRef.current || stageRef.current !== 'play' || busy.current) return
    if (!speechInputAvailable()) {
      setMicOn(false)
      setVoiceNote('La voix demande Chrome ou Edge.')
      return
    }
    const synth = window.speechSynthesis
    if (synth?.speaking && quietWaits.current < 16) {
      quietWaits.current += 1
      scheduleListen(160)
      return
    }
    quietWaits.current = 0
    setListening(true)
    stopListen.current = listenFrench((result) => {
      stopListen.current = null
      setListening(false)
      if (!micOnRef.current || stageRef.current !== 'play' || busy.current) return
      if (!result.ok) {
        if (result.reason === 'denied') {
          setMicOn(false)
          setVoiceNote('Autorise le micro pour répondre à voix haute.')
          return
        }
        if (result.reason === 'no-mic') {
          setMicOn(false)
          setVoiceNote('Aucun micro trouvé.')
          return
        }
        if (result.reason === 'unavailable') {
          setMicOn(false)
          setVoiceNote('La voix demande Chrome ou Edge.')
          return
        }
        if (result.reason === 'failed') {
          voiceMisses.current += 1
          if (voiceMisses.current >= 3) {
            setMicOn(false)
            setVoiceNote('Le micro s’est arrêté. Touche pour réessayer.')
            return
          }
        } else {
          voiceMisses.current = 0
        }
        scheduleListen(280)
        return
      }
      voiceMisses.current = 0
      const current = queueRef.current[0]
      const next = result.transcripts
        .map((line) => heardChoice(line, current?.noun, current?.gender))
        .find((item) => item !== null) ?? null
      if (!next) {
        const heard = result.transcripts[0]?.trim()
        setVoiceNote(heard ? `J’ai entendu « ${heard} ». Dis le ou la.` : 'Dis le ou la.')
        scheduleListen(320)
        return
      }
      setVoiceNote(null)
      commitRef.current(next)
    })
  }

  useEffect(() => {
    if (!micOn || stage !== 'play') return
    scheduleListen(220)
    return () => {
      clearResume()
      stopListen.current?.()
      stopListen.current = null
      setListening(false)
    }
  }, [micOn, stage, faceKey])

  function onSay() {
    setVoiceNote(null)
    setMicOn((on) => !on)
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (stageRef.current !== 'play' || busy.current) return
    clearResume()
    if (stopListen.current) stopVoice()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Some pointers cannot be captured. The gesture still follows the finger.
    }
    setGuideOn(false)
    origin.current = { x: event.clientX, y: event.clientY }
    point.current = { x: 0, y: 0 }
    armed.current = false
    setDragging(true)
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!origin.current || stageRef.current !== 'play') return
    const x = event.clientX - origin.current.x
    const y = event.clientY - origin.current.y
    point.current = { x, y }
    if (!armed.current && decideSwipe(x, y)) {
      armed.current = true
      nudge()
    }
    setPose({ x, y })
  }

  function onPointerUp() {
    if (!origin.current || stageRef.current !== 'play') return
    origin.current = null
    const { x, y } = point.current
    const next = decideSwipe(x, y)
    if (!next) {
      setDragging(false)
      window.requestAnimationFrame(() => setPose({ x: 0, y: 0 }))
      if (micOnRef.current) scheduleListen(180)
      return
    }
    commit(next)
  }

  const card = queue[0]
  if (!card) return null

  let tint = 0
  let tintColor = 'transparent'
  if (stage === 'hold' || stage === 'reveal') {
    tint = stage === 'hold' ? 0.5 : 0.26
    tintColor = card.gender === 'm' ? 'var(--indigo)' : 'var(--peach)'
  } else if (pose.x > 0) {
    tint = Math.min(0.62, pose.x / 150)
    tintColor = 'var(--peach)'
  } else if (pose.x < 0) {
    tint = Math.min(0.62, -pose.x / 150)
    tintColor = 'var(--indigo)'
  }

  const leanLeft = stage === 'play' ? Math.min(1, Math.max(0, -pose.x / 108)) : 0
  const leanRight = stage === 'play' ? Math.min(1, Math.max(0, pose.x / 108)) : 0
  const showGuide = guideOn && stage === 'play' && solved.length === 0
  const nounClass = card.noun.length > 9 ? 'noun long' : 'noun'
  const rotation = Math.max(-12, Math.min(12, pose.x / 22))
  const answerColor = card.gender === 'm' ? 'var(--indigo-ink)' : 'var(--peach-ink)'

  return (
    <div className="screen play">
      <TopBar title={title} muted={muted} onToggleMute={onToggleMute} onBack={onExit} />
      <div className="pips" aria-hidden="true">
        {cards.map((item) => (
          <span key={item.id} className={solved.includes(item.id) ? 'pip on' : 'pip'} />
        ))}
      </div>
      <div className="stage">
        <div className="wash" style={{ opacity: tint, background: tintColor, transition: dragging ? 'none' : undefined }} />
        <div className="card-slot">
          {queue.length > 1 && <div className="card-back" />}
          <div
            className={`card${dragging ? ' dragging' : ''}${leaving ? ' leaving' : ''}`}
            style={{
              transform: `translate3d(${pose.x}px, ${pose.y}px, 0) rotate(${rotation}deg)`,
              opacity: leaving ? 0 : 1,
              transition: dragging || instant
                ? 'none'
                : leaving
                  ? 'transform 0.22s cubic-bezier(.4, 0, .8, .25), opacity 0.14s ease 0.1s'
                  : 'transform 0.2s cubic-bezier(.2, .85, .25, 1)',
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <span className="stamp left" style={{ opacity: leanLeft }} aria-hidden="true">le</span>
            <span className="stamp right" style={{ opacity: leanRight }} aria-hidden="true">la</span>
            <div key={faceKey} className="face enter">
              {stage === 'play' && (
                <>
                  {card.kicker && <p className="kicker">{card.kicker}</p>}
                  <h2 className={nounClass} lang="fr">{card.noun}</h2>
                  {card.prompt && <p className="prompt" lang="fr">{card.prompt}</p>}
                </>
              )}
              {stage === 'hold' && (
                <p className={card.reveal.length > 20 ? 'reveal-text long' : 'reveal-text'} lang="fr" style={{ color: answerColor }}>
                  {card.reveal}
                </p>
              )}
              {stage === 'reveal' && (
                <>
                  <p className="kicker">{choice === 'help' ? 'Voyons' : 'Voici'}</p>
                  <p className={card.reveal.length > 20 ? 'reveal-text long' : 'reveal-text'} lang="fr" style={{ color: answerColor }}>
                    {card.reveal}
                  </p>
                  {card.hint && <p className="hint">{card.hint}</p>}
                  <button ref={continueBtn} type="button" className="btn" onClick={continueReveal}>
                    Continuer
                  </button>
                </>
              )}
            </div>
          </div>
          {showGuide && (
            <div className="echo-layer" aria-hidden="true">
              <div className="echo left">
                <span className="stamp left">le</span>
                <span className="ghost-arrow left"><span className="ghost-arrow-blink"><GhostArrow /></span></span>
                <p className={nounClass} lang="fr">{card.noun}</p>
              </div>
              <div className="echo right">
                <span className="stamp right">la</span>
                <span className="ghost-arrow right"><span className="ghost-arrow-blink"><GhostArrow /></span></span>
                <p className={nounClass} lang="fr">{card.noun}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="say-row">
        <button
          type="button"
          className={micOn ? `say-btn on${listening ? ' live' : ''}` : 'say-btn'}
          onClick={onSay}
          aria-pressed={micOn}
          aria-label={micOn ? 'Éteindre le micro' : 'Allumer le micro'}
        >
          <MicIcon />
          {micOn ? 'J’écoute' : 'Parler'}
        </button>
        <p className="say-note" role="status">{voiceNote ?? ''}</p>
      </div>
      <div className="legend">
        <span style={{ transform: `scale(${1 + leanLeft * 0.06})` }}>
          <b className="le">le</b>
          <small>masculin</small>
        </span>
        <span style={{ transform: `scale(${1 + leanRight * 0.06})` }}>
          <b className="la">la</b>
          <small>féminin</small>
        </span>
      </div>
      <p className="keys">Les flèches marchent aussi</p>
    </div>
  )
}
