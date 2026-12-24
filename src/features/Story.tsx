import { useState } from 'react'
import InfiniteSpiral from '../components/InfiniteSpiral'

/* Invented, illustrative stories. They are labelled as such on the page. */
const stories = [
  'She rehearsed “Good morning” nine times. On the tenth, she said it to the room.',
  'He joined with his camera off. Three weeks later, he opened the debate.',
  'Two strangers argued about pineapple on pizza. Now they are building an app.',
  'Her voice shook. Nobody laughed. Somebody said, “Take your time.”',
  'He thought his idea was too small. A peer asked, “Can I help?”',
  'She moved to a new city knowing no one. A circle saved her a chair.',
  'He forgot his speech and told the truth instead. It was the better speech.',
  'A shy engineer taught finance in ten minutes, and surprised himself most.',
  'She came for interview practice. She stayed for the people.',
  'His first field project felt scary. By evening he was leading it.',
  'Nobody at home asked about her poem. Here, someone asked to hear it again.',
  'He said “I’ve been lonely lately.” Two people said, “Me too.”',
  'She lost the round, smiled, and signed up for the next one.',
  'A first-year and a founder swapped advice. Both took notes.',
  'He used to wait to feel ready. Now he raises his hand first.',
]
const tints = [['#fef9f9', '#f5d4d1'], ['#fdf6f6', '#f7d9d6'], ['#fef8f8', '#f2d2d0']]
const card = (t: string, i: number) => {
  const lines = t.split(' ').reduce<string[]>((a, w) => {
    if (a.length && (a[a.length - 1] + ' ' + w).length <= 30) a[a.length - 1] += ' ' + w
    else a.push(w)
    return a
  }, [])
  const [a, b] = tints[i % 3]
  const text = lines.map((l, j) => `<text x="22" y="${44 + j * 24}">${l}</text>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="144"><linearGradient id="g" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="300" height="144" fill="url(#g)"/><g font-family="Georgia,serif" font-size="17" fill="#2f2135">${text}</g></svg>`
  return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, alt: t }
}
const items = stories.map(card)

const feelings: Record<string, string> = {
  Nervous: 'Good. It means this matters to you. Start with thirty seconds, alone, with nothing recorded.',
  Lonely: 'You are allowed to want company. A small circle is easier to walk into than a crowd.',
  Stuck: 'Say the problem out loud to one person. Teaching it often untangles it.',
  Hopeful: 'Keep that. Bring the idea, however rough, and test it with other builders.',
}
const path = [['Listen', 'Sit in. Nobody makes you speak on day one.'], ['Say one line', 'Thirty seconds on a surprise prompt.'], ['Find your circle', 'A few familiar faces who notice when you return.'], ['Build something', 'A debate, a field project, a first prototype.'], ['Make room', 'Someone new arrives nervous. You save them a chair.']]

export default function Story() {
  const [feel, setFeel] = useState('')
  return <>
    <section className="stories" id="stories">
      <h2>Every voice here started quiet.</h2>
      <p>Illustrative stories of what a first step can feel like. They are not real member testimonials.</p>
      <div className="spiral-box"><InfiniteSpiral items={items} animationMode="auto" speed={0.45} radius={300} cardWidth={300} cardHeight={144} verticalSpacing={58} cardsPerTurn={6} cardRadius={18} centerScale={1.1} edgeBlur={4} /></div>
    </section>
    <section className="feel">
      <h2>How are you arriving today?</h2>
      <div>{Object.keys(feelings).map(f => <button key={f} aria-pressed={feel === f} onClick={() => setFeel(f)}>{f}</button>)}</div>
      <p key={feel} aria-live="polite">{feelings[feel] ?? 'Pick the word closest to you. Nothing is saved.'}</p>
    </section>
    <section className="path">
      <h2>From a quiet seat to saving one.</h2>
      <ol>{path.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  </>
}
