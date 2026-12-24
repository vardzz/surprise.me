// [x, y of the base, width, height, paper, ribbon]
const GIFTS = [
  [-206, 30, 92, 66, '#3F7D4E', '#F4B42C'],
  [-122, 40, 64, 48, '#F1F3F7', '#C8453C'],
  [70, 40, 84, 58, '#F4B42C', '#C8453C'],
  [146, 30, 60, 80, '#C8453C', '#F1F3F7'],
]

// Shares the tree's coordinates: x = 0 is the trunk, y = 0 the floor.
export default function Gifts({ transform }) {
  return (
    <g transform={transform}>
      {GIFTS.map(([x, base, width, height, paper, ribbon]) => {
        const middle = x + width / 2
        const top = base - height
        return (
          <g key={x}>
            <rect x={x} y={top} width={width} height={height} rx="4" fill={paper} />
            <path
              d={`M${middle} ${top}V${base}M${x} ${top + height / 2}H${x + width}`}
              stroke={ribbon}
              strokeWidth="9"
            />
            <path
              d={`M${middle} ${top}c-30 -30 -34 4 0 0c34 4 30 -30 0 0Z`}
              fill="none"
              stroke={ribbon}
              strokeWidth="6"
              strokeLinejoin="round"
            />
          </g>
        )
      })}
    </g>
  )
}
