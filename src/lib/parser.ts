import { ASSETS } from '../art/registry'
import { COURSES, MOODS } from '../data/catalog'
import type { Entry, EntryType, Meal } from '../types'
import { toHHMM } from './time'

const CN_NUM: Record<string, number> = {
  零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
  十一: 11, 十二: 12,
}

function cn2num(s: string): number | null {
  if (/^\d+$/.test(s)) return Number(s)
  return CN_NUM[s] ?? null
}

const PERIODS: [RegExp, number][] = [
  [/凌晨|半夜/, 5 * 60],
  [/早上|清早|早晨|清晨|一早/, 7 * 60],
  [/上午/, 9 * 60],
  [/中午|正午|午间/, 12 * 60],
  [/下午/, 15 * 60],
  [/傍晚|黄昏/, 18 * 60],
  [/晚上|夜里|夜晚|今晚|晚饭后/, 20 * 60],
]

const TIME_RANGE =
  /(?:(\d{1,2}|[一二两三四五六七八九十]{1,2})\s*[点:：]\s*(\d{1,2})?\s*分?\s*)[到至\-~—－]\s*(?:(\d{1,2}|[一二两三四五六七八九十]{1,2})\s*[点:：]\s*(\d{1,2})?\s*分?)/
const TIME_HALF = /(\d{1,2}|[一二两三四五六七八九十]{1,2})\s*点\s*半/
const TIME_ONE = /(\d{1,2}|[一二两三四五六七八九十]{1,2})\s*[点:：]\s*(\d{1,2})?\s*分?/

function fixHour(h: number, periodMin?: number): number {
  if (periodMin == null) return h
  const p = periodMin / 60
  if (p >= 17 && h < 12) return h + 12
  if (p === 12 && h <= 3) return h + 12
  return h
}

function clock(h: number, m: number, periodMin?: number): string {
  const hh = fixHour(h, periodMin)
  return toHHMM(Math.min(hh, 23) * 60 + Math.min(m || 0, 59))
}

function detectPeriod(seg: string): number | undefined {
  for (const [re, min] of PERIODS) if (re.test(seg)) return min
  return undefined
}

const TYPE_RULES: [RegExp, EntryType][] = [
  [/起床|醒了|闹钟|爬起来/, '起床'],
  [/睡觉|睡了|晚安|入睡|熄灯/, '睡觉'],
  [/上课|讲课|公开课|课堂|听课|晚托|监考|上[\u4e00-\u9fa5]{0,4}课/, '上课'],
  [/批改|批作业|改作业|批卷|阅卷|改卷|对答案/, '批改'],
  [/备课|教案|课件|准备明天/, '备课'],
  [/开会|会议|例会|教研会|培训/, '开会'],
  [/吃|早餐|午餐|晚餐|夜宵|火锅|食堂|点了/, '吃饭'],
  [/上班|下班|通勤|骑车|公交|地铁|开车|路上|回家路上/, '通勤'],
  [/跑步|运动|打球|锻炼|健身房/, '运动'],
  [/午休|小睡|趴了|眯了/, '午休'],
  [/打扫|洗衣|做饭|收拾|洗碗/, '家务'],
  [/刷|看剧|手机|散步|聊|逛|发呆/, '休闲'],
]

export const PLACES = ['学校食堂', '食堂', '办公室', '教室', '实验室', '会议室', '操场', '宿舍', '教学楼', '图书馆', '超市', '家里', '家', '街上', '学校']

const FOOD_TAGS: { tag: string; label: string }[] = ASSETS.filter((a) => a.kind === 'food').flatMap((a) =>
  a.tags.filter((t) => t.length >= 2).map((t) => ({ tag: t, label: a.label })),
)

function detectType(seg: string): EntryType {
  for (const [re, t] of TYPE_RULES) if (re.test(seg)) return t
  return '其他'
}

function pickFoods(seg: string): string[] {
  const hits: { label: string; at: number; len: number }[] = []
  for (const { tag, label } of FOOD_TAGS) {
    const at = seg.indexOf(tag)
    if (at >= 0 && !hits.some((h) => h.label === label)) hits.push({ label, at, len: tag.length })
  }
  hits.sort((a, b) => a.at - b.at || b.len - a.len)
  const out = hits.map((h) => h.label)
  const tail = seg.split(/吃了|吃过|吃的是|点了|喝/)[1]
  if (tail) {
    const chunk = tail.split(/[，。；;,、,]/)[0]
    for (const token of chunk.split(/和|、|＋|\+|跟|还有/)) {
      const t = token.replace(/[了|。]/g, '').trim()
      if (t.length >= 2 && t.length <= 8 && !/^(一点|一些|东西|饭|好|完|饱|食堂)/.test(t) && !out.includes(t)) out.push(t)
    }
  }
  return out.slice(0, 5)
}

function mealOf(periodMin: number | undefined, seg: string): Meal {
  if (/夜宵|宵夜/.test(seg)) return '加餐'
  if (/加餐|下午茶|零食/.test(seg)) return '加餐'
  if (periodMin == null) return '午餐'
  const h = periodMin / 60
  if (h < 10) return '早餐'
  if (h < 15) return '午餐'
  return '晚餐'
}

