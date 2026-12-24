import { useEffect, useRef } from 'react'
import { createFlakes, moveFlake, recycleFlake } from '../lib/snowPhysics.js'
import './SnowCanvas.css'

const SNOW = '#F1F3F7'

function drawDot(ctx, { x, y, radius }) {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
  ctx.fill()
}

export default function SnowCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let flakes = []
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

      for (const flake of flakes) {
        moveFlake(flake, dt, now / 1000)
        if (flake.y > height + 6) recycleFlake(flake, width)
        ctx.globalAlpha = flake.alpha
        drawDot(ctx, flake)
      }
      ctx.globalAlpha = 1
      frame = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="snow-canvas" aria-hidden="true" />
}
