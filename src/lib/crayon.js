// Turns plain points into slightly shaky SVG paths, like a child's drawing.
// The shake is seeded, so the drawing looks the same on every visit.

function createShake(seed) {
  let state = seed * 7919 + 17
  return (amount) => {
    state = (state * 16807) % 2147483647
    return ((state / 2147483647) * 2 - 1) * amount
  }
}

const round = (value) => Math.round(value * 10) / 10

// Curves through the midpoints so the joins stay soft.
function smooth(points) {
  const [first, ...rest] = points
  let d = `M${round(first[0])} ${round(first[1])}`
  for (let i = 0; i < rest.length - 1; i++) {
    const [x, y] = rest[i]
    const [nextX, nextY] = rest[i + 1]
    d += `Q${round(x)} ${round(y)} ${round((x + nextX) / 2)} ${round((y + nextY) / 2)}`
  }
  const last = rest.at(-1)
  return `${d}L${round(last[0])} ${round(last[1])}`
}

export function wobblyLine(points, seed, amount = 1.8) {
  const shake = createShake(seed)
  const shaken = [points[0]]
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = points[i - 1]
    const [x2, y2] = points[i]
    const steps = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 16))
    for (let step = 1; step <= steps; step++) {
      const t = step / steps
      shaken.push([
        x1 + (x2 - x1) * t + shake(amount),
        y1 + (y2 - y1) * t + shake(amount),
      ])
    }
  }
  return smooth(shaken)
}
