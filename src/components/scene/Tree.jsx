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
    </g>
  )
}
