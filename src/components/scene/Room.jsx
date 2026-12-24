// Painted far past the viewBox, so wall and floor reach every screen edge.
const FAR = 3000
const BOARD = 44
const boards = Array.from({ length: 34 }, (_, i) => i)
const joints = Array.from({ length: 24 }, (_, i) => i)

export default function Room({ floor, glow }) {
  const wide = { x: -FAR, width: FAR * 2 }
  return (
    <g>
      <defs>
        <radialGradient id="room-glow">
          <stop offset="0" stopColor="#F4B42C" stopOpacity="0.34" />
          <stop offset="0.5" stopColor="#F4B42C" stopOpacity="0.1" />
          <stop offset="1" stopColor="#F4B42C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect {...wide} y={-FAR} height={FAR + floor} fill="#39272F" />
      <rect {...wide} y={floor} height={FAR} fill="#4C3027" />
      {boards.map((row) => (
        <path
          key={row}
          d={
            `M${-FAR} ${floor + row * BOARD}H${FAR}` +
            joints
              .map((j) => `M${-1800 + j * 210 + (row % 3) * 74} ${floor + row * BOARD}v${BOARD}`)
              .join('')
          }
          fill="none"
          stroke="#3A231D"
          strokeWidth="2"
        />
      ))}
      <rect {...wide} y={floor - 20} height="20" fill="#5A3B40" />
      <rect {...wide} y={floor - 20} height="3" fill="#75505A" />
      <circle cx={glow[0]} cy={glow[1]} r="560" fill="url(#room-glow)" />
    </g>
  )
}
