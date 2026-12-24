import { useEffect, useRef } from 'react'
import {
  COLUMN_WIDTH,
  createDrift,
  createFlakes,
  depositSnow,
  growDrift,
  moveFlake,
  recycleFlake,
  settleDrift,
} from '../lib/snowPhysics.js'
import './SnowCanvas.css'

const SNOW = '#F1F3F7'
const CORNER_RADIUS = 28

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

// `ledgeRef` points at the element the snow settles on.
export default function SnowCanvas({ ledgeRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let flakes = []
    let drift = createDrift(0)
    let frame = 0
    let last = performance.now()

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
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = SNOW

      // Measured every frame because the composer moves when the chat opens.
      const ledge = ledgeRef.current.getBoundingClientRect()
      if (drift.width !== ledge.width) drift = createDrift(ledge.width)
      growDrift(drift, dt)
      settleDrift(drift)

      for (const flake of flakes) {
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
        ctx.globalAlpha = flake.alpha
        drawDot(ctx, flake)
      }
      ctx.globalAlpha = 1
      drawDrift(ctx, drift, ledge)
      frame = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [ledgeRef])

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />
}
