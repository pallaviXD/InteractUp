import { useEffect, useRef } from 'react'

/* One small canvas engine: the people network, the light glitter and the lounge scenes. */
export type Mode = 'connect' | 'glitter' | 'wave' | 'orbit' | 'rise' | 'ripple'
const hues = ['151,119,143', '217,146,141', '122,88,118', '197,150,176']

export default function Fx({ mode }: { mode: Mode }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, mx = -999, my = -999
    const count = mode === 'glitter' ? 55 : mode === 'connect' ? 60 : 34
    const pts = Array.from({ length: count }, (_, i) => ({ u: Math.random(), v: Math.random(), s: Math.random(), c: hues[i % 4] }))
    const dot = (px: number, py: number, r: number, col: string, a: number) => {
      x.fillStyle = `rgba(${col},${a})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill()
    }
    const line = (ax: number, ay: number, bx: number, by: number, col: string, a: number) => {
      x.strokeStyle = `rgba(${col},${a})`; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke()
    }
    const draw = (now: number) => {
      const t = still ? 4 : now / 1000
      x.clearRect(0, 0, w, h)
      if (mode === 'glitter') {
        for (const p of pts) {
          const a = Math.max(0, Math.sin(t * (0.5 + p.s) + p.u * 20)) ** 3 * 0.75
          const px = p.u * w, py = (p.v * h - t * 6 * p.s + h * 99) % h, r = 2 + p.s * 4
          const col = p.s > 0.5 ? '214,155,92' : '110,160,205'
          line(px - r, py, px + r, py, col, a); line(px, py - r, px, py + r, col, a); dot(px, py, 1, col, a)
        }
      } else if (mode === 'connect') {
        const pos = pts.map(p => [p.u * w + Math.sin(t * 0.3 + p.s * 9) * 26, p.v * h + Math.cos(t * 0.25 + p.u * 9) * 22, p.c, p.s] as const)
        pos.forEach(([ax, ay, col, s], i) => {
          for (let j = i + 1; j < pos.length; j++) {
            const [bx, by] = pos[j], d = Math.hypot(ax - bx, ay - by)
            if (d > 150) continue
            line(ax, ay, bx, by, col, (1 - d / 150) * 0.42)
            if ((i + j) % 11 === 0) { const k = (t * 0.35 + s) % 1; dot(ax + (bx - ax) * k, ay + (by - ay) * k, 2.4, col, 0.7) }
          }
          if (Math.hypot(ax - mx, ay - my) < 190) line(ax, ay, mx, my, col, 0.35)
          // each dot is a person: a soft halo with a heartbeat
          dot(ax, ay, 9 + Math.sin(t * 2 + i) * 3, col, 0.14); dot(ax, ay, 2.6 + s * 2, col, 0.65)
        })
      } else {
        const cx = w / 2, cy = h / 2
        pts.forEach((p, i) => {
          if (mode === 'wave') { const bx = (i / count) * w, a = (10 + Math.abs(Math.sin(t * 2 + i * 0.55)) * h * 0.55) * Math.sin((i / count) * Math.PI); x.lineWidth = 4; line(bx, cy - a / 2, bx, cy + a / 2, p.c, 0.85) }
          else if (mode === 'orbit') { const a = t * (0.15 + p.s * 0.25) + i, r = 0.25 + (i % 3) * 0.2, px = cx + Math.cos(a) * w * r * 0.6, py = cy + Math.sin(a) * h * r; line(cx, cy, px, py, p.c, 0.18); dot(px, py, 3 + p.s * 3, p.c, 0.95) }
          else if (mode === 'rise') { const k = (p.v + t * (0.05 + p.s * 0.12)) % 1, px = p.u * w, py = h - k * h; x.lineWidth = 2; line(px, py, px, py + 26, p.c, 0.4 * (1 - k)); dot(px, py, 2 + p.s * 3, p.c, 1 - k * 0.7) }
          else { const k = (t * 0.18 + i / count * 4) % 1; if (i < 9) { x.strokeStyle = `rgba(${p.c},${1 - k})`; x.beginPath(); x.arc(cx, cy, k * w * 0.45, 0, 7); x.stroke() } dot(p.u * w, p.v * h, 2, p.c, 0.6) }
        })
        x.lineWidth = 1
      }
      if (!still) raf = requestAnimationFrame(draw)
    }
    const ro = new ResizeObserver(() => {
      const d = Math.min(devicePixelRatio || 1, 2)
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0)
      cancelAnimationFrame(raf); raf = requestAnimationFrame(draw)
    })
    ro.observe(c)
    const move = (e: PointerEvent) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top }
    addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('pointermove', move) }
  }, [mode])
  return <canvas ref={ref} className={`fx fx-${mode}`} aria-hidden="true" />
}
