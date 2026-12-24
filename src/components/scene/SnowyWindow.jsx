const FLAKES = [
  [24, 30], [70, 62], [40, 96], [98, 22], [92, 108], [134, 78],
  [182, 98], [150, 30], [204, 60], [18, 138], [120, 134], [196, 138],
]

// 220 x 190, drawn from its top left corner.
export default function SnowyWindow({ transform }) {
  return (
    <g transform={transform}>
      <rect x="-12" y="-12" width="244" height="214" rx="6" fill="#75505A" />
      <rect width="220" height="190" fill="#24304A" />
      <circle cx="172" cy="42" r="19" fill="#F1F3F7" />
      <circle cx="164" cy="37" r="17" fill="#24304A" />
      <path d="M0 152Q52 118 112 148T220 136V190H0Z" fill="#8E9DBB" />
      <path d="M0 170Q70 144 132 166T220 160V190H0Z" fill="#DCE3EE" />
      {FLAKES.map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r="2.4" fill="#F1F3F7" />
      ))}
      <path d="M110 0V190M0 95H220" stroke="#75505A" strokeWidth="9" />
      <path
        d="M-20 204Q-14 190 14 192Q60 184 104 191Q160 184 208 191Q236 190 240 204Z"
        fill="#F1F3F7"
      />
      <rect x="-22" y="202" width="264" height="13" rx="4" fill="#8A616B" />
    </g>
  )
}
