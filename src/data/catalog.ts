import type { Diary, Entry, EntryType, Meal, Profile } from '../types'

export const ENTRY_TYPES: EntryType[] = [
  '起床',
  '上课',
  '备课',
  '批改',
  '开会',
  '吃饭',
  '通勤',
  '运动',
  '午休',
  '休闲',
  '家务',
  '事件',
  '其他',
  '睡觉',
]

export const COURSES = ['语文', '数学', '英语', '科学', '物理', '化学', '生物', '道法', '历史', '地理', '体育', '音乐', '美术', '信息', '班会', '晚托']

export const MEALS: Meal[] = ['早餐', '午餐', '晚餐', '加餐']

export const SUBJECT_OPTIONS = COURSES

export type MoodDef = { key: string; label: string; asset: string; color: string }

export const MOODS: MoodDef[] = [
  { key: 'happy', label: '开心', asset: 'mood-happy', color: '#e79bb0' },
  { key: 'calm', label: '平静', asset: 'mood-calm', color: '#7fae86' },
  { key: 'tired', label: '疲惫', asset: 'mood-tired', color: '#e0975f' },
  { key: 'down', label: '忧郁', asset: 'mood-down', color: '#6f8fb8' },
  { key: 'excited', label: '兴奋', asset: 'mood-excited', color: '#e8c05a' },
  { key: 'anxious', label: '焦虑', asset: 'mood-anxious', color: '#9a7bb5' },
  { key: 'angry', label: '生气', asset: 'mood-angry', color: '#c9524a' },
  { key: 'warm', label: '满足', asset: 'mood-warm', color: '#d9a83f' },
  { key: 'gray', label: '灰心', asset: 'mood-down', color: '#8a8a8e' },
]

export const DEFAULT_PROFILE: Profile = {
  name: '我',
  role: '科学老师 · 班主任',
  org: '示例市第一中学',
  subject: ['科学'],
  isHeadTeacher: true,
  city: '杭州市',
  lat: 30.274,
  lon: 120.155,
  skin: 'line',
}

// WMO weather code -> 中文与种类
export type WeatherKind = 'sunny' | 'cloudy' | 'overcast' | 'rain' | 'snow' | 'wind' | 'storm'

export function weatherFromCode(code: number): { text: string; kind: WeatherKind } {
  if (code === 0 || code === 1) return { text: '晴', kind: 'sunny' }
  if (code === 2) return { text: '多云', kind: 'cloudy' }
  if (code === 3) return { text: '阴', kind: 'overcast' }
  if (code === 45 || code === 48) return { text: '雾', kind: 'overcast' }
  if (code >= 51 && code <= 57) return { text: '毛毛雨', kind: 'rain' }
  if (code >= 61 && code <= 67) return { text: '雨', kind: 'rain' }
  if (code >= 71 && code <= 77) return { text: '雪', kind: 'snow' }
  if (code >= 80 && code <= 82) return { text: '阵雨', kind: 'rain' }
  if (code === 85 || code === 86) return { text: '阵雪', kind: 'snow' }
  if (code >= 95) return { text: '雷雨', kind: 'storm' }
  return { text: '多云', kind: 'cloudy' }
}

export function weatherKindOf(text: string, code?: number): WeatherKind {
  if (code != null && code >= 0) return weatherFromCode(code).kind
  // 「A转B」按后半段定图标
  if (text?.includes('转')) return weatherKindOf(text.split('转').pop() ?? text)
  if (/雪/.test(text)) return 'snow'
  if (/雷/.test(text)) return 'storm'
  if (/雨/.test(text)) return 'rain'
  if (/阴|雾|霾/.test(text)) return 'overcast'
  if (/风/.test(text)) return 'wind'
  if (/晴/.test(text)) return 'sunny'
  return 'cloudy'
}

export const WEATHER_OPTIONS = [
  '晴',
  '多云',
  '阴',
  '小雨',
  '大雨',
  '雷雨',
  '雪',
  '风',
  '晴转多云',
  '多云转晴',
  '多云转雨',
  '雨转晴',
  '晴转雨',
  '阴转晴',
]

