import { useEffect, useRef } from 'react'
import {
  COLUMN_WIDTH,
  createDrift,
  createFlakes,
  depositSnow,
  fillDrift,
  flingParticles,
  growDrift,
  moveFlake,
  moveParticle,
  plowDrift,
  recycleFlake,
  settleDrift,
} from '../lib/snowPhysics.js'
import './SnowCanvas.css'

const SNOW = '#F1F3F7'
const CORNER_RADIUS = 28
// How far above and below the composer's edge a pointer still touches snow.
const REACH_ABOVE = 40
const REACH_BELOW = 14

// The composer's corners are round, so its edge drops away at both ends.
function ledgeDrop(x, width) {
  const inset = CORNER_RADIUS - Math.min(x, width - x)
  if (inset <= 0) return 0
  return CORNER_RADIUS - Math.sqrt(CORNER_RADIUS ** 2 - inset ** 2)
}

function drawDot(ctx, { x, y, radius }) {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

function drawDrift(ctx, { heights, width }, ledge) {
  const bottom = ledge.top + CORNER_RADIUS
  ctx.beginPath()
  ctx.moveTo(ledge.left, bottom)
  for (let i = 0; i < heights.length; i++) {
    const x = Math.min(i * COLUMN_WIDTH, width)
    ctx.lineTo(ledge.left + x, ledge.top + ledgeDrop(x, width) - heights[i])
  }
  ctx.lineTo(ledge.left + width, bottom)
  ctx.closePath()
  ctx.fill()
}

// `ledgeRef` points at the element the snow settles on. `faint` dims the
// falling flakes so they do not distract from text in front of them.
export default function SnowCanvas({ ledgeRef, faint }) {
  const canvasRef = useRef(null)
  const faintRef = useRef(faint)

  useEffect(() => {
    faintRef.current = faint
  }, [faint])

  useEffect(() => {
    const canvas = canvasRef.current
    // Kept here because React clears the ref before this effect is cleaned up.
    const ledgeElement = ledgeRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let flakes = []
    let drift = createDrift(0)
    let particles = []
    let pointer = null
    let brightness = 1

    let frame = 0
    let last = performance.now()
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const widthChanged = width !== window.innerWidth
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      // A phone keyboard only changes the height; keep the same flakes then.
      if (widthChanged) flakes = createFlakes(width, height)
    }

    function tick(now) {
      // Long gaps, such as a hidden tab, count as one short step.
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const target = faintRef.current ? 0.35 : 1
      brightness += (target - brightness) * Math.min(dt * 2, 1)
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = SNOW

      // Measured every frame because the composer moves when the chat opens.
      const ledge = ledgeElement.getBoundingClientRect()
      // With reduced motion the snow has already fallen; only a push moves it.
      const still = motionQuery.matches
      if (drift.width !== ledge.width) {
        drift = createDrift(ledge.width)
        if (still) fillDrift(drift)
      }
      growDrift(drift, dt)
      settleDrift(drift)

      for (const flake of still ? [] : flakes) {
        moveFlake(flake, dt, now / 1000)
        const x = flake.x - ledge.left
        if (flake.lands && x > 0 && x < ledge.width) {
          const depth = drift.heights[Math.round(x / COLUMN_WIDTH)]
          const surface = ledge.top - depth
          if (flake.y > surface && flake.y < surface + 12) {
            depositSnow(drift, x, flake.radius)
            recycleFlake(flake, width)
          }
        }
        if (flake.y > height + 6) recycleFlake(flake, width)
        ctx.globalAlpha = flake.alpha * brightness
        drawDot(ctx, flake)
      }
      ctx.globalAlpha = 1
      drawDrift(ctx, drift, ledge)

      for (const particle of particles) {
        moveParticle(particle, dt)
        drawDot(ctx, particle)
      }
      particles = particles.filter((particle) => particle.y < height + 6)
      frame = requestAnimationFrame(tick)
    }

    function handlePointerDown(event) {
      pointer = { x: event.clientX, y: event.clientY, time: event.timeStamp }
      push(event.clientX, event.clientY, 0, 0)
    }

    function handlePointerMove(event) {
      const { clientX: x, clientY: y, timeStamp: time } = event
      if (pointer) {
        const seconds = Math.max((time - pointer.time) / 1000, 0.008)
        push(x, y, (x - pointer.x) / seconds, (y - pointer.y) / seconds)
      }
      pointer = { x, y, time }
    }

    function handlePointerEnd() {
      pointer = null
    }

    function push(x, y, velocityX, velocityY) {
      const ledge = ledgeElement.getBoundingClientRect()
      // Use the whole movement: a fast swipe can jump right over the drift.
      const top = Math.min(y, pointer.y)
      const bottom = Math.max(y, pointer.y)
      if (bottom < ledge.top - REACH_ABOVE || top > ledge.top + REACH_BELOW) {
        return
      }
      const loose = plowDrift(drift, pointer.x - ledge.left, x - ledge.left)
      if (motionQuery.matches) return
      flingParticles(particles, x, ledge.top, velocityX, velocityY, loose)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerEnd)
    window.addEventListener('pointercancel', handlePointerEnd)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerEnd)
      window.removeEventListener('pointercancel', handlePointerEnd)
    }
  }, [ledgeRef])

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />
}
