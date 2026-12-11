const wears = new Set(['bow', 'glasses', 'flower', 'scarf'])

export function isWear(id: string): boolean {
  return wears.has(id)
}

export const looks = [
  { id: 'rabbit', name: 'Rabbit', stars: 3, levelId: 'tion' },
  { id: 'bow', name: 'Bow', stars: 6, levelId: 'ette' },
  { id: 'glasses', name: 'Glasses', stars: 9, levelId: 'age' },
  { id: 'flower', name: 'Flower', stars: 12, levelId: 'mix' },
  { id: 'scarf', name: 'Scarf', stars: 15, levelId: 'exceptions' },
  { id: 'fox', name: 'Fox', stars: 18, levelId: 'time' },
  { id: 'bear', name: 'Bear', stars: 21, levelId: 'at-home' },
  { id: 'bird', name: 'Bird', stars: 24, levelId: 'adjectives' },
]

export function lookForLevel(levelId: string) {
  return looks.find((look) => look.levelId === levelId)
}

export const companions = [
  { worldId: 'endings', face: 'rabbit', wears: ['bow', 'glasses', 'flower', 'scarf'] },
  { worldId: 'everyday', face: 'fox', wears: [] as string[] },
  { worldId: 'sentences', face: 'bear', wears: [] as string[] },
  { worldId: 'agreement', face: 'bird', wears: [] as string[] },
]

export function companionFor(worldId: string) {
  return companions.find((item) => item.worldId === worldId)
}

export function latestWear(wears: string[], stars: number): string | null {
  let found: string | null = null
  for (const id of wears) {
    if (lookOwned(id, stars)) found = id
  }
  return found
}

export function lookOwned(id: string, stars: number): boolean {
  if (id === 'cat') return true
  const look = looks.find((item) => item.id === id)
  return Boolean(look && stars >= look.stars)
}

export function Animal({ id, className = '' }: { id: string; className?: string }) {
  const body =
    id === 'rabbit' ? <Rabbit /> :
    id === 'fox' ? <Fox /> :
    id === 'bear' ? <Bear /> :
    id === 'bird' ? <Bird /> :
    null
  if (!body) return null
  return (
    <svg className={className} viewBox="0 0 160 150" aria-hidden="true">
      {body}
    </svg>
  )
}

export function Face({ id }: { id: string; locked?: boolean }) {
  return (
    <svg className="look-icon" viewBox="0 0 72 72" aria-hidden="true">
      {id === 'rabbit' && <RabbitToken />}
      {id === 'fox' && <FoxToken />}
      {id === 'bear' && <BearToken />}
      {id === 'bird' && <BirdToken />}
      {id === 'bow' && <BowToken />}
      {id === 'glasses' && <GlassesToken />}
      {id === 'flower' && <FlowerToken />}
      {id === 'scarf' && <ScarfToken />}
    </svg>
  )
}

function Rabbit() {
  return (
    <>
      <path fill="#e7b48a" d="M42 82C26 50 32 14 54 4c14 12 20 36 14 62-10 6-18 12-26 16z" />
      <path fill="#e7b48a" d="M118 82c16-32 10-68-12-78-14 12-20 36-14 62 10 6 18 12 26 16z" />
      <path fill="#f6c3d0" d="M48 72C38 46 42 20 56 12c8 10 12 26 8 46-6 4-12 6-16 14z" />
      <path fill="#f6c3d0" d="M112 72c10-26 6-52-14-60-8 10-12 26-8 46 6 4 12 6 16 14z" />
      <circle fill="#e7b48a" cx="80" cy="100" r="44" />
      <ellipse fill="#fff6ee" cx="80" cy="114" rx="18" ry="13" />
      <circle fill="#24282e" cx="62" cy="96" r="7" />
      <circle fill="#24282e" cx="98" cy="96" r="7" />
      <circle fill="#fff" cx="64" cy="94" r="2.2" />
      <circle fill="#fff" cx="100" cy="94" r="2.2" />
      <ellipse fill="#f7b7c6" cx="80" cy="114" rx="7" ry="5" />
    </>
  )
}

