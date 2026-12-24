/* Daily Spark progress. Lives only in this browser. */
export type Mood = 'shaky' | 'okay' | 'flowing'
export type Log = Record<string, Mood>
const KEY = 'interactup-daily-spark'

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const daysAgo = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return d }

export const readLog = (): Log => {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch { return {} }
}
export const writeLog = (log: Log) => {
  try { localStorage.setItem(KEY, JSON.stringify(log)) } catch { /* private mode: keep it in memory */ }
}
/** Consecutive days ending today, or yesterday if today is still open. */
export const streakOf = (log: Log) => {
  let i = log[dayKey()] ? 0 : 1, n = 0
  while (log[dayKey(daysAgo(i))]) { n++; i++ }
  return n
}
