import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Diary, Profile } from './types'
import { DEFAULT_PROFILE, emptyDiary, sampleDiary, todayStr, uid } from './data/catalog'

const KEY = 'rj.v1'

export type AppState = { profile: Profile; diaries: Diary[]; activeId: string | null }

function initialState(): AppState {
  const base: AppState = { profile: DEFAULT_PROFILE, diaries: [], activeId: null }
  let s = base
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>
      s = {
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) },
        diaries: Array.isArray(parsed.diaries) ? parsed.diaries : [],
        activeId: parsed.activeId ?? null,
      }
    }
  } catch {
    s = base
  }

  const wantDemo = new URLSearchParams(location.search).get('demo')
  if (!s.diaries.length) {
    if (wantDemo) {
      const d = sampleDiary()
      return { ...s, diaries: [d], activeId: d.id }
    }
    const d = emptyDiary(todayStr())
    return { ...s, diaries: [d], activeId: d.id }
  }
  if (!s.activeId || !s.diaries.some((d) => d.id === s.activeId)) {
    s = { ...s, activeId: s.diaries[0].id }
  }
  return s
}

type Ctx = {
  state: AppState
  current: Diary | null
  setProfile: (p: Profile) => void
  setActive: (id: string) => void
  updateDiary: (id: string, patch: Partial<Diary>) => void
  upsertDiary: (d: Diary) => void
  removeDiary: (id: string) => void
  ensureToday: () => string
  goToDate: (date: string) => void
  moveDiary: (id: string, date: string) => boolean
  addSample: () => void
  replaceAll: (s: AppState) => void
}

const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* 隐私模式下静默失败 */
    }
  }, [state])

  const value = useMemo<Ctx>(() => {
    const current = state.diaries.find((d) => d.id === state.activeId) ?? null
    return {
      state,
      current,
      setProfile: (profile) => setState((s) => ({ ...s, profile })),
      setActive: (activeId) => setState((s) => ({ ...s, activeId })),
      updateDiary: (id, patch) =>
        setState((s) => ({
          ...s,
          diaries: s.diaries.map((d) => (d.id === id ? { ...d, ...patch, updatedAt: Date.now() } : d)),
        })),
      upsertDiary: (d) =>
        setState((s) => {
          const exists = s.diaries.some((x) => x.id === d.id)
          return {
            ...s,
            diaries: exists ? s.diaries.map((x) => (x.id === d.id ? d : x)) : [d, ...s.diaries],
            activeId: d.id,
          }
        }),
      removeDiary: (id) =>
        setState((s) => {
          const diaries = s.diaries.filter((d) => d.id !== id)
          const fallback = diaries[0]
          return { ...s, diaries, activeId: s.activeId === id ? fallback?.id ?? null : s.activeId }
        }),
      ensureToday: () => {
        const today = todayStr()
        const found = state.diaries.find((d) => d.date === today)
        if (found) {
          setState((s) => ({ ...s, activeId: found.id }))
          return found.id
        }
        const d = emptyDiary(today)
        setState((s) => ({ ...s, diaries: [d, ...s.diaries], activeId: d.id }))
        return d.id
      },
      moveDiary: (id: string, date: string) => {
        const clash = state.diaries.some((d) => d.id !== id && d.date === date)
        if (clash) return false
        setState((s) => ({
          ...s,
          diaries: s.diaries.map((d) => (d.id === id ? { ...d, date, updatedAt: Date.now() } : d)),
        }))
        return true
      },
      goToDate: (date: string) => {
        setState((s) => {
          const existing = s.diaries.find((d) => d.date === date)
          if (existing) return { ...s, activeId: existing.id }
          const cur = s.diaries.find((d) => d.id === s.activeId)
          const isEmpty =
            !!cur && cur.entries.length === 0 && !cur.summary && !cur.wants && (cur.albums?.length ?? 0) === 0
          // 当前这页还是空白的，就直接改它的日期，别再堆一页空的
          if (isEmpty && cur) {
            return { ...s, diaries: s.diaries.map((d) => (d.id === cur.id ? { ...d, date, updatedAt: Date.now() } : d)) }
          }
          const d = emptyDiary(date)
          return { ...s, diaries: [d, ...s.diaries], activeId: d.id }
        })
      },
      addSample: () => {
        const d = sampleDiary()
        d.id = uid()
        setState((s) => ({ ...s, diaries: [d, ...s.diaries], activeId: d.id }))
      },
      replaceAll: (s) => setState(s),
    }
  }, [state])

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}

export function useApp(): Ctx {
  const ctx = useContext(AppCtx)
  if (!ctx) throw new Error('useApp 必须在 AppProvider 内使用')
  return ctx
}
