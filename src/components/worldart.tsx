import type { CSSProperties, ReactNode } from 'react'

export type PropKind =
  | 'eiffel' | 'balloon' | 'cloud' | 'lamp' | 'baguette'
  | 'house' | 'tree' | 'shop' | 'flowers'
  | 'moon' | 'star' | 'bubble' | 'sparkle'
  | 'sunflower' | 'windmill' | 'bee' | 'lavender' | 'sun'
  | 'sailboat' | 'plane' | 'palm' | 'compass' | 'wave'
  | 'maple' | 'cabin' | 'snowflake' | 'pine' | 'fleur'
  | 'mushroom' | 'fern' | 'firefly' | 'owl' | 'leaf'

export const worldProps: Record<string, PropKind[]> = {
  endings: ['eiffel', 'balloon', 'cloud', 'baguette', 'lamp', 'cloud'],
  everyday: ['house', 'tree', 'shop', 'flowers', 'lamp', 'tree'],
  sentences: ['moon', 'bubble', 'star', 'cloud', 'sparkle', 'bubble'],
  agreement: ['sunflower', 'windmill', 'bee', 'lavender', 'sun', 'sunflower'],
  countries: ['sailboat', 'plane', 'palm', 'compass', 'wave', 'cloud'],
  places: ['maple', 'cabin', 'snowflake', 'pine', 'fleur', 'snowflake'],
  traps: ['mushroom', 'owl', 'fern', 'firefly', 'leaf', 'mushroom'],
}

function starPath(cx: number, cy: number, outer: number, inner: number): string {
  const points: string[] = []
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const radius = i % 2 === 0 ? outer : inner
    points.push(`${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`)
  }
  return points.join(' ')
}

const frond = 'M34 22 Q50 10 60 24 Q47 19 34 22Z'
const frondLeft = 'M34 22 Q18 10 8 24 Q21 19 34 22Z'

