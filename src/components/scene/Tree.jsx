// Drawn around x = 0 with the floor at y = 0. Widest layer first.
const LAYERS = [
  { top: -270, bottom: -66, half: 200, color: '#2F6240' },
  { top: -358, bottom: -168, half: 160, color: '#387048' },
  { top: -436, bottom: -266, half: 120, color: '#3F7D4E' },
  { top: -500, bottom: -358, half: 80, color: '#4B8D5B' },
]

function layerPath({ top, bottom, half }) {
  const scallops = 5
  const step = (half * 2) / scallops
  let d = `M0 ${top}Q${half * 0.42} ${bottom - 62} ${half} ${bottom}`
  for (let i = 1; i <= scallops; i++) {
    d += `Q${half - step * (i - 0.5)} ${bottom + 24} ${half - step * i} ${bottom}`
  }
  return `${d}Q${-half * 0.42} ${bottom - 62} 0 ${top}Z`
}

const GARLANDS = [
  'M-140 -118Q-20 -62 146 -122',
  'M-108 -214Q-10 -166 112 -218',
  'M-78 -308Q0 -268 80 -311',
  'M-48 -396Q2 -368 50 -398',
]

// [x, y, radius, color]
const BAUBLES = [
  [-122, -78, 13, '#C8453C'], [-46, -66, 13, '#F1F3F7'], [44, -68, 13, '#F4B42C'],
  [128, -80, 13, '#C8453C'], [-86, -176, 12, '#F4B42C'], [2, -152, 12, '#C8453C'],
  [90, -178, 12, '#F1F3F7'], [-52, -274, 11, '#C8453C'], [40, -264, 11, '#F4B42C'],
  [-22, -368, 9, '#F1F3F7'], [28, -372, 9, '#C8453C'],
]

const STAR =
  'M0 -548L11 -519L42 -517L18 -498L26 -468L0 -485L-26 -468L-18 -498L-42 -517L-11 -519Z'

export default function Tree({ transform }) {
  return (
    <g transform={transform}>
      <ellipse cx="0" cy="14" rx="250" ry="30" fill="#2F4F45" />
      <ellipse cx="0" cy="14" rx="232" ry="24" fill="none" stroke="#F1F3F7" strokeOpacity="0.5" strokeWidth="3" />
      <rect x="-19" y="-84" width="38" height="60" fill="#7A4B30" />
      <path d="M-50 -40H50L40 14H-40Z" fill="#C8453C" />
      <rect x="-55" y="-46" width="110" height="15" rx="5" fill="#E8665C" />
      {LAYERS.map((layer) => (
        <path key={layer.top} d={layerPath(layer)} fill={layer.color} />
      ))}
      {GARLANDS.map((d) => (
        <path key={d} d={d} fill="none" stroke="#F4B42C" strokeWidth="5" strokeLinecap="round" />
      ))}
      {BAUBLES.map(([x, y, r, color]) => (
        <g key={`${x} ${y}`}>
          <circle cx={x} cy={y} r={r} fill={color} />
          <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.25} fill="#FFF" fillOpacity="0.75" />
        </g>
      ))}
      <path d={STAR} fill="#F4B42C" stroke="#FFDF8E" strokeWidth="4" strokeLinejoin="round" />
    </g>
  )
}
