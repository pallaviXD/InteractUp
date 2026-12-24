import { useState } from 'react'
import CrystalizedBall from '../components/CrystalizedBall'
import type { Section } from '../sections'

/* The community as a network: the crystal is the shared core,
   every node is a real way into the lounge. Coordinates are percentages. */
const nodes: { label: string; hint: string; to: Section; x: number; y: number; color: string }[] = [
  { label: 'Speak up', hint: '30-second prompt', to: 'Speak Booth', x: 24, y: 12, color: '#d9928d' },
  { label: 'Find your circle', hint: 'Three questions', to: 'Circle Matches', x: 79, y: 17, color: '#ebcdce' },
  { label: 'Build an idea', hint: 'Startup Launch', to: 'Startup Launch', x: 90, y: 57, color: '#ccb3c2' },
  { label: 'Teach it back', hint: 'Mind Nutrients', to: 'Mind Nutrients', x: 68, y: 89, color: '#d9928d' },
  { label: 'Daily Spark', hint: 'Two minutes a day', to: 'Daily Spark', x: 21, y: 84, color: '#d9928d' },
  { label: 'See the moments', hint: 'Event gallery', to: 'Event Gallery', x: 9, y: 49, color: '#ddc2cb' },
]
const peers = [[49, 4], [96, 35], [89, 80], [42, 96], [4, 70], [6, 24]]

export default function CrystalNetwork({ onOpen }: { onOpen: (s: Section) => void }) {
  const [hot, setHot] = useState<number | null>(null)
  return (
    <div className="crystal-net">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((n, i) => {
          const next = nodes[(i + 1) % nodes.length]
          return (
            <g key={n.label} className={hot === i ? 'hot' : ''}>
              <line className="net-ring" x1={n.x} y1={n.y} x2={peers[i][0]} y2={peers[i][1]} />
              <line className="net-ring" x1={peers[i][0]} y1={peers[i][1]} x2={next.x} y2={next.y} />
              <line className="net-spoke" x1="50" y1="50" x2={n.x} y2={n.y} />
              <line className="net-pulse" x1="50" y1="50" x2={n.x} y2={n.y} pathLength={100} style={{ stroke: n.color, animationDelay: `${i * -0.7}s` }} />
            </g>
          )
        })}
      </svg>
      {peers.map(([x, y], i) => <i key={i} className="net-peer" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -0.9}s` }} />)}
      <div className="net-core">
        <CrystalizedBall preset="frost" color={hot === null ? '#f1d1d0' : nodes[hot].color} size={0.82} particleCount={11000} glow={0.85} crackle={0.4} strands={4} />
      </div>
      {nodes.map((n, i) => (
        <button key={n.label} className="net-node" style={{ left: `${n.x}%`, top: `${n.y}%`, ['--node' as string]: n.color }}
          onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)} onFocus={() => setHot(i)} onBlur={() => setHot(null)} onClick={() => onOpen(n.to)}>
          <b>{n.label}</b><small>{n.hint}</small>
        </button>
      ))}
    </div>
  )
}
