// Snow that settles on the composer is a height map: one height in pixels per
// column along its top edge. These helpers change the arrays in place, so the
// animation loop allocates nothing per frame.

export const COLUMN_WIDTH = 4
export const MAX_DRIFT = 30

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// How deep each column may get: uneven like real snow, tapered at both ends.
function driftLimit(x, width) {
  const waves =
    0.76 +
    0.13 * Math.sin(x * 0.021 + 0.8) +
    0.07 * Math.sin(x * 0.053 + 2.1) +
    0.04 * Math.sin(x * 0.117)
  const edge = clamp(Math.min(x, width - x) / 46, 0, 1)
  return MAX_DRIFT * waves * Math.sqrt(edge * (2 - edge))
}

export function createDrift(width) {
  const columns = Math.max(2, Math.ceil(width / COLUMN_WIDTH) + 1)
  const heights = new Float32Array(columns)
  const limits = Float32Array.from(heights, (_, i) =>
    driftLimit(Math.min(i * COLUMN_WIDTH, width), width),
  )
  // Smooth the limits first, so a full drift is already at rest.
  for (let pass = 0; pass < 200; pass++) settleDrift({ heights: limits })
  return { width, heights, limits }
}

// Heights ease towards their limit: about 70% deep after 4 seconds.
const GROWTH_PER_SECOND = 0.3

export function growDrift({ heights, limits }, dt) {
  const share = 1 - Math.exp(-GROWTH_PER_SECOND * dt)
  for (let i = 0; i < heights.length; i++) {
    if (heights[i] < limits[i]) heights[i] += (limits[i] - heights[i]) * share
  }
}

export function fillDrift({ heights, limits }) {
  heights.set(limits)
}

export function depositSnow({ heights, limits }, x, amount) {
  const center = Math.round(x / COLUMN_WIDTH)
  for (let offset = -2; offset <= 2; offset++) {
    const i = center + offset
    if (i < 0 || i >= heights.length) continue
    const added = amount * (1 - Math.abs(offset) / 3)
    heights[i] = Math.max(heights[i], Math.min(limits[i], heights[i] + added))
  }
}

// Snow slides when neighbouring columns differ by more than this.
const STEEPEST_STEP = 3.2

export function settleDrift({ heights }) {
  for (let i = 1; i < heights.length; i++) {
    const step = heights[i] - heights[i - 1]
    const excess = Math.abs(step) - STEEPEST_STEP
    if (excess <= 0) continue
    const moved = Math.sign(step) * excess * 0.25
    heights[i] -= moved
    heights[i - 1] += moved
  }
}

const PLOW_RADIUS = 20

// Clears the snow between two pointer positions and piles some of it up ahead.
// Returns how much snow came loose, for the caller to throw as particles.
export function plowDrift({ heights }, fromX, toX) {
  const left = Math.min(fromX, toX) - PLOW_RADIUS
  const right = Math.max(fromX, toX) + PLOW_RADIUS
  const first = Math.max(0, Math.ceil(left / COLUMN_WIDTH))
  const last = Math.min(heights.length - 1, Math.floor(right / COLUMN_WIDTH))
  let loose = 0

  for (let i = first; i <= last; i++) {
    const x = i * COLUMN_WIDTH
    const depth = Math.min(x - left, right - x) / PLOW_RADIUS
    const removed = heights[i] * clamp(depth, 0, 1)
    heights[i] -= removed
    loose += removed
  }

  const direction = Math.sign(toX - fromX)
  if (direction === 0) return loose

  const start = direction > 0 ? last + 1 : first - 1
  for (let step = 0; step < 6; step++) {
    const i = start + step * direction
    if (i < 0 || i >= heights.length) break
    const pushed = Math.min(loose * 0.12, MAX_DRIFT - heights[i])
    heights[i] += pushed
    loose -= pushed
  }
  return loose
}

const between = (min, max) => min + Math.random() * (max - min)

function resetFlake(flake, width, y) {
  // Depth 0 is far away: small, faint and slow. Depth 1 is close.
  const depth = Math.random()
  flake.x = Math.random() * width
  flake.y = y
  flake.radius = 0.8 + depth * 2.1
  flake.speed = 26 + depth * 58
  flake.alpha = 0.25 + depth * 0.55
  flake.sway = between(6, 20)
  flake.phase = between(0, Math.PI * 2)
  flake.lands = depth > 0.45
  return flake
}

export function createFlakes(width, height) {
  // Capped so older phones keep up.
  const count = Math.round(clamp((width * height) / 8000, 36, 120))
  return Array.from({ length: count }, () =>
    resetFlake({}, width, Math.random() * height),
  )
}

export function moveFlake(flake, dt, time) {
  flake.y += flake.speed * dt
  flake.x += Math.sin(time * 0.9 + flake.phase) * flake.sway * dt
}

export function recycleFlake(flake, width) {
  resetFlake(flake, width, -6)
}

const MAX_PARTICLES = 140
const GRAVITY = 620

export function flingParticles(particles, x, y, velocityX, velocityY, loose) {
  const wanted = Math.ceil(loose / 7)
  const count = Math.min(wanted, 14, MAX_PARTICLES - particles.length)
  for (let i = 0; i < count; i++) {
    particles.push({
      x: x + between(-14, 14),
      y: y - between(0, 12),
      vx: clamp(velocityX * 0.35, -320, 320) + between(-70, 70),
      vy: clamp(velocityY * 0.25, -200, 60) - between(60, 210),
      radius: between(1, 3),
    })
  }
}

export function moveParticle(particle, dt) {
  particle.vy += GRAVITY * dt
  particle.x += particle.vx * dt
  particle.y += particle.vy * dt
}