function Fox() {
  return (
    <>
      <path fill="#e8783a" d="M36 90C18 56 18 22 42 8c16 12 26 34 18 58-8 8-16 16-24 24z" />
      <path fill="#e8783a" d="M124 90c18-34 18-68-6-82-16 12-26 34-18 58 8 8 16 16 24 24z" />
      <circle fill="#e8783a" cx="80" cy="102" r="44" />
      <path fill="#fff6ee" d="M80 108c18 2 28 16 24 30-8 8-16 12-24 12s-16-4-24-12c-4-14 6-28 24-30z" />
      <circle fill="#24282e" cx="62" cy="96" r="7" />
      <circle fill="#24282e" cx="98" cy="96" r="7" />
      <circle fill="#fff" cx="64" cy="94" r="2.2" />
      <circle fill="#fff" cx="100" cy="94" r="2.2" />
      <ellipse fill="#3d2c24" cx="80" cy="116" rx="7" ry="5" />
    </>
  )
}

function Bear() {
  return (
    <>
      <circle fill="#c4926a" cx="42" cy="52" r="20" />
      <circle fill="#c4926a" cx="118" cy="52" r="20" />
      <circle fill="#f6c3d0" cx="42" cy="52" r="10" />
      <circle fill="#f6c3d0" cx="118" cy="52" r="10" />
      <circle fill="#c4926a" cx="80" cy="102" r="46" />
      <ellipse fill="#fff6ee" cx="80" cy="116" rx="24" ry="18" />
      <circle fill="#24282e" cx="62" cy="96" r="7" />
      <circle fill="#24282e" cx="98" cy="96" r="7" />
      <circle fill="#fff" cx="64" cy="94" r="2.2" />
      <circle fill="#fff" cx="100" cy="94" r="2.2" />
      <ellipse fill="#3d2c24" cx="80" cy="114" rx="9" ry="6.5" />
    </>
  )
}

function Bird() {
  return (
    <>
      <ellipse fill="#f0b429" cx="24" cy="108" rx="20" ry="10" />
      <ellipse fill="#f0b429" cx="136" cy="108" rx="20" ry="10" />
      <ellipse fill="#f6c445" cx="80" cy="96" rx="46" ry="40" />
      <ellipse fill="#fff3c4" cx="80" cy="112" rx="24" ry="18" />
      <path fill="#f0b429" d="M66 58c6-18 22-22 28-4-10 4-18 6-28 4z" />
      <circle fill="#24282e" cx="64" cy="90" r="7" />
      <circle fill="#24282e" cx="96" cy="90" r="7" />
      <circle fill="#fff" cx="66" cy="88" r="2.2" />
      <circle fill="#fff" cx="98" cy="88" r="2.2" />
      <path fill="#e8783a" d="M70 104c6 8 18 8 24 0 2 10-6 16-12 16s-14-6-12-16z" />
    </>
  )
}

function RabbitToken() {
  return (
    <>
      <ellipse fill="#d9a074" cx="24" cy="20" rx="9" ry="18" />
      <ellipse fill="#d9a074" cx="48" cy="20" rx="9" ry="18" />
      <ellipse fill="#f6c3d0" cx="24" cy="22" rx="4.5" ry="12" />
      <ellipse fill="#f6c3d0" cx="48" cy="22" rx="4.5" ry="12" />
      <circle fill="#e7b48a" cx="36" cy="42" r="26" />
      <circle fill="#24282e" cx="26" cy="40" r="6" />
      <circle fill="#24282e" cx="46" cy="40" r="6" />
      <circle fill="#fff" cx="28" cy="38" r="2" />
      <circle fill="#fff" cx="48" cy="38" r="2" />
      <ellipse fill="#e23b6c" cx="36" cy="52" rx="6" ry="4" />
    </>
  )
}

