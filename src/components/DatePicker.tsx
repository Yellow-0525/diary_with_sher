import { useMemo, useState } from 'react'
import { AssetGlyph } from '../art/registry'
import { THEMES } from '../art/theme'
import { MOODS } from '../data/catalog'
import type { Diary, SkinId } from '../types'

const WD = ['日', '一', '二', '三', '四', '五', '六']

/** 年月日选择器：有日记的日子显示当天心情图标 */
export function DatePicker({
  value,
  onChange,
  diaries,
  skin,
}: {
  value: string
  onChange: (date: string) => void
  diaries: Diary[]
  skin: SkinId
}) {
  const [open, setOpen] = useState(false)
  const [ym, setYm] = useState(value.slice(0, 7))
  const t = THEMES[skin]

  const marks = useMemo(() => {
    const m = new Map<string, Diary>()
    for (const d of diaries) m.set(d.date, d)
    return m
  }, [diaries])

  const [y, mo] = ym.split('-').map(Number)
  const first = new Date(y, mo - 1, 1).getDay()
  const days = new Date(y, mo, 0).getDate()
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]

  const shift = (delta: number) => {
    const d = new Date(y, mo - 1 + delta, 1)
    setYm(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`)
  }

  const pick = (day: number) => {
    const iso = `${y}-${String(mo).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    onChange(iso)
    setOpen(false)
  }

  return (
    <div className="dp">
      <button className="dp-trigger" onClick={() => setOpen((v) => !v)} type="button">
        {value.replace(/-/g, ' / ')}
        <span className="dp-caret">▾</span>
      </button>

      {open ? (
        <>
          <div className="dp-mask" onClick={() => setOpen(false)} />
          <div className="dp-pop" style={{ background: t.paper, borderColor: t.ink }}>
            <div className="dp-head">
              <button onClick={() => shift(-1)} type="button">
                ‹
              </button>
              <strong>
                {y} 年 {mo} 月
              </strong>
              <button onClick={() => shift(1)} type="button">
                ›
              </button>
            </div>
            <div className="dp-grid">
              {WD.map((w) => (
                <span key={w} className="dp-wd">
                  {w}
                </span>
              ))}
              {cells.map((day, i) => {
                if (!day) return <span key={`e${i}`} />
                const iso = `${y}-${String(mo).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                const d = marks.get(iso)
                const mood = d ? MOODS.find((m) => m.key === d.mood) : null
                return (
                  <button
                    key={iso}
                    type="button"
                    className={'dp-day' + (iso === value ? ' on' : '') + (d ? ' has' : '')}
                    onClick={() => pick(day)}
                    title={d ? `${d.entries.length} 段记录` : '还没有记录'}
                  >
                    <span>{day}</span>
                    {d ? (
                      <svg viewBox="0 0 100 100" width="13" height="13" className="dp-mood">
                        <AssetGlyph id={mood?.asset ?? 'mood-calm'} t={t} x={0} y={0} w={100} h={100} />
                      </svg>
                    ) : null}
                  </button>
                )
              })}
            </div>
            <div className="dp-foot">
              <span>{marks.size} 天有记录</span>
              <button
                type="button"
                onClick={() => {
                  const now = new Date()
                  const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
                  onChange(iso)
                  setOpen(false)
                }}
              >
                回到今天
              </button>
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}
