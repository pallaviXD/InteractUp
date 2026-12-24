import { useEffect, useRef } from 'react'

/* Crystallisation over the hero video: faceted ice breaks away on load,
   then quartz-like clusters grow out of the corners. */
type Shard = { x: number; y: number; angle: number; len: number; wide: number; at: number }
type Facet = { p: number[]; delay: number; tone: number }

const rand = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

/* Quartz-like clusters: pointed six-sided prisms fanning out of the corners. */
function crystals(w: number, h: number) {
  const r = rand(41)
  const out: Shard[] = []
  const s = Math.min(w, h)
  const cluster = (x: number, y: number, aim: number, size: number, count: number, at: number) => {
    for (let i = 0; i < count; i++) {
      const spread = (i / (count - 1) - 0.5) * 1.7 + (r() - 0.5) * 0.2
      const len = size * (1 - Math.abs(spread) * 0.55) * (0.65 + r() * 0.55)
      out.push({ x: x + (r() - 0.5) * size * 0.3, y, angle: aim + spread, len, wide: len * (0.11 + r() * 0.07), at: at + r() * 0.7 })
    }
  }
  cluster(w + 6, -6, Math.PI * 0.77, s * 0.27, 8, 0.1)
  cluster(-6, h + 6, -Math.PI * 0.27, s * 0.22, 7, 0.5)
  cluster(w + 6, h + 6, -Math.PI * 0.74, s * 0.15, 5, 0.9)
  return out.sort((a, b) => b.len - a.len)
}

function facets(w: number, h: number) {
  const r = rand(7)
  const size = Math.max(90, w / 12)
  const cols = Math.ceil(w / size) + 1, rows = Math.ceil(h / size) + 1
  const pts = Array.from({ length: (cols + 1) * (rows + 1) }, (_, i) => {
    const x = i % (cols + 1), y = Math.floor(i / (cols + 1))
    return [(x - 0.5 + r() * 0.7) * size, (y - 0.5 + r() * 0.7) * size]
  })
  const out: Facet[] = []
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const a = y * (cols + 1) + x, b = a + 1, c = a + cols + 1, d = c + 1
    for (const t of [[a, b, c], [b, d, c]]) {
      const p = t.flatMap(i => pts[i])
      const dist = Math.hypot((p[0] + p[2] + p[4]) / 3 - w * 0.72, (p[1] + p[3] + p[5]) / 3 - h * 0.5)
      out.push({ p, delay: (dist / Math.hypot(w, h)) * 1.3 + r() * 0.15, tone: r() })
    }
  }
  return out
}

export default function FrostCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, visible = true, start = performance.now()
    let shards: Shard[] = [], mesh: Facet[] = []

    const draw = (now: number) => {
      const t = still ? 6 : (now - start) / 1000
      ctx.clearRect(0, 0, w, h)
      // 1. facets crystallise, then release the video
      if (!still && t < 2.4) {
        for (const f of mesh) {
          const k = Math.min(1, Math.max(0, (t - f.delay) / 0.7))
          if (k >= 1) continue
          const cx = (f.p[0] + f.p[2] + f.p[4]) / 3, cy = (f.p[1] + f.p[3] + f.p[5]) / 3
          const s = 1 - k * 0.55
          ctx.beginPath()
          for (let i = 0; i < 6; i += 2) ctx.lineTo(cx + (f.p[i] - cx) * s, cy + (f.p[i + 1] - cy) * s)
          ctx.closePath()
          ctx.fillStyle = `rgba(${151+f.tone*90},${119+f.tone*90},${143+f.tone*65},${(1-k)*0.96})`
          ctx.fill()
          ctx.strokeStyle = `rgba(247,220,216,${(1 - k) * 0.55})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
      // 2. crystals grow out of the corners and stay, with light passing over them
      ctx.lineJoin = 'round'
      for (const c of shards) {
        const k = Math.min(1, Math.max(0, (t - 0.9 - c.at) / 2.2))
        if (k <= 0) continue
        const grow = 1 - Math.pow(1 - k, 3)
        const len = c.len * grow, half = c.wide * (0.4 + 0.6 * grow)
        const glint = still ? 0 : Math.max(0, Math.sin((c.x + c.y) * 0.004 + c.angle * 2.3 - t * 0.9)) ** 8
        ctx.save()
        ctx.translate(c.x, c.y)
        ctx.rotate(c.angle)
        const face = (side: number, alpha: number) => {
          ctx.beginPath()
          ctx.moveTo(0, 0); ctx.lineTo(0, side * half); ctx.lineTo(len * 0.8, side * half * 0.85); ctx.lineTo(len, 0)
          ctx.closePath()
          ctx.fillStyle = `rgba(140,110,133,${alpha + glint * 0.2})`
          ctx.fill()
          ctx.strokeStyle = `rgba(217,146,141,${0.34 + glint * 0.5})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
        face(-1, 0.2)
        face(1, 0.07)
        ctx.restore()
      }
      if (!still && visible) raf = requestAnimationFrame(draw)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      shards = crystals(w, h); mesh = facets(w, h)
      cancelAnimationFrame(raf); raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(draw)
    })
    io.observe(canvas)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])
  return <canvas ref={ref} className="frost-canvas" aria-hidden="true" />
}
