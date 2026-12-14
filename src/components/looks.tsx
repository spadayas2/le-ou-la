import type { ReactNode } from 'react'
import type { Slot, Worn } from '../types'
import { animals, itemById } from '../wardrobe'

export function isAnimal(id: string): boolean {
  return animals.some((animal) => animal.id === id)
}

type Anchor = { hat: number; eyeY: number; eyeDx: number; lipY: number; chin: number }

const anchors: Record<string, Anchor> = {
  cat: { hat: 64, eyeY: 98, eyeDx: 24, lipY: 116, chin: 146 },
  rabbit: { hat: 66, eyeY: 98, eyeDx: 22, lipY: 114, chin: 144 },
  fox: { hat: 64, eyeY: 96, eyeDx: 24, lipY: 127, chin: 144 },
  bear: { hat: 62, eyeY: 93, eyeDx: 21, lipY: 114, chin: 148 },
  bird: { hat: 62, eyeY: 93, eyeDx: 20, lipY: 110, chin: 148 },
}

const canonical: Anchor = { hat: 64, eyeY: 98, eyeDx: 22, lipY: 116, chin: 146 }

const drawOrder: Slot[] = ['cou', 'visage', 'tete', 'cote']

export function Animal({ id, worn = {}, className = '' }: { id: string; worn?: Worn; className?: string }) {
  const body =
    id === 'cat' ? <Cat /> :
    id === 'rabbit' ? <Rabbit /> :
    id === 'fox' ? <Fox /> :
    id === 'bear' ? <Bear /> :
    id === 'bird' ? <Bird /> :
    null
  if (!body) return null
  const anchor = anchors[id] ?? anchors.cat
  return (
    <svg className={className} viewBox="0 0 160 150" overflow="visible" aria-hidden="true">
      {body}
      {drawOrder.map((slot) => {
        const itemId = worn[slot]
        return itemId ? <Wear key={slot} id={itemId} anchor={anchor} /> : null
      })}
    </svg>
  )
}

type IconBox = [number, number, number, number]

const iconBoxes: Record<string, IconBox> = {
  tete: [28, 14, 104, 60],
  eyes: [30, 76, 100, 44],
  lip: [42, 104, 76, 26],
  cheek: [98, 104, 34, 34],
  cou: [28, 118, 104, 56],
  cote: [108, 98, 52, 52],
}

export function ItemIcon({ id, className = '' }: { id: string; className?: string }) {
  const item = itemById(id)
  if (!item) return null
  const key = item.slot === 'visage' ? (item.place === 'eyes' ? 'eyes' : item.place ?? 'eyes') : item.slot
  const box = iconBoxes[key]
  return (
    <svg className={className} viewBox={box.join(' ')} overflow="visible" aria-hidden="true">
      <Wear id={id} anchor={canonical} />
    </svg>
  )
}

function Wear({ id, anchor }: { id: string; anchor: Anchor }) {
  const item = itemById(id)
  if (!item) return null
  const scale = anchor.eyeDx / 22
  if (item.slot === 'tete') {
    return <g transform={`translate(80 ${anchor.hat})`}>{hatArt[id]?.()}</g>
  }
  if (item.slot === 'visage') {
    if (item.place === 'lip') {
      return <g transform={`translate(80 ${anchor.lipY}) scale(${scale})`}>{faceArt[id]?.()}</g>
    }
    if (item.place === 'cheek') {
      return <g transform={`translate(${80 + anchor.eyeDx * 1.6} ${anchor.eyeY + 22}) scale(${scale})`}>{faceArt[id]?.()}</g>
    }
    return <g transform={`translate(80 ${anchor.eyeY}) scale(${scale})`}>{faceArt[id]?.()}</g>
  }
  if (item.slot === 'cou') {
    return <g transform={`translate(0 ${anchor.chin - 146})`}>{neckArt[id]?.()}</g>
  }
  return <g transform="translate(134 124) rotate(-8)">{sideArt[id]?.()}</g>
}

const ink = '#3d2c24'

function Fleur({ fill, scale = 1 }: { fill: string; scale?: number }) {
  return (
    <g fill={fill} transform={`scale(${scale})`}>
      <ellipse cx="-6.4" cy="0.6" rx="3" ry="6.6" transform="rotate(50 -6.4 0.6)" />
      <ellipse cx="6.4" cy="0.6" rx="3" ry="6.6" transform="rotate(-50 6.4 0.6)" />
      <path d="M0 -11C4 -7 4.4 -1 0 5C-4.4 -1 -4 -7 0 -11Z" />
      <rect x="-6.6" y="4.2" width="13.2" height="2.8" rx="1.4" />
      <path d="M-2.6 7.4H2.6L1.6 11H-1.6Z" />
    </g>
  )
}

