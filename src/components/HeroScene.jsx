import { useEffect, useRef, useState } from 'react'

const circle = Math.PI * 2
const samples = Array.from({ length: 240 }, (_, index) => {
  const angle = index * circle / 240
  const radius = 1.12 + 0.39 * Math.cos(3 * angle)
  return { angle, x: radius * Math.cos(2 * angle), y: radius * Math.sin(2 * angle), z: 0.45 * Math.sin(3 * angle) }
})

function draw(context, width, height, turn) {
  context.clearRect(0, 0, width, height)
  const scale = Math.min(width, height) * 0.25
  const cosine = Math.cos(turn)
  const sine = Math.sin(turn)
  const points = []
  // Twist a ring of filaments around a trefoil and project it through a fixed camera.
  for (const { angle, x, y, z } of samples) {
    for (let strand = 0; strand < 24; strand++) {
      const phase = strand * circle / 24 + angle * 2
      const radius = 0.23 * Math.cos(phase)
      const px = x + radius * Math.cos(2 * angle)
      const py = y + radius * Math.sin(2 * angle)
      const pz = z + 0.26 * Math.sin(phase)
      const depth = pz * cosine - px * sine
      const perspective = 4.8 / (4.8 - depth)
      points.push({
        x: width * 0.5 + (px * cosine + pz * sine) * scale * perspective,
        y: height * 0.48 + (py * 0.91 - depth * 0.34) * scale * perspective,
        depth,
        size: perspective * 1.25,
        color: Math.round(12 + 7 * Math.sin(angle + phase)),
        light: Math.max(0.13, 0.45 + depth * 0.35 + Math.sin(phase) * 0.2),
      })
    }
  }
  points.sort((a, b) => a.depth - b.depth)
  for (const point of points) {
    context.fillStyle = `hsl(${point.color + 8} 95% ${43 + point.light * 35}% / ${Math.min(point.light, 1)})`
    context.fillRect(point.x, point.y, point.size, point.size)
  }
}

export default function HeroScene() {
  const canvasRef = useRef(null)
  const turnRef = useRef(0.45)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) return
    let width = 0
    let height = 0
    let frame = 0
    let lastDraw = 0
    let visible = false
    const render = () => draw(context, width, height, turnRef.current)
    const resize = new ResizeObserver(([entry]) => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = entry.contentRect.width
      height = entry.contentRect.height
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      render()
    })
    const animate = (now) => {
      if (lastDraw === 0 || now - lastDraw >= 32) {
        turnRef.current += lastDraw ? Math.min(now - lastDraw, 64) * 0.00012 : 0
        lastDraw = now
        render()
      }
      frame = requestAnimationFrame(animate)
    }
    const updatePlayback = () => {
      cancelAnimationFrame(frame)
      lastDraw = 0
      if (visible && !document.hidden && !paused && !reduced) frame = requestAnimationFrame(animate)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })
    resize.observe(canvas)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', updatePlayback)
    return () => {
      resize.disconnect()
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', updatePlayback)
    }
  }, [paused, reduced])

  return (
    <div className="hero-art">
      <canvas aria-hidden="true" ref={canvasRef} />
      {!reduced && <button className="motion-button" type="button" onClick={() => setPaused((value) => !value)}>{paused ? 'Play motion' : 'Pause motion'}</button>}
    </div>
  )
}
