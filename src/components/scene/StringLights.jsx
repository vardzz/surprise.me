import './StringLights.css'

const COLORS = ['#F4B42C', '#C8453C', '#F1F3F7', '#5FA873']
const SWAG = 240
const swags = Array.from({ length: 13 }, (_, i) => (i - 5) * SWAG)

// Height of the wire below its hooks, along one swag from 0 to 1.
const sag = (t) => 4 * 38 * t * (1 - t)

export default function StringLights({ y }) {
  return (
    <g>
      <path
        d={swags.map((x) => `M${x} ${y}q${SWAG / 2} 76 ${SWAG} 0`).join('')}
        fill="none"
        stroke="#1C1B1F"
        strokeWidth="3"
      />
      {swags.flatMap((x, swag) =>
        [0.14, 0.38, 0.62, 0.86].map((t, i) => (
          <ellipse
            key={`${x} ${t}`}
            className="bulb"
            cx={x + t * SWAG}
            cy={y + sag(t) + 10}
            rx="6.5"
            ry="10"
            fill={COLORS[i]}
            style={{ animationDelay: `${-((swag * 4 + i) % 7) * 0.9}s` }}
          />
        )),
      )}
    </g>
  )
}