const leafPoints =
  '0,-10 2.2,-5 5.5,-6.5 4.6,-1.8 9.5,-3 7,1.5 9.8,3.5 4.5,4.3 5,6.5 0.8,5.8 0.8,10 -0.8,10 -0.8,5.8 -5,6.5 -4.5,4.3 -9.8,3.5 -7,1.5 -9.5,-3 -4.6,-1.8 -5.5,-6.5 -2.2,-5'

const hatArt: Record<string, () => ReactNode> = {
  tuque: () => (
    <>
      <path fill="#b81f2e" d="M-30 8C-34 -20 -16 -34 0 -34C16 -34 34 -20 30 8Q0 -10 -30 8Z" transform="translate(0 2)" />
      <path fill="#e23b3b" d="M-30 6C-34 -22 -16 -36 0 -36C16 -36 34 -22 30 6Q0 -12 -30 6Z" />
      <path fill="#b81f2e" d="M-31 6Q0 -12 31 6L30 -6Q0 -24 -30 -6Z" />
      <path fill="none" stroke="#8f1424" strokeWidth="2" strokeLinecap="round" d="M-20 -8L-19 1M-10 -12L-9 -3M0 -13V-4M10 -12L9 -3M20 -8L19 1" />
      <circle fill="#e9dccd" cx="0" cy="-37" r="9" />
      <circle fill="#fff" cx="0" cy="-39" r="9" />
    </>
  ),
  beret: () => (
    <g transform="rotate(-8)">
      <path fill="#1f2a55" d="M-32 2C-34 -14 -14 -22 8 -22C28 -22 38 -10 30 4Q0 -10 -32 2Z" transform="translate(0 2)" />
      <path fill="#2f3f7a" d="M-32 0C-34 -16 -14 -24 8 -24C28 -24 38 -12 30 2Q0 -12 -32 0Z" />
      <ellipse fill="#4a5ca0" cx="-6" cy="-16" rx="12" ry="4" opacity="0.6" />
      <rect fill="#1f2a55" x="6" y="-30" width="5" height="8" rx="2.5" />
    </g>
  ),
  toque: () => (
    <>
      <g fill="#d6c6b6">
        <circle cx="-17" cy="-24" r="14" />
        <circle cx="0" cy="-30" r="16" />
        <circle cx="17" cy="-24" r="14" />
        <path d="M-24 8Q0 -8 24 8L23 -10Q0 -22 -23 -10Z" />
      </g>
      <g fill="#fff" transform="translate(0 -3)">
        <circle cx="-17" cy="-24" r="14" />
        <circle cx="0" cy="-30" r="16" />
        <circle cx="17" cy="-24" r="14" />
        <path d="M-24 8Q0 -8 24 8L23 -8Q0 -20 -23 -8Z" />
      </g>
      <path fill="none" stroke="#e3d6c8" strokeWidth="2.4" strokeLinecap="round" d="M-8 -14V-2M0 -16V-2M8 -14V-2" />
    </>
  ),
  galette: () => (
    <>
      <path fill="#f2a900" d="M-27 8L-29 -14L-14 -3L0 -22L14 -3L29 -14L27 8Q0 -8 -27 8Z" />
      <path fill="#ffc800" d="M-27 6L-29 -16L-14 -5L0 -24L14 -5L29 -16L27 6Q0 -10 -27 6Z" />
      <circle fill="#fff4b8" cx="-29" cy="-17" r="3.4" />
      <circle fill="#fff4b8" cx="0" cy="-25" r="3.4" />
      <circle fill="#fff4b8" cx="29" cy="-17" r="3.4" />
      <circle fill="#e23b6c" cx="0" cy="-6" r="3.6" />
      <circle fill="#128a96" cx="-15" cy="-1" r="3" />
      <circle fill="#128a96" cx="15" cy="-1" r="3" />
    </>
  ),
  mousquetaire: () => (
    <>
      <path fill="#e23b6c" d="M14 -22C30 -42 52 -30 46 -8C42 -22 32 -28 18 -18Z" />
      <path fill="none" stroke="#b3174a" strokeWidth="2" strokeLinecap="round" d="M16 -20C32 -34 44 -24 45 -12" />
      <path fill="#1f3f86" d="M-22 -2C-24 -24 -10 -30 0 -30C10 -30 24 -24 22 -2Z" />
      <ellipse fill="#183468" cx="0" cy="0" rx="46" ry="10" transform="translate(0 2) rotate(-4)" />
      <ellipse fill="#2b56b0" cx="0" cy="-2" rx="46" ry="10" transform="rotate(-4)" />
      <path fill="#ffc800" d="M-22 -4H22V-9H-22Z" transform="rotate(-4)" />
    </>
  ),
  hockey: () => (
    <>
      <path fill="#15497e" d="M-32 8C-36 -24 -16 -34 0 -34C16 -34 36 -24 32 8Q0 -8 -32 8Z" transform="translate(0 2)" />
      <path fill="#1f6fb8" d="M-32 6C-36 -26 -16 -36 0 -36C16 -36 36 -26 32 6Q0 -10 -32 6Z" />
      <path fill="#fff" d="M-6 -36H6L7 -6Q0 -10 -7 -6Z" />
      <circle fill="#15497e" cx="-31" cy="0" r="8" />
      <circle fill="#15497e" cx="31" cy="0" r="8" />
    </>
  ),
  erable: () => (
    <g transform="translate(0 -22) scale(2.4)">
      <polygon fill="#b81f2e" points={leafPoints} transform="translate(0 0.8)" />
      <polygon fill="#e23b3b" points={leafPoints} />
    </g>
  ),
  tour: () => (
    <>
      <path fill="#e0a800" d="M10 0C26 -8 44 -3 48 6C34 7 18 7 10 3Z" />
      <path fill="#d49a00" d="M-28 8C-30 -18 -14 -26 4 -26C20 -26 30 -14 28 8Q0 -8 -28 8Z" />
      <path fill="#ffd21f" d="M-28 6C-30 -20 -14 -28 4 -28C20 -28 30 -16 28 6Q0 -10 -28 6Z" />
      <circle fill="#e0a800" cx="4" cy="-29" r="3.6" />
      <path fill="none" stroke="#fff4b8" strokeWidth="3" strokeLinecap="round" d="M-18 -12C-14 -20 -6 -22 2 -22" />
    </>
  ),
  lavande: () => (
    <>
      {Array.from({ length: 9 }, (_, i) => {
        const angle = (Math.PI * (18 + i * 18)) / 180
        const x = 31 * Math.cos(angle)
        const y = 6 - 26 * Math.sin(angle)
        const turn = 90 - (18 + i * 18)
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${-turn})`}>
            <ellipse fill="#5aa05e" cx="0" cy="6" rx="3" ry="6" transform="rotate(30)" />
            <ellipse fill={i % 2 === 0 ? '#9b7fd6' : '#7e5fc0'} cx="0" cy="-2" rx="4.4" ry="8" />
            <ellipse fill="#c4b0ee" cx="-1.4" cy="-5" rx="1.2" ry="3" />
          </g>
        )
      })}
    </>
  ),
  trappeur: () => (
    <>
      <path fill="#5e3a20" d="M-30 10C-34 -18 -18 -30 0 -30C18 -30 34 -18 30 10Q0 -4 -30 10Z" transform="translate(0 2)" />
      <path fill="#7a4a2a" d="M-30 8C-34 -20 -18 -32 0 -32C18 -32 34 -20 30 8Q0 -6 -30 8Z" />
      <path fill="#a9764a" d="M-34 2Q0 -14 34 2L33 14Q0 0 -33 14Z" />
      <path fill="none" stroke="#d1a273" strokeWidth="2.2" strokeLinecap="round" d="M-24 4L-25 10M-12 0L-13 7M0 -1V6M12 0L13 7M24 4L25 10" />
      <ellipse fill="#a9764a" cx="-34" cy="18" rx="7" ry="13" />
      <ellipse fill="#a9764a" cx="34" cy="18" rx="7" ry="13" />
      <path fill="none" stroke="#d1a273" strokeWidth="2" strokeLinecap="round" d="M-36 12L-36 24M36 12L36 24" />
    </>
  ),
  hautdeforme: () => (
    <>
      <ellipse fill="#1b1622" cx="0" cy="6" rx="38" ry="8" />
      <rect fill="#2a2230" x="-22" y="-40" width="44" height="46" rx="3" />
      <ellipse fill="#3b3244" cx="0" cy="-40" rx="22" ry="6" />
      <rect fill="#e23b6c" x="-22" y="-8" width="44" height="9" />
      <rect fill="#ffc800" x="-5" y="-9" width="10" height="11" rx="2" />
      <path fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" d="M-15 -34V-12" />
    </>
  ),
}

const faceArt: Record<string, () => ReactNode> = {
  moustache: () => (
    <>
      <path fill="#3a2418" d="M0 -3C-8 -6 -18 -4 -24 -2C-30 0 -35 -4 -35 -10C-31 -6 -28 -4 -24 1C-18 7 -8 7 0 5Z" />
      <path fill="#3a2418" d="M0 -3C8 -6 18 -4 24 -2C30 0 35 -4 35 -10C31 -6 28 -4 24 1C18 7 8 7 0 5Z" />
    </>
  ),
  rondes: () => (
    <>
      <circle fill="#fff" fillOpacity="0.2" stroke={ink} strokeWidth="3.4" cx="-22" cy="0" r="15.5" />
      <circle fill="#fff" fillOpacity="0.2" stroke={ink} strokeWidth="3.4" cx="22" cy="0" r="15.5" />
      <path fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" d="M-7 -2Q0 -6 7 -2M-37 -3L-46 -7M37 -3L46 -7" />
    </>
  ),
  soleil: () => (
    <>
      <rect fill="#2a2230" x="-40" y="-11" width="33" height="25" rx="10" />
      <rect fill="#2a2230" x="7" y="-11" width="33" height="25" rx="10" />
      <path fill="none" stroke="#2a2230" strokeWidth="4" strokeLinecap="round" d="M-7 -5Q0 -9 7 -5M-40 -6L-47 -9M40 -6L47 -9" />
      <path fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" d="M-32 -4L-26 -4M15 -4L21 -4" />
    </>
  ),
  monocle: () => (
    <>
      <path fill="none" stroke="#f2a900" strokeWidth="1.8" strokeLinecap="round" d="M33 10C38 20 33 28 30 34" />
      <circle fill="#fff" fillOpacity="0.2" stroke="#ffc800" strokeWidth="3.6" cx="22" cy="0" r="15.5" />
    </>
  ),
  ski: () => (
    <>
      <rect fill="none" stroke="#c24e08" strokeWidth="6" x="-41" y="-14" width="82" height="30" rx="14" transform="translate(0 2)" />
      <rect fill="#9fe3ff" fillOpacity="0.32" stroke="#f07018" strokeWidth="6" x="-41" y="-14" width="82" height="30" rx="14" />
      <path fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round" d="M-33 -6L-27 -6M27 -6L33 -6" />
    </>
  ),
  fleurdelis: () => (
    <g transform="rotate(10)">
      <Fleur fill="#1f4fa3" scale={1.2} />
    </g>
  ),
  nezclown: () => (
    <>
      <circle fill="#b81f2e" cx="0" cy="13" r="9.5" />
      <circle fill="#e23b3b" cx="0" cy="11.5" r="9.5" />
      <ellipse fill="#fff" fillOpacity="0.7" cx="-3" cy="8" rx="3" ry="2" transform="rotate(-30 -3 8)" />
    </>
  ),
  masque: () => (
    <>
      <path
        fill="#6b4fb8"
        fillRule="evenodd"
        d="M-42 -8Q-22 -20 0 -11Q22 -20 42 -8Q46 14 24 17Q10 17 0 7Q-10 17 -24 17Q-46 14 -42 -8ZM-33 1a11 9 0 1 0 22 0a11 9 0 1 0 -22 0ZM11 1a11 9 0 1 0 22 0a11 9 0 1 0 -22 0Z"
      />
      <path fill="none" stroke="#ffc800" strokeWidth="2.4" strokeLinecap="round" d="M-40 -6Q-22 -17 0 -9Q22 -17 40 -6" />
      <g fill="#ffc800">
        <circle cx="0" cy="-3" r="2.6" />
        <circle cx="-38" cy="6" r="2" />
        <circle cx="38" cy="6" r="2" />
      </g>
      <path fill="#e23b6c" d="M40 -4C52 -22 62 -12 58 0C54 -8 48 -10 42 -2Z" />
    </>
  ),
}

const band = 'M38 124C54 146 106 146 122 124'

const neckArt: Record<string, () => ReactNode> = {
  tricolore: () => (
    <>
      <path d="M100 138L116 134L124 160L108 164Z" fill="#d6282f" />
      <path d="M102 146L118 142L120 150L104 154Z" fill="#fff" />
      <path d="M100 138L116 134L118 142L102 146Z" fill="#2f55b8" />
      <g fill="none" strokeWidth="15">
        <path d={band} pathLength="3" stroke="#2f55b8" strokeDasharray="1 2" />
        <path d={band} pathLength="3" stroke="#e8dccf" strokeDasharray="0 1 1 1" />
        <path d={band} pathLength="3" stroke="#d6282f" strokeDasharray="0 2 1" />
      </g>
    </>
  ),
  ceinture: () => (
    <>
      <path d="M96 140L112 137L119 160L103 164Z" fill="#c4202a" />
      <path d="M103 164L101 171M108 163L107 170M113 162L113 169M118 161L119 168" stroke="#ffd21f" strokeWidth="2.2" strokeLinecap="round" />
      <path d={band} fill="none" stroke="#d6282f" strokeWidth="15" strokeLinecap="round" />
      <path d={band} fill="none" stroke="#fff" strokeWidth="3.2" strokeDasharray="4 7" />
      <path d={band} fill="none" stroke="#1f4fa3" strokeWidth="3.2" strokeDasharray="4 7" strokeDashoffset="-5.5" />
    </>
  ),
  foulard: () => (
    <>
      <path d="M40 126Q80 150 120 126L80 164Z" fill="#b81f2e" transform="translate(0 2)" />
      <path d="M40 126Q80 150 120 126L80 164Z" fill="#e23b3b" />
      <g fill="#fff">
        <circle cx="62" cy="136" r="2.8" />
        <circle cx="80" cy="144" r="2.8" />
        <circle cx="98" cy="136" r="2.8" />
        <circle cx="80" cy="132" r="2.4" />
        <circle cx="72" cy="152" r="2.4" />
        <circle cx="88" cy="152" r="2.4" />
      </g>
    </>
  ),
  papillon: () => (
    <>
      <path d="M80 142L52 128V158Z" fill="#0c6570" transform="translate(0 2)" />
      <path d="M80 142L108 128V158Z" fill="#0c6570" transform="translate(0 2)" />
      <path d="M80 142L52 128V158Z" fill="#128a96" />
      <path d="M80 142L108 128V158Z" fill="#128a96" />
      <circle fill="#fff" cx="64" cy="143" r="2.4" />
      <circle fill="#fff" cx="96" cy="143" r="2.4" />
      <rect x="73" y="134" width="14" height="16" rx="5" fill="#0c6570" />
    </>
  ),
  fleurdelisee: () => (
    <>
      <path d="M100 138L116 134L124 160L108 164Z" fill="#173d84" />
      <g transform="translate(114 150) rotate(12)">
        <Fleur fill="#fff" scale={0.8} />
      </g>
      <path d={band} fill="none" stroke="#1f4fa3" strokeWidth="15" strokeLinecap="round" />
      <g transform="translate(57 137) rotate(-26)"><Fleur fill="#fff" scale={0.75} /></g>
      <g transform="translate(80 143)"><Fleur fill="#fff" scale={0.75} /></g>
      <g transform="translate(103 137) rotate(26)"><Fleur fill="#fff" scale={0.75} /></g>
    </>
  ),
  medaille: () => (
    <>
      <path d={band} fill="none" stroke="#2f55b8" strokeWidth="9" strokeLinecap="round" />
      <path d="M62 138L80 150M98 138L80 150" stroke="#2f55b8" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="80" cy="159" r="10.5" fill="#e0a800" />
      <circle cx="80" cy="157" r="10.5" fill="#ffd21f" />
      <circle cx="80" cy="157" r="7" fill="none" stroke="#e0a800" strokeWidth="1.6" />
      <polygon points="80,152.5 81.6,155.8 85.2,156.2 82.6,158.7 83.3,162.3 80,160.6 76.7,162.3 77.4,158.7 74.8,156.2 78.4,155.8" fill="#fff4b8" />
    </>
  ),
  cravate: () => (
    <>
      <path d="M72 138H88L86 146H74Z" fill="#8f1424" />
      <path d="M75 146H85L91 168L80 175L69 168Z" fill="#b81f2e" transform="translate(0 2)" />
      <path d="M75 146H85L91 168L80 175L69 168Z" fill="#e23b3b" />
      <path d="M72 138H88L86 146H74Z" fill="#e23b3b" />
      <path d="M71 156L87 152M70 163L90 158" stroke="#fff" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
}

const sideArt: Record<string, () => ReactNode> = {
  baguette: () => (
    <g transform="rotate(38)">
      <rect fill="#c98a2e" x="-7" y="-23" width="14" height="48" rx="7" />
      <rect fill="#efb24f" x="-7" y="-25" width="14" height="48" rx="7" />
      <g stroke="#fbd58f" strokeWidth="2.4" strokeLinecap="round">
        <path d="M-3 -14L3 -10" />
        <path d="M-3 -4L3 0" />
        <path d="M-3 6L3 10" />
      </g>
    </g>
  ),
  croissant: () => (
    <>
      <path fill="#cf8a22" d="M-23 11C-24 -6 -12 -16 0 -16C12 -16 24 -6 23 11C20 6 16 3 12 4C8 -4 -8 -4 -12 4C-16 3 -20 6 -23 11Z" transform="translate(0 2)" />
      <path fill="#f0ad3d" d="M-23 11C-24 -6 -12 -16 0 -16C12 -16 24 -6 23 11C20 6 16 3 12 4C8 -4 -8 -4 -12 4C-16 3 -20 6 -23 11Z" />
      <path fill="none" stroke="#c98a2e" strokeWidth="1.8" strokeLinecap="round" d="M-8 -3L-11 -14M0 -4V-16M8 -3L11 -14M-16 3L-20 -4M16 3L20 -4" />
    </>
  ),
  poutine: () => (
    <>
      <g fill="#ffc800">
        <rect x="-14" y="-12" width="5" height="16" rx="2" transform="rotate(-24 -12 -4)" />
        <rect x="-6" y="-16" width="5" height="18" rx="2" transform="rotate(-8 -4 -7)" />
        <rect x="3" y="-16" width="5" height="18" rx="2" transform="rotate(10 5 -7)" />
        <rect x="10" y="-12" width="5" height="16" rx="2" transform="rotate(26 12 -4)" />
      </g>
      <ellipse fill="#7a4220" cx="0" cy="-1" rx="19" ry="8" />
      <g fill="#fff3c4">
        <circle cx="-9" cy="-3" r="3.2" />
        <circle cx="2" cy="-5" r="3.4" />
        <circle cx="10" cy="-1" r="3" />
        <circle cx="-2" cy="2" r="2.6" />
      </g>
      <path fill="#e8dccf" d="M-20 0H20C18 14 9 19 0 19C-9 19 -18 14 -20 0Z" transform="translate(0 2)" />
      <path fill="#fff" d="M-20 0H20C18 14 9 19 0 19C-9 19 -18 14 -20 0Z" />
      <rect fill="#e23b6c" x="-19" y="5" width="38" height="4" opacity="0.9" />
    </>
  ),
  sirop: () => (
    <>
      <rect fill="#8a4b1c" x="-4" y="-25" width="8" height="7" rx="2" />
      <path fill="#9c5a1f" d="M-5 -19H5L6 -14C12 -10 13 -4 13 2V19C13 22 11 24 8 24H-8C-11 24 -13 22 -13 19V2C-13 -4 -12 -10 -6 -14Z" transform="translate(0 1.5)" />
      <path fill="#d9902c" d="M-5 -19H5L6 -14C12 -10 13 -4 13 2V19C13 22 11 24 8 24H-8C-11 24 -13 22 -13 19V2C-13 -4 -12 -10 -6 -14Z" />
      <rect fill="#fff4de" x="-9" y="-2" width="18" height="17" rx="4" />
      <polygon fill="#e23b3b" points={leafPoints} transform="translate(0 6.5) scale(0.62)" />
    </>
  ),
  eiffel: () => (
    <>
      <path fill="#6f5f56" d="M0 -25L4.5 -4L12 24H6.6L4 15H-4L-6.6 24H-12L-4.5 -4Z" transform="translate(0 1.5)" />
      <path fill="#8f7d72" d="M0 -25L4.5 -4L12 24H6.6L4 15H-4L-6.6 24H-12L-4.5 -4Z" />
      <path fill="none" stroke="#c9b9ad" strokeWidth="2" strokeLinecap="round" d="M-4.8 -2H4.8M-7 8H7M-3.2 -14H3.2" />
      <path fill="#6f5f56" d="M-4 15H4L5 11H-5Z" />
    </>
  ),
  drapeau: () => (
    <>
      <rect fill="#6b4a2f" x="-15" y="-25" width="3.6" height="50" rx="1.8" />
      <rect fill="#173d84" x="-12" y="-23" width="34" height="24" rx="2" transform="translate(0 1.5)" />
      <rect fill="#1f4fa3" x="-12" y="-25" width="34" height="24" rx="2" />
      <rect fill="#fff" x="3" y="-25" width="4.6" height="24" />
      <rect fill="#fff" x="-12" y="-15.5" width="34" height="4.6" />
      <g transform="translate(-4.5 -20) scale(0.34)"><Fleur fill="#fff" /></g>
      <g transform="translate(14.5 -20) scale(0.34)"><Fleur fill="#fff" /></g>
      <g transform="translate(-4.5 -6.5) scale(0.34)"><Fleur fill="#fff" /></g>
      <g transform="translate(14.5 -6.5) scale(0.34)"><Fleur fill="#fff" /></g>
    </>
  ),
  bagel: () => (
    <>
      <path fill="#b97a2a" fillRule="evenodd" d="M0 -16A16 16 0 1 0 0.01 -16ZM0 -5.5A5.5 5.5 0 1 1 -0.01 -5.5Z" transform="translate(0 2)" />
      <path fill="#e8a64a" fillRule="evenodd" d="M0 -16A16 16 0 1 0 0.01 -16ZM0 -5.5A5.5 5.5 0 1 1 -0.01 -5.5Z" />
      <g fill="#fff0cf">
        <ellipse cx="-10" cy="-6" rx="1.8" ry="1" transform="rotate(30 -10 -6)" />
        <ellipse cx="-2" cy="-12" rx="1.8" ry="1" transform="rotate(-10 -2 -12)" />
        <ellipse cx="9" cy="-8" rx="1.8" ry="1" transform="rotate(-40 9 -8)" />
        <ellipse cx="11" cy="3" rx="1.8" ry="1" transform="rotate(60 11 3)" />
        <ellipse cx="3" cy="11" rx="1.8" ry="1" transform="rotate(20 3 11)" />
        <ellipse cx="-9" cy="7" rx="1.8" ry="1" transform="rotate(-30 -9 7)" />
      </g>
    </>
  ),
  cafe: () => (
    <>
      <path fill="none" stroke="#e8dccf" strokeWidth="2" strokeLinecap="round" d="M-6 -12Q-10 -18 -5 -22M4 -12Q0 -18 5 -22" />
      <path fill="#d9ccbd" d="M-19 -3H19C19 11 11 19 0 19C-11 19 -19 11 -19 -3Z" transform="translate(0 2)" />
      <path fill="#fff" d="M-19 -3H19C19 11 11 19 0 19C-11 19 -19 11 -19 -3Z" />
      <ellipse fill="#c98a52" cx="0" cy="-3" rx="19" ry="5.4" />
      <ellipse fill="#a8683a" cx="0" cy="-3.6" rx="14" ry="3.4" />
      <rect fill="#e23b6c" x="-18" y="6" width="36" height="3.6" opacity="0.9" />
    </>
  ),
  fromage: () => (
    <>
      <path fill="#e0a800" d="M-23 14V-3L21 -16L24 14Z" transform="translate(0 2)" />
      <path fill="#ffd21f" d="M-23 14V-3L21 -16L24 14Z" />
      <path fill="#fff4b8" d="M-23 -3L21 -16L21 -11L-23 2Z" />
      <g fill="#e0a800">
        <circle cx="-12" cy="8" r="3.4" />
        <circle cx="3" cy="3" r="2.8" />
        <circle cx="13" cy="9" r="3.2" />
        <circle cx="-3" cy="11" r="1.8" />
      </g>
    </>
  ),
  baton: () => (
    <g transform="rotate(14)">
      <path fill="#8a4b1c" d="M-2.6 -27H2.6V19H13Q18 19 18 24.5V27H-2.6Z" transform="translate(0 1.5)" />
      <path fill="#c4512c" d="M-2.6 -27H2.6V19H13Q18 19 18 24.5V27H-2.6Z" />
      <rect fill="#fff" x="-2.6" y="-27" width="5.2" height="9" />
      <rect fill="#2a2230" x="-2.6" y="21" width="20" height="3" opacity="0.35" />
      <ellipse fill="#2a2230" cx="25" cy="28" rx="6" ry="3.2" />
    </g>
  ),
}

function Eye({ x, y, r = 10.5, look = 0 }: { x: number; y: number; r?: number; look?: number }) {
  return (
    <>
      <circle fill="#fff" cx={x} cy={y} r={r} />
      <circle fill="#2a2230" cx={x + look} cy={y + 1} r={r * 0.62} />
      <circle fill="#fff" cx={x + look + r * 0.2} cy={y - r * 0.22} r={r * 0.22} />
    </>
  )
}

function Cat() {
  return (
    <>
      <polygon points="44,88 40,38 82,66" fill="#4a5361" stroke="#4a5361" strokeWidth="10" strokeLinejoin="round" />
      <polygon points="116,88 120,38 78,66" fill="#4a5361" stroke="#4a5361" strokeWidth="10" strokeLinejoin="round" />
      <polygon points="48,76 46,52 64,66" fill="#ffb7cc" stroke="#ffb7cc" strokeWidth="4" strokeLinejoin="round" />
      <polygon points="112,76 114,52 96,66" fill="#ffb7cc" stroke="#ffb7cc" strokeWidth="4" strokeLinejoin="round" />
      <ellipse fill="#4a5361" cx="80" cy="102" rx="50" ry="44" />
      <path fill="#fff" d="M80 62c9 10 11 26 8 40H72c-3-14-1-30 8-40z" />
      <ellipse fill="#fff" cx="80" cy="121" rx="23" ry="16" />
      <circle fill="#ff9bb8" opacity="0.7" cx="44" cy="118" r="8" />
      <circle fill="#ff9bb8" opacity="0.7" cx="116" cy="118" r="8" />
      <Eye x={56} y={98} />
      <Eye x={104} y={98} />
      <ellipse fill="#ff7a9c" cx="80" cy="112" rx="6.5" ry="4.4" />
      <path d="M80 116v4M72 123c4 4 8 3 8-3 0 6 4 7 8 3" stroke="#4a5361" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  )
}

function Rabbit() {
  return (
    <>
      <ellipse fill="#b49cf0" cx="56" cy="46" rx="15" ry="40" transform="rotate(-8 56 46)" />
      <ellipse fill="#b49cf0" cx="104" cy="46" rx="15" ry="40" transform="rotate(8 104 46)" />
      <ellipse fill="#ffb7cc" cx="57" cy="50" rx="7" ry="27" transform="rotate(-8 57 50)" />
      <ellipse fill="#ffb7cc" cx="103" cy="50" rx="7" ry="27" transform="rotate(8 103 50)" />
      <ellipse fill="#b49cf0" cx="80" cy="102" rx="50" ry="42" />
      <ellipse fill="#ece4ff" cx="80" cy="118" rx="22" ry="15" />
      <circle fill="#ff9bb8" opacity="0.7" cx="44" cy="116" r="8" />
      <circle fill="#ff9bb8" opacity="0.7" cx="116" cy="116" r="8" />
      <Eye x={58} y={98} />
      <Eye x={102} y={98} />
      <ellipse fill="#ff7a9c" cx="80" cy="111" rx="6" ry="4.2" />
      <rect fill="#fff" x="74" y="118" width="12" height="12" rx="4" />
      <path d="M80 119v10" stroke="#e3d8fa" strokeWidth="2" strokeLinecap="round" fill="none" />
    </>
  )
}

function Fox() {
  return (
    <>
      <polygon points="30,86 30,30 80,62" fill="#f5821f" stroke="#f5821f" strokeWidth="12" strokeLinejoin="round" />
      <polygon points="130,86 130,30 80,62" fill="#f5821f" stroke="#f5821f" strokeWidth="12" strokeLinejoin="round" />
      <polygon points="42,70 42,46 62,60" fill="#7a3410" stroke="#7a3410" strokeWidth="5" strokeLinejoin="round" />
      <polygon points="118,70 118,46 98,60" fill="#7a3410" stroke="#7a3410" strokeWidth="5" strokeLinejoin="round" />
      <path fill="#f5821f" d="M22 100C22 72 46 58 80 58s58 14 58 42c0 24-26 44-58 44S22 124 22 100z" />
      <path fill="#fff3e0" d="M22 102c18-2 38 12 58 12s40-14 58-12c-3 22-28 42-58 42s-55-20-58-42z" />
      <Eye x={56} y={96} />
      <Eye x={104} y={96} />
      <ellipse fill="#3a2418" cx="80" cy="120" rx="8" ry="5.6" />
      <path d="M71 130c4 4 14 4 18 0" stroke="#3a2418" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </>
  )
}

function Bear() {
  return (
    <g transform="translate(80 102) scale(0.94) translate(-80 -102)">
      <circle fill="#b9794a" cx="42" cy="56" r="19" />
      <circle fill="#b9794a" cx="118" cy="56" r="19" />
      <circle fill="#e8b48a" cx="42" cy="57" r="9" />
      <circle fill="#e8b48a" cx="118" cy="57" r="9" />
      <circle fill="#b9794a" cx="80" cy="102" r="50" />
      <ellipse fill="#f6dcbc" cx="80" cy="118" rx="26" ry="20" />
      <Eye x={58} y={92} />
      <Eye x={102} y={92} />
      <ellipse fill="#3a2418" cx="80" cy="109" rx="9" ry="6.2" />
      <path d="M80 115v6M71 122c4 5 14 5 18 0" stroke="#3a2418" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    </g>
  )
}

function Bird() {
  return (
    <g transform="translate(80 102) scale(0.94) translate(-80 -102)">
      <ellipse fill="#ffc800" cx="80" cy="50" rx="7" ry="14" />
      <ellipse fill="#ffc800" cx="66" cy="56" rx="6" ry="12" transform="rotate(-28 66 56)" />
      <ellipse fill="#ffc800" cx="94" cy="56" rx="6" ry="12" transform="rotate(28 94 56)" />
      <ellipse fill="#f2a900" cx="30" cy="106" rx="13" ry="20" transform="rotate(16 30 106)" />
      <ellipse fill="#f2a900" cx="130" cy="106" rx="13" ry="20" transform="rotate(-16 130 106)" />
      <circle fill="#ffc800" cx="80" cy="102" r="50" />
      <circle fill="#ff9bb8" opacity="0.7" cx="44" cy="112" r="8" />
      <circle fill="#ff9bb8" opacity="0.7" cx="116" cy="112" r="8" />
      <Eye x={60} y={92} r={11} />
      <Eye x={100} y={92} r={11} />
      <path fill="#ff8a1f" d="M68 106c4-6 20-6 24 0-1 12-8 18-12 18s-11-6-12-18z" />
      <path d="M71 108c5-3 13-3 18 0" stroke="#ffb35c" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </g>
  )
}
