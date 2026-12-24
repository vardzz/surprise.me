const ARMS = [0, 60, 120, 180, 240, 300]

export default function SnowflakeMark() {
  return (
    <svg className="snowflake-mark" viewBox="-24 -24 48 48" aria-hidden="true">
      {ARMS.map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0V-20M0 -9L-6 -15M0 -9L6 -15"
        />
      ))}
    </svg>
  )
}