function clean(seg: string): string {
  return seg
    .replace(TIME_RANGE, '')
    .replace(TIME_HALF, '')
    .replace(TIME_ONE, '')
    .replace(/^(早上|上午|中午|下午|傍晚|晚上|夜里|凌晨|今日|今天|然后|接着|随后|后来|我)/, '')
    .replace(/^[，,、。\s]+/, '')
    .trim()
}

export type ParseResult = {
  entries: Entry[]
  mood?: string
  weatherText?: string
}

export function parseDiaryText(raw: string, opts: { role?: '老师' | '学生' } = {}): ParseResult {
  const text = (raw || '').replace(/\r/g, '')
  if (!text.trim()) return { entries: [] }

  const segments = text
    .split(/[。；;\n]+/)
    .flatMap((s) => s.split(/[，,]/))
    .map((s) => s.trim())
    .filter((s) => s.length > 1)

  const entries: Entry[] = []
  let mood: string | undefined
  let weatherText: string | undefined
  let cursor = 8 * 60

  for (const seg of segments) {
    const period = detectPeriod(seg)

    const wm = /(晴|多云|阴天|阴|小雨|大雨|阵雨|雷雨|下雨|下雪|雪|大风)/.exec(seg)
    if (wm && /天气|外面|下着/.test(seg)) weatherText = wm[1]

    const mm = /心情(不错|很好|一般|还行|不好|糟糕)|(?:很|有点|挺|特别)(开心|高兴|累|疲惫|郁闷|焦虑|烦|兴奋|平静)/.exec(seg)
    if (mm) {
      const word = mm[1] || mm[2] || ''
      if (/开心|高兴|很好|不错/.test(word)) mood = 'happy'
      else if (/累|疲惫/.test(word)) mood = 'tired'
      else if (/郁闷|烦|不好|糟糕/.test(word)) mood = 'down'
      else if (/焦虑|紧张/.test(word)) mood = 'anxious'
      else if (/兴奋/.test(word)) mood = 'excited'
      else if (/平静|一般|还行/.test(word)) mood = 'calm'
    }
    if (!mm && /^(今天)?心情/.test(seg)) continue

    let start: string | undefined
    let end: string | undefined
    let rest = seg

    const r = TIME_RANGE.exec(seg)
    if (r) {
      const h1 = cn2num(r[1])
      const m1 = cn2num(r[2] ?? '0')
      const h2 = cn2num(r[3])
      const m2 = cn2num(r[4] ?? '0')
      if (h1 != null && h2 != null) {
        start = clock(h1, m1 ?? 0, period)
        end = clock(h2, m2 ?? 0, period ?? (h2 * 60))
      }
      rest = seg.replace(r[0], '')
    } else {
      const h = TIME_HALF.exec(seg)
      if (h) {
        const hh = cn2num(h[1])
        if (hh != null) start = clock(hh, 30, period)
        rest = seg.replace(h[0], '')
      } else {
        const o = TIME_ONE.exec(seg)
        if (o) {
          const hh = cn2num(o[1])
          const mi = cn2num(o[2] ?? '0')
          if (hh != null && hh <= 24) start = clock(hh, mi ?? 0, period)
          rest = seg.replace(o[0], '')
        }
      }
    }

    const type = detectType(seg)
    let body = clean(rest) || clean(seg)
    if (!body || /^(心情|天气)/.test(body)) continue
    if (type === '其他' && !start && Array.from(body).length < 4) continue

    if (!start) {
      start = toHHMM(period ?? cursor)
      if (period == null) cursor += 60
    }
    const startMin = Number(start.slice(0, 2)) * 60 + Number(start.slice(3))
    if (period == null && startMin < cursor - 120) cursor = startMin
    if (period == null) cursor = Math.max(cursor, startMin + 60)

    const course = COURSES.find((c) => body.includes(c) || body.includes(`${c}课`))
    const clsMatch = /([一二三四五六七八九])?[（(]?(\d{1,2})[）)]?班/.exec(body)
    const className = clsMatch ? `${clsMatch[1] ?? ''}${clsMatch[1] ? `（${clsMatch[2]}）` : ''}班` : undefined
    const place = PLACES.find((p) => body.includes(p)) ?? ''
    const people = /和([\u4e00-\u9fa5]{1,4}?)(?:一起|去|吃|在|聊|开)/.exec(body)?.[1]
    const foods = type === '吃饭' ? pickFoods(body) : []

    let title = body
    if (type === '上课') {
      title = [className, course ? `${course}课` : '上课'].filter(Boolean).join(' · ')
    } else if (type === '吃饭') {
      title = [mealOf(period, seg), foods.slice(0, 2).join('、')].filter(Boolean).join(' · ') || '吃饭'
    } else {
      title = body.length > 18 ? body.slice(0, 18) + '…' : body
    }

    entries.push({
      id: Math.random().toString(36).slice(2, 10),
      start,
      end: end ?? '',
      type,
      title,
      place,
      people: people ?? '',
      note: body.length > title.length ? body : '',
      course: type === '上课' ? course : course && (type === '备课' || type === '批改') ? course : undefined,
      myRole: type === '上课' ? (opts.role ?? '老师') : undefined,
      className: type === '上课' ? className : undefined,
      meal: type === '吃饭' ? mealOf(period, seg) : undefined,
      foods,
    })
  }

  entries.sort((a, b) => a.start.localeCompare(b.start))
  const m = MOODS.find((x) => x.key === mood)
  return { entries, mood: m?.key, weatherText }
}
