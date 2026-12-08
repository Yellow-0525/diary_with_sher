export function toMinutes(hhmm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec((hhmm || '').trim())
  if (!m) return null
  const h = Number(m[1])
  const mi = Number(m[2])
  if (h > 23 || mi > 59) return null
  return h * 60 + mi
}

export function toHHMM(min: number): string {
  const m = ((min % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

export function durationLabel(start: string, end: string): string {
  const a = toMinutes(start)
  const b = toMinutes(end)
  if (a == null || b == null) return ''
  const d = b - a
  if (d <= 0) return ''
  const h = Math.floor(d / 60)
  const m = d % 60
  if (!h) return `${m}分钟`
  if (!m) return `${h}小时`
  return `${h}小时${m}分`
}

export const sortByStart = <T extends { start: string }>(list: T[]): T[] =>
  [...list].sort((x, y) => (toMinutes(x.start) ?? 9999) - (toMinutes(y.start) ?? 9999))

export function nextStart(entries: { start: string; end: string }[]): string {
  if (!entries.length) return '08:00'
  let latest = 0
  for (const e of entries) {
    const m = toMinutes(e.end) ?? toMinutes(e.start)
    if (m != null && m > latest) latest = m
  }
  return toHHMM(Math.min(latest + 30, 23 * 60))
}
