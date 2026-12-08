import { useState } from 'react'
import { MOODS } from '../data/catalog'
import { downloadJson } from '../lib/export'
import { buildBundledHtml, downloadBlob, readSeed } from '../lib/bundle'
import { dateParts } from '../lib/text'
import { useApp } from '../store'
import type { AppState } from '../store'
import { Button, SectionTitle } from './Ui'
import { DatePicker } from './DatePicker'
import { MultiExportDialog } from './MultiExportDialog'
import { THEMES } from '../art/theme'
import { useCustoms } from '../lib/useCustoms'

export function HistoryScreen({ onOpen }: { onOpen: () => void }) {
  const { state, setActive, removeDiary, replaceAll, ensureToday, addSample, moveDiary } = useApp()
  const [msg, setMsg] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [exportOpen, setExportOpen] = useState(false)
  const { list: customs } = useCustoms()
  const theme = THEMES[state.profile.skin]
  const pickedDiaries = state.diaries.filter((d) => picked.has(d.id)).sort((a, b) => a.date.localeCompare(b.date))
  const togglePick = (id: string) =>
    setPicked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const list = [...state.diaries].sort((a, b) => b.date.localeCompare(a.date))
  const seedInfo = readSeed()

  const doExport = () => {
    downloadJson(state, `一日一页-备份-${new Date().toISOString().slice(0, 10)}.json`)
    setMsg('已导出备份文件')
  }

  const doBundle = async () => {
    setMsg('正在打包…')
    try {
      const blob = await buildBundledHtml()
      downloadBlob(blob, `一日一页-含历史-${new Date().toISOString().slice(0, 10)}.html`)
      setMsg('已导出：把这个 HTML 发到别的设备，打开就带全部历史')
    } catch (e) {
      setMsg(`打包失败：${(e as Error).message}`)
    }
  }

  const doMergeImport = (file?: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppState
        if (!Array.isArray(parsed.diaries)) throw new Error('格式不对')
        const incoming = new Set(parsed.diaries.map((d) => d.date))
        const kept = state.diaries.filter((d) => !incoming.has(d.date))
        const replaced = state.diaries.length - kept.length
        const merged = [...parsed.diaries, ...kept].sort((a, b) => b.date.localeCompare(a.date))
        replaceAll({ profile: state.profile, diaries: merged, activeId: merged[0]?.id ?? null })
        setMsg(`合并完成：导入 ${parsed.diaries.length} 篇，其中覆盖同日期 ${replaced} 篇`)
      } catch (e) {
        setMsg(`导入失败：${(e as Error).message}`)
      }
    }
    reader.readAsText(file)
  }

  const doImport = (file?: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppState
        if (!Array.isArray(parsed.diaries)) throw new Error('格式不对')
        replaceAll({
          profile: state.profile,
          diaries: parsed.diaries,
          activeId: parsed.diaries[0]?.id ?? null,
        })
        setMsg(`导入了 ${parsed.diaries.length} 篇日记`)
      } catch (e) {
        setMsg(`导入失败：${(e as Error).message}`)
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="screen">
      <SectionTitle sub="一天一页，攒着就是一年的样子。">过往</SectionTitle>

      <div className="actions tight">
        <Button
          variant="primary"
          onClick={() => {
            ensureToday()
            onOpen()
          }}
        >
          记录今天
        </Button>
        <Button variant="ghost" onClick={() => addSample()}>
          加一篇示例
        </Button>
        <Button variant="ghost" onClick={doExport}>
          导出全部备份
        </Button>
        <Button variant="primary" onClick={doBundle}>
          导出可转发文件（含历史）
        </Button>
        <label className="btn btn-ghost file-btn">
          导入备份
          <input type="file" accept="application/json" onChange={(e) => doImport(e.target.files?.[0])} />
        </label>
        <label className="btn btn-ghost file-btn">
          合并导入（保留已有）
          <input type="file" accept="application/json" onChange={(e) => doMergeImport(e.target.files?.[0])} />
        </label>
        {msg ? <span className="hint">{msg}</span> : null}
      </div>

      <div className="actions tight">
        <span className="hint">已选 {pickedDiaries.length} 篇</span>
        <Button variant="ghost" onClick={() => setPicked(new Set(list.map((d) => d.id)))}>
          全选
        </Button>
        <Button variant="ghost" onClick={() => setPicked(new Set())}>
          清空
        </Button>
        <Button variant="primary" disabled={!pickedDiaries.length} onClick={() => setExportOpen(true)}>
          导出合辑 PDF（{pickedDiaries.length}）
        </Button>
      </div>

      {seedInfo ? (
        <p className="hint">
          这个文件里自带了 {seedInfo.count} 篇历史（导出于 {new Date(seedInfo.exportedAt).toLocaleDateString('zh-CN')}），
          已在首次打开时载入。
        </p>
      ) : null}

      <div className="history">
        {list.map((d) => {
          const p = dateParts(d.date)
          const mood = MOODS.find((m) => m.key === d.mood)
          const active = d.id === state.activeId
          return (
            <div key={d.id} className={'hcard' + (active ? ' active' : '') + (picked.has(d.id) ? ' picked' : '')}>
              <input type="checkbox" className="hpick" checked={picked.has(d.id)} onChange={() => togglePick(d.id)} title="选入合辑" />
              <div className="hdate">
                {editing === d.id ? (
                  <div style={{ minWidth: 190 }}>
                    <DatePicker
                      value={d.date}
                      diaries={state.diaries}
                      skin={state.profile.skin}
                      onChange={(iso) => {
                        if (iso === d.date) return setEditing(null)
                        const ok = moveDiary(d.id, iso)
                        setEditing(null)
                        setMsg(ok ? `已把这篇改到 ${iso}` : `${iso} 已经有一篇日记了，先处理那一篇`)
                      }}
                    />
                  </div>
                ) : (
                  <>
                    <strong>{p.short}</strong>
                    <span>{p.weekday}</span>
                  </>
                )}
              </div>
              <div className="hbody">
                <div className="hmeta">
                  {[d.weather?.text, `${d.entries.length} 段`, mood?.label].filter(Boolean).join(' · ')}
                </div>
                <p>{d.summary || d.entries[0]?.title || '（这页还空着）'}</p>
              </div>
              <div className="hactions">
                <button className="link-btn" onClick={() => setEditing(editing === d.id ? null : d.id)}>
                  {editing === d.id ? '取消' : '改日期'}
                </button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setActive(d.id)
                    onOpen()
                  }}
                >
                  打开
                </Button>
                <Button variant="ghost" onClick={() => removeDiary(d.id)}>
                  删除
                </Button>
              </div>
            </div>
          )
        })}
        {!list.length ? <p className="empty">还没有存下的日子。</p> : null}
      </div>
      <MultiExportDialog
        open={exportOpen}
        diaries={pickedDiaries}
        profile={state.profile}
        theme={theme}
        customs={customs}
        onClose={() => setExportOpen(false)}
      />
    </div>
  )
}