const art: Record<PropKind, ReactNode> = {
  eiffel: (
    <>
      <path d="M32 3 L34.5 20 H38 L36.5 30 H41 L47 60 H40 L37.5 44 H26.5 L24 60 H17 L23 30 H27.5 L26 20 H29.5Z" fill="#8b6a58" />
      <rect x="26" y="19" width="12" height="3" rx="1.5" fill="#b08f7c" />
      <rect x="21" y="29" width="22" height="3" rx="1.5" fill="#b08f7c" />
      <path d="M26.5 44 Q32 51 37.5 44Z" fill="#b08f7c" />
    </>
  ),
  balloon: (
    <>
      <path d="M26 44 L28 52 M38 44 L36 52" stroke="#6b4a3a" strokeWidth="1.6" />
      <ellipse cx="32" cy="25" rx="17" ry="21" fill="#e23b6c" />
      <path d="M32 4 Q22 25 29 46 H35 Q42 25 32 4Z" fill="#ffd75e" />
      <rect x="26" y="50" width="12" height="9" rx="2" fill="#a0653a" />
    </>
  ),
  cloud: (
    <g fill="#fff" stroke="rgba(61,44,36,0.1)" strokeWidth="1.6">
      <circle cx="20" cy="38" r="9" />
      <circle cx="33" cy="30" r="12" />
      <circle cx="46" cy="38" r="9" />
      <rect x="20" y="38" width="26" height="9" rx="4.5" stroke="none" />
      <rect x="14" y="40" width="38" height="8" rx="4" stroke="none" />
    </g>
  ),
  lamp: (
    <>
      <rect x="29.5" y="20" width="5" height="38" rx="2" fill="#4a3a35" />
      <rect x="22" y="56" width="20" height="5" rx="2.5" fill="#4a3a35" />
      <circle cx="32" cy="14" r="8" fill="#ffd75e" stroke="#4a3a35" strokeWidth="3" />
      <path d="M24 8 L32 2 L40 8Z" fill="#4a3a35" />
    </>
  ),
  baguette: (
    <g transform="rotate(-35 32 32)">
      <rect x="5" y="23" width="54" height="18" rx="9" fill="#e0a24a" />
      <path d="M17 25 l4 14 M28 24 l4 16 M39 24 l4 16 M50 26 l3 12" stroke="#b97a2a" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  house: (
    <>
      <rect x="40" y="13" width="7" height="14" fill="#8a3a20" />
      <rect x="14" y="28" width="36" height="28" rx="2" fill="#f6d7b0" />
      <polygon points="9,31 32,9 55,31" fill="#c4512c" />
      <rect x="28" y="40" width="9" height="16" rx="2" fill="#8a4b2a" />
      <rect x="18" y="35" width="8" height="8" rx="1.5" fill="#bfe4ee" />
      <rect x="40" y="35" width="7" height="8" rx="1.5" fill="#bfe4ee" />
    </>
  ),
  tree: (
    <>
      <rect x="29" y="38" width="6" height="21" rx="2" fill="#8a5a3a" />
      <circle cx="32" cy="27" r="19" fill="#6bb86a" />
      <circle cx="25" cy="21" r="7" fill="#8fd18c" />
    </>
  ),
  shop: (
    <>
      <rect x="10" y="28" width="44" height="30" rx="2" fill="#f3e0c8" />
      <rect x="8" y="16" width="48" height="14" rx="4" fill="#e23b6c" />
      <g fill="#fff">
        <rect x="16" y="16" width="8" height="14" />
        <rect x="32" y="16" width="8" height="14" />
        <rect x="47" y="16" width="6" height="14" />
      </g>
      <rect x="24" y="38" width="16" height="20" rx="2" fill="#8a4b2a" />
      <circle cx="36" cy="49" r="1.5" fill="#ffd75e" />
    </>
  ),
  flowers: (
    <>
      <path d="M22 36 Q24 44 28 48 M32 28 V48 M42 38 Q40 44 36 48" stroke="#4e9a52" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="22" cy="32" r="7" fill="#ff8fb0" />
      <circle cx="32" cy="22" r="7" fill="#ffd75e" />
      <circle cx="43" cy="34" r="7" fill="#e23b6c" />
      <g fill="#fff3b0">
        <circle cx="22" cy="32" r="2.6" />
        <circle cx="32" cy="22" r="2.6" />
        <circle cx="43" cy="34" r="2.6" />
      </g>
      <path d="M18 46 H46 L42 60 H22Z" fill="#c4512c" />
    </>
  ),
  moon: <path d="M40 6 A26 26 0 1 0 58 44 A21 21 0 1 1 40 6Z" fill="#ffe9a3" />,
  star: <polygon points={starPath(32, 33, 24, 10)} fill="#ffd75e" stroke="#ffd75e" strokeWidth="3" strokeLinejoin="round" />,
  bubble: (
    <>
      <rect x="6" y="12" width="52" height="32" rx="13" fill="#fff" stroke="rgba(61,44,36,0.1)" strokeWidth="1.6" />
      <polygon points="18,42 13,57 30,44" fill="#fff" />
      <g fill="#a99ae0">
        <circle cx="21" cy="28" r="3.4" />
        <circle cx="32" cy="28" r="3.4" />
        <circle cx="43" cy="28" r="3.4" />
      </g>
    </>
  ),
  sparkle: (
    <>
      <path d="M32 4 Q35 29 60 32 Q35 35 32 60 Q29 35 4 32 Q29 29 32 4Z" fill="#ffd75e" />
      <path d="M50 8 Q51 14 57 15 Q51 16 50 22 Q49 16 43 15 Q49 14 50 8Z" fill="#fff" />
    </>
  ),
  sunflower: (
    <>
      <rect x="30" y="36" width="4" height="24" rx="2" fill="#4e9a52" />
      <ellipse cx="40" cy="50" rx="7" ry="3.4" transform="rotate(-25 40 50)" fill="#6bb86a" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="32" cy="15" rx="4.6" ry="9.5" transform={`rotate(${i * 30} 32 30)`} fill="#ffc800" />
      ))}
      <circle cx="32" cy="30" r="10" fill="#7a4a2a" />
      <circle cx="29" cy="27" r="2.2" fill="#9a6a44" />
    </>
  ),
  windmill: (
    <>
      <polygon points="25,60 39,60 36,29 28,29" fill="#f3e0c8" />
      <polygon points="26,29 32,19 38,29" fill="#c4512c" />
      <rect x="29" y="46" width="6" height="14" rx="3" fill="#8a4b2a" />
      <g transform="rotate(25 32 25)">
        <rect x="31" y="1" width="2" height="48" fill="#6b4a3a" />
        <rect x="8" y="24" width="48" height="2" fill="#6b4a3a" />
        <rect x="33" y="3" width="8" height="15" fill="#fff" />
        <rect x="23" y="32" width="8" height="15" fill="#fff" />
        <rect x="39" y="27" width="15" height="8" fill="#fff" />
        <rect x="10" y="15" width="15" height="8" fill="#fff" />
        <circle cx="32" cy="25" r="3.4" fill="#c4512c" />
      </g>
    </>
  ),
  bee: (
    <>
      <polygon points="19,34 11,31 11,37" fill="#3d2c24" />
      <ellipse cx="32" cy="35" rx="16" ry="11" fill="#ffc800" />
      <path d="M27 26 Q23 35 27 44 M37 25 Q41 35 37 45" stroke="#3d2c24" strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <ellipse cx="28" cy="20" rx="7" ry="9" transform="rotate(-20 28 20)" fill="#fff" fillOpacity="0.85" stroke="#bfe4ee" strokeWidth="1.5" />
      <ellipse cx="38" cy="19" rx="6" ry="8" transform="rotate(15 38 19)" fill="#fff" fillOpacity="0.85" stroke="#bfe4ee" strokeWidth="1.5" />
      <circle cx="43" cy="32" r="2.2" fill="#3d2c24" />
    </>
  ),
  lavender: (
    <>
      <path d="M22 60 Q23 40 24 18 M32 60 V10 M42 60 Q41 40 40 18" stroke="#6aa86a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {[24, 32, 40].map((x, column) =>
        Array.from({ length: 4 }, (_, i) => (
          <ellipse key={`${column}-${i}`} cx={x + (i % 2 === 0 ? -1.5 : 1.5)} cy={(column === 1 ? 10 : 18) + i * 6.5} rx="3.2" ry="4.6" fill="#9b7fd6" />
        )),
      )}
    </>
  ),
  sun: (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1="32" y1="6" x2="32" y2="14" stroke="#ffd75e" strokeWidth="4.4" strokeLinecap="round" transform={`rotate(${i * 45} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="14" fill="#ffd75e" />
      <circle cx="27" cy="27" r="4" fill="#fff" fillOpacity="0.5" />
    </>
  ),
  sailboat: (
    <>
      <rect x="31" y="8" width="2.4" height="36" fill="#6b4a3a" />
      <polygon points="35,10 35,40 54,40" fill="#fff" stroke="rgba(61,44,36,0.1)" strokeWidth="1.4" />
      <polygon points="29,18 29,40 13,40" fill="#ffd75e" />
      <path d="M8 44 H56 L49 56 H15Z" fill="#c4512c" />
      <polygon points="33,8 42,11 33,14" fill="#e23b6c" />
    </>
  ),
  plane: (
    <>
      <path d="M2 56 Q16 52 26 44" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 7" fill="none" />
      <g transform="rotate(-18 36 30)">
        <polygon points="36,31 28,10 37,10 47,31" fill="#e23b6c" />
        <polygon points="14,29 8,20 17,20 24,29" fill="#e23b6c" />
        <ellipse cx="36" cy="32" rx="25" ry="7" fill="#fff" stroke="rgba(61,44,36,0.12)" strokeWidth="1.6" />
        <g fill="#7ab6d6">
          <circle cx="44" cy="31" r="2" />
          <circle cx="37" cy="31" r="2" />
          <circle cx="30" cy="31" r="2" />
        </g>
      </g>
    </>
  ),
  palm: (
    <>
      <path d="M32 60 Q28 40 34 22" stroke="#8a5a3a" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d={frond} fill="#4e9a52" />
      <path d={frondLeft} fill="#5fb061" />
      <path d={frond} transform="rotate(-48 34 22)" fill="#5fb061" />
      <path d={frondLeft} transform="rotate(48 34 22)" fill="#4e9a52" />
      <circle cx="31" cy="25" r="3" fill="#6b4a3a" />
      <circle cx="37" cy="25" r="3" fill="#6b4a3a" />
    </>
  ),
  compass: (
    <>
      <circle cx="32" cy="32" r="25" fill="#fff" stroke="#2a6f97" strokeWidth="4" />
      <polygon points="32,10 38,32 26,32" fill="#e23b6c" />
      <polygon points="32,54 38,32 26,32" fill="#2a6f97" />
      <circle cx="32" cy="32" r="3" fill="#fff" stroke="#3d2c24" strokeWidth="1.6" />
    </>
  ),
  wave: (
    <>
      <path d="M2 24 Q12 12 22 24 T42 24 T62 24" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M2 38 Q12 26 22 38 T42 38 T62 38" stroke="#7ab6d6" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M2 52 Q12 40 22 52 T42 52 T62 52" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
    </>
  ),
  maple: (
    <polygon
      points="32,5 36,17 44,12 43,26 56,23 48,34 53,41 37,40 35,50 34,59 30,59 29,50 27,40 11,41 16,34 8,23 21,26 20,12 28,17"
      fill="#d93a2b"
      stroke="#d93a2b"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  ),
  cabin: (
    <>
      <rect x="40" y="10" width="7" height="14" fill="#7a4526" />
      <path d="M43 6 Q40 2 43 -2" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="11" y="30" width="42" height="27" rx="2" fill="#a0653a" />
      <path d="M11 38 H53 M11 46 H53" stroke="#7a4526" strokeWidth="2" />
      <polygon points="6,33 32,11 58,33" fill="#f4f1ec" stroke="#c9d6df" strokeWidth="2" strokeLinejoin="round" />
      <rect x="27" y="40" width="10" height="17" rx="2" fill="#5a3a22" />
      <rect x="15" y="38" width="8" height="8" rx="1.5" fill="#ffd75e" />
    </>
  ),
  snowflake: (
    <g stroke="#8fc3e6" strokeWidth="3.2" strokeLinecap="round" fill="none">
      {[0, 60, 120].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 32 32)`}>
          <line x1="32" y1="6" x2="32" y2="58" />
          <path d="M26 12 L32 18 L38 12 M26 52 L32 46 L38 52" />
        </g>
      ))}
    </g>
  ),
  pine: (
    <>
      <rect x="29" y="48" width="6" height="11" rx="2" fill="#7a4526" />
      <polygon points="32,28 14,52 50,52" fill="#2f7a55" />
      <polygon points="32,14 17,38 47,38" fill="#3a8f63" />
      <polygon points="32,3 20,24 44,24" fill="#2f7a55" />
      <polygon points="32,3 26,13 38,13" fill="#fff" />
      <polygon points="32,14 27.5,22 36.5,22" fill="#fff" />
    </>
  ),
  fleur: (
    <g fill="#3e5fb0">
      <path d="M32 4 Q42 18 32 38 Q22 18 32 4Z" />
      <path d="M29 30 Q10 20 8 38 Q18 31 28 42Z" />
      <path d="M35 30 Q54 20 56 38 Q46 31 36 42Z" />
      <rect x="20" y="40" width="24" height="5" rx="2.5" />
      <path d="M32 46 Q26 54 19 56 Q28 58 32 62 Q36 58 45 56 Q38 54 32 46Z" />
    </g>
  ),
  mushroom: (
    <>
      <path d="M23 34 H41 V53 Q41 58 36 58 H28 Q23 58 23 53Z" fill="#f6e8d4" />
      <path d="M6 36 Q6 8 32 8 Q58 8 58 36Z" fill="#e23b6c" />
      <g fill="#fff">
        <circle cx="21" cy="24" r="4" />
        <circle cx="35" cy="17" r="3.4" />
        <circle cx="46" cy="28" r="3.8" />
      </g>
    </>
  ),
  fern: (
    <>
      <path d="M32 60 L32 6" stroke="#4e9a52" strokeWidth="3" strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} fill="#6bb86a">
          <ellipse cx={24 - i * 0.4} cy={50 - i * 8} rx={7 - i * 0.6} ry="2.8" transform={`rotate(-28 ${24 - i * 0.4} ${50 - i * 8})`} />
          <ellipse cx={40 + i * 0.4} cy={50 - i * 8} rx={7 - i * 0.6} ry="2.8" transform={`rotate(28 ${40 + i * 0.4} ${50 - i * 8})`} />
        </g>
      ))}
    </>
  ),
  firefly: (
    <>
      <circle cx="32" cy="32" r="22" fill="#ffe9a3" fillOpacity="0.35" />
      <circle cx="32" cy="32" r="13" fill="#ffe9a3" fillOpacity="0.55" />
      <circle cx="32" cy="32" r="6" fill="#fff7c2" />
      <circle cx="12" cy="16" r="3.4" fill="#ffe9a3" />
      <circle cx="54" cy="46" r="3" fill="#ffe9a3" />
      <circle cx="50" cy="12" r="2.2" fill="#fff7c2" />
    </>
  ),
  owl: (
    <>
      <rect x="6" y="54" width="52" height="5" rx="2.5" fill="#6b4a3a" />
      <polygon points="17,22 20,6 29,16" fill="#8a6a52" />
      <polygon points="47,22 44,6 35,16" fill="#8a6a52" />
      <ellipse cx="32" cy="35" rx="18" ry="20" fill="#8a6a52" />
      <ellipse cx="32" cy="43" rx="11" ry="12" fill="#d9bfa0" />
      <circle cx="24" cy="29" r="7.5" fill="#fff" />
      <circle cx="40" cy="29" r="7.5" fill="#fff" />
      <circle cx="25" cy="30" r="3.4" fill="#3d2c24" />
      <circle cx="39" cy="30" r="3.4" fill="#3d2c24" />
      <polygon points="29,34 35,34 32,41" fill="#f5b400" />
    </>
  ),
  leaf: (
    <>
      <path d="M8 56 Q6 18 56 8 Q58 52 8 56Z" fill="#6bb86a" />
      <path d="M10 54 Q28 36 48 16" stroke="#4e9a52" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </>
  ),
}

