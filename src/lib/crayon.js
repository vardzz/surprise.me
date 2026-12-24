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

// Uneven, and overshoots its own start the way a hand-drawn circle does.
export function wobblyCircle(cx, cy, radius, seed) {
  const shake = createShake(seed)
  const points = Array.from({ length: 17 }, (_, i) => {
    const angle = -1.9 + (i / 15) * Math.PI * 2
    const r = radius * (1 + shake(0.065))
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]
  })
  return smooth(points)
}

// Zigzag colouring-in between a top edge and a bottom edge: [left, right, y].
export function scribble(top, bottom, seed) {
  const shake = createShake(seed)
  const rows = Math.max(3, Math.round((bottom[2] - top[2]) / 7))
  const points = Array.from({ length: rows + 1 }, (_, i) => {
    const t = i / rows
    const side = i % 2
    const x = top[side] + (bottom[side] - top[side]) * t
    return [x + shake(3), top[2] + (bottom[2] - top[2]) * t + shake(1.5)]
  })
  return 'M' + points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')
}
