import { ASSETS } from '../art/registry'
import { COURSES } from '../data/catalog'
import type { Entry, EntryType, Meal } from '../types'
import { PLACES } from './parser'
import { toHHMM } from './time'

/** 一条聊天消息 */
type Msg = {
  speaker: string
  mine: boolean
  time: string
  text: string
  chat: string
}

/** 解析出来、等待用户勾选的一段 */
export type ChatDraft = {
  id: string
  start: string
  end: string
  type: EntryType
  title: string
  place: string
  people: string
  note: string
  foods: string[]
  course?: string
  className?: string
  meal?: Meal
  basis: string[]
  mine: boolean
  /** 0 低（默认不勾）1 中 2 高 */
  confidence: 0 | 1 | 2
}

const AT_ME = /^@me\s+/
const AT_WHO = /^@who\s+/

const SYSTEM_RE =
  /撤回了一条消息|加入了群聊|邀请.{0,6}加入|修改群名为|拍了拍|领取了.{0,4}红包|\[图片\]|\[表情\]|\[语音\]|\[视频\]|\[链接\]|\[文件\]|\[动画表情\]|以上是打招呼|开启了.{0,8}验证|退出了群聊|现在的群名|你已添加了|消息已发出/

const STOP_NAMES = new Set([
  '好的', '收到', '谢谢', '嗯嗯', '在的', '可以', '没问题', '哈哈', '好的老师', '稍等', '早安', '晚安',
  '没事', '不知道', '行吧', '是的', '对啊', '明白', '了解', '老师好', '辛苦了', '麻烦了', '马上', '对的',
])

const NAME_SUFFIX = /(妈妈|爸爸|老师|主任|校长|班长|家长|同学|先生|女士|阿姨|叔叔|师傅|书记|经理|医生|会计|姐|哥|总)$/

const CN_DIGIT: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 }

const TIME_MARK = /^(今天|昨天|前天|上午|下午|晚上)?\s*(\d{1,2})\s*[:：]\s*(\d{1,2})$/
const DATE_LINE = /^(\d{4})[年/-](\d{1,2})[月/-](\d{1,2})/

/** 已知的 OCR 易错字（左偏旁被单独识别） */
const OCR_FIX: [RegExp, string][] = [
  [/米饣反/g, '米饭'],
  [/作瑁\s*\/?/g, '作业'],
  [/讠上/g, '让'],
  [/最决/g, '最快'],
  [/([批改])氵/g, '$1'],
]

export function fixOcr(s: string): string {
  let o = s
  for (const [re, to] of OCR_FIX) o = o.replace(re, to)
  return o
}

const FOOD_TAGS = ASSETS.filter((a) => a.kind === 'food').flatMap((a) => a.tags.map((t) => ({ t, label: a.label })))

function foodsIn(text: string): string[] {
  const out: string[] = []
  for (const { t, label } of FOOD_TAGS) {
    if (t.length >= 2 && text.includes(t) && !out.includes(label)) out.push(label)
  }
  return out.slice(0, 4)
}

const TYPE_RULES: [RegExp, EntryType][] = [
  [/起床|闹钟|醒了/, '起床'],
  [/睡觉|睡了|晚安|困了/, '睡觉'],
  [/吃了|吃饭|午饭|晚饭|早饭|火锅|食堂|外卖|奶茶|点了|味道/, '吃饭'],
  [/公开课|上课|讲课|课堂|科学课|这节课/, '上课'],
  [/备课|教案|课件/, '备课'],
  [/批改|批作业|改作业|成绩单|阅卷|作业还没|批完/, '批改'],
  [/开会|例会|会议室|教研|年级组会/, '开会'],
  [/上班|下班|通勤|路上|公交|地铁|骑车|接孩子|送孩子/, '通勤'],
  [/跑步|运动|打球|散步|操场/, '运动'],
  [/午休|小睡|趴了/, '午休'],
  [/打扫|洗衣|做饭|收拾|洗碗/, '家务'],
]

const STRONG_OTHER = /请假|发烧|生病|家访|成绩|考试|家长会|值日|监考|公开课/

function typeOf(text: string): EntryType {
  for (const [re, t] of TYPE_RULES) if (re.test(text)) return t
  return '其他'
}

function cleanTitle(s: string): string {
  let t = s.replace(/^@/, '').trim()
  t = t.replace(/^(老师|好的|嗯|诶|那个|老师好)[，,、\s]*/, '')
  t = t.replace(/[，,。；;！!？?]+$/, '')
  return t.length > 22 ? t.slice(0, 22) + '…' : t
}