export function Prop({ kind, className = '', style }: { kind: PropKind; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden="true">
      {art[kind]}
    </svg>
  )
}

const ZIGS = 10

function zigzag(depth: number, rise: number): string {
  const step = 200 / ZIGS
  let path = `M0 40 V${depth}`
  for (let i = 0; i < ZIGS; i += 1) {
    path += ` L${(i * step + step / 2).toFixed(1)} ${depth - rise} L${((i + 1) * step).toFixed(1)} ${depth}`
  }
  return `${path} V40Z`
}

function scallops(depth: number, radius: number): string {
  const count = Math.round(200 / (radius * 2))
  let path = `M0 40 V${depth}`
  for (let i = 0; i < count; i += 1) path += ` a${radius} ${radius} 0 0 1 ${radius * 2} 0`
  return `${path} V40Z`
}

const grounds: Record<string, string[]> = {
  endings: [zigzag(30, 16), zigzag(34, 8)],
  everyday: [scallops(28, 12.5), scallops(34, 10)],
  sentences: [scallops(24, 10), scallops(32, 8)],
  agreement: ['M0 40 V24 Q25 8 50 22 T100 20 T150 22 T200 14 V40Z', 'M0 40 V32 Q30 22 60 30 T120 28 T200 26 V40Z'],
  countries: [
    'M0 40 V22 Q12.5 12 25 22 T50 22 T75 22 T100 22 T125 22 T150 22 T175 22 T200 22 V40Z',
    'M0 40 V32 Q12.5 24 25 32 T50 32 T75 32 T100 32 T125 32 T150 32 T175 32 T200 32 V40Z',
  ],
  places: ['M0 40 V26 Q30 10 60 24 T120 22 T200 16 V40Z', 'M0 40 V34 Q40 24 80 32 T160 30 T200 32 V40Z'],
  traps: [zigzag(32, 22), zigzag(36, 12)],
}

