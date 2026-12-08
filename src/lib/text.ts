/** 按字符数硬折行（中文等宽，够用） */
export function wrapText(text: string, perLine: number, maxLines = 2): string[] {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return []
  const chars = Array.from(clean)
  const lines: string[] = []
  let i = 0
  while (i < chars.length && lines.length < maxLines) {
    lines.push(chars.slice(i, i + perLine).join(''))
    i += perLine
  }
  if (i < chars.length && lines.length) {
    const last = Array.from(lines[lines.length - 1])
    lines[lines.length - 1] = last.slice(0, Math.max(1, perLine - 1)).join('') + '…'
  }
  return lines
}

export function clampText(text: string, max: number): string {
  const chars = Array.from(text || '')
  return chars.length > max ? chars.slice(0, max).join('') + '…' : chars.join('')
}

export const WEEKDAYS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

export function dateParts(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  const dt = new Date(y, (m || 1) - 1, d || 1)
  return {
    year: y,
    month: m,
    day: d,
    weekday: WEEKDAYS[dt.getDay()],
    short: `${m}月${d}日`,
    ymd: `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')}`,
  }
}


/**
 * 自适应：给定可用宽度（页面单位）和最多行数，先按基准字号折行；
 * 放不下就逐步缩小字号，直到塞得下（最小 minSize），不截断加省略号。
 */
export function wrapFit(
  text: string,
  widthPx: number,
  maxLines: number,
  baseSize: number,
  minSize = 7,
): { lines: string[]; size: number } {
  const clean = (text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return { lines: [], size: baseSize }
  let size = baseSize
  while (size >= minSize) {
    const perLine = Math.max(2, Math.floor(widthPx / size))
    const lines = wrapText(clean, perLine, 999)
    if (lines.length <= maxLines) return { lines, size }
    size -= 0.5
  }
  const perLine = Math.max(2, Math.floor(widthPx / minSize))
  return { lines: wrapText(clean, perLine, maxLines), size: minSize }
}
