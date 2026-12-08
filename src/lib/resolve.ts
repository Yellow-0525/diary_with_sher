import { ENTRY_TYPE_ASSET, getAsset, matchAsset, type AssetKind, type CustomAsset } from '../art/registry'
import type { Entry } from '../types'

export type Resolved = { id?: string; custom?: CustomAsset }

/** 事件关键词 → 小图标，优先于普通活动匹配（否则「办公室」会把「早恋」顶掉） */
const EVENT_ICON_MAP: [RegExp, string][] = [
  [/早恋|谈恋爱|牵手|小情侣|情书|搂搂抱抱/, 'event-heart'],
  [/卖手机|买手机|买卖手机|倒卖|私下交易|没收手机|二手机/, 'event-phone'],
  [/围堵|聚众|堵门|打群架|打架|冲突|闹事|起哄|欺凌/, 'event-crowd'],
  [/带学生做实验|演示实验|分组实验|做实验|实验课/, 'event-flask'],
]

/** 优先级：手动指定 → 食物匹配 → 事件图标 → 文字匹配（优先图标，避免把 200×120 的场景塞进 26px）→ 类型默认 */
export function resolveEntryAsset(e: Entry, customs: CustomAsset[] = []): Resolved {
  if (e.assetId) {
    const def = getAsset(e.assetId)
    if (def) return { id: def.id }
    const c = customs.find((x) => x.id === e.assetId)
    if (c) return { custom: c }
  }
  if (e.type === '吃饭' && e.foods.length) {
    const m = matchAsset([...e.foods, e.place], 'food', customs)
    if (m.id || m.custom) return m
  }
  const evText = `${e.title} ${e.note ?? ''}`
  for (const [re, id] of EVENT_ICON_MAP) {
    if (re.test(evText)) return { id }
  }
  const text = [e.title, e.course ?? '', e.place, e.note]
  for (const k of ['activity', 'object', 'person'] as AssetKind[]) {
    const m = matchAsset(text, k, customs)
    if (m.id || m.custom) return m
  }
  const any = matchAsset(text, undefined, customs)
  if (any.custom) return any
  if (any.id && getAsset(any.id)?.kind !== 'scene') return any
  return { id: ENTRY_TYPE_ASSET[e.type] }
}

/** 事件卡片用的大场景图（200×120）。先按事件关键词硬匹配，避免「办公室」这类地点词把事件顶掉。 */
const EVENT_SCENE_MAP: [RegExp, string][] = [
  [/早恋|谈恋爱|牵手|小情侣|情书|搂搂抱抱/, 'scene-romance'],
  [/卖手机|买手机|买卖手机|倒卖|私下交易|没收手机|二手机/, 'scene-phone'],
  [/围堵|聚众|堵门|打群架|打架|冲突|闹事|起哄|欺凌/, 'scene-crowd'],
  [/带学生做实验|演示实验|分组实验|做实验|实验课/, 'scene-experiment'],
]

export function resolveEventScene(e: Entry, customs: CustomAsset[] = []): Resolved {
  if (e.assetId) {
    const def = getAsset(e.assetId)
    if (def && def.kind === 'scene') return { id: def.id }
    const custom = customs.find((c) => c.id === e.assetId)
    if (custom) return { id: custom.id, custom }
  }
  const text = `${e.title} ${e.note}`
  for (const [re, id] of EVENT_SCENE_MAP) {
    if (re.test(text)) return { id }
  }
  const m = matchAsset([e.title, e.note], 'scene', customs)
  if (m.id || m.custom) return m
  return { id: 'scene-office' }
}

export function resolveFoodAsset(name: string, customs: CustomAsset[] = []): Resolved {
  const m = matchAsset([name], 'food', customs)
  return m.id || m.custom ? m : { id: 'food-rice' }
}

export function entryMeta(e: Entry): string {
  const parts: string[] = []
  if (e.place) parts.push(e.place)
  if (e.people) parts.push(e.people)
  if (e.course && e.type !== '上课') parts.push(e.course)
  if (e.start && e.end) {
    const [sh, sm] = e.start.split(':').map(Number)
    const [eh, em] = e.end.split(':').map(Number)
    const d = eh * 60 + em - (sh * 60 + sm)
    if (d > 0) parts.push(d >= 60 ? (d % 60 ? `${Math.floor(d / 60)}时${d % 60}分` : `${Math.floor(d / 60)}小时`) : `${d}分`)
  }
  return parts.join(' · ')
}