/** 群名 → 班级，例如「八年三班家长群」→ 八（3）班 */
export function groupInfo(name: string): { className?: string } {
  const m = /([一二三四五六七八九])年([一二三四五六七八九十]{1,2})班/.exec(name)
  if (!m) return {}
  const cls = m[2].length === 1 ? CN_DIGIT[m[2]] ?? 0 : m[2] === '十' ? 10 : 10 + (CN_DIGIT[m[2].slice(1)] ?? 0)
  return { className: `${m[1]}（${cls}）班` }
}

export function parseChat(
  raw: string,
  opts: { myName?: string; role?: '老师' | '学生' } = {},
): { drafts: ChatDraft[]; total: number } {
  const lines = raw
    .replace(/^\uFEFF/, '')
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  // 第一遍：统计重复出现的短行，作为「这是发言人昵称」的辅助证据
  const freq = new Map<string, number>()
  for (const l of lines) {
    const t = l.replace(AT_ME, '').replace(AT_WHO, '').trim()
    if (t.length >= 2 && t.length <= 9 && !/[\d，。！？、；：]/.test(t)) freq.set(t, (freq.get(t) ?? 0) + 1)
  }

  const msgs: Msg[] = []
  let marker: string | null = null
  let markerSeq = 0
  let speaker = ''
  let groupName = ''

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]
    const markedMine = AT_ME.test(line)
    const markedWho = AT_WHO.test(line)
    if (markedMine) line = line.replace(AT_ME, '').trim()
    if (markedWho) line = line.replace(AT_WHO, '').trim()
    if (!line) continue

    // 从数据库导出的文本用【会话名】分隔会话
    const head = /^【(.+?)】$/.exec(line)
    if (head) {
      groupName = head[1]
      speaker = ''
      continue
    }

    if (SYSTEM_RE.test(line)) continue

    const tm = TIME_MARK.exec(line)
    if (tm) {
      const h = Number(tm[2])
      const m = Number(tm[3])
      if (h <= 23 && m <= 59) {
        marker = toHHMM(h * 60 + m)
        markerSeq = 0
      }
      continue
    }

    // 微信「多选复制」常见格式：昵称 09:12 / 2026-11-08 09:12:33 昵称
    const inlineName = /^(?:\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?\s*)?(.{1,12}?)\s+(\d{1,2})[:：](\d{1,2})(?::\d{2})?$/.exec(line)
    if (inlineName && !/^\d/.test(inlineName[1])) {
      speaker = inlineName[1].trim()
      marker = toHHMM(Number(inlineName[2]) * 60 + Number(inlineName[3]))
      markerSeq = 0
      continue
    }
    const inlineTimeFirst = /^(?:\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?\s*)?(\d{1,2})[:：](\d{1,2})(?::\d{2})?\s+(.{1,12})$/.exec(line)
    if (inlineTimeFirst) {
      marker = toHHMM(Number(inlineTimeFirst[1]) * 60 + Number(inlineTimeFirst[2]))
      markerSeq = 0
      speaker = inlineTimeFirst[3].trim()
      continue
    }

    if (DATE_LINE.test(line) && line.length < 24) continue

    // 群名 / 会话标题
    if (!msgs.length && !groupName && line.length <= 30 && /[（(]\d+[）)]|群$/.test(line)) {
      groupName = line.replace(/^[〈<‹]\s*/, '').replace(/\s*[（(]\d+[）)]$/, '').trim()
      continue
    }

    if (markedWho) {
      speaker = line
      continue
    }

    // 没有 @who 标记时（比如直接粘贴微信复制的文本）再靠启发式判断昵称
    const next = lines[i + 1] ? lines[i + 1].replace(AT_ME, '').replace(AT_WHO, '').trim() : ''
    const shortNoPunct = line.length >= 2 && line.length <= 9 && !/[\d，。！？、；：]/.test(line)
    if (shortNoPunct && !STOP_NAMES.has(line) && next.length >= 5 && ((freq.get(line) ?? 0) >= 2 || NAME_SUFFIX.test(line))) {
      speaker = line
      continue
    }

    const t0 = marker ? Number(marker.slice(0, 2)) * 60 + Number(marker.slice(3)) : 9 * 60
    const effective = toHHMM(t0 + Math.min(markerSeq * 3, 30))
    markerSeq++
    const isMe = markedMine || speaker === '我' || (!!opts.myName && speaker === opts.myName)
    msgs.push({ speaker: isMe ? '我' : speaker || '对方', mine: isMe, time: effective, text: line, chat: groupName })
  }

  // 分段：间隔过大就切；出现明确的另一类活动也切；「收到」这种附和跟在上一段
  type Seg = { msgs: Msg[]; start: number; type: EntryType }
  const segs: Seg[] = []
  for (const m of msgs) {
    const t = Number(m.time.slice(0, 2)) * 60 + Number(m.time.slice(3))
    const ty = typeOf(m.text)
    const last = segs[segs.length - 1]
    const gap = last ? t - last.start : 999
    const split = !last || gap > 45 || m.chat !== last.msgs[0].chat || (ty !== '其他' && ty !== last.type)
    if (split) segs.push({ msgs: [m], start: t, type: ty })
    else last.msgs.push(m)
  }

  const drafts: ChatDraft[] = []

  for (const seg of segs) {
    const segChat = seg.msgs[0].chat
    const g = segChat ? groupInfo(segChat) : {}
    const textAll = fixOcr(seg.msgs.map((m) => m.text).join(' '))
    const mineMsgs = seg.msgs.filter((m) => m.mine && m.text.length >= 3)
    const primary = fixOcr((mineMsgs.length ? mineMsgs[mineMsgs.length - 1] : seg.msgs[seg.msgs.length - 1]).text)

    const types: EntryType[] = seg.msgs.map((m) => typeOf(m.text))
    const strong = seg.msgs.map((m) => ({ t: typeOf(m.text), len: m.text.length })).filter((x) => x.t !== '其他')
    let type: EntryType = '其他'
    if (strong.length) {
      const counts = new Map<EntryType, number>()
      for (const s of strong) counts.set(s.t, (counts.get(s.t) ?? 0) + 1)
      let bestCount = 0
      for (const n of counts.values()) if (n > bestCount) bestCount = n
      type = strong.filter((s) => counts.get(s.t) === bestCount).sort((a, b) => b.len - a.len)[0].t
    }
    void types
    const place = PLACES.filter((p) => p.length >= 2).find((p) => textAll.includes(p)) ?? ''
    const course = COURSES.find((c) => textAll.includes(c))
    const foods = type === '吃饭' || /吃|饭|火锅/.test(textAll) ? foodsIn(textAll) : []
    const people = Array.from(new Set(seg.msgs.map((m) => m.speaker).filter((s) => s && s !== '我' && s !== '对方'))).slice(0, 3)

    // 整段都是闲聊：合成一条「在某个群里聊了几句」，别拆成十几条
    const chatty = type === '其他' && seg.msgs.length >= 3
    if (chatty) type = '休闲'

    const lastT = Number(seg.msgs[seg.msgs.length - 1].time.slice(0, 2)) * 60 + Number(seg.msgs[seg.msgs.length - 1].time.slice(3))
    const end = lastT - seg.start >= 5 ? toHHMM(Math.min(lastT, seg.start + 180)) : ''

    // 「明天记得…」这类是待办不是今天发生的事，默认不勾
    const isFuture = /^(明天|后天|下周|记得|别忘了|下周)/.test(primary) || /^(记得|别忘了)/.test(primary.slice(0, 4))
    const conf: 0 | 1 | 2 = isFuture ? 0 : chatty ? 1 : type !== '其他' ? 2 : STRONG_OTHER.test(textAll) || mineMsgs.length ? 1 : 0

    drafts.push({
      id: `c${drafts.length}-${seg.start}`,
      start: toHHMM(seg.start),
      end,
      type,
      title: chatty ? `在「${segChat || '群里'}」聊了几句` : cleanTitle(primary),
      place,
      people: people.join('、'),
      note: chatty
        ? seg.msgs
            .slice(0, 3)
            .map((m) => m.text)
            .join(' / ')
            .slice(0, 80)
        : seg.msgs.length > 1
          ? seg.msgs
              .slice(0, -1)
              .map((m) => m.text)
              .join(' / ')
              .slice(0, 90)
          : '',
      foods,
      course,
      className: g.className,
      meal: type === '吃饭' ? mealByHour(seg.start) : undefined,
      basis: seg.msgs.map((m) => `${m.time} ${m.speaker}：${m.text}`).slice(0, 4),
      mine: mineMsgs.length > 0,
      confidence: conf,
    })
  }

  return { drafts, total: msgs.length }
}

function mealByHour(min: number): Meal {
  const h = Math.floor(min / 60)
  if (h < 10) return '早餐'
  if (h < 15) return '午餐'
  return '晚餐'
}

export function draftToEntry(d: ChatDraft): Entry {
  return {
    id: Math.random().toString(36).slice(2, 10),
    start: d.start,
    end: d.end,
    type: d.type,
    title: d.title,
    place: d.place,
    people: d.people,
    note: d.note,
    course: d.course,
    className: d.className,
    meal: d.meal,
    foods: d.foods,
  }
}