export function Ground({ id }: { id: string }) {
  const layers = grounds[id] ?? grounds.agreement
  return (
    <svg className="world-ground" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={layers[0]} className="ground-back" />
      <path d={layers[1]} className="ground-front" />
    </svg>
  )
}

export const postcardTitle: Record<string, string> = {
  endings: 'Paris',
  everyday: 'Le village',
  sentences: 'La nuit étoilée',
  agreement: 'La Provence',
  countries: 'Le tour du monde',
  places: 'La cabane à sucre',
  traps: 'La forêt enchantée',
}

const spots: { left: string; bottom: string; size: string }[] = [
  { left: '8%', bottom: '24%', size: '46%' },
  { left: '56%', bottom: '26%', size: '34%' },
  { left: '44%', bottom: '58%', size: '24%' },
  { left: '6%', bottom: '64%', size: '22%' },
]

export function Postcard({
  id,
  accent,
  locked = false,
  gold = false,
}: {
  id: string
  accent: string
  locked?: boolean
  gold?: boolean
}) {
  const kinds = [...new Set(worldProps[id] ?? [])].slice(0, spots.length)
  return (
    <div
      className={`postcard${locked ? ' locked' : ''}${gold ? ' gold' : ''}`}
      style={{ '--accent': accent } as CSSProperties}
    >
      <div className="postcard-art">
        {kinds.map((kind, index) => (
          <Prop
            key={kind}
            kind={kind}
            className="pc-prop"
            {...spotStyle(index)}
          />
        ))}
        <Ground id={id} />
      </div>
    </div>
  )
}

function spotStyle(index: number) {
  const spot = spots[index]
  return { style: { left: spot.left, bottom: spot.bottom, width: spot.size, aspectRatio: '1' } as CSSProperties }
}