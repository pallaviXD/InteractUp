/* Optional: makes Glint answer with a real model.
   Deploy as a serverless function (for example Vercel: move to /api/chat.js),
   set ANTHROPIC_API_KEY on the server, then build with VITE_CHAT_ENDPOINT=/api/chat.
   Never put the API key in the React code. Add rate limiting before going public. */
const SYSTEM = `You are Glint, the friendly helper on the InteractUp community site.
InteractUp offers speaking practice, peer learning, circles, live projects and startup support for students, professionals and builders.
Answer in under 60 words, warmly and plainly. Never invent dates, prices, partners or openings.
If you are unsure, send the person to https://interactup.in/ .`

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { message, history = [] } = req.body || {}
  if (typeof message !== 'string' || !message.trim() || message.length > 300) return res.status(400).end()
  const past = history.slice(-8).map(m => `${m.from === 'me' ? 'Visitor' : 'Glint'}: ${String(m.text).slice(0, 300)}`).join('\n')
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 250, system: SYSTEM, messages: [{ role: 'user', content: `${past}\nVisitor: ${message}` }] }),
  })
  if (!r.ok) return res.status(502).end()
  const data = await r.json()
  res.status(200).json({ text: data.content?.find(b => b.type === 'text')?.text ?? '' })
}
