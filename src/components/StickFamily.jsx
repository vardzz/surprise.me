import { scribble, wobblyCircle, wobblyLine } from '../lib/crayon.js'
import './StickFamily.css'

// Drawn in a 560 x 420 box with everyone's feet at y = 375.
const FEET = 375
const LINE = '#F1F3F7'

const line = (points, seed, color = LINE, width = 5) => ({
  d: wobblyLine(points, seed),
  color,
  width,
  time: 0.4,
})
const color = (top, bottom, seed, tint) => ({
  d: scribble(top, bottom, seed),
  color: tint,
  width: 8,
  time: 0.8,
  ink: 0.85,
})

function face(x, y, r, seed) {
  const eye = (side) => ({
    ...line([[x + side * r * 0.36, y - r * 0.28], [x + side * r * 0.36, y - r * 0.1]], seed),
    time: 0.12,
  })
  const smile = Array.from({ length: 7 }, (_, i) => {
    const angle = Math.PI * (0.92 - (i / 6) * 0.84)
    return [x + Math.cos(angle) * r * 0.62, y + r * 0.08 + Math.sin(angle) * r * 0.5]
  })
  return [
    { d: wobblyCircle(x, y, r, seed), color: LINE, width: 5, time: 0.6 },
    eye(-1),
    eye(1),
    { ...line(smile, seed + 3, '#FF8C7A'), d: wobblyLine(smile, seed + 3, 0.6) },
  ]
}

const legs = (x, hip, spread, seed) => [
  line([[x - spread * 0.4, hip], [x - spread, FEET], [x - spread - 10, FEET]], seed),
  line([[x + spread * 0.4, hip], [x + spread, FEET], [x + spread + 10, FEET]], seed + 1),
]

// Where each pair holds hands.
const DADDY_MOMMY = [153, 248]
const MOMMY_JEJE = [296, 282]
const JEJE_KAYKAY = [421, 316]

const FIGURES = [
  {
    name: 'Daddy',
    x: 80,
    strokes: [
      ...face(80, 96, 31, 11),
      line([[52, 80], [56, 58], [66, 70], [74, 52], [84, 67], [95, 53], [100, 70], [109, 82]], 12, '#B9794A', 7),
      line([[80, 128], [80, 262]], 13),
      color([56, 104, 146], [60, 100, 258], 14, '#5FA873'),
      line([[80, 156], [44, 196], [26, 238]], 15),
      line([[80, 156], [122, 204], DADDY_MOMMY], 16),
      ...legs(80, 262, 22, 17),
    ],
  },
  {
    name: 'Mommy',
    x: 226,
    strokes: [
      ...face(226, 134, 29, 21),
      line([[226, 104], [198, 112], [190, 146], [194, 180], [184, 212]], 22, '#B9794A', 9),
      line([[226, 104], [254, 112], [262, 146], [258, 180], [268, 212]], 23, '#B9794A', 9),
      line([[214, 172], [180, 304], [272, 304], [238, 172], [214, 172]], 24, '#E8665C'),
      color([214, 238, 178], [184, 268, 300], 25, '#C8453C'),
      line([[214, 190], [176, 222], DADDY_MOMMY], 26),
      line([[238, 190], [274, 236], MOMMY_JEJE], 27),
      ...legs(226, 306, 18, 28),
    ],
  },
  {
    name: 'Jeje',
    x: 360,
    strokes: [
      ...face(360, 210, 26, 31),
      line([[336, 200], [342, 180], [354, 190], [362, 176], [372, 189], [381, 181], [385, 200]], 32, '#B9794A', 7),
      line([[360, 237], [360, 310]], 33),
      color([342, 378, 250], [344, 376, 308], 34, '#F4B42C'),
      line([[360, 256], [324, 280], MOMMY_JEJE], 35),
      line([[360, 256], [392, 296], JEJE_KAYKAY], 36),
      ...legs(360, 310, 16, 37),
    ],
  },
  {
    name: 'Kaykay',
    x: 482,
    strokes: [
      ...face(482, 257, 23, 41),
      line([[463, 243], [446, 238], [438, 256], [444, 272]], 42, '#B9794A', 8),
      line([[501, 243], [518, 238], [526, 256], [520, 272]], 43, '#B9794A', 8),
      line([[474, 283], [454, 338], [510, 338], [490, 283], [474, 283]], 44, '#F5A3C0'),
      color([474, 490, 288], [458, 506, 334], 45, '#E07BA2'),
      line([[474, 294], [446, 312], JEJE_KAYKAY], 46),
      line([[490, 294], [518, 296], [540, 276]], 47),
      ...legs(482, 340, 12, 48),
    ],
  },
]

// Give every stroke its turn: one figure finishes before the next begins.
const START = 2.2
const PACE = 0.55
let clock = START

const drawing = FIGURES.map((figure) => ({
  ...figure,
  strokes: figure.strokes.map((stroke) => {
    const delay = clock
    clock += stroke.time * PACE
    return { ...stroke, delay }
  }),
  nameDelay: clock,
}))

const HEART = {
  d: wobblyLine(
    [[300, 92], [282, 72], [272, 54], [280, 40], [293, 42], [300, 56], [307, 42], [321, 39], [329, 53], [319, 72], [300, 92]],
    51,
    1,
  ),
  color: '#E8665C',
  width: 6,
  time: 1,
  delay: clock + 0.3,
}

function Crayon({ stroke }) {
  return (
    <path
      className="crayon"
      d={stroke.d}
      pathLength="1"
      stroke={stroke.color}
      strokeWidth={stroke.width}
      style={{
        '--delay': `${stroke.delay.toFixed(2)}s`,
        '--time': `${stroke.time}s`,
        '--ink': stroke.ink ?? 1,
      }}
    />
  )
}

export default function StickFamily({ transform }) {
  return (
    <g transform={transform}>
      {drawing.map((figure) => (
        <g key={figure.name}>
          {figure.strokes.map((stroke) => (
            <Crayon key={stroke.d} stroke={stroke} />
          ))}
          <text
            className="crayon-name"
            x={figure.x}
            y={FEET + 36}
            style={{ '--delay': `${figure.nameDelay.toFixed(2)}s` }}
          >
            {figure.name}
          </text>
        </g>
      ))}
      <Crayon stroke={HEART} />
    </g>
  )
}
