import { useEffect, useState } from 'react'
import CrystalizedBall from '../components/CrystalizedBall'
import { dayKey, daysAgo, readLog, streakOf, writeLog, type Mood } from './dailyStore'

const prompts = [
  'Describe your morning as if it were a film trailer.',
  'What is something you changed your mind about recently?',
  'Teach someone one small thing you know well.',
  'Introduce yourself without mentioning your course or job.',
  'Argue for the food you think is underrated.',
  'What would you fix first on your campus or at work?',
  'Tell the story behind something on your desk.',
  'Who helped you lately, and what did they do?',
  'Pitch an idea you have not said out loud yet.',
  'What does a good conversation feel like to you?',
]
const openers = [
  'I am practising speaking a little every day. What is something you are working on right now?',
  'I liked what you shared in the community. How did you get started with it?',
  'Want to do a 5-minute speaking swap this week? You go first or I can.',
  'I am trying to meet one new person here. What brought you to InteractUp?',
  'Is there a session you would recommend to someone who gets nervous speaking?',
  'I have a half-formed idea. Could I explain it to you in one minute?',
  'What is one thing you learned this week that surprised you?',
]
const words: [string, string][] = [
  ['Candid', 'Honest and direct, without being harsh.'],
  ['Concise', 'Saying it fully in few words.'],
  ['Nuance', 'A small difference that changes the meaning.'],
  ['Rapport', 'The easy trust between people who are listening.'],
  ['Articulate', 'Able to put a thought into clear words.'],
  ['Compelling', 'Hard to stop listening to.'],
  ['Composure', 'Staying calm when all eyes are on you.'],
]
const feelings: [Mood, string][] = [['shaky', 'A bit shaky'], ['okay', 'Got through it'], ['flowing', 'It flowed']]

export default function DailySpark() {
  const [log, setLog] = useState(readLog)
  const [left, setLeft] = useState(30)
  const [phase, setPhase] = useState<'ready' | 'speaking' | 'reflect'>('ready')
  const [copied, setCopied] = useState(false)
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000)
  const today = dayKey()
  const done = log[today]
  const streak = streakOf(log)
  const [word, meaning] = words[day % words.length]
  const opener = openers[day % openers.length]

  useEffect(() => {
    if (phase !== 'speaking') return
    const end = Date.now() + left * 1000
    const id = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(s)
      if (!s) setPhase('reflect')
    }, 250)
    return () => clearInterval(id)
  }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const save = (mood: Mood) => {
    const next = { ...log, [today]: mood }
    setLog(next); writeLog(next); setPhase('ready'); setLeft(30)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(opener); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { setCopied(false) }
  }

  return (
    <div className="spark">
      <header className="spark-head">
        <h1>Daily Spark</h1>
        <p>Two minutes a day: say one thing out loud, learn one word, reach out to one person.</p>
      </header>

      <section className="spark-stage">
        <div className="spark-crystal">
          <CrystalizedBall preset="frost" color={done ? '#d9928d' : '#f1d1d0'} fill={0.12 + Math.min(streak, 7) * 0.11} size={0.9} particleCount={9000} />
          <div className="spark-count"><strong>{streak}</strong><span>day streak</span></div>
        </div>
        <div className="spark-task">
          <h2>{prompts[day % prompts.length]}</h2>
          {phase === 'reflect' ? (
            <>
              <p>How did that feel? Your answer adds today to the crystal.</p>
              <div className="spark-feel">{feelings.map(([m, label]) => <button key={m} onClick={() => save(m)}>{label}</button>)}</div>
            </>
          ) : (
            <>
              <p>{done ? 'Today is in the crystal. Go again if you like.' : 'Speak for 30 seconds. Nothing is recorded or scored.'}</p>
              <div className="spark-feel">
                <button className="spark-go" onClick={() => { if (phase === 'speaking') { setPhase('ready'); setLeft(30) } else { setLeft(30); setPhase('speaking') } }}>
                  {phase === 'speaking' ? `Stop (${left}s left)` : 'Start 30 seconds'}
                </button>
              </div>
            </>
          )}
          <div className="spark-bar"><i style={{ width: `${phase === 'ready' ? 0 : ((30 - left) / 30) * 100}%` }} /></div>
        </div>
      </section>

      <ol className="spark-week" aria-label="Last seven days">
        {[6, 5, 4, 3, 2, 1, 0].map(n => {
          const d = daysAgo(n), mood = log[dayKey(d)]
          return <li key={n} className={`${mood ? 'lit' : ''} ${n === 0 ? 'today' : ''}`}><i /><span>{d.toLocaleDateString('en-IN', { weekday: 'short' })}</span><small>{mood ? feelings.find(f => f[0] === mood)?.[1] : n === 0 ? 'Open' : 'Rest'}</small></li>
        })}
      </ol>

      <section className="spark-extras">
        <article><h3>Word to use today: {word}</h3><p>{meaning} Try to fit it into one real sentence.</p></article>
        <article><h3>Say hello to someone</h3><p>“{opener}”</p><button onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button></article>
      </section>
      <p className="spark-note">Your streak is saved only in this browser. It is separate from InteractUp's official Streak Arena.</p>
    </div>
  )
}
