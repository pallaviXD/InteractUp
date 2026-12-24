import { useEffect, useRef, useState } from 'react'
import DitherVeil from '../components/DitherVeil'
import { reply, type Reply } from './botBrain'
import type { Section } from '../sections'

type Msg = Reply & { from: 'me' | 'bot' }
const chips = ['I get nervous speaking', 'Help me meet people', 'I have an idea', 'What can I do today?']

export default function Glint({ onOpen }: { onOpen: (s: Section) => void }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: 'Hi, I am Glint. Move over me to colour me in. What would you like to do today?' }])
  const end = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [msgs, open])
  useEffect(() => {
    if (!open) return
    input.current?.focus({ preventScroll: true })
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const send = async (value: string) => {
    const q = value.trim()
    if (!q || busy) return
    setText(''); setBusy(true)
    setMsgs(m => [...m, { from: 'me', text: q }])
    const a = await reply(q, msgs)
    setTimeout(() => { setMsgs(m => [...m, { ...a, from: 'bot' }]); setBusy(false) }, 350)
  }

  return (
    <div className="glint">
      {open && (
        <section className="glint-panel" role="dialog" aria-label="Chat with Glint">
          <div className="glint-face">
            <DitherVeil src="/images/glint.png" pattern="bayer" pixelSize={3} inkColor="#3c2b40" paperColor="#fbedeb" revealRadius={96} softness={0.7} linger={1.4} rim={0.05} rimColor="#d9928d" wander />
            <button className="glint-close" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>
          <div className="glint-log" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`glint-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.to && <button onClick={() => { onOpen(m.to!); setOpen(false) }}>Open {m.to}</button>}
                {m.href && <a href={m.href.url} target="_blank" rel="noreferrer">{m.href.label}</a>}
              </div>
            ))}
            {busy && <div className="glint-msg bot"><p className="glint-typing"><i /><i /><i /></p></div>}
            <div ref={end} />
          </div>
          <div className="glint-chips">{chips.map(c => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>
          <form className="glint-form" onSubmit={e => { e.preventDefault(); send(text) }}>
            <input ref={input} value={text} onChange={e => setText(e.target.value)} placeholder="Ask Glint something" aria-label="Your message" maxLength={300} />
            <button disabled={!text.trim() || busy}>Send</button>
          </form>
        </section>
      )}
      <button className={`glint-launch ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close chat' : 'Chat with Glint'}>
        <img src="/images/glint.png" alt="" /><span>Ask Glint</span>
      </button>
    </div>
  )
}