function FoxToken() {
  return (
    <>
      <path fill="#e8783a" d="M14 36C6 16 12 2 24 2c8 10 10 20 4 32z" />
      <path fill="#e8783a" d="M58 36c8-20 2-34-10-34-8 10-10 20-4 32z" />
      <circle fill="#e8783a" cx="36" cy="42" r="26" />
      <path fill="#fff6ee" d="M36 46c12 2 18 12 16 20-5 5-10 7-16 7s-11-2-16-7c-2-8 4-18 16-20z" />
      <circle fill="#24282e" cx="26" cy="40" r="4.2" />
      <circle fill="#24282e" cx="46" cy="40" r="4.2" />
      <ellipse fill="#3d2c24" cx="36" cy="52" rx="4.5" ry="3.2" />
    </>
  )
}

function BearToken() {
  return (
    <>
      <circle fill="#c4926a" cx="16" cy="22" r="14" />
      <circle fill="#c4926a" cx="56" cy="22" r="14" />
      <circle fill="#f6c3d0" cx="16" cy="22" r="7" />
      <circle fill="#f6c3d0" cx="56" cy="22" r="7" />
      <circle fill="#c4926a" cx="36" cy="42" r="26" />
      <ellipse fill="#fff6ee" cx="36" cy="50" rx="14" ry="11" />
      <circle fill="#24282e" cx="26" cy="40" r="4.2" />
      <circle fill="#24282e" cx="46" cy="40" r="4.2" />
      <ellipse fill="#3d2c24" cx="36" cy="50" rx="5" ry="3.6" />
    </>
  )
}

function BirdToken() {
  return (
    <>
      <ellipse fill="#f0b429" cx="8" cy="44" rx="12" ry="8" />
      <ellipse fill="#f0b429" cx="64" cy="44" rx="12" ry="8" />
      <circle fill="#f6c445" cx="36" cy="38" r="26" />
      <ellipse fill="#fff6d0" cx="36" cy="48" rx="14" ry="11" />
      <path fill="#f0b429" d="M28 14c4-12 16-14 20-2-8 3-14 4-20 2z" />
      <circle fill="#24282e" cx="26" cy="36" r="4.2" />
      <circle fill="#24282e" cx="46" cy="36" r="4.2" />
      <path fill="#e8783a" d="M30 44c4 7 14 7 18 0 1 8-5 12-9 12s-10-4-9-12z" />
    </>
  )
}

function BowToken() {
  return (
    <>
      <ellipse fill="#e23b6c" cx="18" cy="34" rx="18" ry="16" />
      <ellipse fill="#e23b6c" cx="54" cy="34" rx="18" ry="16" />
      <path fill="#c21e52" d="M30 32h12l-3 24h-6z" />
      <circle fill="#9d1842" cx="36" cy="34" r="8" />
    </>
  )
}

function GlassesToken() {
  return (
    <>
      <circle fill="none" stroke="#3d2c24" strokeWidth="6" cx="22" cy="36" r="15" />
      <circle fill="none" stroke="#3d2c24" strokeWidth="6" cx="50" cy="36" r="15" />
      <path fill="none" stroke="#3d2c24" strokeWidth="6" strokeLinecap="round" d="M37 36h10" />
    </>
  )
}

function FlowerToken() {
  return (
    <>
      <circle fill="#f0a31a" cx="36" cy="12" r="14" />
      <circle fill="#f0a31a" cx="60" cy="30" r="14" />
      <circle fill="#f0a31a" cx="50" cy="56" r="14" />
      <circle fill="#f0a31a" cx="22" cy="56" r="14" />
      <circle fill="#f0a31a" cx="12" cy="30" r="14" />
      <circle fill="#e23b6c" cx="36" cy="36" r="12" />
    </>
  )
}

function ScarfToken() {
  return (
    <>
      <path fill="#0e6e78" d="M6 28c4-14 56-14 60 0 2 16-12 22-30 22S4 44 6 28z" />
      <path fill="#0a5560" d="M30 46h12l4 20h-8z" />
      <path fill="#f6c445" d="M20 26h10l-5 10zM42 26h10l-5 10z" />
    </>
  )
}
