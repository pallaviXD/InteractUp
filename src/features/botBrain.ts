import { committeeMembers, official } from '../siteContent'
import type { Section } from '../sections'

/* Glint's offline answers. Everything here comes from the content already on the site.
   Set VITE_CHAT_ENDPOINT to hand free-form questions to a real model (see server/chat.js). */
export type Reply = { text: string; to?: Section; href?: { label: string; url: string } }

const rules: [RegExp, Reply][] = [
  [/nerv|scared|afraid|fear|anxi|shy|confiden|stage/i, { text: 'Feeling nervous is a very normal place to start. Try one 30-second prompt on your own first. Nothing is recorded.', to: 'Speak Booth' }],
  [/daily|habit|streak|every ?day|routine|today/i, { text: 'Daily Spark is a two-minute habit: one spoken prompt, one word, and one hello. Your crystal fills as you keep showing up.', to: 'Daily Spark' }],
  [/speak|fluen|debate|english|talk|practi/i, { text: 'InteractUp describes free weekly fluency batches, impromptu debates, Turncoat rounds and extempore battles. You can warm up in the Speak Booth.', to: 'Speak Booth' }],
  [/friend|circle|lonely|alone|people|meet|network|connect/i, { text: 'Circle Matches asks three questions and suggests spaces to try. It suggests programs, not individual people. For Connect Circle, check the current fee on the form, because official pages differ.', to: 'Circle Matches' }],
  [/start ?up|idea|founder|pitch|mvp|build/i, { text: 'Startup Launch covers weekly peer check-ins, MVP testing and pitching. There is a small scratchpad there for your idea.', to: 'Startup Launch' }],
  [/immersion|college|university|institution|delhi/i, { text: 'The Immersion programme is in New Delhi, 2 to 7 days, for 20 or more students, with a starting rate of ₹3,000 per student per day. The final quote depends on the proposal.', to: 'Immersion' }],
  [/project|audit|intern|job|career|cv|resume/i, { text: 'The site lists live project tracks such as market research and campus activation, plus CV and interview support. Check what is open before you plan around it.', to: 'Home Lounge' }],
  [/event|gallery|webinar|speaker|session/i, { text: 'The Event Gallery lists leader talks, debates, reels and workshops.', to: 'Event Gallery' }],
  [/nutrient|learn|teach|ai tool|finance|law/i, { text: 'Mind Nutrients is an invite-only peer group: study a topic, then teach it back in ten minutes.', to: 'Mind Nutrients' }],
  [/committee|team|president|who runs|lead/i, { text: `The public directory lists ${committeeMembers[0].name} as President and ${committeeMembers[1].name} as General Secretary.`, to: 'National Core Committee' }],
  [/certificate|rank|badge/i, { text: 'The official Streak Arena describes certificates with a verification ID, and a loss does not reset your rank.', to: 'Streak Arena' }],
  [/free|fee|cost|price|pay/i, { text: 'InteractUp describes its core community and fluency sessions as free. Some things, such as Immersion, have a price, so confirm on the official page.', href: { label: 'Official site', url: official.home } }],
  [/join|whatsapp|sign ?up|register|apply|member/i, { text: 'The easiest way in is the WhatsApp community.', href: { label: 'Join on WhatsApp', url: official.whatsapp } }],
  [/what is|about|interactup/i, { text: 'InteractUp is a community for speaking practice, peer learning and real projects, for students, professionals and builders.', to: 'Home Lounge' }],
  [/^\s*(hi|hii+|hello|hey|namaste)\b/i, { text: 'Hi, I am Glint. Tell me what you want to get better at, and I will point you somewhere useful.' }],
  [/thank/i, { text: 'Any time. Come back tomorrow and tell me how it went.' }],
]

const fallback: Reply = { text: 'I do not have that one yet. The community team can answer it directly.', href: { label: 'Message InteractUp', url: official.contact } }

export async function reply(message: string, history: { from: 'me' | 'bot'; text: string }[]): Promise<Reply> {
  const endpoint = import.meta.env.VITE_CHAT_ENDPOINT as string | undefined
  if (endpoint) {
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message, history: history.slice(-8) }) })
      if (res.ok) {
        const data = await res.json()
        if (typeof data.text === 'string' && data.text) return { text: data.text }
      }
    } catch { /* fall back to the built-in answers */ }
  }
  return rules.find(([re]) => re.test(message))?.[1] ?? fallback
}