export const uid = () => Math.random().toString(36).slice(2, 10)

export function emptyEntry(start = '08:00', type: EntryType = '其他'): Entry {
  return {
    id: uid(),
    start,
    end: '',
    type,
    title: '',
    place: '',
    people: '',
    note: '',
    foods: [],
  }
}

export function emptyDiary(date: string): Diary {
  const now = Date.now()
  return {
    id: uid(),
    date,
    weather: null,
    entries: [],
    mood: 'calm',
    moodScore: 3,
    summary: '',
    wants: '',
    albums: [],
    createdAt: now,
    updatedAt: now,
  }
}

export function todayStr(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

/** 示例日记：用于「看看示例」与截图自检 */
export function sampleDiary(date = todayStr()): Diary {
  const e = (start: string, end: string, type: EntryType, title: string, extra: Partial<Entry> = {}): Entry => ({
    ...emptyEntry(start, type),
    end,
    title,
    ...extra,
  })
  return {
    id: 'sample',
    date,
    weather: { code: 61, text: '小雨', low: 12, high: 17, manual: true },
    entries: [
      e('06:20', '06:50', '起床', '起床，窗外下着小雨', { place: '家', note: '闹钟响了三遍' }),
      e('07:10', '07:40', '通勤', '开车去学校', { place: '路上', note: '早高峰，校门口堵了十分钟' }),
      e('08:00', '09:40', '上课', '给七（2）班上科学课', {
        place: '教学楼三楼',
        course: '科学',
        myRole: '老师',
        className: '七（2）班',
        note: '讲《电路》这一节，孩子们做实验特别投入',
      }),
      e('10:00', '11:30', '批改', '批昨天的实验报告', { place: '办公室', note: '改到一个把串联画成并联的，笑了半天' }),
      e('12:00', '12:40', '吃饭', '食堂午饭', {
        place: '学校食堂',
        meal: '午餐',
        foods: ['番茄炒蛋', '米饭', '炒粉', '紫菜汤'],
      }),
      e('15:30', '15:45', '吃饭', '一杯奶茶续命', { place: '办公室', meal: '加餐', foods: ['奶茶'] }),
      e('13:00', '13:40', '午休', '趴桌上睡了二十分钟', { place: '办公室' }),
      e('14:00', '15:30', '备课', '准备下周的公开课', { place: '办公室', course: '科学' }),
      e('16:00', '17:00', '开会', '班主任例会', { place: '会议室', people: '年级组老师' }),
      e('', '', '事件', '抓到一起早恋，叫到办公室聊了半小时', {
        place: '办公室',
        note: '两个孩子在楼梯间牵着手，我没当众说破，先让他们自己想清楚',
      }),
      e('', '', '事件', '处理学生私下买卖手机', {
        place: '教学楼后面',
        note: '一个想把旧手机换钱，一个想买，钱都掏出来了，先扣下，等家长来谈',
      }),
      e('18:00', '19:30', '吃饭', '和同事去吃牛肉火锅', {
        place: '镇上 · 小馆子',
        meal: '晚餐',
        foods: ['牛肉火锅', '湘菜', '漂亮饭'],
        note: '雨停了，锅气很足',
      }),
      e('20:00', '20:30', '通勤', '开车回家，顺路买菜', { place: '路上', note: '小区门口买了点青菜和鸡蛋' }),
      e('21:00', '22:00', '休闲', '改完最后一份作业，刷了会儿手机', { place: '家' }),
      e('22:40', '23:00', '睡觉', '睡前想了会儿第二天要讲的题', { place: '家' }),
    ],
    mood: 'warm',
    moodScore: 4,
    summary: '雨下了一整天，但实验课上孩子们的眼睛是亮的。',
    wants: '想喝一杯热的桂花乌龙；想周末去江边走走。',
    albums: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
}
